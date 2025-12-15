/**
 * Request parameters for Solaxy network operations.
 */
export type SolaxyBaseParams = {
  /**
   * The network to use (mainnet, testnet, devnet).
   */
  network?: 'mainnet' | 'testnet' | 'devnet';
};

/**
 * Parameters for signing a Solaxy transaction.
 */
export type SignTransactionParams = SolaxyBaseParams & {
  /**
   * The transaction data to sign as a base64 encoded string.
   */
  transaction: string;

  /**
   * The sender's address.
   */
  from: string;
};

/**
 * Parameters for getting token balance.
 */
export type GetBalanceParams = SolaxyBaseParams & {
  /**
   * The address to check balance for.
   */
  address: string;

  /**
   * Optional token mint address. If not provided, returns SOL/SOLX balance.
   */
  tokenMint?: string;
};

/**
 * Parameters for transferring tokens.
 */
export type TransferParams = SolaxyBaseParams & {
  /**
   * The recipient's address.
   */
  to: string;

  /**
   * The amount to transfer (in lamports or token smallest unit).
   */
  amount: string;

  /**
   * Optional token mint address. If not provided, transfers SOL/SOLX.
   */
  tokenMint?: string;
};

/**
 * Network configuration for Solaxy.
 */
export type NetworkConfig = {
  name: string;
  rpcUrl: string;
  chainId: string;
  explorerUrl: string;
  bridgeUrl: string;
  faucetUrl?: string;
};
