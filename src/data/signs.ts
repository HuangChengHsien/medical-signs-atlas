import type { CategoryMeta, SignEntry } from "@/types/signs";
import { NEURO_EXAM_SIGNS } from "./neuroExamSigns";
import { PEDIATRIC_NEUROLOGY_SIGNS } from "./pediatricNeurologySigns";
import { SLEEP_PAROXYSMAL_SIGNS } from "./sleepParoxysmalSigns";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "neurodevelopment",
    labelZh: "神經發展與原始反射",
    labelEn: "Neurodevelopment",
    description: "嬰幼兒神經發展里程碑、原始反射殘留與肌張力異常",
  },
  {
    id: "neurological-exam",
    labelZh: "神經學檢查",
    labelEn: "Neurological Exam",
    description: "上下運動神經元、腦膜刺激與顱神經臨床檢查徵象",
  },
  {
    id: "pediatrics",
    labelZh: "兒科常見徵象",
    labelEn: "Pediatrics",
    description: "兒科門診與病房高頻觀察之神經與肌肉骨骼徵象",
  },
  {
    id: "metabolic-electrolyte",
    labelZh: "代謝與電解質",
    labelEn: "Metabolic & Electrolyte",
    description: "低血鈣、低血鎂等電解質失衡造成的神經肌肉興奮徵象",
  },
  {
    id: "movement-disorders",
    labelZh: "動作與步態異常",
    labelEn: "Movement & Gait",
    description: "痙攣、肌無力、小腦共濟失調、巴金森氏症候群與特殊動作障礙",
  },
  {
    id: "ophthalmology-brainstem",
    labelZh: "眼科、顱內壓與腦幹",
    labelEn: "Ophthalmology & Brainstem",
    description: "眼球運動、瞳孔、眼底、顱內壓升高與腦幹反射徵象",
  },
  {
    id: "neurocutaneous-cranial",
    labelZh: "神經皮膚與頭顱外觀",
    labelEn: "Neurocutaneous & Cranial",
    description: "神經皮膚症候群斑塊、脊柱裂皮膚徵象與特殊頭顱及口腔外觀",
  },
  {
    id: "neuroimaging",
    labelZh: "神經影像學徵象",
    labelEn: "Neuroimaging Signs",
    description: "腦部 MRI 與頭顱 X 光之經典神經影像診斷徵象",
  },
  {
    id: "sleep-paroxysmal",
    labelZh: "睡眠與陣發性事件",
    labelEn: "Sleep & Paroxysmal Events",
    description: "夜驚、夜間額葉癲癇、屏氣發作、Sandifer、抽動、刻板動作與新生兒震顫鑑別",
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
);

export const INITIAL_SIGNS: SignEntry[] = [
  {
    id: "chvostek-sign",
    name: "Chvostek Sign",
    zhName: "沃斯特克氏徵象（面神經叩擊徵）",
    aliases: ["Chvostek's sign", "Facial nerve tap sign", "Chovstek"],
    conditions: [
      {
        name: "Hypocalcemia",
        zhName: "低血鈣",
        aliases: ["low calcium", "hypoparathyroidism", "副甲狀腺功能低下"],
      },
      {
        name: "Tetany",
        zhName: "手足抽搐",
        aliases: ["neuromuscular irritability"],
      },
      {
        name: "Hypomagnesemia",
        zhName: "低血鎂",
      },
    ],
    categories: ["metabolic-electrolyte", "neurological-exam"],
    elicitation:
      "輕叩耳前約 2 公分、顴骨弓下方（面神經主幹經過處）的臉頰皮膚。",
    positiveFinding:
      "同側嘴角、鼻翼或眼輪匝肌出現短暫不自主抽動（twitching）。",
    clinicalPearl:
      "注意鑑別：臨床上常被誤記為 hypercalcemia（高血鈣），實際上 Chvostek sign 是 hypocalcemia（低血鈣）導致神經肌肉興奮性上升的經典表現。約 10% 正常人也可能呈輕微陽性，需搭配 Trousseau sign 與血清離子鈣判讀。",
    youtubeSearchQuery: "Chvostek sign hypocalcemia clinical examination",
    videos: [
      {
        id: "chvostek-1",
        youtubeId: "UIWS70nW7jo",
        title: "Chvostek Sign 臨床示範 #1",
        startSeconds: 0,
        note: "輕叩耳前面神經處誘發同側嘴角與臉部抽動",
      },
      {
        id: "chvostek-2",
        youtubeId: "Otr31h2sfug",
        title: "Chvostek Sign 臨床示範 #2",
        startSeconds: 0,
        note: "低血鈣病患陽性面神經叩擊反應觀察",
      },
    ],
  },
  {
    id: "trousseau-sign",
    name: "Trousseau Sign",
    zhName: "特魯索氏徵象（腕足痙攣徵）",
    aliases: ["Trousseau's sign", "Trousseau sign of latent tetany", "Carpopedal spasm"],
    conditions: [
      {
        name: "Hypocalcemia",
        zhName: "低血鈣",
        aliases: ["low calcium", "hypoparathyroidism"],
      },
      {
        name: "Latent Tetany",
        zhName: "潛伏性手足抽搐",
      },
      {
        name: "Hypomagnesemia",
        zhName: "低血鎂",
      },
    ],
    categories: ["metabolic-electrolyte", "neurological-exam"],
    elicitation:
      "於上臂綁上血壓計壓脈帶，加壓至高於收縮壓約 20 mmHg 並維持 3 分鐘。",
    positiveFinding:
      "出現典型腕足痙攣（carpopedal spasm）：手腕與掌指關節屈曲、指間關節伸直、拇指內收呈「助產士手（main d'accoucheur）」。",
    clinicalPearl:
      "相較於 Chvostek sign，Trousseau sign 對低血鈣的敏感度與特異度皆更高（特異度 > 95%），但檢查過程病患可能感到不適。",
    youtubeSearchQuery: "Trousseau sign hypocalcemia carpopedal spasm",
    videos: [
      {
        id: "trousseau-1",
        youtubeId: "3uub18XFuyM",
        title: "Trousseau Sign | Hypocalcemia",
        channel: "Medical Education | Dr John Kiel",
        startSeconds: 0,
        note: "壓脈帶加壓誘發典型腕足痙攣（carpopedal spasm）示範",
      },
      {
        id: "trousseau-2",
        youtubeId: "p2hnxQTmwuY",
        title: "Trousseau's Sign of Latent Tetany During Hypocalcemia",
        channel: "RegisteredNurseRN",
        startSeconds: 0,
        note: "臨床操作步驟與助產士手（main d'accoucheur）表現解析",
      },
    ],
  },
  {
    id: "gowers-sign",
    name: "Gowers' Sign",
    zhName: "高爾斯氏徵象",
    aliases: ["Gower sign", "Gowers maneuver", "climbing up oneself"],
    conditions: [
      {
        name: "Duchenne Muscular Dystrophy",
        zhName: "裘馨氏肌肉失養症",
        aliases: ["DMD", "muscular dystrophy"],
      },
      {
        name: "Becker Muscular Dystrophy",
        zhName: "貝克氏肌肉失養症",
        aliases: ["BMD"],
      },
      {
        name: "Proximal Muscle Weakness",
        zhName: "近端肌無力",
        aliases: ["SMA", "spinal muscular atrophy", "myopathy"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "movement-disorders"],
    elicitation:
      "請孩童從地板坐姿或仰臥姿勢自行站起來，觀察起身動作順序。",
    positiveFinding:
      "因骨盆帶與大腿近端肌群無力，孩童會先翻身成四肢著地，再以雙手扶住膝蓋與大腿「沿著自己雙腿往上爬」才能站直。",
    clinicalPearl:
      "典型出現於 3–5 歲男童，常合併小腿假性肥大（pseudohypertrophy）與 CK 值顯著上升；但任何造成近端下肢無力的肌病或脊髓性肌肉萎縮症（SMA）皆可能陽性。",
    youtubeSearchQuery: "Gowers sign Duchenne muscular dystrophy pediatrics",
    videos: [
      {
        id: "gowers-1",
        youtubeId: "0q0zzQuDthU",
        title: "Gowers Sign of Duchenne Muscular Dystrophy",
        channel: "EM Note",
        startSeconds: 0,
        note: "近端肌無力孩童以雙手沿雙腿往上撐起站立的典型動作",
      },
      {
        id: "gowers-2",
        youtubeId: "0htikR11nU8",
        title: "Gowers' Sign - Everything You Need To Know",
        channel: "Dr. Nabil Ebraheim",
        startSeconds: 0,
        note: "生物力學機轉與裘馨氏肌肉失養症（DMD）鑑別重點",
      },
    ],
  },
  {
    id: "moro-reflex",
    name: "Moro Reflex",
    zhName: "莫洛反射（驚嚇反射）",
    aliases: ["Startle reflex", "Moro response"],
    conditions: [
      {
        name: "Normal Neonatal Primitive Reflex",
        zhName: "正常新生兒原始反射",
        aliases: ["infant development", "newborn exam"],
      },
      {
        name: "Brachial Plexus Injury",
        zhName: "臂神經叢損傷",
        aliases: ["Erb palsy", "clavicle fracture", "鎖骨骨折"],
      },
      {
        name: "Cerebral Palsy",
        zhName: "腦性麻痺",
        aliases: ["CP", "neurodevelopmental delay", "發展遲緩"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "支撐嬰兒頭頸與背部呈半坐姿，突然讓頭部輕微向後落下約數公分（手仍安全托住）。",
    positiveFinding:
      "第一階段雙臂對稱向外伸展、手指張開；第二階段雙臂向胸前內收抱合，常伴隨哭聲。",
    clinicalPearl:
      "正常於出生時即存在，約 4–6 個月大時消失。若單側不對稱須排查鎖骨骨折或臂神經叢損傷（Erb's palsy）；若超過 6 個月仍強烈殘留，須警覺中樞神經系統病變或腦性麻痺。",
    youtubeSearchQuery: "Moro reflex newborn pediatric neurological exam",
    videos: [
      {
        id: "moro-1",
        youtubeId: "7oD6set72lo",
        title: "Newborn Normal: Primitive Reflexes - Moro",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "新生兒標準莫洛反射誘發與對稱雙臂外展抱合觀察",
      },
      {
        id: "moro-2",
        youtubeId: "6AfkNg1i_LM",
        title: "Moro Reflex Newborn Test | Pediatric Assessment",
        channel: "RegisteredNurseRN",
        startSeconds: 0,
        note: "檢查技巧、正常消失月齡與不對稱異常警訊",
      },
      {
        id: "moro-3",
        youtubeId: "61wM8ot8Vao",
        title: "What Is the Moro Reflex? | Ask Cleveland Clinic's Expert",
        channel: "Cleveland Clinic",
        startSeconds: 0,
        note: "兒科醫師解說驚嚇反射的臨床意義與發展時程",
      },
    ],
  },
  {
    id: "atnr-reflex",
    name: "Asymmetric Tonic Neck Reflex (ATNR)",
    zhName: "非對稱性張力性頸反射（擊劍反射）",
    aliases: ["Fencing reflex", "Fencing posture", "ATNR"],
    conditions: [
      {
        name: "Normal Infant Primitive Reflex",
        zhName: "正常嬰兒原始反射",
      },
      {
        name: "Cerebral Palsy",
        zhName: "腦性麻痺",
        aliases: ["CP", "UMN lesion"],
      },
      {
        name: "Neurodevelopmental Delay",
        zhName: "神經發展遲緩",
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒仰臥放鬆時，輕輕將其頭部轉向一側並維持數秒。",
    positiveFinding:
      "臉部朝向側的上下肢伸直，後腦側的上下肢屈曲，呈現經典「擊劍姿勢（fencing posture）」。",
    clinicalPearl:
      "正常約於 1 個月出現、4–6 個月整合消失。任何年齡出現「強制性（obligatory）」ATNR（無法自行擺脫該姿勢）或超過 6–7 個月仍持續存在，皆屬異常，會妨礙翻身與雙手中線操作能力。",
    youtubeSearchQuery: "Asymmetric tonic neck reflex ATNR fencing infant",
    videos: [
      {
        id: "atnr-1",
        youtubeId: "dPyBzlD-854",
        title: "Baby - Asymmetric Tonic Neck Reflex (ATNR)",
        channel: "betapicts",
        startSeconds: 0,
        note: "嬰兒轉頭時出現經典「擊劍姿勢（fencing posture）」實拍",
      },
      {
        id: "atnr-2",
        youtubeId: "WPsrTrM3n4k",
        title: "Tonic Neck Reflex in Infant Newborn",
        channel: "RegisteredNurseRN",
        startSeconds: 0,
        note: "兒科神經發展評估中的 ATNR 檢查方式與整合時間",
      },
    ],
  },
  {
    id: "head-lag",
    name: "Head Lag (Pull-to-Sit)",
    zhName: "拉坐頭部後仰（Head Lag）",
    aliases: ["Pull to sit maneuver", "Traction response", "Floppy infant"],
    conditions: [
      {
        name: "Infantile Hypotonia",
        zhName: "嬰兒低張力",
        aliases: ["floppy baby", "低張兒"],
      },
      {
        name: "Autism Spectrum Disorder (Early Motor Marker)",
        zhName: "自閉症類群早期動作風險指標",
        aliases: ["ASD", "neurodevelopmental delay", "發展遲緩"],
      },
      {
        name: "Spinal Muscular Atrophy",
        zhName: "脊髓性肌肉萎縮症",
        aliases: ["SMA", "Werdnig-Hoffmann disease"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒仰臥時，檢查者握住其雙手腕輕柔緩慢地將其拉向坐姿，觀察頭部與軀幹的相對角度。",
    positiveFinding:
      "頭部明顯向後垂落、無法跟隨軀幹保持在同一直線上。",
    clinicalPearl:
      "新生兒輕微 head lag 屬正常，但到了 4–6 個月大時應已具備穩定頭控。6 個月後仍明顯 head lag 是中樞或周邊低張力、神經發展遲緩的重要紅旗徵象（red flag）。",
    youtubeSearchQuery: "head lag pull to sit hypotonia infant exam",
    videos: [
      {
        id: "head-lag-1",
        youtubeId: "UYh6BU_tXJQ",
        title: "4 Month Old Babies in Pull to Sit, Typical and Atypical Development",
        channel: "Pathways.org",
        startSeconds: 0,
        note: "4 個月大嬰兒正常頭控 vs. 非典型頭部後仰（head lag）並排對照",
      },
      {
        id: "head-lag-2",
        youtubeId: "5FSpzeramAM",
        title: "Head Control - Pull up to Sitting: Low Tone Infant",
        channel: "Pediatric Physical Therapy Exercises",
        startSeconds: 0,
        note: "低張力嬰兒拉坐觀察與頭控訓練示範",
      },
    ],
  },
  {
    id: "setting-sun-sign",
    name: "Setting-Sun Sign",
    zhName: "落日眼徵象",
    aliases: ["Sunset eyes", "Sunsetting eyes"],
    conditions: [
      {
        name: "Hydrocephalus",
        zhName: "水腦症",
        aliases: ["VP shunt malfunction", "引流管阻塞"],
      },
      {
        name: "Increased Intracranial Pressure",
        zhName: "顱內壓升高",
        aliases: ["IICP", "intracranial hypertension"],
      },
      {
        name: "Kernicterus",
        zhName: "核黃疸",
      },
    ],
    categories: [
      "ophthalmology-brainstem",
      "pediatrics",
      "neurological-exam",
      "neurodevelopment",
    ],
    elicitation:
      "自然觀察嬰兒平視或輕微改變頭部位置時的眼球位置。",
    positiveFinding:
      "雙眼持續向下凝視、上眼瞼回縮，導致虹膜上方露出明顯白色鞏膜，宛如夕陽西下。",
    clinicalPearl:
      "源自中腦背側（上丘/頂蓋區）受壓迫造成向上凝視麻痺。在嬰兒合併頭圍快速增加、前囟門膨出或嘔吐嗜睡時，為急性水腦或顱內壓升高的重要警訊。",
    youtubeSearchQuery: "setting sun sign hydrocephalus infant eyes",
    videos: [
      {
        id: "setting-sun-1",
        youtubeId: "Q6Y1fuQtuus",
        title: "Sunset Eye Sign (Setting Sun Phenomenon)",
        channel: "Emergency Medicine Education",
        startSeconds: 0,
        note: "水腦與顱內壓升高嬰兒雙眼向下凝視、上方露出白鞏膜表現",
      },
      {
        id: "setting-sun-2",
        youtubeId: "QAd6dUZ3fK0",
        title: "Setting-sun sign | Raised Intracranial Pressure in Infants",
        channel: "NEURON BUNDLE",
        startSeconds: 0,
        note: "落日眼徵象的解剖機轉與水腦紅旗警訊",
      },
    ],
  },
  {
    id: "babinski-sign",
    name: "Babinski Sign",
    zhName: "巴賓斯基徵象（蹠反射異常）",
    aliases: ["Babinski reflex", "Extensor plantar response", "Upgoing toe"],
    conditions: [
      {
        name: "Upper Motor Neuron Lesion",
        zhName: "上運動神經元病變",
        aliases: ["UMN", "corticospinal tract lesion", "錐體束病變"],
      },
      {
        name: "Stroke",
        zhName: "腦中風",
        aliases: ["CVA"],
      },
      {
        name: "Spinal Cord Injury",
        zhName: "脊髓損傷",
        aliases: ["myelopathy", "multiple sclerosis"],
      },
    ],
    categories: ["neurological-exam"],
    elicitation:
      "以鈍頭器械沿足底外側由腳跟向前劃至小趾下方，再向內轉至大趾蹠骨頭。",
    positiveFinding:
      "大腳趾向上背屈（dorsiflexion），其餘四趾呈扇形張開（fanning）。",
    clinicalPearl:
      "兒科關鍵：1 歲以前（部分可至 18–24 個月）因錐體束髓鞘化尚未完成，雙側 Babinski 陽性屬於正常生理現象；但單側不對稱或 2 歲以上仍陽性則提示 UMN 病變。",
    youtubeSearchQuery: "Babinski sign extensor plantar response clinical",
    videos: [
      {
        id: "babinski-1",
        youtubeId: "DkMN6u6Hcts",
        title: "Plantar Reflex or Babinski Sign",
        channel: "Clinical Examination Videos",
        startSeconds: 0,
        note: "成人陽性大趾背屈與腳趾扇形張開臨床示範",
      },
      {
        id: "babinski-2",
        youtubeId: "b2QKXOzD8sA",
        title: "Babinski Reflex in Infants - Clinical Examination",
        channel: "AMBOSS",
        startSeconds: 0,
        note: "嬰兒生理性 Babinski 反射示範（與成人 UMN 病變區別）",
      },
      {
        id: "babinski-3",
        youtubeId: "gT2fPc_57IU",
        title: "The Babinski Sign or Reflex | Upper Motor Neuron Lesion",
        channel: "Physiotutors",
        startSeconds: 0,
        note: "足底劃線路徑與上運動神經元病變判讀技巧",
      },
    ],
  },
  {
    id: "ankle-clonus",
    name: "Ankle Clonus",
    zhName: "踝陣攣",
    aliases: ["Sustained clonus", "Foot clonus"],
    conditions: [
      {
        name: "Upper Motor Neuron Lesion",
        zhName: "上運動神經元病變",
        aliases: ["UMN", "spasticity", "痙攣"],
      },
      {
        name: "Cerebral Palsy",
        zhName: "腦性麻痺",
        aliases: ["CP"],
      },
      {
        name: "Serotonin Syndrome",
        zhName: "血清素症候群",
      },
    ],
    categories: ["neurological-exam", "movement-disorders"],
    elicitation:
      "膝蓋微彎放鬆，檢查者一手托住小腿，另一手快速且持續地將足部向上背屈（dorsiflexion）並保持壓力。",
    positiveFinding:
      "踝關節出現規律、節奏性的反覆蹠屈與背屈抽動（> 3–4 下或持續性 sustained clonus）。",
    clinicalPearl:
      "新生兒前 2–3 個月偶可見短暫 2–3 下不持續陣攣；若為持續性（sustained）或左右不對稱，強烈提示上運動神經元病變或痙攣型腦性麻痺。",
    youtubeSearchQuery: "ankle clonus sustained neurological examination",
    videos: [
      {
        id: "clonus-1",
        youtubeId: "4SrhgjGIZ30",
        title: "Clonus after a Stroke | NEJM",
        channel: "NEJM Group",
        startSeconds: 0,
        note: "NEJM 臨床影像：快速背屈後出現持續規律性踝陣攣（sustained clonus）",
      },
      {
        id: "clonus-2",
        youtubeId: "AXEezuC70M0",
        title: "Ankle Clonus: What It Looks Like and How to Test It",
        channel: "André Mansoor",
        startSeconds: 0,
        note: "檢查手勢要領與非持續性 vs. 持續性陣攣分辨",
      },
    ],
  },
  {
    id: "scissoring-gait",
    name: "Scissoring Gait",
    zhName: "剪刀步態",
    aliases: [
      "Scissoring",
      "Scissor gait",
      "Spastic diplegia gait",
      "Adductor spasticity",
      "剪刀腳",
    ],
    conditions: [
      {
        name: "Spastic Diplegic Cerebral Palsy",
        zhName: "痙攣型雙側腦性麻痺",
        aliases: ["CP", "cerebral palsy", "早產兒腦室周圍白質軟化", "PVL"],
      },
      {
        name: "Hereditary Spastic Paraplegia",
        zhName: "遺傳性痙攣性截癱",
        aliases: ["HSP"],
      },
    ],
    categories: ["neurodevelopment", "movement-disorders", "pediatrics"],
    elicitation:
      "觀察孩童獨立或扶助行走時的下肢擺動與雙膝間距，或在懸吊抱起嬰兒時觀察雙腿交叉情形。",
    positiveFinding:
      "因雙側髖關節內收肌群（adductors）痙攣，雙腿內旋、膝蓋相互摩擦或交錯如剪刀狀，常合併墊腳尖（equinus）步態。",
    clinicalPearl:
      "常見於早產兒合併腦室周圍白質軟化症（PVL）所導致的痙攣型雙側腦性麻痺；早期復健與張力評估有助預防髖關節半脫位。",
    youtubeSearchQuery: "scissoring gait spastic diplegia cerebral palsy",
    videos: [
      {
        id: "scissoring-1",
        youtubeId: "lGYGhoL8bjw",
        title: "CP Diplegic Scissoring Gait",
        channel: "Dr. Khaqan Jahangir Janjua",
        startSeconds: 0,
        note: "痙攣型雙側腦性麻痺孩童行走時的典型剪刀交叉步態",
      },
      {
        id: "scissoring-2",
        youtubeId: "iCluxz--HtU",
        title: "Scissoring Gait with Spastic Hip Adductors",
        channel: "Dr. Khaqan Jahangir Janjua",
        startSeconds: 0,
        note: "髖內收肌群與小腿痙攣導致雙膝內旋交錯的臨床觀察",
      },
    ],
  },
  {
    id: "infantile-spasms",
    name: "Infantile Spasms (Salaam Spasms)",
    zhName: "嬰兒點頭痙攣（韋斯特症候群）",
    aliases: ["West syndrome", "Epileptic spasms", "Jackknife seizures", "點頭癲癇"],
    conditions: [
      {
        name: "West Syndrome",
        zhName: "韋斯特症候群",
        aliases: ["IESS", "infantile epileptic spasms syndrome"],
      },
      {
        name: "Tuberous Sclerosis Complex",
        zhName: "結節性硬化症",
        aliases: ["TSC"],
      },
      {
        name: "Neurodevelopmental Regression",
        zhName: "神經發展倒退",
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "movement-disorders"],
    elicitation:
      "觀察嬰兒剛睡醒或入睡前後是否出現成群（cluster）的突發動作，家屬手機錄影極具診斷價值。",
    positiveFinding:
      "突發且短暫（約 1–2 秒）的頸部、軀幹突然前彎「點頭」並伴隨雙臂外展或抱胸（salaam / jackknife 姿勢），每隔數秒反覆發作、成群出現。",
    clinicalPearl:
      "好發於 3–12 個月嬰兒，常被誤認為「腸絞痛」或「受驚嚇」。屬於神經科急症，需盡速安排腦波（hypsarrhythmia）與治療以降低對認知與發展的長期影響。",
    youtubeSearchQuery: "infantile spasms West syndrome clinical video",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Epileptic Spasms 官方影片庫",
        url: "https://www.epilepsydiagnosis.org/seizure/epileptic-spasms-overview",
        note: "ILAE 官方點頭痙攣 semiology 與 Video-EEG（免費登入觀看）",
      },
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — West Syndrome 症候群總覽",
        url: "https://www.epilepsydiagnosis.org/syndrome/west-syndrome-overview",
        note: "West Syndrome / IESS 官方診斷標準與腦波特徵",
      },
    ],
    videos: [
      {
        id: "infantile-spasms-1",
        youtubeId: "ANLBdhD-aq8",
        title: "West Syndrome / Infantile Spasms - Clinical Video with EEG",
        channel: "Neuro clinics",
        startSeconds: 0,
        note: "嬰兒成群點頭痙攣（salaam spasms）臨床表現與腦波對照",
      },
      {
        id: "infantile-spasms-2",
        youtubeId: "2JpJwHlGVkU",
        title: "Infantile Spasms - 2 Minutes Could Save Your Child's Life",
        channel: "CURE Epilepsy",
        startSeconds: 0,
        note: "高警覺宣導影片：快速辨識容易被誤認為腸絞痛或驚嚇的點頭發作",
      },
    ],
  },
  {
    id: "kernig-brudzinski",
    name: "Kernig & Brudzinski Signs",
    zhName: "克爾尼格與布魯津斯基徵象（腦膜刺激徵）",
    aliases: ["Kernig sign", "Brudzinski sign", "Meningismus", "Nuchal rigidity"],
    conditions: [
      {
        name: "Meningitis",
        zhName: "腦膜炎",
        aliases: ["bacterial meningitis", "viral meningitis"],
      },
      {
        name: "Subarachnoid Hemorrhage",
        zhName: "蜘蛛膜下腔出血",
        aliases: ["SAH"],
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "Kernig：仰臥髖膝各屈曲 90 度後嘗試伸直膝關節。Brudzinski：仰臥時被動將病患頸部向前屈曲。",
    positiveFinding:
      "Kernig 陽性為伸膝受阻並誘發大腿後側/背部疼痛；Brudzinski 陽性為屈頸時雙側髖膝不自主屈曲上提。",
    clinicalPearl:
      "兩者特異度高但敏感度有限，尤其在嬰幼兒與年長者常為陰性；因此「陰性結果不能排除腦膜炎」，仍須結合發燒、意識變化與前囟門狀態綜合判斷。",
    youtubeSearchQuery: "Kernig and Brudzinski sign meningitis clinical exam",
    videos: [
      {
        id: "kernig-1",
        youtubeId: "L8nLQagBAjg",
        title: "Kernig's and Brudzinski's Signs of Meningitis",
        channel: "EM Note",
        startSeconds: 0,
        note: "腦膜刺激徵（Kernig 與 Brudzinski）檢查步驟與陽性表現示範",
      },
      {
        id: "kernig-2",
        youtubeId: "bu02t4WUikY",
        title: "Brudzinski and Kernig Signs | Quick Bedside Tests for Meningitis",
        channel: "MedTime with Khan",
        startSeconds: 0,
        note: "床邊快速檢查重點與敏感度／特異度提醒",
      },
    ],
  },
  {
    id: "ventral-suspension",
    name: "Ventral Suspension",
    zhName: "腹部懸抱（Ventral Suspension）",
    aliases: [
      "Inverted U sign",
      "Inverted comma",
      "Horizontal suspension",
      "Rag doll posture",
      "倒逗號姿勢",
    ],
    conditions: [
      {
        name: "Infantile Hypotonia",
        zhName: "嬰兒低張力",
        aliases: ["floppy infant", "低張兒", "倒U字型"],
      },
      {
        name: "Hypertonia / Spasticity",
        zhName: "肌張力過高／痙攣",
        aliases: ["cerebral palsy", "腦性麻痺"],
      },
      {
        name: "Neurodevelopmental Assessment",
        zhName: "神經發育評估",
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "檢查者以單手或雙手平托支撐嬰兒胸腹部，將其水平懸空抱起，觀察頭部、軀幹與四肢的抗重力姿勢。",
    positiveFinding:
      "正常滿 1 個月嬰兒頭與軀幹可成一直線、四肢自然半屈曲；異常低張力時軀幹過軟下垂、頭部與四肢垂落呈「倒 U 字型 / 倒逗號姿勢（inverted-U / inverted comma）」；異常高張力或痙攣嬰兒則會出現頸部與雙腿持續過度伸展。",
    clinicalPearl:
      "與頭部牽引（head traction）同為評估 0–4 個月嬰兒軀幹肌張力的核心床邊檢查；到了 2–4 個月時，腹部懸抱應可見頭部明顯抬起、肩部與臀部外張。",
    youtubeSearchQuery: "ventral suspension newborn normal abnormal hypotonia",
    videos: [
      {
        id: "ventral-1",
        youtubeId: "jDVxvZ913pA",
        title: "Newborn Normal: Positions - Ventral Suspension",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "正常新生兒腹部懸抱：頭部與軀幹維持對齊、四肢微屈曲",
      },
      {
        id: "ventral-2",
        youtubeId: "ESexo_zeoS0",
        title: "Newborn Abnormal: Positions - Ventral Suspension",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "低張力異常表現：軀幹軟垂呈倒 U 字型、頭與四肢無抗重力支撐",
      },
      {
        id: "ventral-3",
        youtubeId: "4kbYwG2oDac",
        title: "Positions, Ventral Suspension - Newborn Abnormal (MRCP)",
        channel: "Dr. Prodigious",
        startSeconds: 0,
        note: "MRCP 兒科臨床檢查：低張嬰兒腹部懸抱示範",
      },
    ],
  },
  {
    id: "palmar-grasp",
    name: "Palmar Grasp Reflex",
    zhName: "手掌抓握反射",
    aliases: ["Palmar reflex", "Grasp reflex", "手把握反射"],
    conditions: [
      {
        name: "Normal Neonatal Primitive Reflex",
        zhName: "正常新生兒原始反射",
      },
      {
        name: "Brachial Plexus Injury",
        zhName: "臂神經叢損傷",
        aliases: ["Klumpke palsy", "asymmetry"],
      },
      {
        name: "Frontal Lobe Lesion (Reappearance)",
        zhName: "額葉病變（成人重新出現）",
        aliases: ["frontal release sign", "額葉釋放徵象"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "neurological-exam"],
    elicitation:
      "嬰兒仰臥且頭置中線時，以手指由尺側輕觸並按壓嬰兒掌心。",
    positiveFinding:
      "引起強烈手指屈曲抓握，力道之強甚至可短暫將嬰兒拉起。",
    clinicalPearl:
      "妊娠 28 週出現、32 週發展完成，正常持續至 2–3 個月大逐漸減弱消失。若缺如、雙側不對稱、或超過 3–6 個月仍持續拳握無法張開屬異常警兆；成人重新出現則提示額葉病變。",
    youtubeSearchQuery: "palmar grasp reflex newborn clinical examination",
    videos: [
      {
        id: "palmar-1",
        youtubeId: "6tPXGSxEkm0",
        title: "Grasping Reflexes - Clinical Examination",
        channel: "AMBOSS",
        startSeconds: 0,
        note: "AMBOSS 臨床示範：手掌與腳掌抓握反射誘發技巧與判讀",
      },
      {
        id: "palmar-2",
        youtubeId: "z8gC6KadkUs",
        title: "How to Test Grasp Reflexes in Babies",
        channel: "Lecturio Medical",
        startSeconds: 0,
        note: "新生兒手把握反射檢查重點與異常不對稱意義",
      },
    ],
  },
  {
    id: "plantar-grasp",
    name: "Plantar Grasp Reflex",
    zhName: "腳掌抓握反射",
    aliases: ["Plantar grasp", "Foot grasp reflex"],
    conditions: [
      {
        name: "Normal Infant Primitive Reflex",
        zhName: "正常嬰兒原始反射",
      },
      {
        name: "Central Nervous System Abnormality",
        zhName: "中樞神經系統異常",
        aliases: ["cerebral palsy", "腦性麻痺", "neurodevelopmental delay"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "以拇指或食指輕壓嬰兒腳掌前緣（趾根下方足底）。",
    positiveFinding:
      "腳趾立即向下屈曲內縮包覆檢查者手指（抓握反應）。",
    clinicalPearl:
      "新生兒期腳掌抓握反射通常較手掌抓握反射更強且持續更久，約至 8–9 個月大（學站與學步前）才會整合消失。若缺如、不對稱或 1 歲後仍殘留，會影響站立與行走平衡。",
    youtubeSearchQuery: "plantar grasp reflex newborn infant exam",
    videos: [
      {
        id: "plantar-1",
        youtubeId: "KOmMFNPjLVo",
        title: "Plantar Grasp Reflex in Infant Newborn",
        channel: "RegisteredNurseRN",
        startSeconds: 0,
        note: "新生兒足底按壓誘發腳趾屈曲抓握示範",
      },
      {
        id: "plantar-2",
        youtubeId: "OVUsJfWRVxk",
        title: "Plantar Grasp Reflex - Primitive Reflex",
        channel: "NEURON BUNDLE",
        startSeconds: 0,
        note: "腳掌抓握反射與 Babinski 反射之差異與消失月齡",
      },
    ],
  },
  {
    id: "rooting-sucking",
    name: "Rooting & Sucking Reflex",
    zhName: "覓乳與吸吮反射",
    aliases: ["Rooting reflex", "Sucking reflex", "Suck-swallow reflex"],
    conditions: [
      {
        name: "Normal Neonatal Brainstem Reflex",
        zhName: "正常新生兒腦幹反射",
        aliases: ["feeding readiness", "cranial nerves V VII IX XII"],
      },
      {
        name: "CNS Depression / Encephalopathy",
        zhName: "中樞神經抑制／腦病變",
        aliases: ["HIE", "prematurity", "早產兒"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "neurological-exam"],
    elicitation:
      "覓乳反射：輕觸一側嘴角或臉頰；吸吮反射：以戴手套之手指輕觸唇部或放入口中上顎前部。",
    positiveFinding:
      "刺激嘴角時嬰兒轉頭張口向同側尋找刺激源（rooting）；手指入口後出現規律有力的吸吮動作（sucking）。",
    clinicalPearl:
      "覓乳反射於妊娠 32 週出現、36 週發展完成，出生 1 個月後逐漸不明顯（約 3–4 個月消失）。吸吮與覓乳減弱常是新生兒敗血症、缺氧缺血性腦病變（HIE）或早產未成熟的早期警訊。",
    youtubeSearchQuery: "rooting sucking reflex newborn clinical exam",
    videos: [
      {
        id: "rooting-1",
        youtubeId: "_Vs7_aHfOy8",
        title: "Newborn Normal: Primitive Reflexes - Suck, Root",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "正常新生兒覓乳與吸吮反射臨床示範",
      },
      {
        id: "rooting-2",
        youtubeId: "a4qCKU45ucY",
        title: "Newborn Abnormal: Primitive Reflexes - Suck, Root",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "異常／減弱之覓乳與吸吮反射對照觀察",
      },
      {
        id: "rooting-3",
        youtubeId: "dOP6BhIHYTM",
        title: "Newborn Sucking Reflex in Infant | Pediatric Assessment",
        channel: "RegisteredNurseRN",
        startSeconds: 0,
        note: "兒科評估吸吮節律與力道的實務要領",
      },
    ],
  },
  {
    id: "placing-stepping",
    name: "Placing & Stepping Reflex",
    zhName: "縮腳與踏步反射",
    aliases: ["Placing reflex", "Stepping reflex", "Walking reflex", "自動踏步反射"],
    conditions: [
      {
        name: "Normal Neonatal Primitive Reflex",
        zhName: "正常新生兒原始反射",
      },
      {
        name: "Neurodevelopmental Red Flag (Stepping persistent > 3-4 mo)",
        zhName: "發展警兆（踏步反射 3–4 個月後仍殘留）",
        aliases: ["cerebral palsy", "腦性麻痺", "發展遲緩"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "直立扶抱嬰兒腋下，令足底輕觸平面（踏步反射），或以桌緣輕觸足背（縮腳反射）。",
    positiveFinding:
      "足背觸及桌緣時會屈膝抬腳跨上桌面；足底觸地時會出現交替向前跨步的反射動作。",
    clinicalPearl:
      "踏步反射正常於出生 1 個月後變弱、約 2 個月消失（並於 8–12 個月轉化為主動學步行為）；縮腳反應（placing）屬正常姿勢反應，可持續較久，不應單獨視為異常。若踏步反射 3–4 個月後仍明顯持續（尤其合併剪刀腳、尖足或張力增高），需評估上運動神經元病灶。",
    youtubeSearchQuery: "stepping placing reflex newborn pediatric exam",
    videos: [
      {
        id: "placing-1",
        youtubeId: "PfhbxYXqsY4",
        title: "Newborn Normal: Primitive Reflexes - Stepping",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "正常新生兒直立觸地交替跨步反射示範",
      },
      {
        id: "placing-2",
        youtubeId: "-Rj1gZoMcRQ",
        title: "Infant Step Reflex Assessment Newborn",
        channel: "RegisteredNurseRN",
        startSeconds: 0,
        note: "新生兒踏步反射檢查姿勢與消失時間說明",
      },
    ],
  },
  {
    id: "stnr-reflex",
    name: "Symmetric Tonic Neck Reflex (STNR)",
    zhName: "對稱性張力性頸反射（STNR）",
    aliases: ["STNR", "Crawling reflex", "Symmetrical tonic neck reflex"],
    conditions: [
      {
        name: "Neurodevelopmental Red Flag (Persistent > 12 mo)",
        zhName: "發展警兆（原始反射殘留）",
        aliases: ["developmental delay", "發展遲緩"],
      },
      {
        name: "Cerebral Palsy",
        zhName: "腦性麻痺",
        aliases: ["CP", "spastic diplegia"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "movement-disorders"],
    elicitation:
      "將嬰兒水平俯臥支撐於檢查者前臂或大腿上（或呈四足跪姿），分別測試被動抬頭（頸背屈）與低頭（頸腹屈）時的上下肢反應。",
    positiveFinding:
      "第一階段（抬頭背屈）：雙上肢伸直、雙下肢屈曲；第二階段（低頭腹屈）：雙上肢屈曲、雙下肢伸直。",
    clinicalPearl:
      "在《神經發育評估》中，STNR 正常約 4–6 個月出現、8–12 個月整合消失；若 12 個月後仍持續存在強烈 STNR 屬於神經發展警兆，會妨礙四點跪爬（crawling）與上下肢獨立協調，常見於痙攣型腦性麻痺。",
    youtubeSearchQuery: "symmetric tonic neck reflex STNR infant exam",
    videos: [
      {
        id: "stnr-1",
        youtubeId: "D7dOv9bb2G0",
        title: "Symmetrical Tonic Neck Reflex (STNR)",
        channel: "Ibrahim Salem",
        startSeconds: 0,
        note: "抬頭與低頭兩階段誘發上下肢相反屈伸反應示範",
      },
      {
        id: "stnr-2",
        youtubeId: "jDSOpTM0vdw",
        title: "Symmetrical Tonic Neck Reflex STNR Assessment",
        channel: "Kids Developmental activities",
        startSeconds: 0,
        note: "四足跪姿評估 STNR 殘留與對爬行姿勢的影響",
      },
    ],
  },
  {
    id: "scarf-sign",
    name: "Scarf Sign",
    zhName: "圍巾徵候（Scarf Sign）",
    aliases: ["Ballard scarf sign", "Upper extremity passive tone"],
    conditions: [
      {
        name: "Infantile Hypotonia",
        zhName: "嬰兒低張力",
        aliases: ["floppy baby", "低張兒"],
      },
      {
        name: "Prematurity (New Ballard Score)",
        zhName: "早產兒神經肌肉成熟度評估",
        aliases: ["Ballard score", "gestational age"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒仰臥且頭置中線，檢查者輕拉嬰兒一側手腕橫過胸前，朝對側肩膀方向拉動（如圍圍巾），觀察手肘與身體中線的相對位置。",
    positiveFinding:
      "足月正常張力嬰兒因肩帶阻力，手肘無法輕易越過中線；若為低張力或早產兒，手肘會毫無阻力地大幅越過身體中線甚至達對側腋前線。",
    clinicalPearl:
      "與足踝至耳朵測試（heel-to-ear）搭配可分別評估上肢與下肢被動肌張力，同時也是 New Ballard Score 評估早產兒妊娠週數的核心項目。",
    youtubeSearchQuery: "scarf sign newborn hypotonia Ballard score",
    videos: [
      {
        id: "scarf-1",
        youtubeId: "Lx_4DglwmIE",
        title: "Newborn Normal: Tone - Scarf Sign",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "正常足月新生兒圍巾徵候檢查與肘部中線定位",
      },
      {
        id: "scarf-2",
        youtubeId: "ooz7yx2MK1c",
        title: "Scarf Sign as Part of Ballard Score Assessment",
        channel: "Dr Sridhar K",
        startSeconds: 0,
        note: "新生兒科醫師解說 Ballard Score 圍巾徵候評分與低張力判讀",
      },
    ],
  },
  {
    id: "heel-to-ear",
    name: "Heel-to-Ear Test",
    zhName: "足踝至耳朵測試（Heel-to-Ear）",
    aliases: ["Heel to ear maneuver", "Ballard heel to ear", "Lower extremity tone"],
    conditions: [
      {
        name: "Infantile Hypotonia",
        zhName: "嬰兒低張力",
        aliases: ["floppy infant", "低張兒", "SMA"],
      },
      {
        name: "Prematurity (New Ballard Score)",
        zhName: "早產兒神經肌肉成熟度評估",
        aliases: ["Ballard score"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒仰臥且骨盆平貼床面，檢查者握住足踝輕柔地將下肢朝同側耳朵方向拉近（不可硬拉）。",
    positiveFinding:
      "若足踝能毫無阻力地輕易碰觸同側耳朵，提示骨盆帶與下肢被動肌張力過低（hypotonia）。",
    clinicalPearl:
      "正常足月兒因膕繩肌與髖部張力，拉至胸腹高度即會遇明顯阻力；需同時確認骨盆未離床，並左右對照有無單側張力差異。",
    youtubeSearchQuery: "heel to ear maneuver newborn hypotonia Ballard",
    videos: [
      {
        id: "heel-ear-1",
        youtubeId: "TpKAGbj-H3w",
        title: "Newborn Normal: Tone - Heel to Ear",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "正常新生兒足踝至耳朵測試之阻力與角度示範",
      },
      {
        id: "heel-ear-2",
        youtubeId: "tiVNHcwdvd0",
        title: "Newborn Abnormal: Tone - Heel to Ear",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "低張力異常表現：下肢過度柔軟可輕易拉近耳側",
      },
      {
        id: "heel-ear-3",
        youtubeId: "GV6HK7joZa4",
        title: "Heel to Ear Score | Ballard Score",
        channel: "Dr Sridhar K",
        startSeconds: 0,
        note: "Ballard Score 下肢被動張力分級解析",
      },
    ],
  },
  {
    id: "cloth-on-face",
    name: "Cloth-on-Face Test (Towel Test)",
    zhName: "蓋臉試驗（早期偏癱篩檢）",
    aliases: ["Handkerchief test", "Towel test", "Early hand preference", "偏癱型腦性麻痺"],
    conditions: [
      {
        name: "Hemiplegic Cerebral Palsy",
        zhName: "偏癱型腦性麻痺",
        aliases: ["unilateral CP", "hemiparesis", "perinatal stroke", "偏癱"],
      },
      {
        name: "Brachial Plexus Injury",
        zhName: "臂神經叢損傷",
        aliases: ["Erb palsy", "OBPP"],
      },
      {
        name: "Neurodevelopmental Assessment (4-6 mo)",
        zhName: "4–6 個月神經發育評估",
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒清醒仰臥時，用一條輕薄小紙巾或手帕輕蓋其整個臉部，觀察其移除手帕的方式、反應速度與雙手對稱性。",
    positiveFinding:
      "3–4 個月通常僅會扭頭而不一定會用手拿開；5 個月可用雙手移開；6 個月可用單手移開。若 6 個月前後明顯偏好「只用同一側手」且對側手少動或緊握，為異常不對稱表現。",
    clinicalPearl:
      "1 歲以前不應出現固定慣用手！6–7 個月若只用單手反應、另一手拳握無法張開，須高度懷疑偏癱型腦性麻痺（hemiplegic CP）或周產期腦中風（perinatal stroke）。（限清醒評估時使用，切勿於睡眠時覆蓋臉部。）",
    youtubeSearchQuery: "early hand preference hemiplegic cerebral palsy infant",
    videos: [
      {
        id: "cloth-face-bertelli",
        youtubeId: "LGuqabyywTM",
        title: "Teste da toalha para avaliação da paralisia obstétrica",
        channel: "Jayme Bertelli",
        startSeconds: 7,
        note: "蓋臉（毛巾）試驗實拍：右側產傷臂神經叢麻痺嬰兒僅以健側手移除布巾、患側上肢不動（Bertelli towel test；葡萄牙語）",
      },
      {
        id: "cloth-face-normal-6m",
        youtubeId: "ER_Q5WRg3Wo",
        title: "【生後6ヶ月】赤ちゃんの顔に布をかけてみた結果…⁉︎",
        channel: "けいちゃん",
        startSeconds: 0,
        note: "正常發展對照：6 個月嬰兒臉上蓋布後的移除反應（家長居家拍攝；日語）",
      },
      {
        id: "cloth-face-normal-5m",
        youtubeId: "esp2QhZ5Ovg",
        title: "【ハンカチテスト】",
        channel: "つむぎ徒然ちゃんねる",
        startSeconds: 0,
        note: "正常發展對照：5 個半月嬰兒手帕試驗（家長居家拍攝；日語）",
      },
    ],
  },
  {
    id: "buttress-response",
    name: "Buttress Response (Protective Extension)",
    zhName: "支撐保護反應（Buttress / Propping）",
    aliases: ["Protective extension", "Lateral propping", "Anterior propping", "Posterior propping"],
    conditions: [
      {
        name: "Postural & Balance Development (5-10 mo)",
        zhName: "嬰兒坐姿平衡發展里程碑",
      },
      {
        name: "Cerebral Palsy",
        zhName: "腦性麻痺",
        aliases: ["CP", "hemiplegia", "發展遲緩"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒坐姿時，檢查者輕柔向「前」、「側邊」與「後方」輕推其軀幹使其重心偏移，觀察雙臂伸出撐地保護的反應。",
    positiveFinding:
      "正常發展順序：往前支撐（5–6 個月）、側邊支撐（7–8 個月）、向後支撐（10 個月）。異常時嬰兒直接傾倒無伸手保護，或僅單側能支撐。",
    clinicalPearl:
      "姿勢保護反應是獨坐穩定與預防跌倒的基礎；若 9 個月仍無法獨坐或側邊支撐明顯左右不對稱，須評估肌張力異常或單側偏癱。",
    youtubeSearchQuery: "protective extension lateral propping sitting infant",
    videos: [
      {
        id: "buttress-1",
        youtubeId: "Lz1R1VpW79U",
        title: "6 Month Old Babies in Protective Extension: Typical vs Atypical",
        channel: "Pathways.org",
        startSeconds: 0,
        note: "6 個月大嬰兒正常往前／側邊保護支撐 vs. 非典型發展對照",
      },
      {
        id: "buttress-2",
        youtubeId: "B6ylrJsIzVU",
        title: "Pediatric-Neuro Exam 6 Month: Postural Reflexes - Lateral Propping",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "臨床神經學檢查：側邊支撐保護反應（lateral propping）示範",
      },
    ],
  },
  {
    id: "parachute-reflex",
    name: "Parachute Reflex",
    zhName: "降落傘反射（Parachute Reflex）",
    aliases: [
      "Downward parachute",
      "Protective parachute reaction",
      "Wheelbarrow maneuver",
      "推車測試",
    ],
    conditions: [
      {
        name: "Normal Postural Reflex (Lifelong)",
        zhName: "正常終身姿勢保護反射",
      },
      {
        name: "Neurodevelopmental Red Flag (Absent at 9 mo)",
        zhName: "9 個月發展警兆（尚未出現）",
        aliases: ["developmental delay", "發展遲緩"],
      },
      {
        name: "Hemiplegic Cerebral Palsy",
        zhName: "偏癱型腦性麻痺",
        aliases: ["CP", "brachial plexus injury", "單側不對稱"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "neurological-exam"],
    elicitation:
      "雙手托住嬰兒胸腹部水平抱起，突然將其頭低臀高快速朝床面方向俯衝（保持安全距離不撞擊）；並可延伸以托住下肢讓雙手撐地前行的方式進行「推車測試（wheelbarrow maneuver）」。",
    positiveFinding:
      "雙手臂對稱向前伸直、手掌張開呈撐地保護姿勢，宛如張開降落傘。",
    clinicalPearl:
      "降落傘反射約於 7–8 個月大開始出現、10–11 個月發展完成且「終身存在」。若 9 個月尚未出現屬明確發展警兆；若僅單側手臂伸出，極具診斷單側偏癱或臂神經叢損傷的臨床價值。",
    youtubeSearchQuery: "parachute reflex infant pediatric neurological exam",
    videos: [
      {
        id: "parachute-1",
        youtubeId: "bbcBhKAlIPc",
        title: "Pediatric-Neuro Exam: Postural Reflexes - Parachute",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "臨床示範：頭低臀高俯衝誘發雙手對稱張開撐地保護",
      },
      {
        id: "parachute-2",
        youtubeId: "j9YctEWiaU4",
        title: "Postural Reflexes, Parachute - 12 Months (MRCP)",
        channel: "Dr. Prodigious",
        startSeconds: 0,
        note: "12 個月大成熟降落傘反射臨床檢查示範",
      },
    ],
  },
  {
    id: "pincer-grasp",
    name: "Pincer Grasp & Hopping Reaction",
    zhName: "鑷狀抓握與跳躍反應（10–12 個月里程碑）",
    aliases: ["Pincer grasp", "Hopping reaction", "Fine motor milestone", "拇指食指夾物"],
    conditions: [
      {
        name: "Fine Motor & Balance Milestone (10-12 mo)",
        zhName: "10–12 個月精細動作與平衡里程碑",
      },
      {
        name: "Neurodevelopmental Red Flag (Absent at 18 mo)",
        zhName: "1 歲半發展警兆（無法拇食指夾物）",
        aliases: ["fine motor delay", "精細動作遲緩", "ASD"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "於桌面放置小餅乾或小物件，觀察嬰兒是否以拇指與食指指尖精細夾取（pincer grasp）；直立扶抱向側邊傾斜時，觀察對側腳是否交叉跨步支撐（hopping reaction）。",
    positiveFinding:
      "10–12 個月可穩定使用成熟鑷狀抓握（拇指對食指指尖）夾取小物，且能放手站立並展現保護性跳躍支撐反應。",
    clinicalPearl:
      "抓握發展進程為 4 個月尺側掌抓 → 7 個月橈側耙抓 → 10–12 個月成熟鑷狀抓握（pincer grasp）。若滿 1 歲 6 個月仍無法以拇指及食指夾物，屬於精細動作發展警兆。",
    youtubeSearchQuery: "pincer grasp 12 month infant neuro exam",
    videos: [
      {
        id: "pincer-1",
        youtubeId: "DwgyZ1Pz4Xk",
        title: "Neuro Exam 12 Month: Motor/Coordination - Pincer Grasp",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "12 個月嬰兒神經學檢查：成熟拇指食指鑷狀抓握示範",
      },
      {
        id: "pincer-2",
        youtubeId: "pymSN_42DU0",
        title: "Important Fine Motor Skills for Baby: The Pincer Grasp",
        channel: "Pathways.org",
        startSeconds: 0,
        note: "Pathways.org 解說抓握能力進程與精細動作發展觀察重點",
      },
    ],
  },
  ...PEDIATRIC_NEUROLOGY_SIGNS,
  ...NEURO_EXAM_SIGNS,
  ...SLEEP_PAROXYSMAL_SIGNS,
];
