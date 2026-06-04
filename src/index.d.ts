import { WidgetParams } from "./widget";
import { TokenPayload } from "./net";

export type OpenAgeEvent =
  | "verified"
  | "expired"
  | "error"
  | "opened"
  | "closed";

export interface OpenAge {
  render(
    container: string | HTMLElement,
    params?: WidgetParams
  ): string;

  open(params?: WidgetParams): string;

  bind(
    element: string | HTMLElement,
    params?: WidgetParams
  ): () => void;

  reset(widgetId: string): void;
  remove(widgetId: string): void;
  getToken(widgetId: string): string | null;
  execute(widgetId: string): void;

  challenge(params?: WidgetParams): Promise<string>;

  on(
    event: OpenAgeEvent,
    handler: (...args: any[]) => void
  ): void;

  off(
    event: OpenAgeEvent,
    handler: (...args: any[]) => void
  ): void;

  once(
    event: OpenAgeEvent,
    handler: (...args: any[]) => void
  ): void;

  verify(token: string): Promise<TokenPayload | null>;
  decode(token: string): TokenPayload | null;

  version: string;
}

declare const OpenAge: OpenAge;
export default OpenAge;

export declare function render(
  container: string | HTMLElement,
  params?: WidgetParams
): string;
export declare function open(params?: WidgetParams): string;
export declare function bind(
  element: string | HTMLElement,
  params?: WidgetParams
): () => void;
export declare function reset(widgetId: string): void;
export declare function remove(widgetId: string): void;
export declare function getToken(widgetId: string): string | null;
export declare function execute(widgetId: string): void;
export declare function challenge(params?: WidgetParams): Promise<string>;
export declare function on(
  event: OpenAgeEvent,
  handler: (...args: any[]) => void
): void;
export declare function off(
  event: OpenAgeEvent,
  handler: (...args: any[]) => void
): void;
export declare function once(
  event: OpenAgeEvent,
  handler: (...args: any[]) => void
): void;
export declare function verify(
  token: string
): Promise<TokenPayload | null>;
export declare function decode(token: string): TokenPayload | null;

export { VERSION as version } from "./constants";

export type { WidgetParams } from "./widget";
export type {
  TrackingResult,
  HeadPose,
  BoundingBox,
  LivenessSession,
  LivenessTask,
  AgeResult,
  Decision,
} from "./detect";
export type { Transport, TransportResult } from "./net";
export type { TokenPayload };

declare global {
  interface Window {
    openage?: {
      sitekey?: string;
      server?: string;
      mode?: "serverless" | "sitekey" | "custom";
      layout?: "widget" | "inline" | "embed" | "embedded";
      locale?: string;
      theme?: "light" | "dark" | "auto";
      render?: "explicit";
    };
    OpenAge: OpenAge;
  }
}
