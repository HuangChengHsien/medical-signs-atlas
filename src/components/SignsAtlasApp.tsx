"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, CATEGORY_MAP, INITIAL_SIGNS } from "@/data/signs";
import { searchSigns } from "@/lib/search";
import type { SignCategory } from "@/types/signs";
import { AgeExamGuide } from "./AgeExamGuide";
import { DevelopmentalTimeline } from "./DevelopmentalTimeline";
import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
  VideoIcon,
  XIcon,
} from "./Icons";
import { QuizMode } from "./QuizMode";
import { SignDetailPanel } from "./SignDetailPanel";

type AppMode = "atlas" | "age-guide" | "timeline" | "quiz";

const QUICK_SEARCH_EXAMPLES = [
  "hypocalcemia",
  "低血鈣",
  "Chvostek",
  "低張力",
  "降落傘反射",
  "圍巾徵候",
  "腦性麻痺",
  "蓋臉試驗",
  "Gowers",
  "點頭痙攣",
];

export function SignsAtlasApp() {
  const signs = INITIAL_SIGNS;
  const [activeMode, setActiveMode] = useState<AppMode>("atlas");
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<SignCategory | "all">(
    "all"
  );
  const [selectedSignId, setSelectedSignId] = useState<string>("");
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const listScrollYRef = useRef(0);
  const pushedMobileHistoryRef = useRef(false);

  const matches = useMemo(
    () => searchSigns(signs, query, selectedCategory),
    [signs, query, selectedCategory]
  );

  const selectedSign = useMemo(() => {
    const inMatches = matches.find((m) => m.sign.id === selectedSignId)?.sign;
    if (inMatches) return inMatches;
    return matches[0]?.sign ?? null;
  }, [matches, selectedSignId]);

  const currentMatchIndex = useMemo(() => {
    if (!selectedSign) return -1;
    return matches.findIndex((m) => m.sign.id === selectedSign.id);
  }, [matches, selectedSign]);

  const prevSign =
    currentMatchIndex > 0 ? matches[currentMatchIndex - 1].sign : null;
  const nextSign =
    currentMatchIndex >= 0 && currentMatchIndex < matches.length - 1
      ? matches[currentMatchIndex + 1].sign
      : null;

  const isMobileDetailVisible =
    activeMode === "atlas" && mobileDetailOpen && Boolean(selectedSign);

  const updateUrlSignParam = useCallback(
    (signId: string | null, mode: "push" | "replace") => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      if (signId) {
        url.searchParams.set("sign", signId);
      } else {
        url.searchParams.delete("sign");
      }
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      if (mode === "push") {
        window.history.pushState({ sign: signId }, "", nextUrl);
      } else {
        window.history.replaceState({ sign: signId }, "", nextUrl);
      }
    },
    []
  );

  useEffect(() => {
    const syncFromUrl = () => {
      const signParam = new URLSearchParams(window.location.search).get("sign");
      if (signParam && signs.some((s) => s.id === signParam)) {
        setSelectedSignId(signParam);
        setMobileDetailOpen(true);
      } else {
        pushedMobileHistoryRef.current = false;
        setMobileDetailOpen(false);
        requestAnimationFrame(() => {
          window.scrollTo(0, listScrollYRef.current);
        });
      }
    };

    const initialSignParam = new URLSearchParams(window.location.search).get(
      "sign"
    );
    if (initialSignParam && signs.some((s) => s.id === initialSignParam)) {
      queueMicrotask(() => {
        setSelectedSignId(initialSignParam);
        setMobileDetailOpen(true);
      });
    }

    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [signs]);

  const handleSelectSign = useCallback(
    (signId: string, options?: { fromDetailNav?: boolean }) => {
      const isMobile =
        typeof window !== "undefined" && window.innerWidth < 1024;
      const openingFromList = isMobile && !mobileDetailOpen;

      if (openingFromList) {
        listScrollYRef.current = window.scrollY;
        pushedMobileHistoryRef.current = true;
        updateUrlSignParam(signId, "push");
      } else {
        updateUrlSignParam(signId, "replace");
      }

      setSelectedSignId(signId);
      setMobileDetailOpen(true);

      if (isMobile && (openingFromList || options?.fromDetailNav)) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    },
    [mobileDetailOpen, updateUrlSignParam]
  );

  const handleCloseMobileDetail = useCallback(() => {
    if (pushedMobileHistoryRef.current) {
      pushedMobileHistoryRef.current = false;
      window.history.back();
      return;
    }
    setMobileDetailOpen(false);
    updateUrlSignParam(null, "replace");
    requestAnimationFrame(() => {
      window.scrollTo(0, listScrollYRef.current);
    });
  }, [updateUrlSignParam]);

  const handleSelectConditionSearch = useCallback(
    (condName: string) => {
      setSelectedCategory("all");
      setQuery(condName);
      setMobileDetailOpen(false);
      pushedMobileHistoryRef.current = false;
      listScrollYRef.current = 0;
      updateUrlSignParam(null, "replace");
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    },
    [updateUrlSignParam]
  );

  const handleOpenSignInAtlas = useCallback(
    (signId: string) => {
      const visibleInCurrentMatches = matches.some((m) => m.sign.id === signId);
      if (!visibleInCurrentMatches) {
        setQuery("");
        setSelectedCategory("all");
      }
      setActiveMode("atlas");
      handleSelectSign(signId, { fromDetailNav: true });
    },
    [matches, handleSelectSign]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: signs.length };
    for (const cat of CATEGORIES) {
      counts[cat.id] = signs.filter((s) => s.categories.includes(cat.id)).length;
    }
    return counts;
  }, [signs]);

  const handleResetHome = useCallback(() => {
    setActiveMode("atlas");
    setQuery("");
    setSelectedCategory("all");
    setSelectedSignId("");
    setMobileDetailOpen(false);
    pushedMobileHistoryRef.current = false;
    listScrollYRef.current = 0;
    updateUrlSignParam(null, "replace");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [updateUrlSignParam]);

  const totalVideos = useMemo(
    () => signs.reduce((sum, s) => sum + s.videos.length, 0),
    [signs]
  );

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      {/* Top Navbar (hidden on mobile when viewing sign detail so the back bar takes top sticky spot) */}
      <header
        className={`sticky top-0 z-30 border-b border-paper-border bg-paper/95 backdrop-blur-md ${
          isMobileDetailVisible ? "hidden lg:block" : "block"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={handleResetHome}
            title="回到首頁並重設分類與搜尋"
            className="group flex cursor-pointer items-center gap-3 rounded-xl text-left transition hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-pediatrics/40"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/column-pediatrics-icon.svg"
              alt="兒科醫學議題圖示"
              className="h-10 w-10 shrink-0 transition group-hover:scale-[1.03]"
            />
            <div>
              <h1 className="text-lg font-bold tracking-tight text-ink transition group-hover:text-pediatrics">
                Medical Signs Atlas
              </h1>
              <p className="text-xs tabular-nums text-ink-muted">
                兒科與小兒神經臨床徵象影像圖譜 · {signs.length} 個徵象 · {totalVideos} 支 YouTube 公開影片
              </p>
            </div>
          </button>

          {/* Mode Switcher */}
          <nav
            aria-label="功能模式切換"
            className="no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-xl border border-paper-border bg-paper-subtle p-1 sm:w-auto"
          >
            {(
              [
                { id: "atlas", label: "徵象圖譜" },
                { id: "age-guide", label: "年齡分期檢查" },
                { id: "timeline", label: "反射時間軸" },
                { id: "quiz", label: "盲測挑戰" },
              ] as const
            ).map((tab) => {
              const active = activeMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveMode(tab.id);
                    if (tab.id !== "atlas") {
                      setMobileDetailOpen(false);
                    }
                  }}
                  className={`flex-1 shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition sm:flex-none sm:px-3 ${
                    active
                      ? "bg-white text-pediatrics shadow-xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Detail Sticky Navigation Bar */}
      {isMobileDetailVisible && selectedSign && (
        <div className="sticky top-0 z-30 border-b border-paper-border bg-paper/95 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5">
            <button
              type="button"
              onClick={handleCloseMobileDetail}
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-medium text-ink transition hover:bg-paper-subtle active:bg-paper-border/60"
            >
              <ArrowLeftIcon className="h-4 w-4 text-pediatrics" />
              <span>返回列表</span>
            </button>

            <div className="flex items-center gap-1">
              {currentMatchIndex >= 0 && (
                <span className="mr-1 text-xs tabular-nums text-ink-muted">
                  {currentMatchIndex + 1} / {matches.length}
                </span>
              )}
              <button
                type="button"
                disabled={!prevSign}
                onClick={() =>
                  prevSign &&
                  handleSelectSign(prevSign.id, { fromDetailNav: true })
                }
                aria-label="上一個徵象"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-paper-border bg-white text-ink transition hover:bg-paper-subtle disabled:opacity-35"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={!nextSign}
                onClick={() =>
                  nextSign &&
                  handleSelectSign(nextSign.id, { fromDetailNav: true })
                }
                aria-label="下一個徵象"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-paper-border bg-white text-ink transition hover:bg-paper-subtle disabled:opacity-35"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search & Category Filter Bar (Atlas mode only) */}
      {activeMode === "atlas" && (
      <section
        className={`border-b border-paper-border bg-white ${
          isMobileDetailVisible ? "hidden lg:block" : "block"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 sm:py-5">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="輸入疾病、徵象名稱或中英文別名（例如：hypocalcemia、低血鈣、Chvostek、Gowers、Moro、腦性麻痺）"
              className="w-full rounded-2xl border border-paper-border bg-paper/70 py-3 pl-12 pr-10 text-sm text-ink outline-none transition placeholder:text-ink-muted/75 focus:border-pediatrics focus:bg-white focus:ring-4 focus:ring-pediatrics/15 sm:py-3.5"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-ink-muted hover:bg-paper-subtle hover:text-ink"
                aria-label="清除搜尋"
              >
                <XIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Quick Example Search Chips */}
          <div className="no-scrollbar mt-2.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 text-xs sm:mt-3 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <span className="shrink-0 whitespace-nowrap text-ink-muted">
              快速試搜：
            </span>
            {QUICK_SEARCH_EXAMPLES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="shrink-0 whitespace-nowrap rounded-lg bg-paper-subtle px-2.5 py-1 font-medium text-ink transition hover:bg-pediatrics-tint hover:text-pediatrics"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div className="no-scrollbar mt-2.5 flex flex-nowrap gap-2 overflow-x-auto pb-0.5 sm:mt-4 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium tabular-nums transition ${
                selectedCategory === "all"
                  ? "bg-moss text-paper shadow-xs"
                  : "bg-paper-subtle text-ink hover:bg-paper-border/70"
              }`}
            >
              全部分類 ({categoryCounts.all})
            </button>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium tabular-nums transition ${
                    active
                      ? "bg-pediatrics text-white shadow-xs"
                      : "bg-paper-subtle text-ink hover:bg-paper-border/70"
                  }`}
                >
                  {cat.labelZh} ({categoryCounts[cat.id] ?? 0})
                </button>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* Main Content */}
      <main
        className={`mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 ${
          isMobileDetailVisible ? "py-4 lg:py-6" : "py-5 sm:py-6"
        }`}
      >
        {activeMode === "age-guide" ? (
          <AgeExamGuide
            signs={signs}
            onOpenSign={handleOpenSignInAtlas}
            onOpenTimeline={() => {
              setActiveMode("timeline");
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
          />
        ) : activeMode === "timeline" ? (
          <DevelopmentalTimeline
            signs={signs}
            onOpenSign={handleOpenSignInAtlas}
          />
        ) : activeMode === "quiz" ? (
          <QuizMode signs={signs} onOpenSign={handleOpenSignInAtlas} />
        ) : matches.length === 0 ? (
          <div className="rounded-2xl border border-paper-border bg-white px-6 py-16 text-center">
            <p className="text-base font-semibold text-ink">
              找不到符合「{query}」的徵象
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              你可以清除篩選條件，或嘗試其他中英文關鍵字與疾病名稱。
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("all");
                }}
                className="rounded-xl bg-pediatrics px-4 py-2 text-sm font-medium text-white hover:bg-pediatrics-hover"
              >
                重設搜尋
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Search Results List */}
            <aside
              className={`space-y-2.5 lg:col-span-5 xl:col-span-4 ${
                isMobileDetailVisible ? "hidden lg:block" : "block"
              }`}
            >
              <div className="flex items-center justify-between px-1 text-xs tabular-nums text-ink-muted">
                <span>顯示 {matches.length} 筆徵象</span>
                <span>{query ? "依關聯度排序" : "依 A–Z 排序"}</span>
              </div>

              <div className="space-y-2.5 lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto lg:pr-1">
                {matches.map(({ sign, matchReasons }) => {
                  const isSelected = selectedSign?.id === sign.id;
                  return (
                    <button
                      key={sign.id}
                      type="button"
                      onClick={() => handleSelectSign(sign.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        isSelected
                          ? "border-paper-border bg-white hover:border-pediatrics-border hover:shadow-xs lg:border-pediatrics lg:shadow-sm lg:ring-2 lg:ring-pediatrics/15"
                          : "border-paper-border bg-white hover:border-pediatrics-border hover:shadow-xs"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-ink">
                            {sign.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {sign.zhName}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums ${
                              sign.videos.length > 0
                                ? "bg-pediatrics-tint text-pediatrics"
                                : "bg-paper-subtle text-ink-muted"
                            }`}
                          >
                            <VideoIcon className="h-3 w-3" />
                            {sign.videos.length}
                          </span>
                          <ChevronRightIcon className="h-4 w-4 text-ink-muted/60 lg:hidden" />
                        </div>
                      </div>

                      {/* Conditions preview */}
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {sign.conditions.slice(0, 3).map((cond) => (
                          <span
                            key={cond.name}
                            className="rounded-md bg-paper-subtle px-2 py-0.5 text-[11px] text-ink-muted"
                          >
                            {cond.zhName ?? cond.name}
                          </span>
                        ))}
                      </div>

                      {/* Match reasons when searching */}
                      {matchReasons.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {matchReasons.map((reason) => (
                            <span
                              key={reason}
                              className="rounded-md bg-terracotta-tint px-2 py-0.5 text-[11px] font-medium text-terracotta-deep"
                            >
                              {reason}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Category labels */}
                      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] text-ink-muted/85">
                        {sign.categories.map((c) => (
                          <span key={c}>#{CATEGORY_MAP[c]?.labelZh}</span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Column: Detail & Embedded Player */}
            <section
              className={`lg:col-span-7 xl:col-span-8 ${
                isMobileDetailVisible ? "block" : "hidden lg:block"
              }`}
            >
              {selectedSign && (
                <SignDetailPanel
                  key={selectedSign.id}
                  sign={selectedSign}
                  allSigns={signs}
                  onSelectConditionSearch={handleSelectConditionSearch}
                  onSelectSign={handleOpenSignInAtlas}
                />
              )}
            </section>
          </div>
        )}
      </main>

      {/* Brand Footer */}
      <footer className="mt-10 border-t border-paper-border bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/drhuang-lockup-horizontal-light.svg"
              alt="黃正憲醫師 Dr. Huang Cheng-Hsien"
              className="h-9 w-auto"
            />
            <p className="text-xs leading-relaxed text-ink-muted">
              黃正憲醫師｜兒科醫師・台灣小兒神經醫學會認證小兒神經醫師・台灣睡眠醫學學會認證睡眠醫師
            </p>
          </div>
          <div className="space-y-1 text-xs text-ink-muted sm:text-right">
            <p className="font-medium text-ink">彎腰到孩子的高度看世界</p>
            <p>
              本圖譜收錄之示範影片皆為 YouTube 公開影片，版權歸原頻道所有；內容僅供醫學教學與臨床學習參考，不取代個別醫師之當面評估。
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
