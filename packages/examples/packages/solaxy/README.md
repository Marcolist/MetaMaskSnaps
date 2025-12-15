# Solaxy Layer 2 Snap

This MetaMask Snap enables integration with Solaxy, the first Layer 2 scaling solution for Solana that bridges with Ethereum.

## Features

- **Network Connection**: Connect to Solaxy mainnet, testnet, or devnet
- **Account Management**: Access and manage your Ethereum account for Solaxy L2 operations
- **Balance Queries**: Check SOLX and token balances on the Solaxy network
- **Transaction Signing**: Sign transactions on the Solaxy Layer 2 network
- **Token Transfers**: Transfer SOLX and other tokens on Solaxy L2

## About Solaxy

Solaxy is a Layer 2 solution that provides:
- Fast, affordable transactions for the Solana ecosystem
- Off-chain processing with transaction rollups
- Bridge between Ethereum and Solana
- Significantly reduced transaction costs
- High-speed transaction processing

## Installation

```bash
yarn add @metamask/solaxy-example-snap
```

## Usage

### Connect to Solaxy

```javascript
const account = await window.ethereum.request({
  method: 'wallet_invokeSnap',
  params: {
    snapId: 'npm:@metamask/solaxy-example-snap',
    request: {
      method: 'connect',
      params: {
        network: 'mainnet' // or 'testnet'
      }
    }
  }
});
```

### Get Balance

```javascript
const balance = await window.ethereum.request({
  method: 'wallet_invokeSnap',
  params: {
    snapId: 'npm:@metamask/solaxy-example-snap',
    request: {
      method: 'getBalance',
      params: {
        address: '0x1234...',
        network: 'mainnet',
        tokenMint: 'optional-token-mint-address'
      }
    }
  }
});
```

### Sign Transaction

```javascript
const result = await window.ethereum.request({
  method: 'wallet_invokeSnap',
  params: {
    snapId: 'npm:@metamask/solaxy-example-snap',
    request: {
      method: 'signTransaction',
      params: {
        transaction: 'base64-encoded-transaction',
        from: '0x1234...',
        network: 'mainnet'
      }
    }
  }
});
```

### Transfer Tokens

```javascript
const result = await window.ethereum.request({
  method: 'wallet_invokeSnap',
  params: {
    snapId: 'npm:@metamask/solaxy-example-snap',
    request: {
      method: 'transfer',
      params: {
        to: '0x5678...',
        amount: '1000000',
        network: 'mainnet',
        tokenMint: 'optional-token-mint-address'
      }
    }
  }
});
```

### Get Network Info

```javascript
const info = await window.ethereum.request({
  method: 'wallet_invokeSnap',
  params: {
    snapId: 'npm:@metamask/solaxy-example-snap',
    request: {
      method: 'getNetworkInfo'
    }
  }
});
```

## Supported Networks

### Mainnet
- **RPC**: https://mainnet.rpc.solaxy.io
- **Explorer**: https://explorer.solaxy.io
- **Bridge**: https://bridge.solaxy.io

### Testnet
- **RPC**: https://testnet.rpc.solaxy.io
- **Explorer**: https://explorer.solaxy.io
- **Bridge**: https://bridge.solaxy.io
- **Faucet**: https://faucet.solaxy.io

For more information, visit the [Solaxy Wiki](https://wiki.solaxy.io)

## Permissions

This Snap requires the following permissions:

- `endowment:rpc` - To handle RPC requests from dapps
- `endowment:ethereum-provider` - To access Ethereum provider for account management
- `snap_dialog` - To display confirmation dialogs to users

## Security

This Snap:
- Requires user confirmation for all transactions
- Never exposes private keys
- Displays transaction details before signing
- Uses secure communication with the Solaxy network

## Development

```bash
# Build the snap
yarn build

# Watch for changes
yarn start

# Run tests
yarn test

# Lint
yarn lint
```

## Resources

- [Solaxy Official Website](https://solaxy.io/)
- [Solaxy Wiki](https://wiki.solaxy.io/)
- [Solaxy Explorer](https://explorer.solaxy.io/)
- [Solaxy Bridge](https://bridge.solaxy.io/)
- [Testnet Faucet](https://faucet.solaxy.io/)
- [MetaMask Snaps Documentation](https://docs.metamask.io/snaps/)

## License

MIT-0 OR Apache-2.0
