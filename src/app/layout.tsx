import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Medical Signs Atlas｜神經發展與臨床徵象影像圖譜",
  description:
    "透過雙向搜尋、系統分類與 YouTube 時間軸片段，快速熟悉神經發展與臨床疾病徵象（Signs）。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
