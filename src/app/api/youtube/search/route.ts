import { NextRequest, NextResponse } from "next/server";
import { buildYouTubeSearchUrl } from "@/lib/youtube";
import type { YouTubeSearchResult } from "@/types/signs";

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

interface YouTubeApiItem {
  id?: { videoId?: string };
  snippet?: {
    title?: string;
    channelTitle?: string;
    publishedAt?: string;
    description?: string;
    thumbnails?: {
      high?: { url?: string };
      medium?: { url?: string };
      default?: { url?: string };
    };
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim();
  const maxResultsParam = Number(searchParams.get("maxResults") ?? "6");
  const maxResults = Math.min(Math.max(Number.isFinite(maxResultsParam) ? maxResultsParam : 6, 1), 12);

  if (!query) {
    return NextResponse.json(
      { error: "請提供搜尋關鍵字 (q)" },
      { status: 400 }
    );
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  const fallbackSearchUrl = buildYouTubeSearchUrl(query);

  if (!apiKey) {
    return NextResponse.json({
      configured: false,
      items: [] as YouTubeSearchResult[],
      fallbackSearchUrl,
      message:
        "尚未設定 YOUTUBE_API_KEY。您仍可直接點擊前往 YouTube 搜尋，並貼上影片網址加入此徵象。",
    });
  }

  try {
    const endpoint = new URL("https://www.googleapis.com/youtube/v3/search");
    endpoint.searchParams.set("part", "snippet");
    endpoint.searchParams.set("type", "video");
    endpoint.searchParams.set("videoEmbeddable", "true");
    endpoint.searchParams.set("maxResults", String(maxResults));
    endpoint.searchParams.set("q", query);
    endpoint.searchParams.set("key", apiKey);

    const res = await fetch(endpoint.toString(), {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      const errorText = await res.text();
      return NextResponse.json(
        {
          configured: true,
          items: [] as YouTubeSearchResult[],
          fallbackSearchUrl,
          error: `YouTube API 回應錯誤 (${res.status})`,
          details: errorText.slice(0, 300),
        },
        { status: 502 }
      );
    }

    const data = (await res.json()) as { items?: YouTubeApiItem[] };
    const items: YouTubeSearchResult[] = (data.items ?? [])
      .filter((item) => Boolean(item.id?.videoId))
      .map((item) => {
        const snippet = item.snippet ?? {};
        const thumbs = snippet.thumbnails ?? {};
        return {
          youtubeId: item.id!.videoId!,
          title: decodeHtmlEntities(snippet.title ?? "Untitled Video"),
          channelTitle: decodeHtmlEntities(snippet.channelTitle ?? ""),
          publishedAt: snippet.publishedAt ?? "",
          description: decodeHtmlEntities(snippet.description ?? ""),
          thumbnailUrl:
            thumbs.high?.url ??
            thumbs.medium?.url ??
            thumbs.default?.url ??
            `https://i.ytimg.com/vi/${item.id!.videoId!}/hqdefault.jpg`,
        };
      });

    return NextResponse.json({
      configured: true,
      items,
      fallbackSearchUrl,
    });
  } catch (err) {
    return NextResponse.json(
      {
        configured: true,
        items: [] as YouTubeSearchResult[],
        fallbackSearchUrl,
        error: err instanceof Error ? err.message : "無法連線至 YouTube API",
      },
      { status: 500 }
    );
  }
}
