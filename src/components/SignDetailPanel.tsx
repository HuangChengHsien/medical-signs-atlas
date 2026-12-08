"use client";

import React, { useState } from "react";
import { CATEGORY_MAP } from "@/data/signs";
import {
  buildEmbedUrl,
  buildThumbnailUrl,
  buildWatchUrl,
  buildYouTubeSearchUrl,
  formatSeconds,
} from "@/lib/youtube";
import type { SignEntry, VideoClip } from "@/types/signs";
import { AddVideoModal } from "./AddVideoModal";
import {
  ClockIcon,
  ExternalLinkIcon,
  PlayIcon,
  PlusIcon,
  RotateCcwIcon,
  SearchIcon,
  SparklesIcon,
  TrashIcon,
  VideoIcon,
} from "./Icons";
import { YouTubeSearchPanel } from "./YouTubeSearchPanel";

interface SignDetailPanelProps {
  sign: SignEntry;
  onSelectConditionSearch: (conditionName: string) => void;
  onAddVideo: (signId: string, clip: VideoClip) => void;
  onRemoveVideo: (signId: string, clipId: string) => void;
  onDeleteCustomSign?: (signId: string) => void;
}

export function SignDetailPanel({
  sign,
  onSelectConditionSearch,
  onAddVideo,
  onRemoveVideo,
  onDeleteCustomSign,
}: SignDetailPanelProps) {
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(
    sign.videos[0]?.id ?? null
  );
  const [replayNonce, setReplayNonce] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const [showAddVideoModal, setShowAddVideoModal] = useState(false);
  const [showYouTubeSearch, setShowYouTubeSearch] = useState(false);

  const activeVideo =
    sign.videos.find((v) => v.id === selectedVideoId) ?? sign.videos[0] ?? null;

  const handleSelectVideo = (clip: VideoClip) => {
    setSelectedVideoId(clip.id);
    setAutoplay(true);
    setReplayNonce((n) => n + 1);
  };

  const handleReplay = () => {
    setAutoplay(true);
    setReplayNonce((n) => n + 1);
  };

  const handleAddClip = (clip: VideoClip) => {
    onAddVideo(sign.id, clip);
    setSelectedVideoId(clip.id);
    setAutoplay(false);
    setReplayNonce((n) => n + 1);
  };

  return (
    <div className="space-y-5">
      {/* Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {sign.categories.map((catId) => {
                const cat = CATEGORY_MAP[catId];
                if (!cat) return null;
                return (
                  <span
                    key={catId}
                    className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700"
                  >
                    {cat.labelZh}
                  </span>
                );
              })}
              {sign.isCustom && (
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                  自訂徵象
                </span>
              )}
            </div>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900">
              {sign.name}
            </h2>
            <p className="mt-0.5 text-base font-medium text-slate-600">
              {sign.zhName}
            </p>
            {sign.aliases.length > 0 && (
              <p className="mt-1.5 text-xs text-slate-500">
                別名：{sign.aliases.join(" / ")}
              </p>
            )}
          </div>

          {sign.isCustom && onDeleteCustomSign && (
            <button
              type="button"
              onClick={() => onDeleteCustomSign(sign.id)}
              className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
            >
              <TrashIcon className="h-3.5 w-3.5" />
              刪除自訂徵象
            </button>
          )}
        </div>

        {/* Associated Conditions (Clickable for bidirectional search) */}
        <div className="mt-4 border-t border-slate-100 pt-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            關聯疾病與臨床狀態（點擊可反查相關徵象）
          </div>
          <div className="flex flex-wrap gap-2">
            {sign.conditions.map((cond) => (
              <button
                key={cond.name}
                type="button"
                onClick={() => onSelectConditionSearch(cond.name)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                title={`搜尋所有與 ${cond.name} 相關的徵象`}
              >
                <span>{cond.name}</span>
                {cond.zhName && (
                  <span className="text-slate-500">({cond.zhName})</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Section */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <VideoIcon className="h-4 w-4 text-teal-600" />
            <h3 className="text-base font-semibold text-slate-900">
              YouTube 臨床影像示範
            </h3>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              {sign.videos.length} 支影片
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowYouTubeSearch((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                showYouTubeSearch
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <SearchIcon className="h-3.5 w-3.5" />
              搜尋 YouTube 影片
            </button>
            <button
              type="button"
              onClick={() => setShowAddVideoModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-medium text-white shadow-xs hover:bg-teal-700"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              貼上連結新增
            </button>
          </div>
        </div>

        {showYouTubeSearch && (
          <div className="mb-4">
            <YouTubeSearchPanel
              key={sign.id}
              sign={sign}
              onAddVideo={handleAddClip}
              onOpenManualAdd={() => setShowAddVideoModal(true)}
              onClose={() => setShowYouTubeSearch(false)}
            />
          </div>
        )}

        {activeVideo ? (
          <div className="space-y-4">
            {/* Embedded Iframe */}
            <div className="overflow-hidden rounded-xl bg-slate-950 shadow-inner">
              <div className="aspect-video w-full">
                <iframe
                  key={`${activeVideo.id}-${replayNonce}`}
                  src={buildEmbedUrl(activeVideo.youtubeId, {
                    startSeconds: activeVideo.startSeconds,
                    endSeconds: activeVideo.endSeconds,
                    autoplay,
                  })}
                  title={activeVideo.title}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Active Video Controls & Metadata */}
            <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl bg-slate-50 p-3.5">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {activeVideo.title}
                  </p>
                  {activeVideo.channel && (
                    <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {activeVideo.channel}
                    </span>
                  )}
                  {activeVideo.startSeconds !== undefined &&
                    activeVideo.startSeconds > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800">
                        <ClockIcon className="h-3 w-3" />
                        從 {formatSeconds(activeVideo.startSeconds)} 開始
                        {activeVideo.endSeconds
                          ? ` – ${formatSeconds(activeVideo.endSeconds)}`
                          : ""}
                      </span>
                    )}
                </div>
                {activeVideo.note && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {activeVideo.note}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcwIcon className="h-3.5 w-3.5" />
                  重播片段
                </button>
                <a
                  href={buildWatchUrl(
                    activeVideo.youtubeId,
                    activeVideo.startSeconds
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                >
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                  YouTube 開啟
                </a>
              </div>
            </div>

            {/* Video Clips Switcher List */}
            {sign.videos.length > 0 && (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {sign.videos.map((clip) => {
                  const isActive = clip.id === activeVideo.id;
                  return (
                    <div
                      key={clip.id}
                      className={`group flex items-center gap-3 rounded-xl border p-2.5 transition ${
                        isActive
                          ? "border-teal-500 bg-teal-50/60 ring-1 ring-teal-500/20"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectVideo(clip)}
                        className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-900"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={buildThumbnailUrl(clip.youtubeId)}
                          alt={clip.title}
                          className="h-full w-full object-cover opacity-90 transition group-hover:scale-105"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25 text-white">
                          <PlayIcon className="h-5 w-5" />
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectVideo(clip)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="truncate text-xs font-semibold text-slate-900">
                          {clip.title}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
                          <ClockIcon className="h-3 w-3" />
                          <span>
                            {formatSeconds(clip.startSeconds ?? 0)}
                            {clip.endSeconds
                              ? ` – ${formatSeconds(clip.endSeconds)}`
                              : ""}
                          </span>
                          {clip.isCustom && (
                            <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
                              自訂
                            </span>
                          )}
                        </div>
                      </button>

                      {clip.isCustom && (
                        <button
                          type="button"
                          onClick={() => onRemoveVideo(sign.id, clip.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          title="移除此自訂影片"
                          aria-label="移除此自訂影片"
                        >
                          <TrashIcon className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center">
            <VideoIcon className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm font-medium text-slate-800">
              此徵象尚未收錄內建影片片段
            </p>
            <p className="mt-1 text-xs text-slate-500">
              為避免失效連結，您可以透過下方按鈕搜尋 YouTube 公開教學影片，或直接貼上精選網址與時間戳。
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <a
                href={buildYouTubeSearchUrl(sign.youtubeSearchQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-rose-700"
              >
                <ExternalLinkIcon className="h-3.5 w-3.5" />
                在 YouTube 搜尋「{sign.name}」
              </a>
              <button
                type="button"
                onClick={() => setShowAddVideoModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-teal-700"
              >
                <PlusIcon className="h-3.5 w-3.5" />
                貼上 YouTube 連結加入
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Clinical Details */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            檢查與誘發方式（Elicitation）
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {sign.elicitation}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            陽性表現（Positive Finding）
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {sign.positiveFinding}
          </p>
        </div>
      </div>

      {/* Clinical Pearl */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
        <div className="flex items-center gap-2 text-amber-900">
          <SparklesIcon className="h-4 w-4 text-amber-600" />
          <h3 className="text-sm font-semibold">臨床要點與鑑別（Clinical Pearl）</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-amber-950/90">
          {sign.clinicalPearl}
        </p>
      </div>

      {showAddVideoModal && (
        <AddVideoModal
          sign={sign}
          onClose={() => setShowAddVideoModal(false)}
          onAdd={handleAddClip}
        />
      )}
    </div>
  );
}
