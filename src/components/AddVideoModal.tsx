"use client";

import React, { useMemo, useState } from "react";
import {
  buildThumbnailUrl,
  formatSeconds,
  parseTimestampInput,
  parseYouTubeUrl,
} from "@/lib/youtube";
import type { SignEntry, VideoClip } from "@/types/signs";
import { XIcon } from "./Icons";

interface AddVideoModalProps {
  sign: SignEntry;
  onClose: () => void;
  onAdd: (clip: VideoClip) => void;
}

export function AddVideoModal({ sign, onClose, onAdd }: AddVideoModalProps) {
  const [urlInput, setUrlInput] = useState("");
  const [title, setTitle] = useState("");
  const [startInput, setStartInput] = useState("");
  const [endInput, setEndInput] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const parsed = useMemo(() => parseYouTubeUrl(urlInput), [urlInput]);

  const handleUrlChange = (value: string) => {
    setUrlInput(value);
    setError("");
    const result = parseYouTubeUrl(value);
    if (result?.startSeconds !== undefined && !startInput) {
      setStartInput(formatSeconds(result.startSeconds));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parsed) {
      setError("請輸入有效的 YouTube 影片網址或 11 碼影片 ID。");
      return;
    }

    const startSeconds = parseTimestampInput(startInput) ?? parsed.startSeconds;
    const endSeconds = parseTimestampInput(endInput);

    if (
      startSeconds !== undefined &&
      endSeconds !== undefined &&
      endSeconds <= startSeconds
    ) {
      setError("結束時間必須大於開始時間。");
      return;
    }

    const clip: VideoClip = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      youtubeId: parsed.youtubeId,
      title:
        title.trim() || `${sign.name} 影片片段 #${sign.videos.length + 1}`,
      ...(startSeconds !== undefined ? { startSeconds } : {}),
      ...(endSeconds !== undefined ? { endSeconds } : {}),
      ...(note.trim() ? { note: note.trim() } : {}),
      isCustom: true,
    };

    onAdd(clip);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-video-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 id="add-video-title" className="text-lg font-semibold text-slate-900">
              新增 YouTube 影片片段
            </h2>
            <p className="text-xs text-slate-500">
              加入至：{sign.name}（{sign.zhName}）
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="關閉"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              YouTube 網址或影片 ID <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder="例如 https://www.youtube.com/watch?v=UIWS70nW7jo&t=12s"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
              autoFocus
            />
            {parsed && (
              <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-pediatrics-border bg-pediatrics-tint/70 p-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={buildThumbnailUrl(parsed.youtubeId)}
                  alt="YouTube preview"
                  className="h-14 w-24 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1 text-xs">
                  <div className="font-medium text-pediatrics">
                    已解析影片 ID：{parsed.youtubeId}
                  </div>
                  {parsed.startSeconds !== undefined && (
                    <div className="mt-0.5 text-pediatrics">
                      偵測到時間戳：{formatSeconds(parsed.startSeconds)}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              片段標題（選填）
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`例如：${sign.name} 典型陽性反應`}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                開始時間（選填）
              </label>
              <input
                type="text"
                value={startInput}
                onChange={(e) => setStartInput(e.target.value)}
                placeholder="例如 0:15 或 15"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                結束時間（選填）
              </label>
              <input
                type="text"
                value={endInput}
                onChange={(e) => setEndInput(e.target.value)}
                placeholder="例如 0:40 或 40"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-pediatrics focus:ring-2 focus:ring-pediatrics/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              觀察重點備註（選填）
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="例如：第 15 秒可見明顯嘴角向右上方抽動"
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
              加入影片
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
