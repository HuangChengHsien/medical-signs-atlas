export interface LookAlikeRelation {
  targetSignId: string;
  comparisonNote: string;
}

interface LookAlikePair {
  a: string;
  b: string;
  noteForA: string;
  noteForB: string;
}

const CURATED_PAIRS: LookAlikePair[] = [
  {
    a: "chvostek-sign",
    b: "trousseau-sign",
    noteForA: "同為低血鈣神經肌肉興奮徵象，Trousseau 陽性特異度顯著高於 Chvostek。",
    noteForB: "同為低血鈣徵象；約 10% 正常人可出現輕微 Chvostek，常合併判讀。",
  },
  {
    a: "umn-pyramidal-signs",
    b: "lmn-signs",
    noteForA: "核心定位對照：LMN 以肌萎縮、肌束顫動、低張力與反射減弱為主。",
    noteForB: "核心定位對照：UMN 以痙攣、反射亢進、陣攣與 Babinski 陽性為主。",
  },
  {
    a: "babinski-sign",
    b: "chaddock-sign",
    noteForA: "替代錐體徑誘發法：改劃足背外側緣，減少足底敏感或縮腳干擾。",
    noteForB: "經典錐體徑蹠反射徵象，臨床上常與 Chaddock 互補驗證。",
  },
  {
    a: "babinski-sign",
    b: "oppenheim-sign",
    noteForA: "替代錐體徑誘發法：改以指節沿脛骨前緣向下施壓誘發大趾背屈。",
    noteForB: "經典足底劃刺激誘發的錐體徑徵象，常併用確認陽性一致性。",
  },
  {
    a: "babinski-sign",
    b: "rossolimo-reflex",
    noteForA: "輕叩足趾掌側誘發足趾屈曲，同屬上運動神經元／錐體徑徵象。",
    noteForB: "最常併用的上運動神經元大趾背屈徵象。",
  },
  {
    a: "moro-reflex",
    b: "infantile-spasms",
    noteForA: "門診極常見鑑別：點頭痙攣呈「成串反覆發作」、常於剛醒時出現，不可誤當正常驚嚇反射。",
    noteForB: "新生兒／小嬰兒正常驚嚇反射，由突然刺激誘發且單次發生，不會成串反覆。",
  },
  {
    a: "atnr-reflex",
    b: "stnr-reflex",
    noteForA: "STNR 依頸部屈伸（而非轉頭）改變上下肢張力，較晚出現（4–6m）且較晚消失（8–12m）。",
    noteForB: "ATNR 依轉頭方向呈現擊劍姿勢，1–2m 明顯並應於 4–6m 整合消失。",
  },
  {
    a: "head-lag",
    b: "ventral-suspension",
    noteForA: "Floppy baby 核心評估組：腹部懸抱觀察是否呈「倒 U 字」下垂。",
    noteForB: "Floppy baby 核心評估組：拉坐測試滿 4 個月是否仍明顯頭部後仰。",
  },
  {
    a: "head-lag",
    b: "slip-through-sign",
    noteForA: "Floppy baby 核心評估組：腋下垂直懸吊時雙肩無力支撐而向下滑脫。",
    noteForB: "Floppy baby 核心評估組：拉坐測試評估軸心肌張力與頭部控制。",
  },
  {
    a: "ventral-suspension",
    b: "frog-leg-posture",
    noteForA: "仰臥靜態低張力表現：雙髖外展外旋緊貼床面呈青蛙腿。",
    noteForB: "動態懸抱低張力評估：觀察軀幹與頭頸對抗重力的能力。",
  },
  {
    a: "scarf-sign",
    b: "heel-to-ear",
    noteForA: "同屬上肢／下肢被動肌張力與關節伸展度評估（新生兒成熟度與低張力）。",
    noteForB: "同屬被動肌張力評估：Scarf sign 評估上肢肩帶張力，Heel-to-Ear 評估下肢膕繩肌張力。",
  },
  {
    a: "cortical-thumb",
    b: "palmar-grasp",
    noteForA: "生理性手掌抓握應於 3–4 個月消失，與病理性持續內收握拳（皮質拇指）需區分。",
    noteForB: "若超過 3–4 個月仍緊握且拇指內收包於掌心，需警惕皮質拇指與 UMN 病灶。",
  },
  {
    a: "buttress-response",
    b: "parachute-reflex",
    noteForA: "降落傘反射為向下俯衝時的雙手伸直保護，8–9 個月出現且對單側偏癱極敏感。",
    noteForB: "坐姿前／側／後方傾斜時的支撐保護反應（6–10 個月陸續出現）。",
  },
  {
    a: "scissoring-gait",
    b: "circumduction-gait-veering",
    noteForA: "偏癱病患單側下肢僵直以畫圈代償跨步，相較雙側痙攣型剪刀步態呈不對稱。",
    noteForB: "雙側痙攣型腦性麻痺常見髖內收肌過強造成雙膝交錯剪刀步態。",
  },
  {
    a: "circumduction-gait-veering",
    b: "steppage-gait",
    noteForA: "跨閾步態為周邊神經（腓神經／L5）垂足所致高抬腿，無中樞痙攣性畫圈。",
    noteForB: "畫圈步態為中樞 UMN 痙攣偏癱代償動作，常伴隨同側上肢屈曲姿勢。",
  },
  {
    a: "raccoon-eyes",
    b: "battle-sign",
    noteForA: "耳後乳突區瘀斑提示中／後顱窩顱底骨折，常與熊貓眼（前顱窩）並列評估。",
    noteForB: "眼眶周圍瘀斑提示前顱窩顱底骨折，頭部外傷時需一併檢查耳後 Battle sign。",
  },
  {
    a: "setting-sun-sign",
    b: "colliers-sign",
    noteForA: "同屬背側中腦（Parinaud）徵候群表現，Collier's sign 以病理性上眼瞼退縮為主。",
    noteForB: "嬰兒水腦／背側中腦壓迫時眼球向下偏斜露出上方鞏膜，常與眼瞼退縮並存。",
  },
  {
    a: "marcus-gunn-phenomenon",
    b: "afferent-pupillary-defect",
    noteForA: "名稱極易混淆：Marcus Gunn「瞳孔」指相對性傳入瞳孔缺損（RAPD），與下頷眨眼現象不同。",
    noteForB: "名稱極易混淆：Marcus Gunn「現象」指下頷張口時上眼瞼異常上提的連帶運動。",
  },
  {
    a: "afferent-pupillary-defect",
    b: "argyll-robertson-pupil",
    noteForA: "Argyll Robertson 瞳孔為雙側光近反射分離（對光不縮、看近會縮），不同於單側傳入缺損 RAPD。",
    noteForB: "擺動手電筒測試發現患側視神經傳入路徑受損，對光收縮減弱。",
  },
  {
    a: "decerebrate-decorticate-rigidity",
    b: "opisthotonos",
    noteForA: "角弓反張以頸背伸肌極度痙攣反弓為主（常見於腦膜炎、核黃疸、破傷風或嚴重腦病變）。",
    noteForB: "依上肢屈曲（去皮質）或伸直內旋（去大腦）區分紅核上下之腦幹病灶層級。",
  },
  {
    a: "cerebellar-signs",
    b: "romberg-sign",
    noteForA: "重要考點：Romberg 陽性代表後柱「本體感覺」異常（閉眼才晃），小腦病灶張眼即不穩。",
    noteForB: "小腦共濟失調表現為辨距不良、輪替運動障礙與張眼即搖晃，用以與感覺性共濟失調鑑別。",
  },
  {
    a: "dix-hallpike-maneuver",
    b: "caloric-testing-cows",
    noteForA: "冷熱前庭試驗用於昏迷患者腦幹反射或單側前庭功能低下評估（COWS）。",
    noteForB: "用於誘發良性陣發性姿勢性眩暈（BPPV）之旋轉性眼震與眩暈。",
  },
  {
    a: "galeazzi-sign",
    b: "asymmetric-thigh-folds",
    noteForA: "同為嬰兒發展性髖關節發育不良（DDH）理學檢查線索，常合併 Barlow / Ortolani 評估。",
    noteForB: "屈膝觀察雙側膝蓋高度不等（Galeazzi）比單純皮紋不對稱更具特異性。",
  },
  {
    a: "parkinsonian-signs",
    b: "pull-test-retropulsion",
    noteForA: "後拉測試是評估巴金森氏症候群姿勢不穩（postural instability）的標準檢查。",
    noteForB: "整合觀察動作遲緩、齒輪狀僵直、靜止性震顫與小碎步。",
  },
  {
    a: "bulbar-pseudobulbar-signs",
    b: "jaw-reflex-clonus",
    noteForA: "下頷反射亢進或陣攣支持雙側皮質延髓徑（假性延髓 UMN）病灶，而非延髓 LMN 病灶。",
    noteForB: "整合比較延髓（LMN：舌萎縮、肌束顫動）與假性延髓（UMN：情緒失禁、下頷反射亢進）。",
  },
  {
    a: "night-terrors",
    b: "nocturnal-frontal-lobe-epilepsy",
    noteForA: "關鍵鑑別：SHE/NFLE 常同一晚反覆成串、每次動作高度刻板且短於 2 分鐘，可在任何睡眠時段發作。",
    noteForB: "關鍵鑑別：夜驚多發生於入睡前半夜深睡期、每晚通常僅 1 次、動作不刻板且持續數分鐘以上。",
  },
  {
    a: "motor-vocal-tics",
    b: "motor-stereotypies",
    noteForA: "刻板動作發病更早（<3 歲）、雙側對稱節律固定、無前驅衝動，且被呼喚分心時會立刻停止。",
    noteForB: "抽動症多於 4–8 歲起病、具局部前驅衝動與可短暫自我壓抑，且部位與形態會隨時間變化。",
  },
  {
    a: "neonatal-jitteriness",
    b: "neonatal-seizures",
    noteForA: "新生兒抽搐無法以被動屈曲停止、具快慢相陣攣或細微眼動／呼吸暫停，屬急症需 cEEG 與急救評估。",
    noteForB: "新生兒震顫為等速高頻顫抖、刺激誘發、無眼動異常，且輕柔被動屈曲固定肢體即可立刻抑制。",
  },
  {
    a: "sandifer-syndrome",
    b: "infantile-spasms",
    noteForA: "嬰兒點頭痙攣呈成串反覆發作、常於剛醒時出現並伴隨高度失律腦波（hypsarrhythmia），須及早治療。",
    noteForB: "Sandifer 症候群與進食／胃食道逆流高度相關、睡眠中幾乎不發作且發作期腦波正常。",
  },
  {
    a: "shuddering-attacks",
    b: "infantile-spasms",
    noteForA: "嬰兒點頭痙攣常呈成串點頭／屈曲或伸直痙攣且伴發展退步，屬神經科急症。",
    noteForB: "良性顫抖發作短暫（1–3 秒）如打冷顫、意識完全清醒且無發作後嗜睡，video-EEG 正常。",
  },
  {
    a: "shuddering-attacks",
    b: "motor-stereotypies",
    noteForA: "刻板動作持續較久（數秒至數分鐘）且常見拍手／搖晃，被叫名字可立即中斷。",
    noteForB: "顫抖發作極短暫（1–3 秒）呈高頻寒顫樣抖動，發作完立刻恢復原本活動。",
  },
  {
    a: "breath-holding-spells",
    b: "neonatal-seizures",
    noteForA: "新生兒抽搐僅見於出生 28 天內，不需前置哭鬧誘因、可在睡眠中發作，且伴隨異常腦波放電；單憑年齡即可與屏氣發作區分。",
    noteForB: "屏氣發作好發 6 個月至 6 歲，必定有哭鬧或驚嚇等前置誘因，不會在睡夢中自發出現；新生兒期不會發生。",
  },
];

const LOOK_ALIKE_MAP: Record<string, LookAlikeRelation[]> = {};

for (const pair of CURATED_PAIRS) {
  if (!LOOK_ALIKE_MAP[pair.a]) LOOK_ALIKE_MAP[pair.a] = [];
  if (!LOOK_ALIKE_MAP[pair.b]) LOOK_ALIKE_MAP[pair.b] = [];

  LOOK_ALIKE_MAP[pair.a].push({
    targetSignId: pair.b,
    comparisonNote: pair.noteForA,
  });
  LOOK_ALIKE_MAP[pair.b].push({
    targetSignId: pair.a,
    comparisonNote: pair.noteForB,
  });
}

export function getLookAlikeRelations(signId: string): LookAlikeRelation[] {
  return LOOK_ALIKE_MAP[signId] ?? [];
}
