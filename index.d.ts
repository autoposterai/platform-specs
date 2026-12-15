export interface MediaSpec {
  /** File extensions. */
  formats?: string[];
  /** Bytes. */
  maxSize?: number;
  minSize?: number;
  /** Seconds. */
  maxDuration?: number;
  minDuration?: number;
  /** Pixels. */
  minWidth?: number;
  maxWidth?: number;
  minHeight?: number;
  maxHeight?: number;
  minFps?: number;
  maxFps?: number;
  /** "width:height", e.g. "9:16". */
  aspectRatio?: string[];
}

export interface PlatformSpec {
  captionMaxLength: number | null;
  titleMaxLength?: number;
  maxFiles?: number;
  /** Set when text-only posts are rejected. */
  requiresMedia?: "any" | "video";
  image?: MediaSpec;
  gif?: MediaSpec;
  video?: MediaSpec;
  reel?: MediaSpec;
  story?: MediaSpec;
  short?: MediaSpec;
}

export type Platform =
  | "twitter" | "facebook" | "instagram" | "linkedin" | "tiktok" | "youtube" | "pinterest"
  | "threads" | "telegram" | "bluesky" | "mastodon" | "wordpress" | "discord" | "google_business";

export declare const platforms: Record<Platform, PlatformSpec>;
declare const specs: { updatedAt: string; platforms: Record<Platform, PlatformSpec> };
export default specs;
