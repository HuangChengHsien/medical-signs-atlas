"use client";

import React, { useMemo, useState } from "react";
import {
  DEVELOPMENTAL_TIMELINE_ITEMS,
  type DevelopmentalReflexItem,
} from "@/data/developmentalTimeline";
import type { SignEntry } from "@/types/signs";
import { ChevronRightIcon, SparklesIcon, VideoIcon } from "./Icons";

interface DevelopmentalTimelineProps {
  signs: SignEntry[];
  onOpenSign: (signId: string) => void;
}

const MAX_MONTH = 18;
const QUICK_MONTHS = [0, 2, 4, 6, 9, 12, 18];

type ClinicalStatus = {
  label: string;
  badgeClass: string;
  barOpacity: string;
};

function getStatusAtMonth(
  item: DevelopmentalReflexItem,
  month: number
): ClinicalStatus {
  if (item.group === "primitive") {
    const disappear = item.disappearMonth ?? MAX_MONTH;
    if (month < item.appearMonth) {
      return {
        label: "尚未明顯出現",
        badgeClass: "bg-paper-subtle text-ink-muted",
        barOpacity: "opacity-55",
      };
    }
    if (month <= item.transitionMonth) {
      return {
        label: "正常應存在",
        badgeClass: "bg-pediatrics-tint text-pediatrics",
        barOpacity: "opacity-100",
      };
    }
    if (month <= disappear) {
      return {
        label: "過渡／逐漸整合",
        badgeClass: "bg-terracotta-tint text-terracotta-deep",
        barOpacity: "opacity-100",
      };
    }
    return {
      label: "殘留為紅旗警訊",
      badgeClass: "bg-crimson/10 text-crimson",
      barOpacity: "opacity-75",
    };
  }

  // Postural / protective reactions
  if (month < item.appearMonth) {
    return {
      label: "尚未出現",
      badgeClass: "bg-paper-subtle text-ink-muted",
      barOpacity: "opacity-55",
    };
  }
  if (month < item.transitionMonth) {
    return {
      label: "開始發展建立",
      badgeClass: "bg-terracotta-tint text-terracotta-deep",
      barOpacity: "opacity-100",
    };
  }
  return {
    label: "應已建立（缺如為警訊）",
    badgeClass: "bg-pediatrics-tint text-pediatrics",
    barOpacity: "opacity-100",
  };
}

export function DevelopmentalTimeline({
  signs,
  onOpenSign,
}: DevelopmentalTimelineProps) {
  const [selectedMonth, setSelectedMonth] = useState<number>(6);

  const signMap = useMemo(
    () => new Map(signs.map((s) => [s.id, s])),
    [signs]
  );

  const primitiveItems = useMemo(
    () =>
      DEVELOPMENTAL_TIMELINE_ITEMS.filter(
        (item) => item.group === "primitive" && signMap.has(item.signId)
      ),
    [signMap]
  );

  const posturalItems = useMemo(
    () =>
      DEVELOPMENTAL_TIMELINE_ITEMS.filter(
        (item) => item.group === "postural" && signMap.has(item.signId)
      ),
    [signMap]
  );

  const markerPercent = (selectedMonth / MAX_MONTH) * 100;

  const renderGroup = (
    title: string,
    subtitle: string,
    items: DevelopmentalReflexItem[],
    barColorClass: string
  ) => (
    <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs sm:p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-ink">{title}</h3>
          <p className="mt-0.5 text-xs text-ink-muted">{subtitle}</p>
        </div>
        <div className="hidden items-center gap-3 text-[11px] text-ink-muted sm:flex">
          <span className="inline-flex items-center gap-1">
            <span className={`h-2.5 w-2.5 rounded-full ${barColorClass}`} />
            正常存在區間
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-terracotta" />
            過渡／整合期
          </span>
        </div>
      </div>

      {/* Month axis header */}
      <div className="mb-2 hidden grid-cols-12 items-center gap-3 px-2 text-[11px] tabular-nums text-ink-muted md:grid">
        <div className="col-span-4">反射 / 里程碑</div>
        <div className="relative col-span-8 flex justify-between">
          {QUICK_MONTHS.map((m) => (
            <span key={m}>{m === 0 ? "出生" : `${m}m`}</span>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => {
          const sign = signMap.get(item.signId);
          if (!sign) return null;
          const status = getStatusAtMonth(item, selectedMonth);

          const startPct = (item.appearMonth / MAX_MONTH) * 100;
          const transitionPct = (item.transitionMonth / MAX_MONTH) * 100;
          const endPct =
            item.disappearMonth !== null
              ? (item.disappearMonth / MAX_MONTH) * 100
              : 100;

          return (
            <button
              key={item.signId}
              type="button"
              onClick={() => onOpenSign(sign.id)}
              className={`group w-full rounded-xl border border-paper-border bg-paper/50 p-3.5 text-left transition hover:border-pediatrics-border hover:bg-white hover:shadow-xs ${status.barOpacity}`}
            >
              <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12">
                {/* Left: Name + Status */}
                <div className="min-w-0 md:col-span-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-ink group-hover:text-pediatrics">
                        {sign.name}
                      </div>
                      <div className="truncate text-xs text-ink-muted">
                        {sign.zhName}
                      </div>
                    </div>
                    <ChevronRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/60 transition group-hover:translate-x-0.5 group-hover:text-pediatrics" />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${status.badgeClass}`}
                    >
                      {status.label}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-paper-subtle px-2 py-0.5 text-[11px] tabular-nums text-ink-muted">
                      <VideoIcon className="h-3 w-3" />
                      {sign.videos.length}
                    </span>
                  </div>
                </div>

                {/* Right: Visual Timeline Bar + Red Flag Note */}
                <div className="space-y-2 md:col-span-8">
                  <div className="flex items-center justify-between text-[11px] tabular-nums text-ink-muted">
                    <span>{item.ageWindowLabel}</span>
                    <span className="md:hidden">
                      目前：{selectedMonth === 0 ? "出生" : `${selectedMonth} 個月`}
                    </span>
                  </div>

                  {/* Track */}
                  <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-paper-subtle">
                    {/* Primary normal range */}
                    <div
                      className={`absolute top-0 bottom-0 rounded-full ${barColorClass}`}
                      style={{
                        left: `${startPct}%`,
                        width: `${Math.max(4, (item.group === "primitive" ? transitionPct : endPct) - startPct)}%`,
                      }}
                    />
                    {/* Transition / integration phase */}
                    {item.group === "primitive" && endPct > transitionPct && (
                      <div
                        className="absolute top-0 bottom-0 rounded-r-full bg-terracotta/75"
                        style={{
                          left: `${transitionPct}%`,
                          width: `${endPct - transitionPct}%`,
                        }}
                      />
                    )}
                    {item.group === "postural" && transitionPct > startPct && (
                      <div
                        className="absolute top-0 bottom-0 rounded-l-full bg-terracotta/75"
                        style={{
                          left: `${startPct}%`,
                          width: `${transitionPct - startPct}%`,
                        }}
                      />
                    )}

                    {/* Current selected month indicator line */}
                    <div
                      className="absolute top-0 bottom-0 z-10 w-0.5 bg-moss shadow-xs"
                      style={{ left: `${markerPercent}%` }}
                    />
                  </div>

                  <p className="text-xs leading-relaxed text-ink-muted">
                    {item.redFlagNote}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Interactive Month Selector Card */}
      <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-pediatrics-tint px-2.5 py-0.5 text-xs font-medium text-pediatrics">
              <SparklesIcon className="h-3.5 w-3.5" />
              依據《Swaiman&apos;s Pediatric Neurology》 · 0–18 個月發展時間軸
            </div>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">
              原始反射整合與姿勢反應月齡對照
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              拖曳或點選下方月齡，即時檢視該月齡「正常應存在」、「逐漸整合」或「紅旗警訊」的反射；點擊任一項目可直接觀看示範影片。
            </p>
          </div>
          <div className="rounded-2xl border border-pediatrics-border bg-pediatrics-tint/70 px-4 py-2.5 text-center">
            <div className="text-[11px] font-medium text-pediatrics">
              檢視月齡
            </div>
            <div className="text-xl font-bold tabular-nums text-ink">
              {selectedMonth === 0 ? "新生兒" : `${selectedMonth} 個月`}
            </div>
          </div>
        </div>

        {/* Range Slider */}
        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={MAX_MONTH}
            step={1}
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            aria-label="選擇嬰兒月齡"
            className="h-2 w-full cursor-pointer accent-pediatrics"
          />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {QUICK_MONTHS.map((m) => {
              const active = selectedMonth === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedMonth(m)}
                  className={`rounded-full px-3 py-1 text-xs font-medium tabular-nums transition ${
                    active
                      ? "bg-moss text-paper"
                      : "bg-paper-subtle text-ink hover:bg-paper-border/70"
                  }`}
                >
                  {m === 0 ? "出生 (0m)" : `${m} 個月`}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {renderGroup(
        "原始反射（Primitive Reflexes）",
        "出生時由腦幹與脊髓主導，隨大腦皮質成熟應於特定月齡整合消失；逾期殘留或明顯不對稱為神經發展紅旗。",
        primitiveItems,
        "bg-pediatrics"
      )}

      {renderGroup(
        "姿勢與保護反應（Postural & Protective Reactions）",
        "隨中樞神經成熟陸續出現並終身保留；延遲出現或單側缺如有助於早期偵測偏癱與腦性麻痺。",
        posturalItems,
        "bg-pediatrics-soft"
      )}
    </div>
  );
}
