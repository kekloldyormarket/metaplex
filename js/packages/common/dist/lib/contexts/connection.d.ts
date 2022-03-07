/// <reference types="node" />
import { ENV as ChainId, TokenInfo } from '@solana/spl-token-registry';
import { Blockhash, Commitment, ConfirmOptions, Connection, FeeCalculator, Keypair, RpcResponseAndContext, SimulatedTransactionResponse, Transaction, TransactionError, TransactionInstruction, TransactionSignature } from '@solana/web3.js';
import { ReactNode } from 'react';
import { WalletSigner } from './wallet';
export interface BlockhashAndFeeCalculator {
    blockhash: Blockhash;
    feeCalculator: FeeCalculator;
}
export declare type ENV = 'mainnet-beta (Triton)' | 'mainnet-beta (Serum)' | 'devnet' | 'localnet' | 'lending';
export declare const ENDPOINTS: {
    name: ENV;
    endpoint: string;
    ChainId: ChainId;
}[];
export declare function ConnectionProvider({ children, }: {
    children: ReactNode;
}): JSX.Element;
export declare function useConnection(): Connection;
export declare function useConnectionConfig(): {
    endpoint: string;
    setEndpoint: (val: string) => void;
    env: ENV;
    tokens: TokenInfo[];
    tokenMap: Map<string, TokenInfo>;
};
export declare const getErrorForTransaction: (connection: Connection, txid: string) => Promise<string[]>;
export declare enum SequenceType {
    Sequential = 0,
    Parallel = 1,
    StopOnFailure = 2
}
export declare function sendTransactionsWithManualRetry(connection: Connection, wallet: WalletSigner, instructions: TransactionInstruction[][], signers: Keypair[][]): Promise<void>;
export declare const sendTransactions: (connection: Connection, wallet: WalletSigner, instructionSet: TransactionInstruction[][], signersSet: Keypair[][], sequenceType?: SequenceType, commitment?: Commitment, successCallback?: (txid: string, ind: number) => void, failCallback?: (err: SendAndConfirmError, ind: number) => boolean, block?: BlockhashAndFeeCalculator | undefined) => Promise<number>;
export declare const sendTransaction: (connection: Connection, wallet: WalletSigner, instructions: TransactionInstruction[], signers: Keypair[], awaitConfirmation?: boolean, commitment?: Commitment, includesFeePayer?: boolean, block?: BlockhashAndFeeCalculator | undefined) => Promise<{
    txid: string;
    slot: number;
}>;
export declare const sendTransactionWithRetry: (connection: Connection, wallet: WalletSigner, instructions: TransactionInstruction[], signers: Keypair[], commitment?: Commitment, includesFeePayer?: boolean, block?: BlockhashAndFeeCalculator | undefined, beforeSend?: (() => void) | undefined) => Promise<SendSignedTransactionResult>;
export declare const getUnixTs: () => number;
export declare type SendAndConfirmError = {
    type: 'tx-error';
    inner: TransactionError;
    txid: TransactionSignature;
} | {
    type: 'timeout';
    inner: unknown;
    txid?: TransactionSignature;
} | {
    type: 'misc-error';
    inner: unknown;
    txid?: TransactionSignature;
};
/** Mirror of web3.js's `sendAndConfirmRawTransaction`, but with better errors. */
export declare function sendAndConfirmRawTransactionEx(connection: Connection, rawTransaction: Buffer, options?: ConfirmOptions): Promise<{
    ok: TransactionSignature;
    err?: undefined;
} | {
    ok?: undefined;
    err: SendAndConfirmError;
}>;
export declare type SendSignedTransactionResult = {
    txid: string;
    slot: number;
    err?: undefined;
} | {
    txid?: undefined;
    err: SendAndConfirmError;
};
export declare function sendSignedTransaction({ signedTransaction, connection, }: {
    signedTransaction: Transaction;
    connection: Connection;
}): Promise<SendSignedTransactionResult>;
export declare function simulateTransaction(connection: Connection, transaction: Transaction, commitment: Commitment): Promise<RpcResponseAndContext<SimulatedTransactionResponse>>;
//# sourceMappingURL=connection.d.ts.map