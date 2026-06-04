import { Widget } from "./widget";
import { EventEmitter } from "./index";
import { AgeResult, Decision } from "./detect";

export type CameraReason = "denied" | "missing" | "busy" | "failed";

export declare class CameraError extends Error {
  reason: CameraReason;
  original: unknown;
  constructor(reason: CameraReason, original?: unknown);
}

export declare function runChallenge(
  widget: Widget,
  emitter: EventEmitter
): Promise<void>;

export declare function startCamera(
  video: HTMLVideoElement
): Promise<{ width: number; height: number }>;
export declare function stopCamera(): void;
export declare function isCameraActive(): boolean;
export declare function captureFrame(): HTMLCanvasElement | null;
export declare function getPermissionState(): Promise<
  "granted" | "denied" | "prompt" | "unknown"
>;

export declare function decide(samples: AgeResult[], minAge?: number): Decision;
