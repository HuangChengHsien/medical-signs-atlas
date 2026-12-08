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
  StethoscopeIcon,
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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
              <StethoscopeIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                Medical Signs Atlas
              </h1>
              <p className="text-xs text-slate-500">
                神經發展與臨床徵象影像圖譜 · {signs.length} 個徵象 · {totalVideos} 支影片
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
              title="匯出目前資料庫為 JSON"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">匯出 JSON</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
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
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs hover:bg-teal-700"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              新增徵象
            </button>
          </div>
        </div>
      </header>

      {/* Search & Category Filter Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="輸入疾病、徵象名稱或中英文別名（例如：hypocalcemia、低血鈣、Chvostek、Gowers、Moro、腦性麻痺）"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50/50 py-3.5 pl-12 pr-10 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="清除搜尋"
              >
                <XIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Quick Example Search Chips */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-400">快速試搜：</span>
            {QUICK_SEARCH_EXAMPLES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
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
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === "all"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-teal-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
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
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {matches.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <p className="text-base font-semibold text-slate-800">
              找不到符合「{query}」的徵象
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              您可以清除篩選條件，或直接將此徵象與 YouTube 影片新增至圖譜中。
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("all");
                }}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                重設搜尋
              </button>
              <button
                type="button"
                onClick={() => setShowAddSignModal(true)}
                className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
              >
                新增徵象
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Search Results List */}
            <aside className="space-y-2.5 lg:col-span-5 xl:col-span-4">
              <div className="flex items-center justify-between px-1 text-xs text-slate-500">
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
                          ? "border-teal-500 bg-white shadow-sm ring-2 ring-teal-500/15"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-slate-900">
                            {sign.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {sign.zhName}
                          </p>
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            sign.videos.length > 0
                              ? "bg-teal-50 text-teal-700"
                              : "bg-slate-100 text-slate-500"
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
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600"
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
                              className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800"
                            >
                              {reason}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Category labels */}
                      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] text-slate-400">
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

      {showAddSignModal && (
        <AddSignModal
          onClose={() => setShowAddSignModal(false)}
          onCreate={handleCreateSign}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
