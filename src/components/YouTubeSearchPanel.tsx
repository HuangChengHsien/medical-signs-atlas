"use client";

import React, { useEffect, useState } from "react";
import { buildWatchUrl, buildYouTubeSearchUrl } from "@/lib/youtube";
import type { SignEntry, VideoClip, YouTubeSearchResult } from "@/types/signs";
import { ExternalLinkIcon, PlusIcon, SearchIcon, XIcon } from "./Icons";

interface YouTubeSearchPanelProps {
  sign: SignEntry;
  onAddVideo: (clip: VideoClip) => void;
  onOpenManualAdd: () => void;
  onClose: () => void;
}

interface SearchApiResponse {
  configured: boolean;
  items: YouTubeSearchResult[];
  fallbackSearchUrl: string;
  message?: string;
  error?: string;
}

export function YouTubeSearchPanel({
  sign,
  onAddVideo,
  onOpenManualAdd,
  onClose,
}: YouTubeSearchPanelProps) {
  const [query, setQuery] = useState(sign.youtubeSearchQuery);
  const [loading, setLoading] = useState(true);
  const [response, setResponse] = useState<SearchApiResponse | null>(null);
  const [addedIds, setAddedIds] = useState<Set<string>>(
    () => new Set(sign.videos.map((v) => v.youtubeId))
  );

  const runSearch = async (searchText: string) => {
    const trimmed = searchText.trim();
    if (!trimmed) return;
    setLoading(true);
    try {
      const res = await fetch(
        `/api/youtube/search?q=${encodeURIComponent(trimmed)}&maxResults=6`
      );
      const data = (await res.json()) as SearchApiResponse;
      setResponse(data);
    } catch {
      setResponse({
        configured: false,
        items: [],
        fallbackSearchUrl: buildYouTubeSearchUrl(trimmed),
        error: "搜尋請求失敗，請改用直接開啟 YouTube 搜尋。",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const trimmed = sign.youtubeSearchQuery.trim();
    if (!trimmed) return;

    fetch(`/api/youtube/search?q=${encodeURIComponent(trimmed)}&maxResults=6`)
      .then((res) => res.json() as Promise<SearchApiResponse>)
      .then((data) => {
        if (!cancelled) {
          setResponse(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResponse({
            configured: false,
            items: [],
            fallbackSearchUrl: buildYouTubeSearchUrl(trimmed),
            error: "搜尋請求失敗，請改用直接開啟 YouTube 搜尋。",
          });
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [sign.youtubeSearchQuery]);

  const handleQuickAdd = (item: YouTubeSearchResult) => {
    onAddVideo({
      id: `yt-${item.youtubeId}`,
      youtubeId: item.youtubeId,
      title: item.title,
      channel: item.channelTitle,
      startSeconds: 0,
      isCustom: true,
    });
    setAddedIds((prev) => new Set(prev).add(item.youtubeId));
  };

  return (
    <div className="rounded-2xl border border-paper-border bg-paper p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            探索 YouTube 公開影片
          </h3>
          <p className="text-xs text-slate-500">
            可透過 YouTube API 即時搜尋，或直接開啟 YouTube 挑選後貼上連結
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600"
          aria-label="收合搜尋面板"
        >
          <XIcon className="h-4 w-4" />
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runSearch(query);
        }}
        className="flex gap-2"
      >
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
            placeholder="輸入 YouTube 搜尋關鍵字..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-moss px-4 py-2 text-sm font-medium text-paper hover:bg-ink disabled:opacity-50"
        >
          {loading ? "搜尋中..." : "搜尋"}
        </button>
      </form>

      {response && !response.configured && (
        <div className="mt-3 rounded-xl border border-terracotta/40 bg-terracotta-tint p-3.5 text-xs text-ink">
          <p className="font-medium text-terracotta-deep">尚未設定 YOUTUBE_API_KEY（可選用功能）</p>
          <p className="mt-1 leading-relaxed text-ink-muted">
            如需在站內直接列出 YouTube 搜尋結果，可在專案根目錄建立{" "}
            <code className="rounded bg-paper-subtle px-1 py-0.5">.env.local</code>{" "}
            並填入 <code className="rounded bg-paper-subtle px-1 py-0.5">YOUTUBE_API_KEY</code>
            。目前你也可以直接前往 YouTube 搜尋，找到合適影片後貼上網址加入：
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={response.fallbackSearchUrl || buildYouTubeSearchUrl(query)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-3 py-1.5 font-medium text-white hover:bg-crimson-hover"
            >
              <ExternalLinkIcon className="h-3.5 w-3.5" />
              在 YouTube 搜尋「{query}」
            </a>
            <button
              type="button"
              onClick={onOpenManualAdd}
              className="inline-flex items-center gap-1.5 rounded-lg border border-paper-border bg-white px-3 py-1.5 font-medium text-ink hover:bg-paper-subtle"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              貼上 YouTube 連結加入
            </button>
          </div>
        </div>
      )}

      {response?.error && (
        <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
          {response.error}
        </div>
      )}

      {response?.configured && response.items.length > 0 && (
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {response.items.map((item) => {
            const alreadyAdded = addedIds.has(item.youtubeId);
            return (
              <div
                key={item.youtubeId}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="flex gap-2.5 p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="h-16 w-24 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-medium text-slate-900">
                      {item.title}
                    </p>
                    <p className="mt-1 truncate text-[11px] text-slate-500">
                      {item.channelTitle}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-2.5 py-2">
                  <a
                    href={buildWatchUrl(item.youtubeId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900"
                  >
                    <ExternalLinkIcon className="h-3 w-3" />
                    YouTube 預覽
                  </a>
                  <button
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => handleQuickAdd(item)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                      alreadyAdded
                        ? "bg-pediatrics-tint text-pediatrics"
                        : "bg-pediatrics text-white hover:bg-pediatrics-hover"
                    }`}
                  >
                    {alreadyAdded ? "已加入" : "加入此 Sign"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
