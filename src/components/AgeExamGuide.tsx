"use client";

import React, { useMemo, useState } from "react";
import {
  AGE_EXAM_DOMAINS,
  AGE_STAGES,
  type AgeStageId,
} from "@/data/ageExamGuide";
import type { SignEntry } from "@/types/signs";
import { ChevronRightIcon, SparklesIcon, VideoIcon } from "./Icons";

interface AgeExamGuideProps {
  signs: SignEntry[];
  onOpenSign: (signId: string) => void;
  onOpenTimeline: () => void;
}

export function AgeExamGuide({
  signs,
  onOpenSign,
  onOpenTimeline,
}: AgeExamGuideProps) {
  const [activeStage, setActiveStage] = useState<AgeStageId>("neonate");
  const [viewAllDesktop, setViewAllDesktop] = useState(true);

  const signMap = useMemo(
    () => new Map(signs.map((s) => [s.id, s])),
    [signs]
  );

  const renderSignChips = (signIds?: string[]) => {
    if (!signIds || signIds.length === 0) return null;
    const validSigns = signIds
      .map((id) => signMap.get(id))
      .filter((s): s is SignEntry => Boolean(s));

    if (validSigns.length === 0) return null;

    return (
      <div className="mt-2 flex flex-wrap gap-1.5">
        {validSigns.map((sign) => (
          <button
            key={sign.id}
            type="button"
            onClick={() => onOpenSign(sign.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-pediatrics-border/80 bg-pediatrics-tint/70 px-2 py-1 text-[11px] font-medium text-pediatrics transition hover:border-pediatrics hover:bg-pediatrics hover:text-white"
            title={`觀看 ${sign.name}（${sign.zhName}）`}
          >
            <VideoIcon className="h-3 w-3 shrink-0" />
            <span>{sign.name}</span>
          </button>
        ))}
      </div>
    );
  };

  const selectedStageMeta =
    AGE_STAGES.find((s) => s.id === activeStage) ?? AGE_STAGES[0];

  return (
    <div className="space-y-5">
      {/* Intro & Controls */}
      <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-pediatrics-tint px-2.5 py-0.5 text-xs font-medium text-pediatrics">
              <SparklesIcon className="h-3.5 w-3.5" />
              依據《Swaiman&apos;s Pediatric Neurology》整理
            </div>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">
              各年齡層神經學理學檢查徵象對照表
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              依新生兒期、嬰幼兒期與較大兒童三個階段整理核心檢查策略與代表徵象；點擊任一綠色徵象標籤即可直接開啟對應示範影片。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenTimeline}
              className="inline-flex items-center gap-1 rounded-xl border border-paper-border bg-paper px-3 py-2 text-xs font-medium text-ink transition hover:border-pediatrics-border hover:bg-pediatrics-tint hover:text-pediatrics"
            >
              <span>查看原始反射月齡時間軸</span>
              <ChevronRightIcon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewAllDesktop((v) => !v)}
              className="hidden rounded-xl border border-paper-border bg-white px-3 py-2 text-xs font-medium text-ink-muted transition hover:bg-paper-subtle hover:text-ink lg:inline-flex"
            >
              {viewAllDesktop ? "切換為單一分齡專注檢視" : "展開三階段並排對照表"}
            </button>
          </div>
        </div>

        {/* Stage Selector (always visible on mobile, visible on desktop when in focused mode) */}
        <div
          className={`mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 ${
            viewAllDesktop ? "lg:hidden" : "lg:grid"
          }`}
        >
          {AGE_STAGES.map((stage) => {
            const active = activeStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage.id)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? "border-pediatrics bg-pediatrics-tint/60 ring-2 ring-pediatrics/15"
                    : "border-paper-border bg-paper/50 hover:border-pediatrics-border hover:bg-white"
                }`}
              >
                <div className="text-sm font-bold text-ink">{stage.title}</div>
                <div className="mt-0.5 text-xs font-medium text-pediatrics">
                  {stage.ageRange}
                </div>
                <div className="mt-1 text-[11px] text-ink-muted">
                  {stage.subtitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop 3-Column Comparison Matrix */}
      {viewAllDesktop && (
        <div className="hidden space-y-4 lg:block">
          {/* Strategy Row */}
          <div className="rounded-2xl border border-paper-border bg-white p-5 shadow-xs">
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              各階段檢查策略（Examination Strategy）
            </div>
            <div className="grid grid-cols-3 gap-4">
              {AGE_STAGES.map((stage) => (
                <div
                  key={stage.id}
                  className="rounded-xl border border-paper-border bg-paper/70 p-4"
                >
                  <div className="text-sm font-bold text-ink">
                    {stage.title}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-pediatrics">
                    {stage.ageRange}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {stage.strategy}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Domain Rows */}
          {AGE_EXAM_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              className="rounded-2xl border border-paper-border bg-white p-5 shadow-xs"
            >
              <div className="mb-4 flex items-baseline justify-between gap-2 border-b border-paper-border/70 pb-3">
                <h3 className="text-base font-bold text-ink">{domain.title}</h3>
                <span className="text-xs text-ink-muted">{domain.subtitle}</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {AGE_STAGES.map((stage) => (
                  <div
                    key={stage.id}
                    className="space-y-3 rounded-xl bg-paper/50 p-3.5"
                  >
                    <div className="text-[11px] font-semibold text-pediatrics">
                      {stage.title}
                    </div>
                    {domain.stages[stage.id].map((bullet) => (
                      <div key={bullet.label} className="text-xs leading-relaxed">
                        <div className="font-semibold text-ink">
                          • {bullet.label}
                        </div>
                        <p className="mt-0.5 text-ink-muted">{bullet.detail}</p>
                        {renderSignChips(bullet.signIds)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mobile (and Desktop Focused Mode) Single-Stage View */}
      <div className={viewAllDesktop ? "space-y-4 lg:hidden" : "space-y-4"}>
        <div className="rounded-2xl border border-pediatrics-border bg-pediatrics-tint/50 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-1">
            <h3 className="text-base font-bold text-ink">
              {selectedStageMeta.title} · 檢查策略
            </h3>
            <span className="text-xs font-medium text-pediatrics">
              {selectedStageMeta.ageRange}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ink">
            {selectedStageMeta.strategy}
          </p>
        </div>

        {AGE_EXAM_DOMAINS.map((domain) => (
          <div
            key={domain.id}
            className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs sm:p-5"
          >
            <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-paper-border/70 pb-2.5">
              <h3 className="text-sm font-bold text-ink sm:text-base">
                {domain.title}
              </h3>
              <span className="text-[11px] text-ink-muted">
                {domain.subtitle}
              </span>
            </div>

            <div className="space-y-3.5">
              {domain.stages[activeStage].map((bullet) => (
                <div key={bullet.label} className="text-xs leading-relaxed sm:text-sm">
                  <div className="font-semibold text-ink">• {bullet.label}</div>
                  <p className="mt-0.5 text-ink-muted">{bullet.detail}</p>
                  {renderSignChips(bullet.signIds)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
