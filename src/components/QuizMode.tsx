"use client";

import React, { useMemo, useState } from "react";
import { CATEGORIES, CATEGORY_MAP } from "@/data/signs";
import { buildEmbedUrl } from "@/lib/youtube";
import type { SignCategory, SignEntry } from "@/types/signs";
import {
  ChevronRightIcon,
  ExternalLinkIcon,
  RotateCcwIcon,
  SparklesIcon,
  VideoIcon,
} from "./Icons";

interface QuizModeProps {
  signs: SignEntry[];
  onOpenSign: (signId: string) => void;
}

interface QuizQuestion {
  target: SignEntry;
  options: SignEntry[];
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createQuestion(
  pool: SignEntry[],
  allSigns: SignEntry[],
  excludeSignId?: string
): QuizQuestion | null {
  if (pool.length === 0) return null;

  const candidates =
    pool.length > 1 && excludeSignId
      ? pool.filter((s) => s.id !== excludeSignId)
      : pool;
  const target = candidates[Math.floor(Math.random() * candidates.length)];

  // Prefer distractors from the same category for a more educational challenge
  const sameCategoryDistractors = shuffleArray(
    allSigns.filter(
      (s) =>
        s.id !== target.id &&
        s.categories.some((c) => target.categories.includes(c))
    )
  );
  const otherDistractors = shuffleArray(
    allSigns.filter(
      (s) =>
        s.id !== target.id &&
        !s.categories.some((c) => target.categories.includes(c))
    )
  );

  const distractors = [...sameCategoryDistractors, ...otherDistractors].slice(
    0,
    3
  );
  const options = shuffleArray([target, ...distractors]);

  return { target, options };
}

export function QuizMode({ signs, onOpenSign }: QuizModeProps) {
  const [category, setCategory] = useState<SignCategory | "all">("all");
  const [videoOnly, setVideoOnly] = useState(true);
  const [question, setQuestion] = useState<QuizQuestion | null>(() => {
    const initialPool = signs.filter((s) => s.videos.length > 0);
    return createQuestion(initialPool, signs);
  });
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0, streak: 0 });

  const pool = useMemo(() => {
    return signs.filter((s) => {
      const catOk = category === "all" || s.categories.includes(category);
      const vidOk = !videoOnly || s.videos.length > 0;
      return catOk && vidOk;
    });
  }, [signs, category, videoOnly]);

  const startNextQuestion = (
    nextPool: SignEntry[],
    previousTargetId?: string
  ) => {
    const nextQ = createQuestion(nextPool, signs, previousTargetId);
    setQuestion(nextQ);
    setSelectedOptionId(null);
    setRevealed(false);
    setShowHint(false);
    setReplayNonce((n) => n + 1);
  };

  const handleCategoryChange = (nextCategory: SignCategory | "all") => {
    setCategory(nextCategory);
    const nextPool = signs.filter((s) => {
      const catOk =
        nextCategory === "all" || s.categories.includes(nextCategory);
      const vidOk = !videoOnly || s.videos.length > 0;
      return catOk && vidOk;
    });
    startNextQuestion(nextPool);
  };

  const handleVideoOnlyChange = (nextVideoOnly: boolean) => {
    setVideoOnly(nextVideoOnly);
    const nextPool = signs.filter((s) => {
      const catOk = category === "all" || s.categories.includes(category);
      const vidOk = !nextVideoOnly || s.videos.length > 0;
      return catOk && vidOk;
    });
    startNextQuestion(nextPool);
  };

  const handleSelectOption = (optionId: string) => {
    if (revealed || !question) return;
    const isCorrect = optionId === question.target.id;
    setSelectedOptionId(optionId);
    setRevealed(true);
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
      streak: isCorrect ? prev.streak + 1 : 0,
    }));
  };

  const handleFlashcardReveal = () => {
    if (revealed) return;
    setRevealed(true);
  };

  const activeVideo = question?.target.videos[0] ?? null;

  return (
    <div className="space-y-5">
      {/* Quiz Controls & Scoreboard */}
      <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-tint px-2.5 py-0.5 text-xs font-medium text-terracotta-deep">
              <SparklesIcon className="h-3.5 w-3.5 text-terracotta" />
              查房教學 · 臨床盲測模式
            </div>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">
              看影片猜臨床徵象（Blind-Test Quiz）
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              先觀察臨床影像或誘發方式，再選出正確徵象（或直接翻牌自測），適合住院醫師、實習醫學生與專科考前練習。
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-xl border border-paper-border bg-paper px-3 py-2 text-center">
              <div className="text-[11px] text-ink-muted">答對率</div>
              <div className="text-base font-bold tabular-nums text-ink">
                {score.correct}/{score.total}
              </div>
            </div>
            <div className="rounded-xl border border-pediatrics-border bg-pediatrics-tint/70 px-3 py-2 text-center">
              <div className="text-[11px] text-pediatrics">連對</div>
              <div className="text-base font-bold tabular-nums text-pediatrics">
                {score.streak}
              </div>
            </div>
          </div>
        </div>

        {/* Category filter + video-only toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-paper-border/70 pt-3.5">
          <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition ${
                category === "all"
                  ? "bg-moss text-paper"
                  : "bg-paper-subtle text-ink hover:bg-paper-border/70"
              }`}
            >
              全部分類
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition ${
                  category === cat.id
                    ? "bg-pediatrics text-white"
                    : "bg-paper-subtle text-ink hover:bg-paper-border/70"
                }`}
              >
                {cat.labelZh}
              </button>
            ))}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-ink-muted">
            <input
              type="checkbox"
              checked={videoOnly}
              onChange={(e) => handleVideoOnlyChange(e.target.checked)}
              className="h-3.5 w-3.5 rounded accent-pediatrics"
            />
            僅出有影片的題目（{pool.length} 題可抽）
          </label>
        </div>
      </div>

      {!question ? (
        <div className="rounded-2xl border border-paper-border bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            這個篩選條件下目前沒有題目可抽
          </p>
          <button
            type="button"
            onClick={() => {
              setVideoOnly(false);
              handleCategoryChange("all");
            }}
            className="mt-4 rounded-xl bg-pediatrics px-4 py-2 text-xs font-medium text-white hover:bg-pediatrics-hover"
          >
            重設出題範圍
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left / Top: Blind Video & Hint */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <VideoIcon className="h-4 w-4 text-pediatrics" />
                  <span className="text-sm font-semibold text-ink">
                    {revealed
                      ? `${question.target.name}（${question.target.zhName}）`
                      : "觀察下方臨床表現，這是哪一個徵象？"}
                  </span>
                </div>
                {activeVideo && (
                  <button
                    type="button"
                    onClick={() => setReplayNonce((n) => n + 1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-paper-border bg-paper px-2.5 py-1 text-xs font-medium text-ink hover:bg-paper-subtle"
                  >
                    <RotateCcwIcon className="h-3.5 w-3.5" />
                    重播
                  </button>
                )}
              </div>

              {activeVideo ? (
                <div className="overflow-hidden rounded-xl bg-moss shadow-inner">
                  <div className="aspect-video w-full">
                    <iframe
                      key={`${activeVideo.id}-${replayNonce}`}
                      src={buildEmbedUrl(activeVideo.youtubeId, {
                        startSeconds: activeVideo.startSeconds,
                        endSeconds: activeVideo.endSeconds,
                        autoplay: false,
                      })}
                      title="臨床徵象盲測示範影片"
                      className="h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-paper-border bg-paper p-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    陽性表現線索（無影片題）
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {question.target.positiveFinding}
                  </p>
                </div>
              )}

              {/* Hint toggle */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {question.target.categories.map((catId) => (
                    <span
                      key={catId}
                      className="rounded-full bg-paper-subtle px-2.5 py-0.5 text-[11px] text-ink-muted"
                    >
                      #{CATEGORY_MAP[catId]?.labelZh}
                    </span>
                  ))}
                </div>

                {!revealed && (
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className="text-xs font-medium text-pediatrics hover:underline"
                  >
                    {showHint ? "隱藏提示" : "需要提示？查看檢查誘發方式"}
                  </button>
                )}
              </div>

              {showHint && !revealed && (
                <div className="mt-3 rounded-xl border border-pediatrics-border bg-pediatrics-tint/50 p-3 text-xs leading-relaxed text-ink">
                  <span className="font-semibold text-pediatrics">
                    誘發方式提示：
                  </span>
                  {question.target.elicitation}
                </div>
              )}
            </div>
          </div>

          {/* Right / Bottom: Choices & Answer Reveal */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-paper-border bg-white p-4 shadow-xs sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-ink">
                  請選擇最符合的徵象
                </h3>
                {!revealed && (
                  <button
                    type="button"
                    onClick={handleFlashcardReveal}
                    className="text-xs font-medium text-ink-muted hover:text-ink"
                  >
                    直接翻牌看解答
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {question.options.map((opt, idx) => {
                  const isTarget = opt.id === question.target.id;
                  const isChosen = opt.id === selectedOptionId;
                  let stateClass =
                    "border-paper-border bg-paper/50 hover:border-pediatrics-border hover:bg-white";

                  if (revealed) {
                    if (isTarget) {
                      stateClass =
                        "border-pediatrics bg-pediatrics-tint ring-2 ring-pediatrics/20";
                    } else if (isChosen) {
                      stateClass = "border-crimson bg-crimson/10";
                    } else {
                      stateClass = "border-paper-border bg-paper/30 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition ${stateClass}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-ink-muted shadow-xs">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-ink">
                            {opt.name}
                          </div>
                          <div className="mt-0.5 text-xs text-ink-muted">
                            {opt.zhName}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {revealed && (
                <div className="mt-4 space-y-3 border-t border-paper-border/70 pt-4">
                  <div className="rounded-xl bg-paper p-3.5 text-xs leading-relaxed text-ink">
                    <div className="font-semibold text-ink">陽性表現</div>
                    <p className="mt-1 text-ink-muted">
                      {question.target.positiveFinding}
                    </p>
                  </div>

                  <div className="rounded-xl border border-terracotta/40 bg-terracotta-tint p-3.5 text-xs leading-relaxed text-ink">
                    <div className="font-semibold text-terracotta-deep">
                      臨床要點（Clinical Pearl）
                    </div>
                    <p className="mt-1">{question.target.clinicalPearl}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        startNextQuestion(pool, question.target.id)
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-pediatrics px-4 py-2.5 text-sm font-medium text-white transition hover:bg-pediatrics-hover"
                    >
                      下一題
                      <ChevronRightIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenSign(question.target.id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-paper-border bg-white px-3.5 py-2.5 text-xs font-medium text-ink hover:bg-paper-subtle"
                    >
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                      看完整圖譜
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
