import type { PermissionConstraint } from '@metamask/permission-controller';
import { SnapEndowments } from '@metamask/snaps-rpc-methods';
import { SnapCaveatType } from '@metamask/snaps-utils';
import { MOCK_SNAP_ID } from '@metamask/snaps-utils/test-utils';
import type { CaipAccountId, CaipChainId, Json } from '@metamask/utils';

import type { WithSnapKeyringFunction } from '../multichain';

export const BTC_CAIP2 =
  'bip122:000000000019d6689c085ae165831e93' as CaipChainId;
export const BTC_CONNECTED_ACCOUNTS = [
  'bip122:000000000019d6689c085ae165831e93:128Lkh3S7CkDTBZ8W7BbpsN3YYizJMp8p6',
] as CaipAccountId[];

export const MOCK_BTC_ACCOUNTS = [
  {
    address: '128Lkh3S7CkDTBZ8W7BbpsN3YYizJMp8p6',
    id: '408eb023-8678-4b53-8885-f1e50b8b5bc3',
    metadata: {
      importTime: 1729154128900,
      keyring: { type: 'Snap Keyring' },
      lastSelected: 1729154128902,
      name: 'Bitcoin Account',
      snap: {
        enabled: true,
        id: MOCK_SNAP_ID,
        name: 'Bitcoin',
      },
    },
    methods: ['sendBitcoin'],
    options: { index: 0, scope: BTC_CAIP2 },
    type: 'bip122:p2wpkh',
    scopes: [],
  },
];

export const SOLANA_CAIP2 =
  'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp' as CaipChainId;
export const SOLANA_CONNECTED_ACCOUNTS = [
  `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp:7S3P4HxJpyyigGzodYwHtCxZyUQe9JiBMHyRWXArAaKv`,
] as CaipAccountId[];

export const MOCK_SOLANA_ACCOUNTS = [
  {
    address: '7S3P4HxJpyyigGzodYwHtCxZyUQe9JiBMHyRWXArAaKv',
    id: '408eb023-8678-4b53-8885-f1e50b8b5bc3',
    metadata: {
      importTime: 1729154128900,
      keyring: { type: 'Snap Keyring' },
      lastSelected: 1729154128902,
      name: 'Solana Account',
      snap: {
        enabled: true,
        id: MOCK_SNAP_ID,
        name: 'Solana',
      },
    },
    methods: ['signAndSendTransaction'],
    options: { index: 0, scope: SOLANA_CAIP2 },
    type: 'solana:data-account',
    scopes: [],
  },
];

export const MOCK_SOLANA_SNAP_PERMISSIONS: Record<
  string,
  PermissionConstraint
> = {
  [SnapEndowments.Keyring]: {
    caveats: [
      {
        type: SnapCaveatType.KeyringOrigin,
        value: { allowedOrigins: [] },
      },
    ],
    date: 1664187844588,
    id: 'izn0WGUO8cvq_jqvLQuQP',
    invoker: MOCK_SNAP_ID,
    parentCapability: SnapEndowments.Keyring,
  },
  [SnapEndowments.Protocol]: {
    caveats: [
      {
        type: SnapCaveatType.ProtocolSnapScopes,
        value: { [SOLANA_CAIP2]: { methods: ['getVersion'] } },
      },
    ],
    date: 1664187844588,
    id: 'izn0WGUO8cvq_jqvLQuQP',
    invoker: MOCK_SNAP_ID,
    parentCapability: SnapEndowments.Protocol,
  },
};

// TODO: Replace with actual Solaxy mainnet genesis hash (first 32 chars)
// Get from: curl -X POST https://mainnet.rpc.solaxy.io -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","method":"getGenesisHash","id":1}'
export const SOLAXY_CAIP2 =
  'solana:SOLAXY00000000000000000000000000' as CaipChainId;
export const SOLAXY_CONNECTED_ACCOUNTS = [
  `solana:SOLAXY00000000000000000000000000:7S3P4HxJpyyigGzodYwHtCxZyUQe9JiBMHyRWXArAaKv`,
] as CaipAccountId[];

export const MOCK_SOLAXY_ACCOUNTS = [
  {
    address: '7S3P4HxJpyyigGzodYwHtCxZyUQe9JiBMHyRWXArAaKv',
    id: 'f2a3b4c5-9d8e-4f7a-b6c5-7d8e9f0a1b2c',
    metadata: {
      importTime: 1729154128900,
      keyring: { type: 'Snap Keyring' },
      lastSelected: 1729154128902,
      name: 'Solaxy Account',
      snap: {
        enabled: true,
        id: MOCK_SNAP_ID,
        name: 'Solaxy',
      },
    },
    methods: ['signAndSendTransaction', 'signTransaction'],
    options: { index: 0, scope: SOLAXY_CAIP2 },
    type: 'solana:data-account',
    scopes: [],
  },
];

export const MOCK_SOLAXY_SNAP_PERMISSIONS: Record<
  string,
  PermissionConstraint
> = {
  [SnapEndowments.Keyring]: {
    caveats: [
      {
        type: SnapCaveatType.KeyringOrigin,
        value: { allowedOrigins: [] },
      },
    ],
    date: 1664187844588,
    id: 'solaxy_keyring_permission_id',
    invoker: MOCK_SNAP_ID,
    parentCapability: SnapEndowments.Keyring,
  },
  [SnapEndowments.Protocol]: {
    caveats: [
      {
        type: SnapCaveatType.ProtocolSnapScopes,
        value: {
          [SOLAXY_CAIP2]: {
            methods: ['getVersion', 'getBalance', 'getBlockHeight'],
          },
        },
      },
    ],
    date: 1664187844588,
    id: 'solaxy_protocol_permission_id',
    invoker: MOCK_SNAP_ID,
    parentCapability: SnapEndowments.Protocol,
  },
};

type MockSnapKeyring = {
  submitRequest: (request: unknown) => Promise<Json>;
  resolveAccountAddress: (
    options: unknown,
  ) => Promise<{ address: CaipAccountId } | null>;
};

type MockOperationCallback = ({
  keyring,
}: {
  keyring: MockSnapKeyring;
}) => Promise<any>;

export const getMockWithSnapKeyring = (
  { submitRequest = jest.fn(), resolveAccountAddress = jest.fn() } = {
    submitRequest: jest.fn(),
    resolveAccountAddress: jest.fn(),
  },
): WithSnapKeyringFunction => {
  return async (callback: MockOperationCallback) =>
    callback({
      keyring: {
        submitRequest,
        resolveAccountAddress,
      },
    });
};
