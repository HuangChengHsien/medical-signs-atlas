"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, CATEGORY_MAP, INITIAL_SIGNS } from "@/data/signs";
import { searchSigns } from "@/lib/search";
import type { SignCategory, SignEntry, VideoClip } from "@/types/signs";
import { AddSignModal } from "./AddSignModal";
import {
  DownloadIcon,
  PlusIcon,
  SearchIcon,
  UploadIcon,
  VideoIcon,
  XIcon,
} from "./Icons";
import { SignDetailPanel } from "./SignDetailPanel";

const STORAGE_KEY = "medical-signs-atlas:v1";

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

function mergeStoredSigns(stored: SignEntry[]): SignEntry[] {
  const storedMap = new Map(stored.map((s) => [s.id, s]));
  const mergedBuiltIns = INITIAL_SIGNS.map((base) => {
    const saved = storedMap.get(base.id);
    if (!saved) return base;
    // Keep built-in videos plus any custom videos added by the user
    const baseVideoIds = new Set(base.videos.map((v) => v.id));
    const customVideos = saved.videos.filter(
      (v) => v.isCustom && !baseVideoIds.has(v.id)
    );
    return {
      ...base,
      videos: [...base.videos, ...customVideos],
    };
  });

  const builtInIds = new Set(INITIAL_SIGNS.map((s) => s.id));
  const customSigns = stored.filter((s) => !builtInIds.has(s.id));

  return [...customSigns, ...mergedBuiltIns];
}

export function SignsAtlasApp() {
  const [signs, setSigns] = useState<SignEntry[]>(INITIAL_SIGNS);
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<SignCategory | "all">(
    "all"
  );
  const [selectedSignId, setSelectedSignId] = useState<string>(
    INITIAL_SIGNS[0].id
  );
  const [showAddSignModal, setShowAddSignModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Hydrate custom signs/videos from localStorage on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SignEntry[];
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setSigns(mergeStoredSigns(parsed));
        }
      }
    } catch {
      // Ignore malformed localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist to localStorage after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(signs));
    } catch {
      // Ignore storage quota errors
    }
  }, [signs, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 3000);
  };

  const matches = useMemo(
    () => searchSigns(signs, query, selectedCategory),
    [signs, query, selectedCategory]
  );

  const selectedSign = useMemo(() => {
    const inMatches = matches.find((m) => m.sign.id === selectedSignId)?.sign;
    if (inMatches) return inMatches;
    return matches[0]?.sign ?? null;
  }, [matches, selectedSignId]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: signs.length };
    for (const cat of CATEGORIES) {
      counts[cat.id] = signs.filter((s) => s.categories.includes(cat.id)).length;
    }
    return counts;
  }, [signs]);

  const totalVideos = useMemo(
    () => signs.reduce((sum, s) => sum + s.videos.length, 0),
    [signs]
  );

  const handleAddVideo = (signId: string, clip: VideoClip) => {
    setSigns((prev) =>
      prev.map((s) =>
        s.id === signId ? { ...s, videos: [...s.videos, clip] } : s
      )
    );
    showToast("已加入 YouTube 影片片段");
  };

  const handleRemoveVideo = (signId: string, clipId: string) => {
    setSigns((prev) =>
      prev.map((s) =>
        s.id === signId
          ? { ...s, videos: s.videos.filter((v) => v.id !== clipId) }
          : s
      )
    );
    showToast("已移除自訂影片");
  };

  const handleCreateSign = (newSign: SignEntry) => {
    setSigns((prev) => [newSign, ...prev]);
    setSelectedCategory("all");
    setQuery("");
    setSelectedSignId(newSign.id);
    showToast(`已新增徵象：${newSign.name}`);
  };

  const handleDeleteCustomSign = (signId: string) => {
    setSigns((prev) => prev.filter((s) => s.id !== signId));
    showToast("已刪除自訂徵象");
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(signs, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medical-signs-atlas-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已匯出 JSON 資料庫備份");
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SignEntry[];
        if (!Array.isArray(parsed)) throw new Error("Invalid format");
        setSigns(mergeStoredSigns(parsed));
        showToast(`已匯入 ${parsed.length} 筆徵象資料`);
      } catch {
        showToast("匯入失敗：JSON 格式不正確");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-paper-border bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/column-pediatrics-icon.svg"
              alt="兒科醫學議題圖示"
              className="h-10 w-10 shrink-0"
            />
            <div>
              <h1 className="text-lg font-bold tracking-tight text-ink">
                Medical Signs Atlas
              </h1>
              <p className="text-xs tabular-nums text-ink-muted">
                兒科與小兒神經臨床徵象影像圖譜 · {signs.length} 個徵象 · {totalVideos} 支影片
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border bg-white px-3 py-2 text-xs font-medium text-ink hover:bg-paper-subtle"
              title="匯出目前資料庫為 JSON"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">匯出 JSON</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border bg-white px-3 py-2 text-xs font-medium text-ink hover:bg-paper-subtle"
              title="從 JSON 檔匯入"
            >
              <UploadIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">匯入</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => setShowAddSignModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-pediatrics px-3.5 py-2 text-xs font-medium text-white shadow-xs transition hover:bg-pediatrics-hover"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              新增徵象
            </button>
          </div>
        </div>
      </header>

      {/* Search & Category Filter Bar */}
      <section className="border-b border-paper-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="輸入疾病、徵象名稱或中英文別名（例如：hypocalcemia、低血鈣、Chvostek、Gowers、Moro、腦性麻痺）"
              className="w-full rounded-2xl border border-paper-border bg-paper/70 py-3.5 pl-12 pr-10 text-sm text-ink outline-none transition placeholder:text-ink-muted/75 focus:border-pediatrics focus:bg-white focus:ring-4 focus:ring-pediatrics/15"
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
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-ink-muted">快速試搜：</span>
            {QUICK_SEARCH_EXAMPLES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-lg bg-paper-subtle px-2.5 py-1 font-medium text-ink transition hover:bg-pediatrics-tint hover:text-pediatrics"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium tabular-nums transition ${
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium tabular-nums transition ${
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

      {/* Main Split Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {matches.length === 0 ? (
          <div className="rounded-2xl border border-paper-border bg-white px-6 py-16 text-center">
            <p className="text-base font-semibold text-ink">
              找不到符合「{query}」的徵象
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              你可以清除篩選條件，或直接將此徵象與 YouTube 影片新增至圖譜中。
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("all");
                }}
                className="rounded-xl border border-paper-border px-4 py-2 text-sm font-medium text-ink hover:bg-paper-subtle"
              >
                重設搜尋
              </button>
              <button
                type="button"
                onClick={() => setShowAddSignModal(true)}
                className="rounded-xl bg-pediatrics px-4 py-2 text-sm font-medium text-white hover:bg-pediatrics-hover"
              >
                新增徵象
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Search Results List */}
            <aside className="space-y-2.5 lg:col-span-5 xl:col-span-4">
              <div className="flex items-center justify-between px-1 text-xs tabular-nums text-ink-muted">
                <span>顯示 {matches.length} 筆徵象</span>
                {query && <span>依關聯度排序</span>}
              </div>

              <div className="space-y-2.5 lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto lg:pr-1">
                {matches.map(({ sign, matchReasons }) => {
                  const isSelected = selectedSign?.id === sign.id;
                  return (
                    <button
                      key={sign.id}
                      type="button"
                      onClick={() => setSelectedSignId(sign.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        isSelected
                          ? "border-pediatrics bg-white shadow-sm ring-2 ring-pediatrics/15"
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
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums ${
                            sign.videos.length > 0
                              ? "bg-pediatrics-tint text-pediatrics"
                              : "bg-paper-subtle text-ink-muted"
                          }`}
                        >
                          <VideoIcon className="h-3 w-3" />
                          {sign.videos.length}
                        </span>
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
            <section className="lg:col-span-7 xl:col-span-8">
              {selectedSign && (
                <SignDetailPanel
                  key={selectedSign.id}
                  sign={selectedSign}
                  onSelectConditionSearch={(condName) => {
                    setSelectedCategory("all");
                    setQuery(condName);
                  }}
                  onAddVideo={handleAddVideo}
                  onRemoveVideo={handleRemoveVideo}
                  onDeleteCustomSign={handleDeleteCustomSign}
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
            <p>本圖譜僅供醫學教學與臨床學習參考，不取代個別醫師之當面評估。</p>
          </div>
        </div>
      </footer>

      {showAddSignModal && (
        <AddSignModal
          onClose={() => setShowAddSignModal(false)}
          onCreate={handleCreateSign}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-moss px-4 py-2.5 text-sm font-medium text-paper shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
