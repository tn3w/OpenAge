export interface HeadPose {
  yaw: number;
  pitch: number;
  roll: number;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
  area: number;
}

export interface TrackingResult {
  faceCount: number;
  timestampMs: number;
  landmarks?: Array<{ x: number; y: number; z: number }>;
  blendshapes?: Record<string, number>;
  headPose?: HeadPose;
  boundingBox?: BoundingBox;
}

export interface AgeResult {
  age: number;
  gender: string;
  score: number;
}

export interface Decision {
  outcome: "pass" | "retry" | "fail";
  estimatedAge: number | null;
  reason: string;
}

export interface LivenessTask {
  id: string;
  instruction: string;
  check: (history: unknown[]) => boolean;
}

export interface LivenessSession {
  tasks: LivenessTask[];
  currentIndex: number;
  history: unknown[];
  taskStartTime: number;
  completedTasks: number;
  requiredPasses: number;
  failed: boolean;
  failReason: string | null;
}

export declare function loadVision(): Promise<unknown>;
export declare function loadModel(): Promise<Uint8Array>;
export declare function initTracker(modelBuffer: ArrayBuffer | Uint8Array): Promise<void>;
export declare function track(
  video: HTMLVideoElement,
  timestampMs: number
): TrackingResult | null;
export declare function destroyTracker(): void;
export declare function isTrackerReady(): boolean;

export declare function startPositioning(
  video: HTMLVideoElement,
  callbacks: { onStatus?: (text: string) => void; onReady?: () => void },
  tracker?: (video: HTMLVideoElement, timestampMs: number) => TrackingResult | null
): { cancel: () => void };

export declare function pickTasks(count?: number): LivenessTask[];
export declare function createSession(tasks?: LivenessTask[]): LivenessSession;
export declare function processFrame(
  session: LivenessSession,
  tracking: TrackingResult | null
): void;
export declare function isComplete(session: LivenessSession): boolean;
export declare function isPassed(session: LivenessSession): boolean;
export declare function currentInstruction(session: LivenessSession): string | null;
export declare function currentTaskId(session: LivenessSession): string | null;
export declare function progress(session: LivenessSession): number;
export declare function isSuspicious(history: unknown[]): boolean;

export declare function initAgeEstimator(): Promise<void>;
export declare function estimateAge(canvas: HTMLCanvasElement): Promise<AgeResult | null>;
export declare function estimateAgeBurst(frames: HTMLCanvasElement[]): Promise<AgeResult[]>;
export declare function isInitialized(): boolean;

export declare function decide(samples: AgeResult[], minAge?: number): Decision;
