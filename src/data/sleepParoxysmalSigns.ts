import type { SignEntry } from "@/types/signs";

/**
 * 兒童睡眠與陣發性事件（Paroxysmal Events & Pediatric Sleep）
 */
export const SLEEP_PAROXYSMAL_SIGNS: SignEntry[] = [
  {
    id: "sandifer-syndrome",
    name: "Sandifer Syndrome",
    zhName: "桑迪弗症候群（胃食道逆流相關異常姿勢）",
    aliases: [
      "Sandifer's syndrome",
      "Reflux-induced dystonia",
      "GERD paroxysmal posturing",
    ],
    conditions: [
      {
        name: "Gastroesophageal Reflux Disease (GERD)",
        zhName: "胃食道逆流",
        aliases: ["reflux", "溢奶", "吐奶"],
      },
      {
        name: "Non-epileptic Paroxysmal Event",
        zhName: "非癲癇性陣發事件",
      },
      {
        name: "Spasmodic Torticollis Mimic",
        zhName: "陣發性斜頸鑑別",
      },
    ],
    categories: ["sleep-paroxysmal", "pediatrics", "movement-disorders"],
    elicitation:
      "多於餵奶過程中或餐後 30 分鐘內自然誘發，常伴隨不適、哭鬧或溢吐奶病史；睡眠中幾乎不會發生。",
    positiveFinding:
      "嬰幼兒出現陣發性背部反弓（opisthotonos）、頸部扭轉或斜頸樣姿勢（torticollis），有時伴隨四肢伸直或凝視，持續數秒至數分鐘，意識保持清醒。",
    clinicalPearl:
      "臨床極常被誤認為嬰兒點頭痙攣（Infantile spasms）或強直性癲癇發作。關鍵鑑別：發作與進食高度相關、不會在睡眠中出現、發作期腦波（ictal EEG）正常，且針對胃食道逆流治療後姿勢異常通常顯著改善。",
    youtubeSearchQuery:
      "Sandifer syndrome infant pediatric neurology clinical video",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Epilepsy Imitators (Sandifer)",
        url: "https://www.epilepsydiagnosis.org/epilepsy-imitators",
        note: "官方非癲癇陣發事件影音庫（免費註冊登入後可看病患影片）",
      },
    ],
    videos: [
      {
        id: "sandifer-1",
        youtubeId: "oB6zfW2rbFc",
        title: "What Is Sandifer Syndrome? — Pediatric Overview",
        channel: "Doctor Yoshi",
        startSeconds: 0,
        note: "介紹胃食道逆流誘發的 Sandifer 症候群背部反弓與頸部扭轉表現",
      },
      {
        id: "sandifer-2",
        youtubeId: "T7mqfTQ7258",
        title: "Sandifer Syndrome in Severe Infant Reflux",
        channel: "NICU_musings",
        startSeconds: 0,
        note: "兒科／NICU 觀點說明重度逆流相關異常姿勢與癲癇之鑑別",
      },
    ],
  },
  {
    id: "shuddering-attacks",
    name: "Shuddering Attacks",
    zhName: "良性嬰幼兒顫抖發作",
    aliases: ["Benign shuddering attacks", "Shuddering spells", "寒顫樣發作"],
    conditions: [
      {
        name: "Non-epileptic Paroxysmal Event",
        zhName: "非癲癇性陣發事件",
      },
      {
        name: "Essential Tremor (Possible Childhood Precursor)",
        zhName: "原發性震顫（部分研究推測早期表現）",
      },
    ],
    categories: ["sleep-paroxysmal", "movement-disorders", "pediatrics"],
    elicitation:
      "常見於嬰兒或幼兒清醒時，特別是在進食、興奮、生氣、挫折或專注遊戲時突然誘發，一天可達數十次甚至上百次。",
    positiveFinding:
      "頭部、雙肩與上軀幹突然出現快速、短暫（約 1–3 秒）的寒顫樣抖動，彷彿「背脊一涼打冷顫」，雙臂常略為屈曲內收；發作期間與結束後意識完全清楚，隨即恢復原本活動。",
    clinicalPearl:
      "發作頻率雖高卻完全良性，不會影響神經發展，多於數年內自然緩解，不需抗癲癇藥物。鑑別重點在於意識完全保留、無發作後嗜睡（post-ictal state），且 video-EEG 檢查無癲癇波，需與嬰兒點頭痙攣及肌陣攣發作區分。",
    youtubeSearchQuery:
      "shuddering attacks infant pediatric neurology video EEG",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Epilepsy Imitators (Shuddering)",
        url: "https://www.epilepsydiagnosis.org/epilepsy-imitators",
        note: "收錄於 Miscellaneous Events 專區（免費登入可觀看官方影片）",
      },
    ],
    videos: [
      {
        id: "shuddering-1",
        youtubeId: "FEnm8re6u4E",
        title: "Shuddering Attack vs Epilepsy in Children",
        channel: "Dr. (Prof.) Rohit Gupta",
        startSeconds: 0,
        note: "小兒神經專科解析良性顫抖發作與兒童癲癇的核心鑑別",
      },
      {
        id: "shuddering-2",
        youtubeId: "pkOy0jl3930",
        title: "Shuddering Attacks — Benign Infantile Movement",
        channel: "KIDS NEURO CARE",
        startSeconds: 0,
        note: "詳述嬰幼兒寒顫樣發作的誘發情境、意識保留特徵與良性預後",
      },
    ],
  },
  {
    id: "breath-holding-spells",
    name: "Breath-Holding Spells (Cyanotic & Pallid)",
    zhName: "屏氣發作（發紺型與蒼白型）",
    aliases: [
      "Cyanotic breath-holding spell",
      "Pallid breath-holding spell",
      "Reflex anoxic seizure",
      "哭到斷氣",
    ],
    conditions: [
      {
        name: "Cyanotic Breath-Holding Spell",
        zhName: "發紺型屏氣發作",
      },
      {
        name: "Pallid Breath-Holding Spell",
        zhName: "蒼白型屏氣發作（反射性缺氧抽搐）",
      },
      {
        name: "Iron Deficiency Anemia",
        zhName: "缺鐵性貧血（常見誘發加重因子）",
        aliases: ["IDA", "缺鐵"],
      },
    ],
    categories: ["sleep-paroxysmal", "pediatrics"],
    elicitation:
      "好發於 6 個月至 6 歲幼童。發紺型多由生氣、挫折或遭責備引發劇烈哭鬧；蒼白型多由輕微跌倒、驚嚇或突發疼痛誘發迷走神經反射。",
    positiveFinding:
      "發紺型：大哭後於吐氣末屏住呼吸、嘴唇發紫、短暫失去意識與肌張力低下（若缺氧較久可出現短暫僵直或數下抽動）。蒼白型：幾乎未大哭即臉色蒼白、心跳驟降、癱軟昏厥。兩者皆於數十秒內自行恢復呼吸與意識。",
    clinicalPearl:
      "屬非自主性反射而非故意憋氣，也不是癲癇（不會在睡夢中發作，且一定有明確前置誘因）。評估時建議常規檢查血色素與鐵蛋白（ferritin），合併缺鐵時補充鐵劑可顯著降低發作頻率；若無明顯誘因、運動中昏厥或家族猝死史，須做心電圖排除長 QT 症候群。",
    youtubeSearchQuery:
      "breath holding spells cyanotic pallid pediatric neurology lecture",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Syncope & Breath-Holding Attacks",
        url: "https://www.epilepsydiagnosis.org/epilepsy-imitators",
        note: "收錄於 Epilepsy Imitators（Syncope & Anoxic Seizures）",
      },
    ],
    videos: [
      {
        id: "bhs-1",
        youtubeId: "-jdmAQkC6t8",
        title: "Breath-Holding Spells: Everything Parents Need to Know",
        channel: "St. Louis Children's Hospital",
        startSeconds: 0,
        note: "兒童醫院衛教說明發紺型與蒼白型屏氣發作特徵與家長應對原則",
      },
      {
        id: "bhs-2",
        youtubeId: "fMywSTxM4nA",
        title: "Breath-Holding Spells: Clinical Features & Treatments",
        channel: "Dr. Omar Danoun",
        startSeconds: 0,
        note: "神經專科醫師說明屏氣發作與癲癇鑑別、缺鐵評估與處置策略",
      },
    ],
  },
  {
    id: "night-terrors",
    name: "Night Terrors (Sleep Terrors)",
    zhName: "夜驚（NREM 覺醒異睡症）",
    aliases: ["Sleep terrors", "Pavor nocturnus", "NREM parasomnia", "覺醒障礙"],
    conditions: [
      {
        name: "NREM Arousal Parasomnia",
        zhName: "非快速動眼期異睡症",
        aliases: ["confusional arousal", "sleepwalking", "夢遊"],
      },
      {
        name: "Sleep Deprivation / OSA Trigger",
        zhName: "睡眠不足或阻塞型睡眠呼吸中止誘發",
      },
    ],
    categories: ["sleep-paroxysmal", "pediatrics"],
    elicitation:
      "典型發生於入睡後前三分之一（約入睡 1–3 小時內）的深層非快速動眼期（N3 慢波睡眠）不完全覺醒；睡眠不足、發燒、壓力或阻塞型睡眠呼吸中止（OSA）易誘發。",
    positiveFinding:
      "孩童突然坐起、尖叫哭喊、眼神驚恐、瞳孔放大、心跳加速與冒冷汗，對家長安撫無反應且極難喚醒；發作多持續數分鐘至十餘分鐘，結束後自行躺回續睡，隔天完全沒有記憶。",
    clinicalPearl:
      "與睡眠相關過度動作癲癇（SHE/NFLE）的核心鑑別：夜驚通常每晚僅 1 次（少見整晚反覆成串）、動作不具高度刻板重複性、持續時間較長且發作於入睡前半夜；處置以安全防護、規律作息與排除 OSA 為主，發作時勿強行搖醒以免延長混亂。",
    youtubeSearchQuery:
      "night terrors vs nocturnal frontal lobe epilepsy pediatric sleep",
    officialReferences: [
      {
        source: "AASM",
        label: "AASM SleepEducation — Sleep Terrors 臨床衛教與診斷",
        url: "https://sleepeducation.org/sleep-disorders/sleep-terrors/",
        note: "美國睡眠醫學會（AASM）官方衛教與臨床參考頁面",
      },
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Sleep-Related Imitators (Parasomnias)",
        url: "https://www.epilepsydiagnosis.org/epilepsy-imitators",
        note: "官方異睡症與夜間癲癇鑑別參考（免費登入看影片）",
      },
    ],
    videos: [
      {
        id: "night-terrors-1",
        youtubeId: "cr7381gSz1o",
        title: "NFLE or Parasomnia — Clinical Differentiation",
        channel: "GLASGOW NEUROLOGY 1-3-5",
        startSeconds: 0,
        note: "神經科教學整理 NREM 異睡症（夜驚）與夜間額葉癲癇的鑑別重點",
      },
      {
        id: "night-terrors-2",
        youtubeId: "QDWiwjth5Qc",
        title: "Night Terrors vs Nightmares — How to Tell the Difference",
        channel: "Dr. Tracey Marks",
        startSeconds: 0,
        note: "區分深睡期夜驚（NREM）與快速動眼期惡夢（REM）的發作時段與記憶特徵",
      },
    ],
  },
  {
    id: "nocturnal-frontal-lobe-epilepsy",
    name: "Sleep-Related Hypermotor Epilepsy (SHE / NFLE)",
    zhName: "睡眠相關過度動作癲癇（夜間額葉癲癇）",
    aliases: [
      "Nocturnal Frontal Lobe Epilepsy",
      "NFLE",
      "SHE",
      "Hypermotor seizure",
    ],
    conditions: [
      {
        name: "Sleep-Related Hypermotor Epilepsy (SHE)",
        zhName: "睡眠相關過度動作癲癇",
      },
      {
        name: "Frontal Lobe Epilepsy",
        zhName: "額葉癲癇",
      },
    ],
    categories: ["sleep-paroxysmal", "movement-disorders"],
    elicitation:
      "主要發生於非快速動眼期睡眠（多見於 N2 淺睡期），可在整晚任何時段出現，且常於同一晚反覆成串發作（clustering）。",
    positiveFinding:
      "突然開始、突然結束的劇烈且高度刻板（stereotyped）動作，如雙腿踩腳踏車樣踢動、骨盆前後擺動、不對稱強直姿勢、揮舞抓握或突發恐懼叫聲；單次多短於 2 分鐘，發作後常很快清醒或僅短暫混亂。",
    clinicalPearl:
      "極易與夜驚混淆！三大關鍵警訊指向 SHE/NFLE：(1) 同一晚多次反覆發作；(2) 每次錄影的動作順序幾乎一模一樣（高度刻板）；(3) 發作短暫（<2 分鐘）且可在睡眠任何時段出現。注意發作間期（interictal）甚至部分發作期頭皮 EEG 可能看似正常或被肌電干擾遮蔽，需結合詳細錄影與長程 video-EEG 評估。",
    youtubeSearchQuery:
      "sleep related hypermotor epilepsy NFLE video EEG pediatric neurology",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — ADNFLE / SHE 症候群總覽與影片",
        url: "https://www.epilepsydiagnosis.org/syndrome/adnfle-overview",
        note: "ILAE 官方夜間額葉／過度動作癲癇症候群與 Video-EEG 頁面",
      },
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Frontal Lobe Seizures",
        url: "https://www.epilepsydiagnosis.org/seizure/frontal-lobe-overview",
        note: "額葉發作 semiology 與官方臨床影像（免費登入觀看）",
      },
    ],
    videos: [
      {
        id: "nfle-1",
        youtubeId: "lypAqB0rqTQ",
        title: "Nocturnal Hypermotor Seizures vs. Physiological Arousals & Parasomnias",
        channel: "Riisfeldt Neurology Education",
        startSeconds: 0,
        note: "神經學教學完整比較 SHE/NFLE 刻板過度動作發作與睡眠覺醒異睡症",
      },
      {
        id: "nfle-2",
        youtubeId: "cr7381gSz1o",
        title: "NFLE or Parasomnia — Bedside Diagnostic Clues",
        channel: "GLASGOW NEUROLOGY 1-3-5",
        startSeconds: 0,
        note: "快速整理同一晚成串發作、刻板重複性與發作時段等關鍵鑑別線索",
      },
    ],
  },
  {
    id: "motor-vocal-tics",
    name: "Tics (Motor & Vocal)",
    zhName: "抽動徵象（動作型與聲語型抽動）",
    aliases: [
      "Motor tics",
      "Vocal tics",
      "Tourette syndrome tics",
      "妥瑞氏症抽動",
    ],
    conditions: [
      {
        name: "Provisional / Chronic Tic Disorder",
        zhName: "暫時性／慢性抽動症",
      },
      {
        name: "Tourette Syndrome",
        zhName: "妥瑞氏症",
        aliases: ["妥瑞症"],
      },
    ],
    categories: ["sleep-paroxysmal", "movement-disorders", "pediatrics"],
    elicitation:
      "多於 4–8 歲起病，以清醒時為主（睡眠中減少但仍可能出現），在焦慮、壓力、疲倦、興奮或放鬆看螢幕時常加重；可詢問較大孩童發作前是否有局部緊繃或發癢等「前驅衝動（premonitory urge）」。",
    positiveFinding:
      "突發、短暫、不規則且可隨時間變換部位的動作（眨眼、皺鼻、歪嘴、聳肩、甩頭）或聲音（清喉嚨、吸鼻子、咳嗽聲）；孩童通常能短暫靠意志壓抑，但壓抑後常有反彈感。",
    clinicalPearl:
      "與刻板動作（Stereotypies）的核心區別：Tics 起病較晚（多 >4 歲）、具前驅衝動與可短暫自我壓抑、形態隨時間演變（waxing and waning），且常以臉部／頭頸部開始；多數輕度抽動不需藥物，先以衛教減輕家長與學校焦慮，影響生活時可考慮行為治療（CBIT）或藥物。",
    youtubeSearchQuery:
      "motor vocal tics vs stereotypies child neurology clinical video",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Epilepsy Imitators (Movement Disorders)",
        url: "https://www.epilepsydiagnosis.org/epilepsy-imitators",
        note: "非癲癇動作障礙與抽動之官方鑑別參考",
      },
    ],
    videos: [
      {
        id: "tics-1",
        youtubeId: "4OM6pbzVnbQ",
        title: "Tic Disorders in Children",
        channel: "Mayo Clinic",
        startSeconds: 0,
        note: "Mayo Clinic 介紹兒童動作型與聲語型抽動特徵、病程與臨床處置",
      },
      {
        id: "tics-2",
        youtubeId: "1SKoLNs9_MY",
        title: "Tic Disorders: Types of Tics",
        channel: "PediatricNeurologist",
        startSeconds: 0,
        note: "小兒神經醫師分類解說簡單型與複雜型動作／聲語抽動表現",
      },
    ],
  },
  {
    id: "motor-stereotypies",
    name: "Primary Motor Stereotypies",
    zhName: "原發性刻板動作（自我刺激重複動作）",
    aliases: [
      "Complex motor stereotypies",
      "Hand flapping",
      "刻板行為",
      "拍手晃動",
    ],
    conditions: [
      {
        name: "Primary Complex Motor Stereotypies",
        zhName: "原發性複雜刻板動作（發展正常兒童亦可出現）",
      },
      {
        name: "Autism Spectrum Disorder (ASD)",
        zhName: "自閉症類群障礙（次發性刻板動作）",
        aliases: ["自閉症"],
      },
    ],
    categories: ["sleep-paroxysmal", "movement-disorders", "neurodevelopment"],
    elicitation:
      "多於 2–3 歲前即開始出現，常在興奮、開心、專注幻想、無聊或疲倦時誘發；呼喚孩子名字或輕拍轉移注意力時通常可立刻中斷。",
    positiveFinding:
      "雙側對稱、具節律性且形態固定的重複動作，如雙手拍打（hand flapping）、手指扭動、前後搖晃身體或點頭；持續數秒至數分鐘，意識完全清醒且無不適感。",
    clinicalPearl:
      "發展完全正常的孩子也可能出現原發性刻板動作（不一定等於自閉症！），評估重點在於社交互動、眼神接觸與語言發展是否正常。與 Tics 相比：Stereotypies 發病更早（<3 歲）、雙側對稱且更有節律、無前驅衝動，且被叫名字或分心時會瞬間停止。",
    youtubeSearchQuery:
      "complex motor stereotypies vs tics pediatric neurology video",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Epilepsy Imitators (Stereotypies)",
        url: "https://www.epilepsydiagnosis.org/epilepsy-imitators",
        note: "刻板動作與癲癇發作之官方鑑別影片庫",
      },
    ],
    videos: [
      {
        id: "stereotypies-1",
        youtubeId: "qwmqPUYZ7Yg",
        title: "What Should Parents Know About Motor Stereotypies",
        channel: "Yale Medicine",
        startSeconds: 0,
        note: "Yale Medicine 專科醫師說明原發性刻板動作與自閉症、抽動症之區別",
      },
      {
        id: "stereotypies-2",
        youtubeId: "5IQYi2RXBCI",
        title: "What Are Motor Stereotypies?",
        channel: "Yale Tic Disorder, OCD, and ADHD Program",
        startSeconds: 0,
        note: "簡明介紹兒童重複性節律刻板動作的典型情境與可被中斷特徵",
      },
    ],
  },
  {
    id: "neonatal-jitteriness",
    name: "Neonatal Jitteriness (Tremor)",
    zhName: "新生兒震顫（非癲癇性顫抖）",
    aliases: [
      "Benign neonatal jitteriness",
      "Neonatal tremor",
      "新生兒手腳發抖",
    ],
    conditions: [
      {
        name: "Benign Neonatal Jitteriness",
        zhName: "良性新生兒震顫",
      },
      {
        name: "Hypoglycemia / Hypocalcemia",
        zhName: "低血糖／低血鈣（代謝性誘因）",
      },
      {
        name: "Neonatal Abstinence Syndrome",
        zhName: "新生兒戒斷症候群",
      },
    ],
    categories: ["sleep-paroxysmal", "neurodevelopment", "metabolic-electrolyte"],
    elicitation:
      "常因突然聲音、換尿布、碰觸或哭鬧（stimulus-sensitive）誘發；檢查時可輕柔「被動屈曲並固定」抖動的肢體，觀察震顫是否立刻停止。",
    positiveFinding:
      "四肢或下巴出現高頻率、低振幅、來回對稱等速的規律細震顫（無快慢相之分）；無異常眼球偏斜或自律神經變化，且**輕柔屈曲固定肢體即可立即抑制**。",
    clinicalPearl:
      "新生兒科與嬰兒室最常需要與新生兒抽搐（Neonatal seizures）鑑別的現象！記住四個床邊鑑別口訣：(1) 刺激誘發（stimulus-sensitive）；(2) 無眼球異常或血氧心跳驟變；(3) 振幅等速非快慢相；(4) 被動屈曲可立刻止住。若震顫頻繁或難以安撫，仍需測血糖與血鈣排除代謝異常。",
    youtubeSearchQuery:
      "neonatal jitteriness vs neonatal seizure clinical examination video",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Epilepsy Imitators (Jitteriness)",
        url: "https://www.epilepsydiagnosis.org/epilepsy-imitators",
        note: "收錄新生兒震顫與非癲癇動作之官方臨床鑑別",
      },
    ],
    videos: [
      {
        id: "jitteriness-1",
        youtubeId: "AgEepwswil8",
        title: "Neonatal Jitteriness & Passive Flexion Suppression",
        channel: "Dr. Tageldin Aly",
        startSeconds: 0,
        note: "床邊示範新生兒高頻震顫，輕柔被動屈曲固定肢體即可立刻抑制",
      },
      {
        id: "jitteriness-2",
        youtubeId: "yyKZPpb0KCg",
        title: "Neonatal Jitteriness in Symptomatic Hypoglycemia",
        channel: "Dr. Tageldin Aly",
        startSeconds: 0,
        note: "低血糖新生兒細震顫臨床案例，提醒排除代謝性誘因",
      },
    ],
  },
  {
    id: "neonatal-seizures",
    name: "Neonatal Seizures (Subtle, Clonic & Tonic)",
    zhName: "新生兒抽搐（細微型、陣攣型與強直型）",
    aliases: [
      "Subtle neonatal seizures",
      "Focal clonic seizure neonate",
      "新生兒癲癇發作",
    ],
    conditions: [
      {
        name: "Hypoxic-Ischemic Encephalopathy (HIE)",
        zhName: "缺氧缺血性腦病變",
      },
      {
        name: "Neonatal Stroke / Intracranial Hemorrhage",
        zhName: "新生兒腦中風／顱內出血",
      },
      {
        name: "CNS Infection / Metabolic Disturbance",
        zhName: "中樞感染／急性代謝異常（低血糖、低血鈣、低血鎂）",
      },
    ],
    categories: ["sleep-paroxysmal", "neurodevelopment", "neurological-exam"],
    elicitation:
      "自發性發作（非刺激誘發）；床邊檢查時輕柔握住或屈曲抽動肢體，觀察是否仍持續規律抽動而無法抑制，同時留意眼位、呼吸暫停與血氧心跳變化。",
    positiveFinding:
      "局灶性節律陣攣（具明顯快相與慢相、頻率較慢約 1–3 Hz）、固定眼球水平偏斜／眼震、反覆咂嘴或划船樣動作（subtle seizures）、局部強直姿勢或呼吸暫停；**被動屈曲固定肢體無法停止抽動**。",
    clinicalPearl:
      "新生兒抽搐屬兒科急症，臨床上常表現得非常細微（甚至有電氣臨床分離 electroclinical dissociation），必須盡速檢查血糖、電解質、感染與腦部影像，並以連續腦波（cEEG / aEEG）確認。與良性 Jitteriness 最大差異在於無法被被動屈曲抑制、常伴隨眼球固定偏斜或自律神經變化。",
    youtubeSearchQuery:
      "neonatal seizures subtle focal clonic video EEG pediatric neurology",
    officialReferences: [
      {
        source: "ILAE",
        label: "ILAE EpilepsyDiagnosis — Neonatal Seizures 官方總覽與影片",
        url: "https://www.epilepsydiagnosis.org/seizure/neonatal-seizure-overview",
        note: "ILAE 官方新生兒抽搐分類、EEG 特徵與病患影片（免費登入觀看）",
      },
    ],
    videos: [
      {
        id: "neonatal-seizures-1",
        youtubeId: "6amgAm--zfg",
        title: "Subtle Neonatal Seizure (Sucking, Lip Smacking & Cycling)",
        channel: "Dr. Tageldin Aly",
        startSeconds: 0,
        note: "足月新生兒細微型抽搐臨床示範：反覆吸吮、咂嘴與四肢踩踏動作",
      },
      {
        id: "neonatal-seizures-2",
        youtubeId: "SZ62cmyPsi8",
        title: "Types of Neonatal Seizures: Subtle, Tonic, Clonic & Myoclonic",
        channel: "Dr. Tageldin Aly",
        startSeconds: 0,
        note: "完整教學新生兒各型抽搐表現與非癲癇性震顫之床邊鑑別",
      },
    ],
  },
];
