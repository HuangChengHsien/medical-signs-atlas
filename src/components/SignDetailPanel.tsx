"use client";

import React, { useState } from "react";
import { getLookAlikeRelations } from "@/data/lookAlikePairs";
import { CATEGORY_MAP } from "@/data/signs";
import {
  buildEmbedUrl,
  buildThumbnailUrl,
  buildWatchUrl,
  buildYouTubeSearchUrl,
  formatSeconds,
} from "@/lib/youtube";
import type { SignEntry, VideoClip } from "@/types/signs";
import {
  ChevronRightIcon,
  ClockIcon,
  ExternalLinkIcon,
  PlayIcon,
  RotateCcwIcon,
  SparklesIcon,
  VideoIcon,
} from "./Icons";

interface SignDetailPanelProps {
  sign: SignEntry;
  allSigns: SignEntry[];
  onSelectConditionSearch: (conditionName: string) => void;
  onSelectSign: (signId: string) => void;
}

export function SignDetailPanel({
  sign,
  allSigns,
  onSelectConditionSearch,
  onSelectSign,
}: SignDetailPanelProps) {
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(
    sign.videos[0]?.id ?? null
  );
  const [replayNonce, setReplayNonce] = useState(0);
  const [autoplay, setAutoplay] = useState(false);

  const activeVideo =
    sign.videos.find((v) => v.id === selectedVideoId) ?? sign.videos[0] ?? null;

  const lookAlikes = getLookAlikeRelations(sign.id)
    .map((rel) => {
      const target = allSigns.find((s) => s.id === rel.targetSignId);
      return target ? { target, comparisonNote: rel.comparisonNote } : null;
    })
    .filter(
      (item): item is { target: SignEntry; comparisonNote: string } =>
        item !== null
    );

  const handleSelectVideo = (clip: VideoClip) => {
    setSelectedVideoId(clip.id);
    setAutoplay(true);
    setReplayNonce((n) => n + 1);
  };

  const handleReplay = () => {
    setAutoplay(true);
    setReplayNonce((n) => n + 1);
  };

  return (
    <div className="space-y-4 lg:space-y-5">
      {/* Header Card */}
      <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs lg:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 lg:gap-2">
              {sign.categories.map((catId) => {
                const cat = CATEGORY_MAP[catId];
                if (!cat) return null;
                return (
                  <span
                    key={catId}
                    className="rounded-full bg-pediatrics-tint px-2.5 py-0.5 text-xs font-medium text-pediatrics"
                  >
                    {cat.labelZh}
                  </span>
                );
              })}
              {sign.isCustom && (
                <span className="rounded-full bg-terracotta-tint px-2.5 py-0.5 text-xs font-medium text-terracotta-deep">
                  自訂徵象
                </span>
              )}
            </div>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-ink lg:mt-2.5 lg:text-2xl">
              {sign.name}
            </h2>
            <p className="mt-0.5 text-sm font-medium text-ink-muted lg:text-base">
              {sign.zhName}
            </p>
            {sign.aliases.length > 0 && (
              <p className="mt-1 text-xs text-ink-muted lg:mt-1.5">
                別名：{sign.aliases.join(" / ")}
              </p>
            )}
          </div>
        </div>

        {/* Associated Conditions (Desktop: inside header card) */}
        <div className="mt-4 hidden border-t border-paper-border/70 pt-4 lg:block">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            關聯疾病與臨床狀態（點擊可反查相關徵象）
          </div>
          <div className="flex flex-wrap gap-2">
            {sign.conditions.map((cond) => (
              <button
                key={cond.name}
                type="button"
                onClick={() => onSelectConditionSearch(cond.name)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition hover:border-pediatrics-border hover:bg-pediatrics-tint hover:text-pediatrics"
                title={`搜尋所有與 ${cond.name} 相關的徵象`}
              >
                <span>{cond.name}</span>
                {cond.zhName && (
                  <span className="text-ink-muted">({cond.zhName})</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Section */}
      <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs lg:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 lg:mb-4">
          <div className="flex items-center gap-2">
            <VideoIcon className="h-4 w-4 text-pediatrics" />
            <h3 className="text-base font-semibold text-ink">
              YouTube 臨床影像示範
            </h3>
            <span className="rounded-full bg-paper-subtle px-2 py-0.5 text-xs font-medium tabular-nums text-ink-muted">
              {sign.videos.length} 支影片
            </span>
          </div>
        </div>

        {activeVideo ? (
          <div className="space-y-4">
            {/* Embedded Iframe */}
            <div className="overflow-hidden rounded-xl bg-moss shadow-inner">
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
            <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl bg-paper p-3.5">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-ink">
                    {activeVideo.title}
                  </p>
                  {activeVideo.channel && (
                    <span className="rounded-md bg-paper-subtle px-2 py-0.5 text-[11px] font-medium text-ink-muted">
                      {activeVideo.channel}
                    </span>
                  )}
                  {activeVideo.startSeconds !== undefined &&
                    activeVideo.startSeconds > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-pediatrics-tint px-2 py-0.5 text-xs font-medium tabular-nums text-pediatrics">
                        <ClockIcon className="h-3 w-3" />
                        從 {formatSeconds(activeVideo.startSeconds)} 開始
                        {activeVideo.endSeconds
                          ? ` – ${formatSeconds(activeVideo.endSeconds)}`
                          : ""}
                      </span>
                    )}
                </div>
                {activeVideo.note && (
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {activeVideo.note}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1 rounded-lg border border-paper-border bg-white px-2.5 py-1.5 text-xs font-medium text-ink hover:bg-paper-subtle"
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
                  className="inline-flex items-center gap-1 rounded-lg border border-paper-border bg-white px-2.5 py-1.5 text-xs font-medium text-ink hover:border-crimson/30 hover:bg-crimson/5 hover:text-crimson"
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
                          ? "border-pediatrics bg-pediatrics-tint/60 ring-1 ring-pediatrics/20"
                          : "border-paper-border bg-white hover:border-pediatrics-border"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectVideo(clip)}
                        className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-moss"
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
                        <div className="truncate text-xs font-semibold text-ink">
                          {clip.title}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] tabular-nums text-ink-muted">
                          <ClockIcon className="h-3 w-3" />
                          <span>
                            {formatSeconds(clip.startSeconds ?? 0)}
                            {clip.endSeconds
                              ? ` – ${formatSeconds(clip.endSeconds)}`
                              : ""}
                          </span>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-paper-border bg-paper px-6 py-10 text-center">
            <VideoIcon className="mx-auto h-8 w-8 text-ink-muted" />
            <p className="mt-3 text-sm font-medium text-ink">
              此徵象目前僅提供文字說明
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              尚未收錄示範影片，你也可以直接前往 YouTube 搜尋相關公開教學影像。
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <a
                href={buildYouTubeSearchUrl(sign.youtubeSearchQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-crimson px-3.5 py-2 text-xs font-medium text-white hover:bg-crimson-hover"
              >
                <ExternalLinkIcon className="h-3.5 w-3.5" />
                在 YouTube 搜尋「{sign.name}」
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Associated Conditions (Mobile: below video player so video appears immediately) */}
      <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs lg:hidden">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          關聯疾病與臨床狀態（點擊可反查相關徵象）
        </div>
        <div className="flex flex-wrap gap-2">
          {sign.conditions.map((cond) => (
            <button
              key={cond.name}
              type="button"
              onClick={() => onSelectConditionSearch(cond.name)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition hover:border-pediatrics-border hover:bg-pediatrics-tint hover:text-pediatrics"
              title={`搜尋所有與 ${cond.name} 相關的徵象`}
            >
              <span>{cond.name}</span>
              {cond.zhName && (
                <span className="text-ink-muted">({cond.zhName})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Clinical Details */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-paper-border bg-white p-5 shadow-xs">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            檢查與誘發方式（Elicitation）
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            {sign.elicitation}
          </p>
        </div>

        <div className="rounded-2xl border border-paper-border bg-white p-5 shadow-xs">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            陽性表現（Positive Finding）
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            {sign.positiveFinding}
          </p>
        </div>
      </div>

      {/* Clinical Pearl */}
      <div className="rounded-2xl border border-terracotta/40 bg-terracotta-tint p-5">
        <div className="flex items-center gap-2 text-terracotta-deep">
          <SparklesIcon className="h-4 w-4 text-terracotta" />
          <h3 className="text-sm font-semibold">臨床要點與鑑別（Clinical Pearl）</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink">
          {sign.clinicalPearl}
        </p>
      </div>

      {/* External image figures via official platform embed (not re-hosted) */}
      {sign.externalFigures && sign.externalFigures.length > 0 && (
        <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs lg:p-5">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            影像圖例（外部嵌入）
          </h3>
          <div className="flex flex-wrap gap-4">
            {sign.externalFigures.map((fig) => {
              const postUrl = `https://www.instagram.com/p/${fig.postId}/`;
              return (
                <figure key={fig.id} className="w-full max-w-[420px]">
                  <div className="overflow-hidden rounded-xl border border-paper-border bg-paper">
                    <iframe
                      src={`${postUrl}embed/`}
                      title={fig.caption}
                      loading="lazy"
                      className="h-[680px] w-full border-0"
                      scrolling="no"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {fig.caption}
                    <a
                      href={postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 inline-flex items-center gap-1 font-medium text-pediatrics hover:underline"
                    >
                      來源：@{fig.author}
                      <ExternalLinkIcon className="h-3 w-3" />
                    </a>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      )}

      {/* Authoritative Official Resources (ILAE / Neurology / AASM / PubMed) */}
      <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs lg:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            權威醫學影音與文獻外連（醫師進階查閱）
          </h3>
          <span className="text-[11px] text-ink-muted">
            ILAE · Neurology® · AASM · PubMed
          </span>
        </div>

        {sign.officialReferences && sign.officialReferences.length > 0 && (
          <div className="mb-3 space-y-2">
            {sign.officialReferences.map((ref) => {
              const badgeClass =
                ref.source === "ILAE"
                  ? "bg-pediatrics text-white"
                  : ref.source === "AASM"
                  ? "bg-moss text-paper"
                  : "bg-terracotta text-white";
              return (
                <a
                  key={`${ref.source}-${ref.url}`}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-paper-border bg-paper/60 p-3 transition hover:border-pediatrics-border hover:bg-white hover:shadow-xs"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wide ${badgeClass}`}
                      >
                        {ref.source}
                      </span>
                      <span className="text-xs font-semibold text-ink group-hover:text-pediatrics sm:text-sm">
                        {ref.label}
                      </span>
                    </div>
                    {ref.note && (
                      <p className="mt-1 text-xs text-ink-muted">{ref.note}</p>
                    )}
                  </div>
                  <ExternalLinkIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/60 group-hover:text-pediatrics" />
                </a>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <a
            href={`https://www.neurology.org/action/doSearch?AllField=${encodeURIComponent(
              `${sign.name} Teaching Video NeuroImages`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition hover:border-pediatrics-border hover:bg-pediatrics-tint hover:text-pediatrics"
          >
            <ExternalLinkIcon className="h-3.5 w-3.5" />
            Neurology® Teaching Video 檢索
          </a>
          <a
            href={`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(
              sign.name
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition hover:border-pediatrics-border hover:bg-pediatrics-tint hover:text-pediatrics"
          >
            <ExternalLinkIcon className="h-3.5 w-3.5" />
            PubMed 文獻檢索
          </a>
          {(!sign.officialReferences ||
            !sign.officialReferences.some((r) => r.source === "ILAE")) && (
            <a
              href="https://www.epilepsydiagnosis.org/epilepsy-imitators"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition hover:border-pediatrics-border hover:bg-pediatrics-tint hover:text-pediatrics"
            >
              <ExternalLinkIcon className="h-3.5 w-3.5" />
              ILAE EpilepsyDiagnosis.org
            </a>
          )}
        </div>
      </div>

      {/* Look-alike / Differential Comparisons */}
      {lookAlikes.length > 0 && (
        <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs lg:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              易混淆與臨床對照徵象（點擊切換比較）
            </h3>
            <span className="rounded-full bg-paper-subtle px-2 py-0.5 text-[11px] tabular-nums text-ink-muted">
              {lookAlikes.length} 筆對照
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {lookAlikes.map(({ target, comparisonNote }) => (
              <button
                key={target.id}
                type="button"
                onClick={() => onSelectSign(target.id)}
                className="group rounded-xl border border-paper-border bg-paper/60 p-3.5 text-left transition hover:border-pediatrics-border hover:bg-white hover:shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-ink group-hover:text-pediatrics">
                      {target.name}
                    </div>
                    <div className="truncate text-xs text-ink-muted">
                      {target.zhName}
                    </div>
                  </div>
                  <ChevronRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/60 transition group-hover:translate-x-0.5 group-hover:text-pediatrics" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {comparisonNote}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
