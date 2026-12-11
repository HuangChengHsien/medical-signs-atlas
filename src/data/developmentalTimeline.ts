export interface DevelopmentalReflexItem {
  signId: string;
  group: "primitive" | "postural";
  /** Month when reflex/reaction normally appears (0 = birth) */
  appearMonth: number;
  /** Month when primitive reflex starts integrating / postural reaction is fully established */
  transitionMonth: number;
  /** Month by which primitive reflex should disappear (null for lifelong postural reactions) */
  disappearMonth: number | null;
  ageWindowLabel: string;
  redFlagNote: string;
}

/**
 * Reference ages aligned with Swaiman's Pediatric Neurology
 */
export const DEVELOPMENTAL_TIMELINE_ITEMS: DevelopmentalReflexItem[] = [
  // Primitive & transient neonatal reflexes (should integrate / disappear)
  {
    signId: "heel-reflex",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 0.5,
    disappearMonth: 1,
    ageWindowLabel: "新生兒期 → 約 3 週消失",
    redFlagNote: "超過新生兒期仍持續存在或兩側不對稱，需評估上運動神經元異常。",
  },
  {
    signId: "suprapubic-extensor-reflex",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 0.75,
    disappearMonth: 1,
    ageWindowLabel: "新生兒期 → 約 4 週消失",
    redFlagNote: "持續存在並誘發雙下肢伸直內收，提示錐體徑受損或痙攣型腦性麻痺早期警訊。",
  },
  {
    signId: "rossolimo-reflex",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 0.75,
    disappearMonth: 1,
    ageWindowLabel: "新生兒期 → 約 4 週消失",
    redFlagNote: "超過約 4 週仍持續存在，提示上運動神經元／錐體徑異常。",
  },
  {
    signId: "crossed-extensor-reflex",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 1,
    disappearMonth: 1.5,
    ageWindowLabel: "完整反應約 36 週 → 約 6 週消失",
    redFlagNote: "左右不對稱或超過 6 週持續存在，需警惕錐體徑成熟遲緩。",
  },
  {
    signId: "placing-stepping",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 1.5,
    disappearMonth: 2,
    ageWindowLabel: "踏步：出生 → 約 2 個月消失（縮腳反應可持續）",
    redFlagNote: "新生兒期完全缺如可能提示低張力或神經肌肉異常；踏步反射 >3–4 個月持續存在需評估上運動神經元病灶。",
  },
  {
    signId: "ankle-clonus",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 1.5,
    disappearMonth: 2,
    ageWindowLabel: "新生兒期（數下屬正常）→ 約 2 個月消失",
    redFlagNote: "超過 2 個月仍持續存在（sustained）或兩側不對稱，提示上運動神經元病變。",
  },
  {
    signId: "rooting-sucking",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 3,
    disappearMonth: 4,
    ageWindowLabel: "出生 → 3–4 個月消失（清醒時）",
    redFlagNote: "吸吮無力或協調差需評估腦幹／顱神經功能或全身低張力；清醒時 >4–6 個月殘留需追蹤神經發展。",
  },
  {
    signId: "galant-reflex",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 3,
    disappearMonth: 4,
    ageWindowLabel: "新生兒期 → 約 4 個月消失",
    redFlagNote: "單側缺如、不對稱或超過 4 個月持續存在，需追蹤周邊／脊髓或中樞不對稱病灶。",
  },
  {
    signId: "atnr-reflex",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 3,
    disappearMonth: 6,
    ageWindowLabel: "35 週可見、2m 達高峰 → 3–6 個月消失",
    redFlagNote: "任何月齡呈「強制性（obligatory）」姿勢，或超過 6 個月仍存在，提示大腦異常。",
  },
  {
    signId: "palmar-grasp",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 3,
    disappearMonth: 6,
    ageWindowLabel: "28 週手指、32 週全掌 → 3–6 個月消失",
    redFlagNote: "超過 6 個月仍存在（或合併皮質拇指），提示皮質脊髓徑功能障礙或偏癱。",
  },
  {
    signId: "moro-reflex",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 5,
    disappearMonth: 6,
    ageWindowLabel: "24–28 週出現、38 週完整 → 5–6 個月消失",
    redFlagNote: "不對稱（如臂神經叢損傷／鎖骨骨折）或超過 6 個月未退為重要警訊。",
  },
  {
    signId: "stnr-reflex",
    group: "primitive",
    appearMonth: 4,
    transitionMonth: 8,
    disappearMonth: 12,
    ageWindowLabel: "4–6 個月出現 → 8–12 個月消失",
    redFlagNote: "超過 12 個月仍持續存在，會影響四肢跪爬（creeping）與坐姿平衡發展。",
  },
  {
    signId: "babinski-sign",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 9,
    disappearMonth: 12,
    ageWindowLabel: "新生兒期至第一年內 → 超過 12 個月即屬異常",
    redFlagNote: "任何年齡兩側不對稱，或 1 歲後仍持續呈伸展性足底反應，提示上運動神經元病變。",
  },
  {
    signId: "plantar-grasp",
    group: "primitive",
    appearMonth: 0,
    transitionMonth: 12,
    disappearMonth: 15,
    ageWindowLabel: "新生兒期 → 約 15 個月消失",
    redFlagNote: "過早消失或持續過久皆屬異常，需在學步承重階段整合消失。",
  },

  // Postural & protective reactions (should emerge and persist)
  {
    signId: "head-lag",
    group: "postural",
    appearMonth: 3,
    transitionMonth: 5,
    disappearMonth: null,
    ageWindowLabel: "3–5 個月後應不再明顯後仰",
    redFlagNote: "3–5 個月後牽引拉坐時頭部仍明顯後仰（persistent head lag），提示張力低下或無力。",
  },
  {
    signId: "buttress-response",
    group: "postural",
    appearMonth: 6,
    transitionMonth: 8,
    disappearMonth: null,
    ageWindowLabel: "前 6m → 側 7–8m → 後 9–10m（終身保留）",
    redFlagNote: "9–10 個月仍缺乏側向支撐反應，或僅單側伸手支撐，需高度懷疑偏癱或運動發展遲緩。",
  },
  {
    signId: "parachute-reflex",
    group: "postural",
    appearMonth: 7,
    transitionMonth: 8,
    disappearMonth: null,
    ageWindowLabel: "約 8 個月發展完全（終身保留）",
    redFlagNote: "8–9 個月後仍未出現或不對稱（如偏癱），是早期偵測單側腦性麻痺的關鍵檢查。",
  },
  {
    signId: "pincer-grasp",
    group: "postural",
    appearMonth: 9,
    transitionMonth: 11,
    disappearMonth: null,
    ageWindowLabel: "9–11m 指尖捏握 · 10–12m 跳躍反應",
    redFlagNote: "滿 12 個月仍無法以拇指與食指精細捏取小物，需評估精細動作與視覺動作整合發展。",
  },
];
