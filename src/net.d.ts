export interface VerifyResult {
  success: boolean;
  token: string | null;
}

export type TransportResult = VerifyResult;

export interface TokenPayload {
  estimatedAge?: number;
  livenessOk?: boolean;
  mode?: string;
  iat?: number;
  exp?: number;
  [key: string]: unknown;
}

export interface Transport {
  createSession?(): Promise<Record<string, unknown>>;
  openChannel?(): void;
  receive?(): Promise<unknown>;
  send?(data: unknown): Promise<void>;
  sendAndReceive?(data: unknown): Promise<unknown>;
  verify(payload: Record<string, unknown>): Promise<VerifyResult>;
  getSession?(): Record<string, unknown> | null;
  close(): void;
}

export declare function createToken(payload: Record<string, unknown>): Promise<string>;
export declare function verifyToken(token: string): Promise<Record<string, unknown> | null>;
export declare function decodeToken(token: string): Record<string, unknown> | null;
export declare function toBase64(bytes: Uint8Array): string;

export declare function createTransport(
  mode: "serverless" | "sitekey" | "custom",
  options?: Record<string, unknown>
): Transport;

export declare function initVM(session: Record<string, unknown>): Promise<void>;
export declare function decryptModel(
  session: Record<string, unknown>,
  modelId: string
): Promise<ArrayBuffer>;
export declare function setFaceData(data: unknown): void;
export declare function setChallengeParams(params: unknown): void;
export declare function registerBridge(handlers: Record<string, () => string>): void;
export declare function unregisterBridge(): void;
export declare function executeChallenge(): Uint8Array;
export declare function destroyVM(): void;
export declare function isVMLoaded(): boolean;
export declare function ensureModels(
  session: Record<string, unknown>,
  onProgress?: (value: number) => void
): Promise<void>;
export declare function getMediaPipeModelBuffer(
  session: Record<string, unknown>
): Promise<ArrayBuffer>;
export declare function clearModelCache(): void;
