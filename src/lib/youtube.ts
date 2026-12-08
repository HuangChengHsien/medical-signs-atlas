export interface ParsedYouTubeUrl {
  youtubeId: string;
  startSeconds?: number;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Parse timestamps like "83", "83s", "1:23", "1m23s", "1h2m3s" into seconds.
 */
export function parseTimestampInput(raw?: string | number | null): number | undefined {
  if (raw === null || raw === undefined) return undefined;
  if (typeof raw === "number") {
    return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : undefined;
  }

  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return undefined;

  // Pure integer or integer + "s"
  if (/^\d+s?$/.test(trimmed)) {
    return parseInt(trimmed.replace("s", ""), 10);
  }

  // Colon format: mm:ss or hh:mm:ss
  if (/^\d+:\d{1,2}(:\d{1,2})?$/.test(trimmed)) {
    const parts = trimmed.split(":").map((p) => parseInt(p, 10));
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }
    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
  }

  // YouTube duration format: 1h2m3s, 2m10s, 45s
  const hmsMatch = trimmed.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  if (hmsMatch && (hmsMatch[1] || hmsMatch[2] || hmsMatch[3])) {
    const h = hmsMatch[1] ? parseInt(hmsMatch[1], 10) : 0;
    const m = hmsMatch[2] ? parseInt(hmsMatch[2], 10) : 0;
    const s = hmsMatch[3] ? parseInt(hmsMatch[3], 10) : 0;
    return h * 3600 + m * 60 + s;
  }

  return undefined;
}

/**
 * Extract a YouTube video ID and optional start timestamp from common URL formats or raw IDs.
 */
export function parseYouTubeUrl(input: string): ParsedYouTubeUrl | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return { youtubeId: trimmed };
  }

  let url: URL;
  try {
    url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  let youtubeId: string | null = null;

  if (host === "youtu.be") {
    youtubeId = url.pathname.split("/").filter(Boolean)[0] ?? null;
  } else if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    const pathParts = url.pathname.split("/").filter(Boolean);
    if (url.pathname === "/watch") {
      youtubeId = url.searchParams.get("v");
    } else if (
      pathParts[0] === "embed" ||
      pathParts[0] === "shorts" ||
      pathParts[0] === "live" ||
      pathParts[0] === "v"
    ) {
      youtubeId = pathParts[1] ?? null;
    }
  }

  if (!youtubeId || !YOUTUBE_ID_REGEX.test(youtubeId)) {
    return null;
  }

  const rawTime = url.searchParams.get("t") ?? url.searchParams.get("start");
  const startSeconds = parseTimestampInput(rawTime);

  return {
    youtubeId,
    ...(startSeconds !== undefined ? { startSeconds } : {}),
  };
}

export function formatSeconds(seconds?: number): string {
  if (seconds === undefined || !Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const sStr = String(s).padStart(2, "0");
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${sStr}`;
  }
  return `${m}:${sStr}`;
}

export function buildEmbedUrl(
  youtubeId: string,
  options?: { startSeconds?: number; endSeconds?: number; autoplay?: boolean }
): string {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
  });

  if (options?.startSeconds && options.startSeconds > 0) {
    params.set("start", String(Math.floor(options.startSeconds)));
  }
  if (options?.endSeconds && options.endSeconds > 0) {
    params.set("end", String(Math.floor(options.endSeconds)));
  }
  if (options?.autoplay) {
    params.set("autoplay", "1");
  }

  return `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`;
}

export function buildWatchUrl(youtubeId: string, startSeconds?: number): string {
  const base = `https://www.youtube.com/watch?v=${youtubeId}`;
  if (startSeconds && startSeconds > 0) {
    return `${base}&t=${Math.floor(startSeconds)}s`;
  }
  return base;
}

export function buildThumbnailUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

export function buildYouTubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
