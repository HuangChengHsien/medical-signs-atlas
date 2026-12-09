import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Medical Signs Atlas｜兒科與小兒神經臨床徵象影像圖譜 — 黃正憲醫師",
  description:
    "由黃正憲醫師整理的兒科與小兒神經臨床徵象（Signs）影像圖譜，透過雙向搜尋、系統分類與 YouTube 教學片段，快速認識常見神經發展與理學檢查表現。",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/column-pediatrics-icon-512.png", sizes: "512x512" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant" className="h-full antialiased">
      <body className="min-h-full bg-paper font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
