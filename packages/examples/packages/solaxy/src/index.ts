import {
  MethodNotFoundError,
  type OnRpcRequestHandler,
  panel,
  text,
  heading,
  divider,
} from '@metamask/snaps-sdk';
import type { Hex } from '@metamask/utils';

import type {
  SolaxyBaseParams,
  SignTransactionParams,
  GetBalanceParams,
  TransferParams,
  NetworkConfig,
} from './types';

/**
 * Network configurations for Solaxy.
 * Official RPC endpoints and network information from https://wiki.solaxy.io
 */
const NETWORKS: Record<string, NetworkConfig> = {
  mainnet: {
    name: 'Solaxy Mainnet',
    rpcUrl: 'https://mainnet.rpc.solaxy.io',
    chainId: '0x534f4c58', // SOLX in hex
    explorerUrl: 'https://explorer.solaxy.io',
    bridgeUrl: 'https://bridge.solaxy.io',
  },
  testnet: {
    name: 'Solaxy Testnet',
    rpcUrl: 'https://testnet.rpc.solaxy.io',
    chainId: '0x534f4c58_TEST',
    explorerUrl: 'https://explorer.solaxy.io',
    bridgeUrl: 'https://bridge.solaxy.io',
    faucetUrl: 'https://faucet.solaxy.io',
  },
};

/**
 * Get the network configuration based on the network parameter.
 *
 * @param network - The network to get configuration for.
 * @returns The network configuration.
 */
function getNetworkConfig(network: string = 'mainnet'): NetworkConfig {
  return NETWORKS[network] ?? NETWORKS.mainnet;
}

/**
 * Connect to Solaxy network and request account access.
 *
 * This displays a dialog to the user asking for permission to access their
 * Ethereum account, which will be used for Solaxy Layer 2 operations.
 *
 * @param network - The network to connect to.
 * @returns The connected account address.
 */
async function connectAccount(network: string = 'mainnet') {
  const networkConfig = getNetworkConfig(network);

  // Request Ethereum account access (Solaxy bridges with Ethereum)
  const accounts = await ethereum.request<string[]>({
    method: 'eth_requestAccounts',
  });

  if (!accounts || accounts.length === 0) {
    throw new Error('No accounts available. Please connect your wallet.');
  }

  const account = accounts[0];

  // Show connection confirmation to user
  await snap.request({
    method: 'snap_dialog',
    params: {
      type: 'alert',
      content: panel([
        heading('Connected to Solaxy'),
        divider(),
        text(`Network: ${networkConfig.name}`),
        text(`RPC: ${networkConfig.rpcUrl}`),
        text(`Account: ${account}`),
        divider(),
        text(`Explorer: ${networkConfig.explorerUrl}`),
        text(`Bridge: ${networkConfig.bridgeUrl}`),
        ...(networkConfig.faucetUrl ? [text(`Faucet: ${networkConfig.faucetUrl}`)] : []),
        divider(),
        text(
          'You can now use Solaxy Layer 2 for fast and affordable Solana transactions.',
        ),
      ]),
    },
  });

  return account;
}

/**
 * Get the balance for a Solaxy account.
 *
 * Note: This is a placeholder implementation. In production, you would
 * make an actual RPC call to the Solaxy network.
 *
 * @param params - The balance query parameters.
 * @returns The balance as a string.
 */
async function getBalance(params: GetBalanceParams) {
  const { address, tokenMint, network = 'mainnet' } = params;
  const networkConfig = getNetworkConfig(network);

  // In a real implementation, you would make an RPC call to Solaxy network
  // For now, we'll show a dialog with the request details
  await snap.request({
    method: 'snap_dialog',
    params: {
      type: 'alert',
      content: panel([
        heading('Get Balance'),
        divider(),
        text(`Network: ${networkConfig.name}`),
        text(`Address: ${address}`),
        text(
          `Token: ${tokenMint ?? 'SOLX (Native)'}`,
        ),
        divider(),
        text(
          'In production, this would query the Solaxy network for the actual balance.',
        ),
      ]),
    },
  });

  // Placeholder return value
  return {
    address,
    balance: '0',
    network: networkConfig.name,
    token: tokenMint ?? 'SOLX',
  };
}

/**
 * Sign a Solaxy transaction.
 *
 * This requests user approval to sign a transaction on the Solaxy Layer 2 network.
 *
 * @param params - The transaction parameters.
 * @returns The signed transaction.
 */
async function signTransaction(params: SignTransactionParams) {
  const { transaction, from, network = 'mainnet' } = params;
  const networkConfig = getNetworkConfig(network);

  // Show transaction details and request approval
  const approved = await snap.request({
    method: 'snap_dialog',
    params: {
      type: 'confirmation',
      content: panel([
        heading('Sign Solaxy Transaction'),
        divider(),
        text(`Network: ${networkConfig.name}`),
        text(`From: ${from}`),
        divider(),
        text('Transaction Details:'),
        text(`Data: ${transaction.substring(0, 50)}...`),
        divider(),
        text(
          'Signing this transaction will authorize it on the Solaxy Layer 2 network.',
        ),
      ]),
    },
  });

  if (!approved) {
    throw new Error('User rejected the transaction');
  }

  // In production, this would actually sign the transaction using the user's keys
  // For now, we return a placeholder signed transaction
  return {
    signed: true,
    transaction,
    signature: '0x' + '0'.repeat(128), // Placeholder signature
    network: networkConfig.name,
  };
}

/**
 * Transfer tokens on the Solaxy network.
 *
 * @param params - The transfer parameters.
 * @returns The transfer result.
 */
async function transfer(params: TransferParams) {
  const { to, amount, tokenMint, network = 'mainnet' } = params;
  const networkConfig = getNetworkConfig(network);

  // Get connected account
  const accounts = await ethereum.request<string[]>({
    method: 'eth_requestAccounts',
  });
  const from = accounts?.[0];

  if (!from) {
    throw new Error('No account connected');
  }

  // Show transfer confirmation
  const approved = await snap.request({
    method: 'snap_dialog',
    params: {
      type: 'confirmation',
      content: panel([
        heading('Solaxy Transfer'),
        divider(),
        text(`Network: ${networkConfig.name}`),
        text(`From: ${from}`),
        text(`To: ${to}`),
        text(`Amount: ${amount}`),
        text(`Token: ${tokenMint ?? 'SOLX (Native)'}`),
        divider(),
        text('This will create and sign a transfer transaction on Solaxy Layer 2.'),
      ]),
    },
  });

  if (!approved) {
    throw new Error('User rejected the transfer');
  }

  // In production, this would create, sign, and submit the transaction
  return {
    success: true,
    from,
    to,
    amount,
    network: networkConfig.name,
    txHash: '0x' + '0'.repeat(64), // Placeholder transaction hash
  };
}

/**
 * Get information about supported Solaxy networks.
 *
 * @returns Information about available networks.
 */
async function getNetworkInfo() {
  return {
    networks: NETWORKS,
    default: 'mainnet',
    description: 'Solaxy is a Layer 2 scaling solution for Solana that bridges with Ethereum.',
  };
}

/**
 * Handle incoming JSON-RPC requests from the dapp.
 *
 * This handler supports the following methods:
 * - `connect`: Connect to Solaxy and request account access
 * - `getBalance`: Get the balance for an address
 * - `signTransaction`: Sign a Solaxy transaction
 * - `transfer`: Transfer tokens on Solaxy
 * - `getNetworkInfo`: Get information about supported networks
 *
 * @param params - The request parameters.
 * @param params.request - The JSON-RPC request object.
 * @returns The JSON-RPC response.
 */
export const onRpcRequest: OnRpcRequestHandler = async ({ request }) => {
  const baseParams = (request.params as SolaxyBaseParams) ?? {};

  switch (request.method) {
    case 'connect':
      return await connectAccount(baseParams.network);

    case 'getBalance': {
      const params = request.params as GetBalanceParams;
      return await getBalance(params);
    }

    case 'signTransaction': {
      const params = request.params as SignTransactionParams;
      return await signTransaction(params);
    }

    case 'transfer': {
      const params = request.params as TransferParams;
      return await transfer(params);
    }

    case 'getNetworkInfo':
      return await getNetworkInfo();

    default:
      throw new MethodNotFoundError({ method: request.method });
  }
};
