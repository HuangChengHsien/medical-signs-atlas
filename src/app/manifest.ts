import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Medical Signs Atlas｜兒科與小兒神經臨床徵象影像圖譜",
    short_name: "Signs Atlas",
    description:
      "由黃正憲醫師整理的兒科與小兒神經臨床徵象影像圖譜，含雙向搜尋、原始反射月齡時間軸與盲測教學模式。",
    start_url: "/",
    display: "standalone",
    background_color: "#FDFAF5",
    theme_color: "#4E7F3C",
    lang: "zh-Hant",
    orientation: "portrait",
    icons: [
      {
        src: "/brand/column-pediatrics-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/column-pediatrics-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/brand/column-pediatrics-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
