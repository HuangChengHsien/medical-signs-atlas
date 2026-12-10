#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

const DATA_FILES = [
  "src/data/signs.ts",
  "src/data/pediatricNeurologySigns.ts",
  "src/data/neuroExamSigns.ts",
  "src/data/sleepParoxysmalSigns.ts",
];

const CONCURRENCY = 6;
const TIMEOUT_MS = 10000;
const JSON_MODE = process.argv.includes("--json");

function extractVideosFromFile(relPath) {
  const fullPath = path.join(PROJECT_ROOT, relPath);
  const content = fs.readFileSync(fullPath, "utf8");
  const lines = content.split("\n");

  const entries = [];
  let currentSignId = "";
  let currentSignName = "";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    const signIdMatch = line.match(/^\s{2,4}id:\s*"([^"]+)",\s*$/);
    if (signIdMatch && lines[i + 1]?.match(/^\s{2,4}name:\s*"([^"]+)"/)) {
      currentSignId = signIdMatch[1];
      currentSignName = lines[i + 1].match(/name:\s*"([^"]+)"/)?.[1] ?? "";
    }

    const ytMatch = line.match(/youtubeId:\s*"([^"]+)"/);
    if (ytMatch) {
      const youtubeId = ytMatch[1];
      let clipTitle = "";
      for (let j = i + 1; j <= Math.min(i + 4, lines.length - 1); j++) {
        const titleMatch = lines[j].match(/title:\s*"([^"]+)"/);
        if (titleMatch) {
          clipTitle = titleMatch[1];
          break;
        }
      }
      entries.push({
        file: relPath,
        line: i + 1,
        signId: currentSignId,
        signName: currentSignName,
        youtubeId,
        clipTitle,
      });
    }
  }

  return entries;
}

async function checkYouTubeId(youtubeId, attempt = 1) {
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(
    `https://www.youtube.com/watch?v=${youtubeId}`
  )}&format=json`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "medical-signs-atlas-video-checker/1.0",
      },
    });

    if (res.ok) {
      const data = await res.json();
      return {
        status: "ok",
        httpStatus: res.status,
        oembedTitle: data.title ?? "",
        author: data.author_name ?? "",
      };
    }

    if (res.status === 401 || res.status === 403) {
      return {
        status: "embed_disabled",
        httpStatus: res.status,
        reason: "影片禁止嵌入或設為私人 (HTTP " + res.status + ")",
      };
    }

    if (res.status === 404 || res.status === 400) {
      return {
        status: "unavailable",
        httpStatus: res.status,
        reason: "影片不存在、已下架或為私人影片 (HTTP " + res.status + ")",
      };
    }

    if (attempt < 2) {
      await new Promise((r) => setTimeout(r, 800));
      return checkYouTubeId(youtubeId, attempt + 1);
    }

    return {
      status: "error",
      httpStatus: res.status,
      reason: `非預期回應 (HTTP ${res.status})`,
    };
  } catch (err) {
    if (attempt < 2) {
      await new Promise((r) => setTimeout(r, 800));
      return checkYouTubeId(youtubeId, attempt + 1);
    }
    return {
      status: "error",
      httpStatus: 0,
      reason: err instanceof Error ? err.message : String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Map();
  let index = 0;

  async function next() {
    while (index < items.length) {
      const current = items[index++];
      results.set(current, await worker(current));
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, items.length) },
    () => next()
  );
  await Promise.all(workers);
  return results;
}

async function main() {
  const allRefs = DATA_FILES.flatMap(extractVideosFromFile);
  const uniqueIds = [...new Set(allRefs.map((r) => r.youtubeId))];

  if (!JSON_MODE) {
    console.log(
      `正在檢查 ${uniqueIds.length} 支不重複 YouTube 影片（共 ${allRefs.length} 處引用）...\n`
    );
  }

  const checkResults = await runPool(uniqueIds, CONCURRENCY, checkYouTubeId);

  const issues = [];
  let okCount = 0;

  for (const ref of allRefs) {
    const result = checkResults.get(ref.youtubeId);
    if (result?.status === "ok") {
      okCount++;
    } else {
      issues.push({
        ...ref,
        url: `https://www.youtube.com/watch?v=${ref.youtubeId}`,
        ...result,
      });
    }
  }

  const summary = {
    checkedAt: new Date().toISOString(),
    totalReferences: allRefs.length,
    uniqueVideos: uniqueIds.length,
    okReferences: okCount,
    issueCount: issues.length,
    issues,
  };

  if (JSON_MODE) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(`檢查完成：`);
    console.log(`  - 正常可嵌入：${okCount} / ${allRefs.length}`);
    console.log(`  - 異常／失效：${issues.length}`);

    if (issues.length > 0) {
      console.log("\n以下影片無法正常嵌入或已失效：");
      for (const issue of issues) {
        console.log(
          `  [!] ${issue.signId} (${issue.signName}) — ${issue.clipTitle || issue.youtubeId}`
        );
        console.log(`      檔案：${issue.file}:${issue.line}`);
        console.log(`      網址：${issue.url}`);
        console.log(`      原因：${issue.reason}`);
      }
    } else {
      console.log("\n所有 YouTube 影片皆可正常嵌入播放！");
    }
  }

  if (issues.length > 0) {
    process.exitCode = 1;
  }
}

main();
