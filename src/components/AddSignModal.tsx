"use client";

import React, { useState } from "react";
import { CATEGORIES } from "@/data/signs";
import { parseYouTubeUrl } from "@/lib/youtube";
import type { SignCategory, SignEntry } from "@/types/signs";
import { XIcon } from "./Icons";

interface AddSignModalProps {
  onClose: () => void;
  onCreate: (sign: SignEntry) => void;
}

export function AddSignModal({ onClose, onCreate }: AddSignModalProps) {
  const [name, setName] = useState("");
  const [zhName, setZhName] = useState("");
  const [aliasesInput, setAliasesInput] = useState("");
  const [conditionsInput, setConditionsInput] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<SignCategory[]>([
    "neurodevelopment",
  ]);
  const [elicitation, setElicitation] = useState("");
  const [positiveFinding, setPositiveFinding] = useState("");
  const [clinicalPearl, setClinicalPearl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [error, setError] = useState("");

  const toggleCategory = (cat: SignCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat)
        ? prev.length > 1
          ? prev.filter((c) => c !== cat)
          : prev
        : [...prev, cat]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("請輸入 Sign 英文名稱。");
      return;
    }

    const parsedVideo = videoUrl.trim() ? parseYouTubeUrl(videoUrl) : null;
    if (videoUrl.trim() && !parsedVideo) {
      setError("YouTube 影片網址格式不正確，請重新確認或先留空。");
      return;
    }

    const slug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now().toString(36).slice(-4);

    const conditions = conditionsInput
      .split(/[,，、\n]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((raw) => {
        const match = raw.match(/^(.+?)[(（](.+?)[)）]$/);
        if (match) {
          return { name: match[1].trim(), zhName: match[2].trim() };
        }
        return { name: raw };
      });

    const aliases = aliasesInput
      .split(/[,，、]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const newSign: SignEntry = {
      id: slug,
      name: name.trim(),
      zhName: zhName.trim() || name.trim(),
      aliases,
      conditions:
        conditions.length > 0 ? conditions : [{ name: "Clinical Sign" }],
      categories: selectedCategories,
      elicitation: elicitation.trim() || "尚待補充誘發方式。",
      positiveFinding: positiveFinding.trim() || "尚待補充陽性臨床表現。",
      clinicalPearl: clinicalPearl.trim() || "尚待補充臨床鑑別重點。",
      youtubeSearchQuery: `${name.trim()} clinical sign examination`,
      videos: parsedVideo
        ? [
            {
              id: `custom-${Date.now()}`,
              youtubeId: parsedVideo.youtubeId,
              title: `${name.trim()} 參考影片`,
              ...(parsedVideo.startSeconds !== undefined
                ? { startSeconds: parsedVideo.startSeconds }
                : {}),
              isCustom: true,
            },
          ]
        : [],
      isCustom: true,
    };

    onCreate(newSign);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-sign-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-paper-border bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-paper-border/70 bg-white px-6 py-4">
          <div>
            <h2 id="add-sign-title" className="text-lg font-semibold text-ink">
              新增臨床徵象（Sign）
            </h2>
            <p className="text-xs text-ink-muted">
              新增後會儲存於本機瀏覽器，並可隨時匯出 JSON 備份
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-muted hover:bg-paper-subtle hover:text-ink"
            aria-label="關閉"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                英文名稱 <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：Hoffmann Sign"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
                autoFocus
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                中文名稱
              </label>
              <input
                type="text"
                value={zhName}
                onChange={(e) => setZhName(e.target.value)}
                placeholder="例如：霍夫曼氏徵象"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                關聯疾病（逗號分隔）
              </label>
              <input
                type="text"
                value={conditionsInput}
                onChange={(e) => setConditionsInput(e.target.value)}
                placeholder="例如：Cervical Myelopathy(頸髓病變), UMN lesion"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                別名 / 縮寫（逗號分隔）
              </label>
              <input
                type="text"
                value={aliasesInput}
                onChange={(e) => setAliasesInput(e.target.value)}
                placeholder="例如：Hoffmann's reflex, finger flexor reflex"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              系統分類
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      active
                        ? "bg-pediatrics text-white"
                        : "bg-paper-subtle text-ink hover:bg-paper-border/70"
                    }`}
                  >
                    {cat.labelZh}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              誘發方式（Elicitation）
            </label>
            <textarea
              rows={2}
              value={elicitation}
              onChange={(e) => setElicitation(e.target.value)}
              placeholder="如何進行檢查或觀察..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              陽性表現（Positive Finding）
            </label>
            <textarea
              rows={2}
              value={positiveFinding}
              onChange={(e) => setPositiveFinding(e.target.value)}
              placeholder="陽性反應的外觀與特徵..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              臨床要點（Clinical Pearl）
            </label>
            <textarea
              rows={2}
              value={clinicalPearl}
              onChange={(e) => setClinicalPearl(e.target.value)}
              placeholder="鑑別診斷、年齡界線或容易混淆的重點..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              第一支 YouTube 影片網址（選填）
            </label>
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              取消
            </button>
            <button
              type="submit"
              className="rounded-xl bg-pediatrics px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-pediatrics-hover"
            >
              建立徵象
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
