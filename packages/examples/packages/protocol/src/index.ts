import {
  MethodNotFoundError,
  type OnProtocolRequestHandler,
} from '@metamask/snaps-sdk';
import { assert } from '@metamask/utils';

const SOLANA_DEVNET_URL = 'https://api.devnet.solana.com';
const SOLAXY_MAINNET_URL = 'https://mainnet.rpc.solaxy.io';

const SOLANA_DEVNET_SCOPE = 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1';
// TODO: Replace with actual Solaxy genesis hash (first 32 chars)
const SOLAXY_MAINNET_SCOPE = 'solana:SOLAXY00000000000000000000000000';

/**
 * Get the RPC URL for a given scope.
 *
 * @param scope - The CAIP-2 scope.
 * @returns The RPC URL.
 */
function getRpcUrl(scope: string): string {
  switch (scope) {
    case SOLANA_DEVNET_SCOPE:
      return SOLANA_DEVNET_URL;
    case SOLAXY_MAINNET_SCOPE:
      return SOLAXY_MAINNET_URL;
    default:
      throw new Error(`Unsupported scope: ${scope}`);
  }
}

/**
 * Make an RPC request to the appropriate SVM chain RPC API.
 *
 * @param scope - The CAIP-2 scope.
 * @param method - The RPC method to invoke.
 * @param params - Optional parameters for the RPC method.
 * @returns The JSON-RPC result.
 */
async function rpcRequest(scope: string, method: string, params?: any[]) {
  const apiUrl = getRpcUrl(scope);
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method,
      ...(params && { params }),
    }),
  });
  const json = await response.json();
  return json.result;
}

/**
 * Handle incoming JSON-RPC requests from the multichain API.
 * This handler supports multiple SVM chains (Solana Devnet and Solaxy Mainnet).
 *
 * Supported methods:
 * - `getBlockHeight`: Returns the current block height.
 * - `getGenesisHash`: Returns the genesis hash.
 * - `getVersion`: Returns the version information (Solaxy only).
 * - `getBalance`: Returns the balance for a given address (Solaxy only).
 *
 * @param params - The request parameters.
 * @param params.scope - The CAIP-2 scope of the request.
 * @param params.request - The JSON-RPC request object.
 * @returns The JSON-RPC response.
 */
export const onProtocolRequest: OnProtocolRequestHandler = async ({
  scope,
  request,
}) => {
  // This Snap supports Solana Devnet and Solaxy Mainnet
  assert(
    scope === SOLANA_DEVNET_SCOPE || scope === SOLAXY_MAINNET_SCOPE,
    `Unsupported scope: ${scope}`,
  );

  switch (request.method) {
    case 'getBlockHeight': {
      return rpcRequest(scope, 'getBlockHeight');
    }

    case 'getGenesisHash': {
      return rpcRequest(scope, 'getGenesisHash');
    }

    case 'getVersion': {
      // getVersion is primarily supported for Solaxy
      return rpcRequest(scope, 'getVersion');
    }

    case 'getBalance': {
      // getBalance requires a public key parameter
      const params = request.params as any[];
      return rpcRequest(scope, 'getBalance', params);
    }

    default:
      throw new MethodNotFoundError({ method: request.method });
  }
};
