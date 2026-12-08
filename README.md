# Medical Signs Atlas（神經發展與臨床徵象影像圖譜）

協助醫學生、臨床人員與照護者透過公開 YouTube 教學影像，快速熟悉神經發展（Neurodevelopment）與各類疾病的臨床徵象（Clinical Signs）。

## 核心功能

- **疾病 ⇄ Sign 雙向即時搜尋**：支援輸入英文、繁體中文、常見縮寫或別名（例如 `hypocalcemia`、`低血鈣`、`Chvostek`、`Gowers`、`Moro`、`腦性麻痺`）。
- **系統分類篩選**：依神經發展與原始反射、神經學檢查、兒科常見徵象、代謝與電解質、動作與步態異常快速瀏覽。
- **內嵌 YouTube 時間軸播放器**：支援指定開始／結束秒數、重播片段，並附外部 YouTube 連結備援。
- **混合式影片管理**：
  - 內建精選臨床徵象資料庫（`src/data/signs.ts`）。
  - 貼上任意 YouTube 網址即可自動解析影片 ID 與 `&t=` 時間戳，儲存於瀏覽器並支援 JSON 匯出／匯入。
  - 可選用 YouTube Data API v3 在站內直接搜尋公開教學影片並一鍵加入。

## 快速啟動

```bash
npm install
npm run dev
```

開啟瀏覽器前往 [http://localhost:3000](http://localhost:3000)。

## 啟用站內 YouTube API 即時搜尋（選用）

1. 複製 `.env.example` 為 `.env.local`：
   ```bash
   cp .env.example .env.local
   ```
2. 填入您的 Google Cloud **YouTube Data API v3** 金鑰：
   ```env
   YOUTUBE_API_KEY=your_api_key_here
   ```
3. 重新啟動 `npm run dev` 即可在每個 Sign 的「搜尋 YouTube 影片」面板中直接預覽並加入影片。
