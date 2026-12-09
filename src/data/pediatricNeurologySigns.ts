import type { SignEntry } from "@/types/signs";

/**
 * Pediatric neurology signs compiled from Swaiman's Pediatric Neurology
 * and Fenichel's Clinical Pediatric Neurology.
 */
export const PEDIATRIC_NEUROLOGY_SIGNS: SignEntry[] = [
  // =========================================================================
  // 一、運動、肌張力與神經肌肉徵象
  // =========================================================================
  {
    id: "cortical-thumb",
    name: "Cortical Thumb / Persistent Fisting",
    zhName: "皮質拇指 / 持續握拳",
    aliases: [
      "Cortical thumb",
      "Persistent fisting",
      "Thumb-in-palm deformity",
      "Adducted thumb",
      "拇指內收",
    ],
    conditions: [
      {
        name: "Early Spasticity",
        zhName: "早期痙攣",
        aliases: ["hypertonia", "UMN lesion"],
      },
      {
        name: "Cerebral Palsy",
        zhName: "腦性麻痺",
        aliases: ["CP", "hemiplegic CP", "腦功能障礙"],
      },
      {
        name: "Cerebral Dysfunction",
        zhName: "大腦功能障礙",
        aliases: ["corticospinal tract lesion", "perinatal stroke"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "movement-disorders"],
    elicitation:
      "在嬰兒清醒放鬆、伸手抓物或自然活動時，觀察雙手是否能自發張開以及拇指的位置。",
    positiveFinding:
      "手部持續緊握且拇指始終內收橫跨掌心、被其他四指包覆而無法自發張開。",
    clinicalPearl:
      "新生兒前 2–3 個月偶有間歇性握拳屬正常，但若超過 3–4 個月仍持續緊握（persistent fisting）或呈單側固定皮質拇指，為早期痙攣與大腦／錐體徑功能障礙的重要警訊。",
    youtubeSearchQuery: "cortical thumb persistent fisting infant cerebral palsy",
    videos: [
      {
        id: "cortical-thumb-1",
        youtubeId: "4jspQ48uoBU",
        title: "Cortical thumb sign | Cerebral Palsy early sign | Fisting hands in new born babies| Red flags in CP",
        channel: "Child development with Rima",
        startSeconds: 0,
        note: "皮質拇指 / 持續握拳臨床示範與檢查重點",
      },
      {
        id: "cortical-thumb-2",
        youtubeId: "ijT1BK8nr3U",
        title: "Atypical Development Baby Early Signs of Cerebral Palsy  - Hands",
        channel: "movementlesson",
        startSeconds: 0,
        note: "皮質拇指 / 持續握拳延伸教學與案例解析",
      },
    ],
  },
  {
    id: "waiters-tip-posture",
    name: "Waiter's Tip Posture",
    zhName: "侍者小費姿勢",
    aliases: [
      "Waiter's tip",
      "Erb-Duchenne palsy posture",
      "Erb's palsy",
      "Policeman's tip",
    ],
    conditions: [
      {
        name: "Erb-Duchenne Brachial Plexus Palsy (C5–C7)",
        zhName: "Erb 氏上臂神經叢麻痺（C5–C7 損傷）",
        aliases: ["Erb palsy", "OBPP", "upper brachial plexus injury"],
      },
      {
        name: "Obstetric Brachial Plexus Injury",
        zhName: "產傷臂神經叢損傷",
        aliases: ["shoulder dystocia", "肩難產"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "neurological-exam"],
    elicitation:
      "觀察新生兒仰臥休息、自發活動及誘發莫洛反射（Moro reflex）時雙上肢的姿勢與動作對稱性。",
    positiveFinding:
      "患側上肢呈現肩部內收且內旋、手肘伸直、前臂旋前（pronation）且手腕與手指屈曲無法伸展，宛如向後伸手接小費的姿勢。",
    clinicalPearl:
      "源於上臂神經叢（C5–C6，常波及 C7）牽拉損傷，同側 Moro 反射消失但手掌抓握反射通常保留（若合併 C8–T1 損傷則抓握反射亦消失並可能出現 Horner 症候群）。",
    youtubeSearchQuery: "waiter's tip posture Erb palsy newborn clinical exam",
    videos: [
      {
        id: "waiters-tip-posture-1",
        youtubeId: "U4aOr1CXAGQ",
        title: "Brachial Plexus Injury: Range of Motion Exercises",
        channel: "Cincinnati Children's",
        startSeconds: 0,
        note: "侍者小費姿勢臨床示範與檢查重點",
      },
      {
        id: "waiters-tip-posture-2",
        youtubeId: "VfbxxqzC590",
        title: "Erb's palsy and klumpke's palsy Animation - Etiology, Clinical features, Diagnosis, Treatment",
        channel: "Dr.G Bhanu Prakash Animated Medical Videos",
        startSeconds: 0,
        note: "侍者小費姿勢延伸教學與案例解析",
      },
    ],
  },
  {
    id: "soft-neurologic-signs",
    name: "Soft Neurologic Signs",
    zhName: "軟性神經徵兆",
    aliases: [
      "Neurological soft signs",
      "NSS",
      "Mirror movements",
      "Synkinesia",
      "Toe-walking",
    ],
    conditions: [
      {
        name: "Developmental Coordination Disorder",
        zhName: "發展性協調障礙",
        aliases: ["DCD", "clumsy child"],
      },
      {
        name: "ADHD & Learning Disorders",
        zhName: "注意力不足過動症與學習障礙",
        aliases: ["ADHD", "neurodevelopmental maturational delay"],
      },
      {
        name: "Neurodevelopmental Maturational Lag",
        zhName: "神經發育成熟延遲",
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "neurological-exam"],
    elicitation:
      "於認知發展正常之學齡兒童進行步態觀察、雙手快速輪替動作、單側指尖敲擊（觀察對側鏡像聯動）、手指位置覺與雙重同時觸覺刺激測試。",
    positiveFinding:
      "出現踮腳尖走路（toe-walking）、聯動運動／鏡像動作（synkinesia / mirror movements）、手指位置覺或觸覺辨識障礙（agnosia）、快速輪替運動障礙（dysdiadochokinesis）、觸覺定位困難及輕微反射不對稱。",
    clinicalPearl:
      "單一軟性神經徵兆在幼童期可能是正常成熟過程的一部分，缺乏明確解剖定位價值；但若多項持續至學齡後期仍明顯，常反映神經網路成熟遲緩或發展協調困難。",
    youtubeSearchQuery: "soft neurological signs pediatric examination mirror movements",
    videos: [
      {
        id: "soft-neurologic-signs-1",
        youtubeId: "nDgKwgvuUPY",
        title: "Pediatric Neurologic Exam: Normal 6-Month Old",
        channel: "Eccles Health Sciences Library Digital Publishing",
        startSeconds: 0,
        note: "軟性神經徵兆臨床示範與檢查重點",
      },
      {
        id: "soft-neurologic-signs-2",
        youtubeId: "XSS0GibDyBk",
        title: "Pediatric-Neuro Exam 6 month: Postural Reflexes - Landau",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "軟性神經徵兆延伸教學與案例解析",
      },
    ],
  },
  {
    id: "umn-pyramidal-signs",
    name: "Upper Motor Neuron (UMN) / Pyramidal Tract Signs",
    zhName: "上運動神經元 / 錐體徑徵象",
    aliases: [
      "UMN signs",
      "Pyramidal tract signs",
      "Spastic catch",
      "Hyperreflexia",
      "上運動神經元徵象",
    ],
    conditions: [
      {
        name: "Corticospinal Tract Lesion",
        zhName: "皮質脊髓徑病變",
        aliases: ["UMN lesion", "pyramidal lesion"],
      },
      {
        name: "Spastic Cerebral Palsy",
        zhName: "痙攣型腦性麻痺",
        aliases: ["CP", "stroke", "myelopathy"],
      },
      {
        name: "Spinal Cord Compression / Myelopathy",
        zhName: "脊髓壓迫／脊髓病變",
      },
    ],
    categories: ["neurological-exam", "movement-disorders"],
    elicitation:
      "進行不同速度的被動關節伸屈測試肌張力、敲擊深部肌腱反射（DTR）、誘發踝陣攣，並檢查足底反射與 Hoffmann 徵。",
    positiveFinding:
      "速度依賴性的肌張力增加／痙攣（spasticity，可伴隨突然卡頓感 spastic catch 或摺刀現象）、深部肌腱反射增強（hyperreflexia）、陣攣（clonus）、伸展性足底反應（Babinski）及 Hoffmann 徵陽性。",
    clinicalPearl:
      "急性期上運動神經元損傷（如脊髓休克或急性中風）初期可能先表現低張力與反射減弱，數天至數週後才逐漸轉為典型痙攣與反射亢進。",
    youtubeSearchQuery: "upper motor neuron signs spasticity hyperreflexia exam",
    videos: [
      {
        id: "umn-pyramidal-signs-1",
        youtubeId: "rYf-CJ6KJaE",
        title: "Understanding Upper Motor Neuron Signs | Spasticity & Hyperreflexia",
        channel: "Make a Medic",
        startSeconds: 0,
        note: "上運動神經元 / 錐體徑徵象臨床示範與檢查重點",
      },
      {
        id: "umn-pyramidal-signs-2",
        youtubeId: "i39Zvyhnv_A",
        title: "Hyperreflexia, Clonus and a Positive Hoffman's Sign",
        channel: "Ortho Eval Pal with Paul Marquis PT",
        startSeconds: 0,
        note: "上運動神經元 / 錐體徑徵象延伸教學與案例解析",
      },
    ],
  },
  {
    id: "lmn-signs",
    name: "Lower Motor Neuron (LMN) Signs",
    zhName: "下運動神經元 / 前角細胞徵象",
    aliases: [
      "LMN signs",
      "Anterior horn cell signs",
      "Tongue fasciculations",
      "肌束顫動",
      "肌肉萎縮",
    ],
    conditions: [
      {
        name: "Spinal Muscular Atrophy",
        zhName: "脊髓性肌肉萎縮症",
        aliases: ["SMA", "Werdnig-Hoffmann disease", "anterior horn cell disease"],
      },
      {
        name: "Peripheral Neuropathy",
        zhName: "周邊神經病變",
        aliases: ["GBS", "Guillain-Barre syndrome", "CMT"],
      },
      {
        name: "Radiculopathy / Plexopathy",
        zhName: "神經根或神經叢病變",
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "於安靜放鬆狀態觀察肢體肌群與舌頭（嬰兒宜在熟睡或安靜時觀察舌緣與舌腹）有無萎縮與肌束顫動，並評估肌力與深部肌腱反射。",
    positiveFinding:
      "明顯肌肉萎縮（atrophy）、肌束顫動（fasciculations，嬰兒最常見於舌頭邊緣與腹側）、顯著肌無力、低張力及深部肌腱反射減弱或消失（hyporeflexia / areflexia）。",
    clinicalPearl:
      "嬰兒皮下脂肪較厚，四肢肌束顫動常不易察覺，因此「舌頭邊緣與腹側的肌束顫動」合併深部肌腱反射消失，是診斷嬰兒型 SMA（前角細胞病變）最具代表性的床邊徵象。",
    youtubeSearchQuery: "lower motor neuron signs tongue fasciculations SMA infant",
    videos: [
      {
        id: "lmn-signs-1",
        youtubeId: "Of3g82DB3g4",
        title: "Tongue Fasiculations in SMA",
        channel: "Pakistan Academy of Pediatrics",
        startSeconds: 0,
        note: "下運動神經元 / 前角細胞徵象臨床示範與檢查重點",
      },
      {
        id: "lmn-signs-2",
        youtubeId: "LfqxJg7FGAU",
        title: "Tongue fasciculations",
        channel: "د. بهاء الهواري - مخ وأعصاب الأطفال",
        startSeconds: 0,
        note: "下運動神經元 / 前角細胞徵象延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 二、病理反射與特殊反射徵象
  // =========================================================================
  {
    id: "chaddock-sign",
    name: "Chaddock Sign",
    zhName: "查多克徵",
    aliases: ["Chaddock reflex", "Chaddock's sign", "External malleolar sign"],
    conditions: [
      {
        name: "Upper Motor Neuron Lesion",
        zhName: "上運動神經元病變",
        aliases: ["UMN", "corticospinal tract lesion", "錐體徑病變"],
      },
    ],
    categories: ["neurological-exam"],
    elicitation:
      "以鈍頭器械沿足部外側緣，從外踝下方繞行向前用力劃至第五趾側緣。",
    positiveFinding:
      "誘發出與巴賓斯基徵（Babinski sign）相同的反應：大腳趾緩慢強直性背屈（上翹），其餘腳趾呈扇形張開。",
    clinicalPearl:
      "為 Babinski 徵的替代誘發法之一，適用於足底極度怕癢、足底退縮反應過強或足底皮膚受損而無法執行標準足底劃線檢查的病患。",
    youtubeSearchQuery: "Chaddock sign reflex upper motor neuron exam",
    videos: [
      {
        id: "chaddock-sign-1",
        youtubeId: "PFoKzgLxFzw",
        title: "Pathological Reflexes  Chaddock's Sign",
        channel: "PalmerNMS",
        startSeconds: 0,
        note: "查多克徵臨床示範與檢查重點",
      },
      {
        id: "chaddock-sign-2",
        youtubeId: "Z_bZLhW3ueU",
        title: "Chaddock Reflex",
        channel: "Dr. Ray Pulmano DC",
        startSeconds: 0,
        note: "查多克徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "oppenheim-sign",
    name: "Oppenheim Sign",
    zhName: "奧本海姆徵",
    aliases: ["Oppenheim reflex", "Oppenheim's sign"],
    conditions: [
      {
        name: "Upper Motor Neuron Lesion",
        zhName: "上運動神經元病變",
        aliases: ["UMN", "corticospinal tract lesion", "錐體徑病變"],
      },
    ],
    categories: ["neurological-exam"],
    elicitation:
      "檢查者以拇指與食指（或指關節）沿病患脛骨內側前緣，由上而下（膝蓋往腳踝方向）施加穩定壓力滑動。",
    positiveFinding:
      "誘發出與巴賓斯基徵相同的伸展性足底反應：大腳趾向上背屈、其餘腳趾扇形張開。",
    clinicalPearl:
      "與 Chaddock 徵同屬錐體徑病變的替代徵象；若病患對足底刺激產生劇烈防衛性縮腳反應，Oppenheim 徵可減少干擾以協助確認 UMN 病變。",
    youtubeSearchQuery: "Oppenheim sign reflex neurological examination",
    videos: [
      {
        id: "oppenheim-sign-1",
        youtubeId: "EiwD6s8dmu4",
        title: "Pathological reflexes   Oppenheim's Sign",
        channel: "PalmerNMS",
        startSeconds: 0,
        note: "奧本海姆徵臨床示範與檢查重點",
      },
      {
        id: "oppenheim-sign-2",
        youtubeId: "TfrGYDIB_PE",
        title: "Oppenheim Test (CR)",
        channel: "CRTechnologies",
        startSeconds: 0,
        note: "奧本海姆徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "hoffmann-sign",
    name: "Hoffmann Sign / Reflex",
    zhName: "霍夫曼徵",
    aliases: ["Hoffmann's sign", "Hoffmann reflex", "Finger flexor reflex"],
    conditions: [
      {
        name: "Corticospinal Tract / Pyramidal Lesion",
        zhName: "錐體徑受損（上運動神經元病變）",
        aliases: ["UMN", "pyramidal tract"],
      },
      {
        name: "Cervical Myelopathy",
        zhName: "頸髓病變",
        aliases: ["cervical cord compression", "脊髓壓迫"],
      },
    ],
    categories: ["neurological-exam"],
    elicitation:
      "讓病患手部完全放鬆，檢查者托住其中指中節，以拇指快速向下彈撥中指（或食指）指甲遠端使其突然屈曲後回彈。",
    positiveFinding:
      "同側拇指遠端指節（及常伴隨食指）出現反射性屈曲內收。",
    clinicalPearl:
      "雙側對稱輕微陽性有時可見於焦慮或正常反射較活躍者；但「反應過強」或「單側不對稱」則高度提示頸髓以上之錐體徑受損。",
    youtubeSearchQuery: "Hoffmann sign reflex neurological exam cervical myelopathy",
    videos: [
      {
        id: "hoffmann-sign-1",
        youtubeId: "FEtm23uxeGw",
        title: "The Hoffman’s Test is a test I use to identify an Upper Motor Neuron lesion #physicaltherapy",
        channel: "Ortho Eval Pal with Paul Marquis PT",
        startSeconds: 0,
        note: "霍夫曼徵臨床示範與檢查重點",
      },
      {
        id: "hoffmann-sign-2",
        youtubeId: "3OsjLg8UR4M",
        title: "Cervical Myelopathy- Hoffman Sign and Clonus",
        channel: "Chester Donnally III, MD, Texan Spine Surgeon",
        startSeconds: 0,
        note: "霍夫曼徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "crossed-adductor-response",
    name: "Crossed Adductor Response",
    zhName: "交叉內收反射",
    aliases: [
      "Crossed adductor reflex",
      "Contralateral adductor reflex",
      "交叉大腿內收反射",
    ],
    conditions: [
      {
        name: "Corticospinal Tract Abnormality",
        zhName: "皮質脊髓徑異常",
        aliases: ["UMN lesion", "cerebral palsy", "腦性麻痺"],
      },
      {
        name: "Spasticity / Hyperreflexia",
        zhName: "痙攣與反射亢進",
      },
    ],
    categories: ["neurological-exam", "neurodevelopment", "pediatrics"],
    elicitation:
      "病患仰臥或坐姿雙膝微彎放鬆，以反射錘敲擊一側膝蓋髕骨肌腱（或大腿內側內收肌腱），觀察對側大腿反應。",
    positiveFinding:
      "敲擊一側膝蓋肌腱時，對側大腿內收肌隨之出現明顯收縮（對側膝蓋向中線內收）。",
    clinicalPearl:
      "兒科關鍵年齡界線：1 歲以下正常嬰兒因中樞抑制尚未成熟可出現雙側對稱交叉內收反射；若 1 歲後持續存在，或於任何年齡僅單側出現，皆提示皮質脊髓徑異常。",
    youtubeSearchQuery: "crossed adductor reflex pediatric neurological examination",
    videos: [
      {
        id: "crossed-adductor-response-1",
        youtubeId: "peQZzjIQFXE",
        title: "L4 Hyperreflexia - Deep Tendon Reflex",
        channel: "Ortho Eval Pal with Paul Marquis PT",
        startSeconds: 0,
        note: "交叉內收反射臨床示範與檢查重點",
      },
      {
        id: "crossed-adductor-response-2",
        youtubeId: "Nd1YTagM1rs",
        title: "Reflexes of the Lower Limbs | OSCE Clip | UKMLA | CPSA | PLAB 2",
        channel: "Geeky Medics",
        startSeconds: 0,
        note: "交叉內收反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "anal-wink",
    name: "Anal Wink",
    zhName: "肛門眨眼反射",
    aliases: ["Anocutaneous reflex", "Anal reflex", "Perianal reflex"],
    conditions: [
      {
        name: "Sacral Reflex Arc Integrity (S2–S4)",
        zhName: "薦髓反射弧完整性評估（S2–S4）",
        aliases: ["pudendal nerve", "陰部神經"],
      },
      {
        name: "Spinal Dysraphism / Tethered Cord",
        zhName: "脊柱裂／脊髓牽扯症候群",
        aliases: ["spina bifida", "conus medullaris", "cauda equina"],
      },
      {
        name: "Cauda Equina / Conus Medullaris Syndrome",
        zhName: "馬尾症候群／脊髓圓錐病變",
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "以棉棒或鈍針輕輕劃過肛門周圍四個象限的皮膚，觀察外肛門括約肌收縮情形。",
    positiveFinding:
      "正常反應為外肛門括約肌立即出現可見的同心收縮（如眨眼般）；反射消失或單側減弱代表 S2–S4 薦髓反射弧或陰部神經受損。",
    clinicalPearl:
      "在評估疑似脊柱裂、脊髓壓迫、急性下肢無力或大小便失禁的孩童時，anal wink 是不可遺漏的薦髓（S2–S4）神經功能檢查。",
    youtubeSearchQuery: "anal wink anocutaneous reflex neurological examination",
    videos: [
      {
        id: "anal-wink-1",
        youtubeId: "91ZAXiouUY4",
        title: "Anal wink reflex",
        channel: "Medical video for everyone",
        startSeconds: 0,
        note: "肛門眨眼反射臨床示範與檢查重點",
      },
      {
        id: "anal-wink-2",
        youtubeId: "94AsddD1D24",
        title: "Anal reflex",
        channel: "VetLogic",
        startSeconds: 0,
        note: "肛門眨眼反射延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 三、腦膜刺激與顱底骨折徵象
  // =========================================================================
  {
    id: "raccoon-eyes",
    name: "Raccoon Eyes",
    zhName: "熊貓眼（眼眶周圍瘀斑）",
    aliases: [
      "Periorbital ecchymosis",
      "Panda eyes",
      "Spectacle hematoma",
      "眼眶周圍瘀血",
    ],
    conditions: [
      {
        name: "Anterior Basilar Skull Fracture",
        zhName: "前顱底骨折",
        aliases: ["anterior cranial fossa fracture", "basilar skull fracture"],
      },
      {
        name: "Neuroblastoma (Orbital Metastasis)",
        zhName: "神經母細胞瘤（眼眶轉移）",
        aliases: ["pediatric oncology", "non-traumatic raccoon eyes"],
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "頭部外傷或疑似眼眶病變時，檢查雙側眼眶周圍軟組織有無對稱或不對稱瘀青，並留意有無腦脊髓液鼻漏（CSF rhinorrhea）。",
    positiveFinding:
      "單側或雙側眼眶周圍出現界線清楚的紫黑色瘀斑（periorbital ecchymosis），通常於外傷後數小時至 1–3 天內逐漸顯現。",
    clinicalPearl:
      "外傷後出現熊貓眼強烈提示前顱底骨折，切忌貿然放置鼻胃管（NG tube）以免穿入顱內；在兒科若「無外傷史」卻出現雙側熊貓眼，須高度警覺神經母細胞瘤（neuroblastoma）眼眶轉移！",
    youtubeSearchQuery: "raccoon eyes basilar skull fracture clinical sign",
    videos: [
      {
        id: "raccoon-eyes-1",
        youtubeId: "2yGb8-gG3XM",
        title: "🦝 Raccoon Eyes in Basilar Skull Fracture #emergencymedicine #trauma #neurosurgery #meded #radiology",
        channel: "Medical Education | Dr John Kiel",
        startSeconds: 0,
        note: "熊貓眼（眼眶周圍瘀斑）臨床示範與檢查重點",
      },
      {
        id: "raccoon-eyes-2",
        youtubeId: "27ueytXkb2I",
        title: "Battle Sign: basilar skull fracture",
        channel: "Nurse Gwenny",
        startSeconds: 0,
        note: "熊貓眼（眼眶周圍瘀斑）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "battle-sign",
    name: "Battle Sign",
    zhName: "巴特爾徵（耳後乳突區瘀斑）",
    aliases: [
      "Battle's sign",
      "Mastoid ecchymosis",
      "Retroauricular ecchymosis",
      "耳後瘀青",
    ],
    conditions: [
      {
        name: "Temporal / Middle Fossa Basilar Skull Fracture",
        zhName: "顳骨／中顱底骨折",
        aliases: ["basilar skull fracture", "hemotympanum", "CSF otorrhea"],
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "頭部外傷評估時，撥開耳廓仔細檢視雙側耳後乳突區（mastoid process）皮膚，並以耳鏡檢查鼓膜後方有無積血或耳道滲液。",
    positiveFinding:
      "耳後乳突區皮膚出現瘀斑（ecchymosis），常合併耳漏（CSF otorrhea）或鼓室積血（hemotympanum）。",
    clinicalPearl:
      "Battle sign 與 Raccoon eyes 同為顱底骨折的延遲性徵象（常於傷後 24–48 小時才明顯），因此外傷初期陰性並不能排除顱底骨折，仍應注意鼓室積血與聽力／面神經功能。",
    youtubeSearchQuery: "Battle sign basilar skull fracture mastoid ecchymosis",
    videos: [
      {
        id: "battle-sign-1",
        youtubeId: "LHcc69IUxEo",
        title: "10 Signs and Symptoms Of Basilar Skull Fracture (Basal Skull Fracture)",
        channel: "Medicosis Perfectionalis",
        startSeconds: 0,
        note: "巴特爾徵（耳後乳突區瘀斑）臨床示範與檢查重點",
      },
      {
        id: "battle-sign-2",
        youtubeId: "27ueytXkb2I",
        title: "Battle Sign: basilar skull fracture",
        channel: "Nurse Gwenny",
        startSeconds: 0,
        note: "巴特爾徵（耳後乳突區瘀斑）延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 四、眼科、顱內壓與腦幹功能徵象
  // =========================================================================
  {
    id: "colliers-sign",
    name: "Collier's Sign",
    zhName: "科利爾徵（眼瞼退縮）",
    aliases: [
      "Collier sign",
      "Pathologic lid retraction",
      "Midbrain lid retraction",
      "眼瞼退縮",
    ],
    conditions: [
      {
        name: "Parinaud Syndrome (Dorsal Midbrain Syndrome)",
        zhName: "帕里諾症候群（背側中腦症候群）",
        aliases: ["dorsal midbrain", "pineal tumor", "松果體腫瘤"],
      },
      {
        name: "Hydrocephalus",
        zhName: "水腦症",
        aliases: ["IICP", "aqueductal stenosis"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "請病患直視前方並嘗試向上凝視，觀察雙側上眼瞼邊緣與角膜上緣之相對位置。",
    positiveFinding:
      "雙側上眼瞼過度上提退縮、角膜上方露出白色鞏膜，並常伴隨向上凝視麻痺（upward gaze palsy）。",
    clinicalPearl:
      "與甲狀腺眼病變造成的眼瞼退縮不同，Collier's sign 屬於背側中腦（posterior commissure）受壓迫之神經學徵象，在 Parinaud 症候群中常合併落日眼、聚合退縮眼震與光近反射分離。",
    youtubeSearchQuery: "Collier's sign Parinaud dorsal midbrain syndrome lid retraction",
    videos: [
      {
        id: "colliers-sign-1",
        youtubeId: "gu8stJTdVJo",
        title: "Parinaud's Syndrome [ARCHIVE]",
        channel: "Moran CORE",
        startSeconds: 0,
        note: "科利爾徵（眼瞼退縮）臨床示範與檢查重點",
      },
      {
        id: "colliers-sign-2",
        youtubeId: "c32F374ZiGI",
        title: "Dorsal midbrain syndrome, Parinaud syndrome",
        channel: "Neuro-Ophthalmology with Dr. Andrew G. Lee",
        startSeconds: 0,
        note: "科利爾徵（眼瞼退縮）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "argyll-robertson-pupil",
    name: "Argyll Robertson Pupil",
    zhName: "阿蓋爾·羅伯遜瞳孔（光近反射分離）",
    aliases: [
      "Light-near dissociation",
      "Pseudo-Argyll Robertson pupil",
      "光近反射分離",
    ],
    conditions: [
      {
        name: "Parinaud Syndrome (Dorsal Midbrain Compression)",
        zhName: "背側中腦受壓迫（Parinaud 症候群）",
        aliases: ["pineal region tumor", "hydrocephalus"],
      },
      {
        name: "Neurosyphilis",
        zhName: "神經梅毒",
        aliases: ["tertiary syphilis", "tabes dorsalis"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "先以手電筒在暗室測試雙眼直接與間接對光瞳孔反射，再請病患注視遠處後改看鼻尖前的近物目標，比較瞳孔收縮情形。",
    positiveFinding:
      "對光反射微弱或無反應，但看近物調節（accommodation）時瞳孔明顯縮小，呈現「光近反射分離（light-near dissociation）」。",
    clinicalPearl:
      "在兒科神經學（如背側中腦受壓迫之 Parinaud 症候群）中，瞳孔常呈中度擴大且對光無反應、調節時縮小（又稱 pseudo-Argyll Robertson pupil）；而經典神經梅毒則呈雙側細小不規則瞳孔。",
    youtubeSearchQuery: "Argyll Robertson pupil light near dissociation Parinaud",
    videos: [
      {
        id: "argyll-robertson-pupil-1",
        youtubeId: "IbBYxGk1pUw",
        title: "Argyll-Robertson Pupil: Light Near Dissociation",
        channel: "hardgrindcoffeeyo",
        startSeconds: 0,
        note: "阿蓋爾·羅伯遜瞳孔（光近反射分離）臨床示範與檢查重點",
      },
      {
        id: "argyll-robertson-pupil-2",
        youtubeId: "hxhTBpS5WUs",
        title: "Argyll Robertson Pupil Explained: Light-Near Dissociation | NEET MDS 2026 PYQ",
        channel: "Crack MDS",
        startSeconds: 0,
        note: "阿蓋爾·羅伯遜瞳孔（光近反射分離）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "loss-of-svp",
    name: "Loss of Spontaneous Venous Pulsations (& Paton Lines)",
    zhName: "自發性視網膜靜脈搏動消失（與 Paton 皺褶線）",
    aliases: [
      "Spontaneous venous pulsations",
      "SVP",
      "Paton lines",
      "Papilledema",
      "視乳頭水腫",
    ],
    conditions: [
      {
        name: "Increased Intracranial Pressure",
        zhName: "顱內壓升高",
        aliases: ["IICP", "intracranial hypertension", "ICP > 200 mmH2O"],
      },
      {
        name: "Papilledema / Optic Disk Edema",
        zhName: "視乳頭水腫",
        aliases: ["pseudotumor cerebri", "IIH", "brain tumor"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "以直接眼底鏡仔細觀察視神經盤（optic disc）表面大靜脈匯流處有無細微節律性搏動，並檢視視盤邊界與顳側視網膜。",
    positiveFinding:
      "當顱內壓超過 200 mm H₂O 時，原本可見的自發性視網膜靜脈搏動消失，為視乳頭水腫最早期的徵象；水腫形成後，視盤邊界模糊隆起，顳側視網膜可能出現同心圓狀皺褶（Paton lines）。",
    clinicalPearl:
      "若能清楚看見自發性靜脈搏動（SVP），通常表示當下顱內壓 < 200 mm H₂O；但約 10–20% 正常人原本就看不見 SVP，因此單憑「看不見」須搭配視盤邊界、出血及臨床症狀綜合判讀。",
    youtubeSearchQuery: "spontaneous venous pulsations papilledema fundoscopy Paton lines",
    videos: [
      {
        id: "loss-of-svp-1",
        youtubeId: "WkWachzzttE",
        title: "0086: Spontaneous Venous Pulsation - What is the relevance?",
        channel: "Slit Lamp Studios",
        startSeconds: 0,
        note: "自發性視網膜靜脈搏動消失（與 Paton 皺褶線）臨床示範與檢查重點",
      },
      {
        id: "loss-of-svp-2",
        youtubeId: "N1MQoHOKxQo",
        title: "Spontanous venous pulsation in papilledema",
        channel: "Neuro-Ophthalmology with Dr. Andrew G. Lee",
        startSeconds: 0,
        note: "自發性視網膜靜脈搏動消失（與 Paton 皺褶線）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "double-ring-sign",
    name: "Double-Ring Sign",
    zhName: "雙環徵（視神經發育不全）",
    aliases: ["Optic nerve hypoplasia", "ONH", "視神經盤雙環徵"],
    conditions: [
      {
        name: "Optic Nerve Hypoplasia",
        zhName: "視神經發育不全",
        aliases: ["ONH"],
      },
      {
        name: "Septo-Optic Dysplasia (de Morsier Syndrome)",
        zhName: "視神經隔發育不良（de Morsier 症候群）",
        aliases: ["SOD", "hypopituitarism", "腦垂體功能低下"],
      },
    ],
    categories: ["ophthalmology-brainstem", "pediatrics", "neurodevelopment"],
    elicitation:
      "以眼底鏡檢查視神經盤（optic disc）大小與周邊色素／鞏膜環外觀。",
    positiveFinding:
      "視神經盤明顯偏小且蒼白，因視神經組織僅佔據正常大小鞏膜管的一小部分，外圍環繞一圈蒼白或色素沉著的暈環，形成兩個明顯的同心圓環（double-ring sign）。",
    clinicalPearl:
      "嬰兒若發現眼震、視覺追蹤不良合併眼底雙環徵，應安排腦部 MRI 與內分泌評估以排除視神經隔發育不良（septo-optic dysplasia，常合併透明中隔缺如與腦垂體荷爾蒙缺乏）。",
    youtubeSearchQuery: "double ring sign optic nerve hypoplasia fundoscopy",
    videos: [
      {
        id: "double-ring-sign-1",
        youtubeId: "gGk8e8uyw3I",
        title: "ONH evaluation step by step",
        channel: "Retinography",
        startSeconds: 0,
        note: "雙環徵（視神經發育不全）臨床示範與檢查重點",
      },
      {
        id: "double-ring-sign-2",
        youtubeId: "7cjr6Vk3q7Y",
        title: "Optic nerve hypoplasia",
        channel: "Neuro-Ophthalmology with Dr. Andrew G. Lee",
        startSeconds: 0,
        note: "雙環徵（視神經發育不全）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "cherry-red-spot",
    name: "Cherry-Red Spot",
    zhName: "櫻桃紅斑",
    aliases: ["Macular cherry-red spot", "黃斑部櫻桃紅斑"],
    conditions: [
      {
        name: "Tay-Sachs Disease (GM2 Gangliosidosis)",
        zhName: "泰-薩克斯病（神經節苷脂貯積症）",
        aliases: ["Sandhoff disease", "gangliosidosis"],
      },
      {
        name: "Lysosomal Lipid Storage Diseases",
        zhName: "溶小體脂質貯積症",
        aliases: ["Niemann-Pick disease", "sialidosis", "galactosialidosis"],
      },
      {
        name: "Central Retinal Artery Occlusion",
        zhName: "視網膜中央動脈阻塞",
        aliases: ["CRAO"],
      },
    ],
    categories: ["ophthalmology-brainstem", "pediatrics", "metabolic-electrolyte"],
    elicitation:
      "散瞳後以直接或間接眼底鏡檢查雙眼黃斑部（macula / fovea）。",
    positiveFinding:
      "黃斑部中央凹呈現鮮明櫻桃紅色斑點，周圍被蒼白混濁的視網膜（脂質堆積或水腫之神經節細胞層）所環繞。",
    clinicalPearl:
      "嬰兒若出現神經發展倒退、過度驚嚇反應（hyperacusis / exaggerated startle）合併眼底櫻桃紅斑，經典指向 Tay-Sachs 病（無肝脾腫大）或 Niemann-Pick 病（合併肝脾腫大）。",
    youtubeSearchQuery: "cherry red spot macula Tay-Sachs fundoscopy",
    videos: [
      {
        id: "cherry-red-spot-1",
        youtubeId: "Crng3u9GsYw",
        title: "Ophthalmology - Cherry Red Spot",
        channel: "Manipal MedAce",
        startSeconds: 0,
        note: "櫻桃紅斑臨床示範與檢查重點",
      },
      {
        id: "cherry-red-spot-2",
        youtubeId: "uMYeiE3DKMA",
        title: "Cherry Red Spot & its Causes | Retina | Ophthalmology",
        channel: "Eye Care With Dr. Babita",
        startSeconds: 0,
        note: "櫻桃紅斑延伸教學與案例解析",
      },
    ],
  },
  {
    id: "kayser-fleischer-ring",
    name: "Kayser-Fleischer Ring",
    zhName: "凱澤-弗萊舍環",
    aliases: ["KF ring", "Corneal copper ring", "角膜銅沉積環"],
    conditions: [
      {
        name: "Wilson Disease (Hepatolenticular Degeneration)",
        zhName: "威爾森氏症（肝豆狀核變性）",
        aliases: ["copper metabolism disorder", "ATP7B"],
      },
    ],
    categories: [
      "ophthalmology-brainstem",
      "metabolic-electrolyte",
      "movement-disorders",
    ],
    elicitation:
      "由眼科醫師使用裂隙燈顯微鏡（slit-lamp examination）檢查雙眼角膜緣上方與下方之後彈力層（Descemet membrane）。",
    positiveFinding:
      "角膜周邊（初期先出現於上緣、再至下緣，最後連成完整圓環）呈現黃棕色至綠褐色的銅沉積環。",
    clinicalPearl:
      "幾乎所有出現神經或精神症狀的威爾森氏症病患皆可檢出 Kayser-Fleischer 環（單純肝病表現者約半數可見）；任何青少年出現不明原因動作障礙、構音障礙或肝功能異常皆須安排裂隙燈與血清銅藍蛋白檢查。",
    youtubeSearchQuery: "Kayser Fleischer ring Wilson disease slit lamp",
    videos: [
      {
        id: "kayser-fleischer-ring-3",
        youtubeId: "fxTfI-LImHk",
        title: "Kayser-Fleischer (KF) rings",
        channel: "DR A K MAURYA NEURO",
        startSeconds: 0,
        note: "角膜緣凱澤-弗萊舍環（KF ring）實拍短片",
      },
      {
        id: "kayser-fleischer-ring-1",
        youtubeId: "yvuBTz0AopQ",
        title: "Copperheads 11: Eye examination for Wilson's disease",
        channel: "Wilson's disease Copperheads",
        startSeconds: 0,
        note: "凱澤-弗萊舍環臨床示範與檢查重點",
      },
      {
        id: "kayser-fleischer-ring-2",
        youtubeId: "jOMqjbNhtkY",
        title: "WING BEATING TREMORS, KF RING Wilson’s disease",
        channel: "NEUROLOGY MADE INTERESTING",
        startSeconds: 0,
        note: "凱澤-弗萊舍環延伸教學與案例解析",
      },
    ],
  },
  {
    id: "franceschetti-oculodigital-sign",
    name: "Franceschetti Oculodigital Sign",
    zhName: "弗朗切斯凱蒂眼指徵",
    aliases: ["Oculodigital sign", "Eye poking", "Eye pressing"],
    conditions: [
      {
        name: "Leber Congenital Amaurosis",
        zhName: "Leber 先天性黑矇",
        aliases: ["LCA"],
      },
      {
        name: "Retinopathy of Prematurity (Severe Visual Impairment)",
        zhName: "早產兒視網膜病變（重度視覺障礙）",
        aliases: ["ROP", "congenital blindness"],
      },
    ],
    categories: ["ophthalmology-brainstem", "pediatrics", "neurodevelopment"],
    elicitation:
      "觀察視覺反應不良之嬰幼兒在清醒安靜時的自發手部與眼部行為。",
    positiveFinding:
      "患兒反覆且用力地用手指或指節戳、壓、揉雙眼眼球，以機械刺激視網膜產生光幻視（phosphenes）。",
    clinicalPearl:
      "為先天性視網膜病變造成嚴重視覺剝奪的典型特徵行為，長期用力壓眼可能進一步導致眼球內陷（enophthalmos）、圓錐角膜或白內障。",
    youtubeSearchQuery: "Franceschetti oculodigital sign Leber congenital amaurosis",
    videos: [
      {
        id: "franceschetti-oculodigital-sign-1",
        youtubeId: "Kft4j-Xp-fQ",
        title: "Daniel de Boer Discusses His Company's Focus on Leber Congenital Amaurosis",
        channel: "CheckRare",
        startSeconds: 0,
        note: "弗朗切斯凱蒂眼指徵臨床示範與檢查重點",
      },
      {
        id: "franceschetti-oculodigital-sign-2",
        youtubeId: "eGWQPkrgRnQ",
        title: "Leber’s Congenital Amaurosis Overview",
        channel: "CheckRare",
        startSeconds: 0,
        note: "弗朗切斯凱蒂眼指徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "leukocoria",
    name: "Leukocoria",
    zhName: "白瞳症",
    aliases: ["White pupillary reflex", "Cat's eye reflex", "白瞳反光"],
    conditions: [
      {
        name: "Retinoblastoma",
        zhName: "視網膜母細胞瘤",
        aliases: ["RB1", "intraocular tumor"],
      },
      {
        name: "Congenital Cataract",
        zhName: "先天性白內障",
      },
      {
        name: "Coats Disease / Retinopathy of Prematurity",
        zhName: "Coats 病／早產兒視網膜病變",
        aliases: ["ROP", "PHPV"],
      },
    ],
    categories: ["ophthalmology-brainstem", "pediatrics"],
    elicitation:
      "在微暗環境下以直接眼底鏡於約 30–50 公分距離同時照射雙眼，進行紅反光測試（Brückner / red reflex test），或檢視家屬拍攝的閃光燈照片。",
    positiveFinding:
      "正常橘紅色眼底反光消失，瞳孔呈現白色、灰白色或黃白色異常反光。",
    clinicalPearl:
      "兒科急迫眼科轉診警訊！任何年齡出現白瞳症都必須立即安排眼科散瞳檢查，首要排除危及生命與視力的視網膜母細胞瘤（retinoblastoma）。",
    youtubeSearchQuery: "leukocoria red reflex test retinoblastoma pediatrics",
    videos: [
      {
        id: "leukocoria-1",
        youtubeId: "e2trcP2iaZg",
        title: "Red reflex ,neonatal examination before discharge،cataract, leukocoria, retinoblastoma",
        channel: "Dr. Tageldin Aly",
        startSeconds: 0,
        note: "白瞳症臨床示範與檢查重點",
      },
      {
        id: "leukocoria-2",
        youtubeId: "LNXTLLoYNGg",
        title: "Fundal Reflex (a.k.a. Red Reflex) Assessment in Children - OSCE Guide | UKMLA | CPSA | PLAB 2",
        channel: "Geeky Medics",
        startSeconds: 0,
        note: "白瞳症延伸教學與案例解析",
      },
    ],
  },
  {
    id: "bielschowsky-test",
    name: "Positive Bielschowsky Test",
    zhName: "比爾紹夫斯基測試陽性（歪頭試驗）",
    aliases: [
      "Bielschowsky head tilt test",
      "Parks-Bielschowsky three-step test",
      "CN IV palsy",
    ],
    conditions: [
      {
        name: "Fourth Cranial Nerve (Trochlear) Palsy",
        zhName: "第四對腦神經（滑車神經／上斜肌）麻痺",
        aliases: ["trochlear nerve palsy", "superior oblique palsy", "上斜肌麻痺"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "請病患注視正前方目標，分別將其頭部向「左側」與「右側」傾斜，觀察雙眼垂直高度差（上斜視 hypertropia）的變化。",
    positiveFinding:
      "當頭部傾向「麻痺側」時，患眼上斜視（hypertropia）與垂直複視明顯加劇；傾向健側時則減輕。",
    clinicalPearl:
      "患兒常為代償垂直複視而不自覺呈現「頭偏向健側」的代償性斜頸（ocular torticollis）；兒科斜頸鑑別診斷除了胸鎖乳突肌問題，切記檢查眼球運動與 Bielschowsky 測試。",
    youtubeSearchQuery: "Bielschowsky head tilt test fourth nerve palsy trochlear",
    videos: [
      {
        id: "bielschowsky-test-1",
        youtubeId: "wgCCQxS5Hdc",
        title: "Parks-Bielchowsky three step test",
        channel: "Ophthalmology Decoded - Dr Smita Kapoor",
        startSeconds: 0,
        note: "比爾紹夫斯基測試陽性（歪頭試驗）臨床示範與檢查重點",
      },
      {
        id: "bielschowsky-test-2",
        youtubeId: "qjL5wTs5svY",
        title: "Eye examination- Trochlear nerve palsy - (4th nerve palsy)",
        channel: "Fracpractice Limited",
        startSeconds: 0,
        note: "比爾紹夫斯基測試陽性（歪頭試驗）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "marcus-gunn-phenomenon",
    name: "Marcus Gunn Phenomenon",
    zhName: "馬庫斯·甘恩現象（下頷眨眼症候群）",
    aliases: [
      "Marcus Gunn jaw-winking syndrome",
      "Jaw-winking ptosis",
      "Trigemino-oculomotor synkinesis",
    ],
    conditions: [
      {
        name: "Congenital Trigemino-Oculomotor Synkinesis",
        zhName: "先天性三叉-動眼神經聯動異常",
        aliases: ["congenital ptosis", "先天性眼瞼下垂"],
      },
    ],
    categories: ["ophthalmology-brainstem", "pediatrics", "neurological-exam"],
    elicitation:
      "觀察具單側先天性眼瞼下垂之嬰幼兒在吸吮奶瓶、張口、咀嚼或將下頷移向對側時的上眼瞼動作。",
    positiveFinding:
      "原本下垂的上眼瞼隨著吸吮、張口或下頷向對側移動而突然向上彈跳睜開，呈節律性「眨眼」表現。",
    clinicalPearl:
      "切勿與「Marcus Gunn pupil（相對性傳入瞳孔障礙 RAPD）」混淆！Marcus Gunn jaw-winking phenomenon 源於支配翼外肌的三叉神經（CN V3）與提上眼瞼肌（CN III）之間的先天異常神經連結，多數隨年齡成長症狀略有改善。",
    youtubeSearchQuery: "Marcus Gunn jaw winking phenomenon ptosis pediatrics",
    videos: [
      {
        id: "marcus-gunn-phenomenon-1",
        youtubeId: "xLOfmwTdHx0",
        title: "Marcus Gunn “jaw-winking” syndrome is a rare congenital condition #marcusgunn #jaw-winking",
        channel: "Ladyspinedoc⚡️ - Dr. Betsy Grunch 🧠",
        startSeconds: 0,
        note: "馬庫斯·甘恩現象（下頷眨眼症候群）臨床示範與檢查重點",
      },
      {
        id: "marcus-gunn-phenomenon-2",
        youtubeId: "g7e2rFua0Sw",
        title: "Marcus Gunn Jaw Winking Syndrome",
        channel: "Larry B. Mellick, MD",
        startSeconds: 0,
        note: "馬庫斯·甘恩現象（下頷眨眼症候群）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "dolls-eye-oculocephalic",
    name: "Doll's-Eye Movement / Oculocephalic Reflex",
    zhName: "洋娃娃眼反應（頭眼反射）",
    aliases: [
      "Oculocephalic reflex",
      "Doll's eyes",
      "Vestibulo-ocular reflex",
      "頭眼反射",
    ],
    conditions: [
      {
        name: "Brainstem Integrity / Coma Assessment",
        zhName: "昏迷與腦幹功能完整性評估",
        aliases: ["coma", "brainstem lesion", "brain death", "腦死評估"],
      },
      {
        name: "Normal Newborn Brainstem Reflex",
        zhName: "正常新生兒頭眼反射",
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "確認無頸椎損傷後，撐開昏迷病患（或新生兒）眼瞼，快速將頭部水平向左／右轉動或垂直屈伸，觀察眼球移動方向。",
    positiveFinding:
      "腦幹完整時，雙眼會向頭部轉動的「相反方向」共軛轉動（宛如洋娃娃眼睛維持直視前方）；若雙眼隨頭僵硬轉動（頭眼反射消失），代表腦幹（橋腦／中腦）結構嚴重受損或腦死。",
    clinicalPearl:
      "清醒病患因大腦皮質自主注視抑制，通常不會出現洋娃娃眼；在昏迷病患中，「洋娃娃眼存在」反而是腦幹前庭-動眼路徑完整的良性指標，消失才是腦幹受損警訊。",
    youtubeSearchQuery: "oculocephalic reflex doll's eye movement brainstem coma",
    videos: [
      {
        id: "dolls-eye-oculocephalic-1",
        youtubeId: "nTCN8YRrJVw",
        title: "Oculocephalic Reflex (Doll’s Eye Reflex) Explained | Brainstem & VOR Examination",
        channel: "Visual Neurology ",
        startSeconds: 0,
        note: "洋娃娃眼反應（頭眼反射）臨床示範與檢查重點",
      },
      {
        id: "dolls-eye-oculocephalic-2",
        youtubeId: "380aAXo8V24",
        title: "Oculocephalic Reflex Testing During Brain Death Examination by D. Urion, R. Tasker | OPENPediatrics",
        channel: "OPENPediatrics",
        startSeconds: 0,
        note: "洋娃娃眼反應（頭眼反射）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "bell-phenomenon",
    name: "Bell Phenomenon",
    zhName: "貝爾氏現象",
    aliases: ["Bell's phenomenon", "Palpebral oculogyric reflex"],
    conditions: [
      {
        name: "Supranuclear Vertical Gaze Palsy",
        zhName: "核上性上視麻痺",
        aliases: ["supranuclear palsy", "Parinaud syndrome"],
      },
      {
        name: "Bell's Palsy (Facial Nerve Palsy)",
        zhName: "貝爾氏麻痺（周邊顏面神經麻痺）",
        aliases: ["CN VII palsy", "lagophthalmos"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "請病患用力閉眼，檢查者同時輕輕撐開其上眼瞼，觀察眼球轉動方向。",
    positiveFinding:
      "閉眼瞬間眼球自動反射性向上（並略向外）轉動，露出下方白色鞏膜。",
    clinicalPearl:
      "臨床具雙重用途：在周邊顏面神經麻痺閉眼不全時可直觀看到眼球上翻保護角膜；在上視麻痺病患中，若 Bell 現象仍存在，即可證實動眼神經核與眼外肌本身完整，病灶屬於「核上性麻痺（supranuclear palsy）」。",
    youtubeSearchQuery: "Bell's phenomenon clinical examination eye upward rotation",
    videos: [
      {
        id: "bell-phenomenon-1",
        youtubeId: "wxmBSyWD4mU",
        title: "Bell’s phenomenon in NOP",
        channel: "Neuro-Ophthalmology with Dr. Andrew G. Lee",
        startSeconds: 0,
        note: "貝爾氏現象臨床示範與檢查重點",
      },
      {
        id: "bell-phenomenon-2",
        youtubeId: "0b5esZaLFgA",
        title: "Bell's Phenomenon in Optometry | Understanding Eye Movement and Reflexes",
        channel: "StudEyee Optometry Academy",
        startSeconds: 0,
        note: "貝爾氏現象延伸教學與案例解析",
      },
    ],
  },
  {
    id: "decerebrate-decorticate-rigidity",
    name: "Decerebrate / Decorticate Rigidity",
    zhName: "去大腦僵直 / 去皮質僵直",
    aliases: [
      "Decerebrate posturing",
      "Decorticate posturing",
      "Extensor posturing",
      "Flexor posturing",
    ],
    conditions: [
      {
        name: "Brainstem Compression / Herniation",
        zhName: "腦幹壓迫與腦疝脫（危急徵象）",
        aliases: ["transtentorial herniation", "IICP", "severe TBI"],
      },
      {
        name: "Severe Cerebral Hemisphere Injury",
        zhName: "嚴重雙側大腦半球損傷",
        aliases: ["HIE", "coma", "encephalopathy"],
      },
    ],
    categories: [
      "ophthalmology-brainstem",
      "neurological-exam",
      "movement-disorders",
    ],
    elicitation:
      "觀察昏迷病患在安靜狀態或接受中樞疼痛刺激（如胸骨或眶上壓迫）時的四肢異常姿勢反應。",
    positiveFinding:
      "去大腦僵直（decerebrate）：四肢伸直僵硬、手臂內旋內收、手腕屈曲且足底蹠屈；去皮質僵直（decorticate）：雙上肢屈曲內收靠向胸前、雙下肢僵直伸直與足底蹠屈。",
    clinicalPearl:
      "記憶口訣：「Decorticate 指向 core（胸口）」，病灶位於紅核（red nucleus）以上，代表大腦半球受損但腦幹尚完整；「Decerebrate」病灶位於紅核以下（中腦／上橋腦），代表腦幹受壓迫且預後更危急。",
    youtubeSearchQuery: "decorticate vs decerebrate posturing neurological exam",
    videos: [
      {
        id: "decerebrate-decorticate-rigidity-1",
        youtubeId: "jfj7vEmfmH4",
        title: "Decerebrate vs Decorticate Posturing Rigidity Mnemonic & Pictures Nursing NCLEX",
        channel: "RegisteredNurseRN",
        startSeconds: 0,
        note: "去大腦僵直 / 去皮質僵直臨床示範與檢查重點",
      },
      {
        id: "decerebrate-decorticate-rigidity-2",
        youtubeId: "M4GgUqwISWg",
        title: "Decorticate vs Decerebrate Explained",
        channel: "Make a Medic",
        startSeconds: 0,
        note: "去大腦僵直 / 去皮質僵直延伸教學與案例解析",
      },
    ],
  },
  {
    id: "opisthotonos",
    name: "Opisthotonos",
    zhName: "角弓反張",
    aliases: ["Opisthotonic posturing", "Extensor arching", "背部極度後仰"],
    conditions: [
      {
        name: "Severe Brainstem Disinhibition / HIE",
        zhName: "嚴重腦幹去抑制／缺氧缺血性腦病變",
        aliases: ["HIE", "cerebral palsy"],
      },
      {
        name: "Meningeal Irritation / Meningitis",
        zhName: "腦膜刺激／腦膜炎",
      },
      {
        name: "Kernicterus (Bilirubin Encephalopathy)",
        zhName: "核黃疸（膽紅素腦病變）",
        aliases: ["acute bilirubin encephalopathy", "tetanus", "破傷風"],
      },
    ],
    categories: [
      "ophthalmology-brainstem",
      "pediatrics",
      "movement-disorders",
    ],
    elicitation:
      "觀察嬰幼兒仰臥或受輕微刺激時的頭頸與脊柱伸肌張力姿勢。",
    positiveFinding:
      "頸部與背部伸肌嚴重痙攣收縮，使全身極度後仰彎曲呈弓形（僅後腦勺與腳跟接觸床面）。",
    clinicalPearl:
      "在新生兒與嬰幼兒需緊急評估核黃疸、急性細菌性腦膜炎、嚴重低血氧腦病變或破傷風；此外在嬰兒也需與胃食道逆流引起的 Sandifer 症候群（陣發性扭頭後仰）做鑑別。",
    youtubeSearchQuery: "opisthotonos posturing pediatric neurology kernicterus",
    videos: [
      {
        id: "opisthotonos-1",
        youtubeId: "XpFcWbzMh-A",
        title: "Kernicterus and Bilirubin-induced Neurological Disorders (BIND) Center",
        channel: "Children's Mercy",
        startSeconds: 0,
        note: "角弓反張臨床示範與檢查重點",
      },
      {
        id: "opisthotonos-2",
        youtubeId: "FIg45_XK784",
        title: "Opisthotonos posturing #newborncare #newbornarrival #cutebaby #baby #newbornstyle",
        channel: "Prof.Dr. Nisar Khan Sajid. Pediatrician",
        startSeconds: 0,
        note: "角弓反張延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 五、小腦、步態與動作障礙徵象
  // =========================================================================
  {
    id: "romberg-sign",
    name: "Romberg Sign",
    zhName: "龍伯格徵",
    aliases: ["Romberg test", "Romberg's sign", "Sensory ataxia test"],
    conditions: [
      {
        name: "Sensory Ataxia (Proprioceptive Loss)",
        zhName: "感覺性共濟失調（本體感覺缺失）",
        aliases: ["posterior column lesion", "dorsal column", "peripheral neuropathy"],
      },
      {
        name: "Cerebellar Ataxia (Differential)",
        zhName: "小腦病變（張眼即不穩之鑑別）",
        aliases: ["Friedreich ataxia", "vitamin B12 deficiency"],
      },
    ],
    categories: ["neurological-exam", "movement-disorders"],
    elicitation:
      "請孩童雙腳併攏站直、雙臂自然垂放或平舉，先張眼站穩觀察數秒，確認平衡後再請其閉眼（檢查者須在旁隨時準備扶住）。",
    positiveFinding:
      "張眼時能維持站立平衡，但一閉眼後身體立即明顯搖晃或傾倒，稱為陽性 Romberg 徵。",
    clinicalPearl:
      "經典判讀原則：Romberg 徵陽性主要代表「本體感覺（後索或周邊神經）缺失」（因失去視覺代償）；若張眼雙腳併攏時即已搖晃站不穩，則更偏向小腦性共濟失調。",
    youtubeSearchQuery: "Romberg test sign sensory vs cerebellar ataxia exam",
    videos: [
      {
        id: "romberg-sign-1",
        youtubeId: "esRIQcxal6s",
        title: "Gait Assessment & Romberg's Test | OSCE Clip | UKMLA | CPSA | PLAB 2",
        channel: "Geeky Medics",
        startSeconds: 0,
        note: "龍伯格徵臨床示範與檢查重點",
      },
      {
        id: "romberg-sign-2",
        youtubeId: "LdotzLj_69I",
        title: "How to Perform the Romberg Test | Nursing Skills Demonstration",
        channel: "Nursing School Explained",
        startSeconds: 0,
        note: "龍伯格徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "cerebellar-signs",
    name: "Cerebellar Signs",
    zhName: "小腦徵象",
    aliases: [
      "Ataxia",
      "Dysmetria",
      "Dysdiadochokinesis",
      "Intention tremor",
      "Titubation",
      "Scanning speech",
    ],
    conditions: [
      {
        name: "Acute Cerebellar Ataxia",
        zhName: "急性小腦共濟失調",
        aliases: ["post-infectious cerebellitis", "小腦炎"],
      },
      {
        name: "Posterior Fossa Tumor",
        zhName: "後顱窩腫瘤",
        aliases: ["medulloblastoma", "pilocytic astrocytoma"],
      },
      {
        name: "Hereditary / Metabolic Ataxias",
        zhName: "遺傳性或代謝性共濟失調",
        aliases: ["Friedreich ataxia", "ataxia-telangiectasia"],
      },
    ],
    categories: ["movement-disorders", "neurological-exam", "pediatrics"],
    elicitation:
      "評估自然步態與直線步態（tandem gait）、指鼻測試（finger-to-nose）、跟膝脛測試（heel-to-shin）、快速手掌翻轉輪替、反彈測試、言語及眼球追視。",
    positiveFinding:
      "出現寬基不穩步態（gait ataxia）、肢體辨距不良（dysmetria）、輪替運動障礙（dysdiadochokinesis）、接近目標時加劇的意向性震顫（intention tremor）、頭部／軀幹節律擺動（titubation）、反彈現象異常（impaired check）、斷續性言語（scanning speech）及眼震（nystagmus）。",
    clinicalPearl:
      "定位口訣：小腦蚓部（中線）病變以軀幹與步態共濟失調及 titubation 為主；小腦半球病變則以「同側」肢體辨距不良、輪替障礙與意向性震顫為主。",
    youtubeSearchQuery: "cerebellar signs examination dysmetria ataxia intention tremor",
    videos: [
      {
        id: "cerebellar-signs-1",
        youtubeId: "Imu1kk_gOKA",
        title: "Cerebellum Examination (Stanford Medicine 25)",
        channel: "Stanford Medicine 25",
        startSeconds: 0,
        note: "小腦徵象臨床示範與檢查重點",
      },
      {
        id: "cerebellar-signs-2",
        youtubeId: "4Ii_lFmd7hw",
        title: "Cerebellar Examination - OSCE Guide | UKMLA | CPSA | PLAB 2",
        channel: "Geeky Medics",
        startSeconds: 0,
        note: "小腦徵象延伸教學與案例解析",
      },
    ],
  },
  {
    id: "abnormal-eye-movements",
    name: "Ocular Dysmetria / Opsoclonus / Ocular Flutter / Ocular Bobbing",
    zhName: "異常眼球運動徵象（眼辨距不良 / 眼陣攣 / 眼撲動 / 眼急降）",
    aliases: [
      "Opsoclonus",
      "Dancing eyes",
      "Ocular dysmetria",
      "Ocular flutter",
      "Ocular bobbing",
      "OMS",
    ],
    conditions: [
      {
        name: "Opsoclonus-Myoclonus Syndrome / Neuroblastoma",
        zhName: "眼陣攣-肌陣攣症候群／神經母細胞瘤",
        aliases: ["OMS", "neuroblastoma", "paraneoplastic syndrome"],
      },
      {
        name: "Cerebellar Lesion",
        zhName: "小腦病變",
        aliases: ["ocular dysmetria", "saccadic overshoot"],
      },
      {
        name: "Pontine Lesion",
        zhName: "橋腦病變",
        aliases: ["ocular bobbing", "brainstem stroke"],
      },
    ],
    categories: [
      "ophthalmology-brainstem",
      "movement-disorders",
      "pediatrics",
    ],
    elicitation:
      "請病患快速注視不同方向之目標（saccades）並維持凝視，或於昏迷病患觀察自發性垂直眼球運動。",
    positiveFinding:
      "眼辨距不良（ocular dysmetria）：快速轉眼追視目標時過衝（overshoot）或不足；眼陣攣（opsoclonus / dancing eyes）：混亂、無節律、多方向快速共軛眼動；眼撲動（ocular flutter）：僅限水平方向的短暫快速震盪（無間歇期）；眼急降（ocular bobbing）：雙眼突發快速向下跳動後緩慢回升。",
    clinicalPearl:
      "兒科紅旗：幼童出現 opsoclonus（dancing eyes）合併共濟失調或肌陣攣時，必須全面檢查胸腹影像與尿液兒茶酚胺代謝物，排除潛在神經母細胞瘤（neuroblastoma）！而 ocular bobbing 則是橋腦嚴重病變的特徵。",
    youtubeSearchQuery: "opsoclonus dancing eyes ocular flutter ocular bobbing neurology",
    videos: [
      {
        id: "abnormal-eye-movements-1",
        youtubeId: "d9UmCs2x4tQ",
        title: "Opsoclonus in a Patient Before Treatment",
        channel: "JAMA Network",
        startSeconds: 0,
        note: "異常眼球運動徵象（眼辨距不良 / 眼陣攣 / 眼撲動 / 眼急降）臨床示範與檢查重點",
      },
      {
        id: "abnormal-eye-movements-2",
        youtubeId: "UjZ114SesRU",
        title: "Opsoclonus 1-15 [ARCHIVE]",
        channel: "Moran CORE",
        startSeconds: 0,
        note: "異常眼球運動徵象（眼辨距不良 / 眼陣攣 / 眼撲動 / 眼急降）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "parkinsonian-signs",
    name: "Parkinsonian Signs",
    zhName: "巴金森氏症候群徵象",
    aliases: [
      "Parkinsonism",
      "Cogwheel rigidity",
      "Lead-pipe rigidity",
      "Bradykinesia",
      "Retropulsion",
      "Pull test",
    ],
    conditions: [
      {
        name: "Juvenile / Secondary Parkinsonism",
        zhName: "青少年型或續發性巴金森氏症候群",
        aliases: ["Wilson disease", "drug-induced parkinsonism", "dopa-responsive dystonia"],
      },
      {
        name: "Basal Ganglia Disorder",
        zhName: "基底核病變",
        aliases: ["extrapyramidal syndrome", "錐體外徑徵象"],
      },
    ],
    categories: ["movement-disorders", "neurological-exam"],
    elicitation:
      "觀察休息時手部震顫、請病患反覆快速拇食指對敲評估動作遲緩、被動緩慢活動手腕與手肘感受張力，並於身後保護下執行向後拉肩測試（pull test）。",
    positiveFinding:
      "靜止性震顫（rest tremor）、動作遲緩與幅度遞減（bradykinesia）、非速度依賴性的鉛管狀或齒輪狀僵直（lead-pipe / cogwheel rigidity），以及姿勢不穩（pull test 誘發無法止步的後退步態 retropulsion）。",
    clinicalPearl:
      "兒科出現巴金森氏症候群時，首要排除可治療的病因：威爾森氏症（Wilson disease）、多巴胺反應性肌張力不全（DRD）及抗精神病／止吐藥物（如 metoclopramide）引起的藥物性巴金森氏症。",
    youtubeSearchQuery: "parkinsonian signs cogwheel rigidity bradykinesia pull test",
    videos: [
      {
        id: "parkinsonian-signs-1",
        youtubeId: "sdJINJFny90",
        title: "What is Cogwheel Rigidity? How It Can Help Diagnose Parkinson’s! #parkinsons #doctor",
        channel: "Ask The Brain Doctor",
        startSeconds: 0,
        note: "巴金森氏症候群徵象臨床示範與檢查重點",
      },
      {
        id: "parkinsonian-signs-2",
        youtubeId: "8XPSZmGmko8",
        title: "Symmetric Bradykinesia, Rigidity, and Hypomimia in Patient With Early-Onset Progressive Parkinsonism",
        channel: "JAMA Network",
        startSeconds: 0,
        note: "巴金森氏症候群徵象延伸教學與案例解析",
      },
    ],
  },
  {
    id: "milkmaids-grip",
    name: "Milkmaid's Grip & Motor Impersistence",
    zhName: "擠奶工握力與動作不持久",
    aliases: [
      "Milkmaid grip",
      "Motor impersistence",
      "Darting tongue",
      "Chameleon tongue",
      "Sydenham chorea",
    ],
    conditions: [
      {
        name: "Sydenham Chorea (Rheumatic Fever)",
        zhName: "西登哈姆氏舞蹈症（風濕熱）",
        aliases: ["chorea", "GAS infection", "舞蹈症"],
      },
      {
        name: "Huntington Disease / Choreiform Disorders",
        zhName: "亨丁頓舞蹈症及其他舞蹈症",
        aliases: ["SLE chorea", "basal ganglia"],
      },
    ],
    categories: ["movement-disorders", "pediatrics", "neurological-exam"],
    elicitation:
      "請孩童持續用力握住檢查者兩根手指約 10–15 秒，並請其將舌頭伸出口外維持不動 10 秒。",
    positiveFinding:
      "握力無法穩定維持而出現節律性忽緊忽鬆（如擠牛奶動作，milkmaid's grip）；伸舌無法維持而反覆不自主縮回伸出（motor impersistence / darting tongue）。",
    clinicalPearl:
      "常見於學齡兒童的西登哈姆氏舞蹈症（Sydenham chorea），常伴隨情緒易怒、字跡變醜與雙臂上舉時手掌向外旋前（pronator sign），須評估鏈球菌感染證據與風濕性心臟病。",
    youtubeSearchQuery: "milkmaid's grip motor impersistence Sydenham chorea exam",
    videos: [
      {
        id: "milkmaids-grip-1",
        youtubeId: "G1yaXq4cNbk",
        title: "Understanding Chorea: Common Signs in Children #Chorea #Signs",
        channel: "Dr Rizwan Gohar -l- Child Specialist",
        startSeconds: 0,
        note: "擠奶工握力與動作不持久臨床示範與檢查重點",
      },
      {
        id: "milkmaids-grip-2",
        youtubeId: "R2zCH18e0n0",
        title: "Milkmaid's grip (Sydenham's Chorea)",
        channel: "Medchrome",
        startSeconds: 0,
        note: "擠奶工握力與動作不持久延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 六、皮膚、頭顱外觀與其他特定徵象
  // =========================================================================
  {
    id: "neurocutaneous-stigmata",
    name: "Neurocutaneous Stigmata",
    zhName: "神經皮膚症候群徵象",
    aliases: [
      "Café-au-lait spots",
      "Axillary freckles",
      "Hypomelanotic macules",
      "Ash-leaf spots",
      "Adenoma sebaceum",
      "Shagreen patch",
      "Koenen tumors",
      "Port-wine stain",
    ],
    conditions: [
      {
        name: "Neurofibromatosis Type 1 (NF1)",
        zhName: "第一型神經纖維瘤病",
        aliases: ["NF1", "咖啡牛奶斑", "腋窩雀斑"],
      },
      {
        name: "Tuberous Sclerosis Complex (TSC)",
        zhName: "結節性硬化症",
        aliases: ["TSC", "色素脫失斑", "鯊魚皮斑", "面部血管纖維瘤"],
      },
      {
        name: "Sturge-Weber Syndrome",
        zhName: "史特奇-韋伯症候群",
        aliases: ["SWS", "葡萄酒色斑", "hemifacial hemangioma"],
      },
    ],
    categories: ["neurocutaneous-cranial", "pediatrics", "neurodevelopment"],
    elicitation:
      "於充足光線下（必要時搭配 Wood's lamp 伍氏燈）全身由頭到腳檢視皮膚、腋窩、鼠蹊部、臉頰、下背部與指甲周圍。",
    positiveFinding:
      "NF1：多發性咖啡牛奶斑（café-au-lait spots）與腋窩／鼠蹊雀斑（Crowe sign）；TSC：色素脫失斑（hypomelanotic / ash-leaf macules）、面部血管纖維瘤（adenoma sebaceum）、腰背部橘皮樣鯊魚皮斑（shagreen patch）與甲周纖維瘤（Koenen tumors）；Sturge-Weber：沿三叉神經（尤其 V1）分布之單側面部葡萄酒色斑（port-wine stain）。",
    clinicalPearl:
      "皮膚與中樞神經系統同源於胚胎外胚層，因此兒科神經學檢查（尤其是癲癇、嬰兒點頭痙攣或發展遲緩患兒）務必完整檢視全身皮膚，Wood's lamp 可大幅提高淺色色素脫失斑的檢出率。",
    youtubeSearchQuery: "neurocutaneous syndromes NF1 tuberous sclerosis Sturge Weber skin",
    videos: [
      {
        id: "neurocutaneous-stigmata-1",
        youtubeId: "kIba8FKc7As",
        title: "Neurofibromatosis: Types, Causes & Symptoms (Full Lesson) | Pathophysiology | Sketchy Medical",
        channel: "Sketchy Learning",
        startSeconds: 0,
        note: "神經皮膚症候群徵象臨床示範與檢查重點",
      },
      {
        id: "neurocutaneous-stigmata-2",
        youtubeId: "vIwA2L72UeI",
        title: "Neurocutaneous Disorders for the USMLE",
        channel: "Rahul Damania, MD",
        startSeconds: 0,
        note: "神經皮膚症候群徵象延伸教學與案例解析",
      },
    ],
  },
  {
    id: "spinal-dysraphism-signs",
    name: "Spinal Dysraphism Signs",
    zhName: "隱性脊柱裂徵象",
    aliases: [
      "Occult spinal dysraphism",
      "Faun tail",
      "Tuft of hair",
      "Dermal sinus",
      "Sacral dimple",
    ],
    conditions: [
      {
        name: "Occult Spinal Dysraphism (Spina Bifida Occulta)",
        zhName: "隱性脊柱裂",
        aliases: ["tethered cord syndrome", "脊髓牽扯症候群", "diastematomyelia"],
      },
      {
        name: "Congenital Dermal Sinus Tract",
        zhName: "先天性皮膚竇道（易併發復發性腦膜炎）",
      },
    ],
    categories: ["neurocutaneous-cranial", "pediatrics", "neurological-exam"],
    elicitation:
      "新生兒與嬰兒身體檢查時，務必翻身沿整個中線脊椎（尤其是腰薦部）觸診並目視檢查皮膚表面。",
    positiveFinding:
      "脊椎中線上方皮膚出現異常毛髮叢（tuft of hair / faun tail）、皮膚竇道開口（dermal sinus）、血管瘤、色素沉澱、皮贅（skin tag）、皮下脂肪瘤腫塊，或位置偏高／大於 5 mm 的非典型薦部凹陷。",
    clinicalPearl:
      "切忌用探針去探測脊椎中線皮膚竇道（dermal sinus），以免引發急性化膿性腦膜炎！6 個月以下嬰兒可先以脊椎超音波篩檢，高風險或較大孩童則應安排腰薦髓 MRI。",
    youtubeSearchQuery: "occult spinal dysraphism cutaneous stigmata tuft of hair dermal sinus",
    videos: [
      {
        id: "spinal-dysraphism-signs-1",
        youtubeId: "izvQShl6XJg",
        title: "“Hairy Backs Aren’t Just for Show” #why",
        channel: "Dr Sermed Mezher",
        startSeconds: 0,
        note: "隱性脊柱裂徵象臨床示範與檢查重點",
      },
      {
        id: "spinal-dysraphism-signs-2",
        youtubeId: "5Gx8NtYJwbc",
        title: "Baby's Lower Back Dimple or Hair Tuft: Tethered Cord Syndrome Explained | SIMS Hospital",
        channel: "SRM EDUCATION & RESEARCH INSTITUTE Chennai",
        startSeconds: 0,
        note: "隱性脊柱裂徵象延伸教學與案例解析",
      },
    ],
  },
  {
    id: "bulbar-pseudobulbar-signs",
    name: "Bulbar / Pseudobulbar Signs",
    zhName: "延髓與假性延髓麻痺徵象",
    aliases: [
      "Bulbar palsy",
      "Pseudobulbar palsy",
      "Pseudobulbar affect",
      "Tongue atrophy",
      "Brisk jaw jerk",
    ],
    conditions: [
      {
        name: "Bulbar Palsy (Lower Brainstem / CN IX–XII LMN)",
        zhName: "延髓麻痺（下運動神經元病變）",
        aliases: ["SMA", "brainstem glioma", "myasthenia gravis", "GBS"],
      },
      {
        name: "Pseudobulbar Palsy (Bilateral Corticobulbar UMN)",
        zhName: "假性延髓麻痺（雙側皮質延髓束病變）",
        aliases: ["cerebral palsy", "bilateral stroke", "Worster-Drought syndrome"],
      },
    ],
    categories: ["neurological-exam", "ophthalmology-brainstem"],
    elicitation:
      "檢查舌頭外觀（有無萎縮與肌束顫動）與伸舌方向、顏面肌力、構音與吞嚥功能，並測試咽反射（gag reflex）與下頷反射（jaw jerk）。",
    positiveFinding:
      "延髓麻痺（LMN）：舌肌萎縮、肌束顫動、伸舌偏向患側、吞嚥困難、鼻音構音障礙、咽反射減弱與顏面無力；假性延髓麻痺（UMN）：咽反射與下頷反射亢進、痙攣性構音困難、易哭易笑之情緒波動（pseudobulbar affect），但無舌肌萎縮或肌束顫動。",
    clinicalPearl:
      "鑑別核心在於「舌肌萎縮＋反射減弱＝延髓（LMN）」對比「無萎縮＋下頷／咽反射亢進＋情緒波動＝假性延髓（雙側 UMN）」；兩者皆具高度嗆咳與吸入性肺炎風險。",
    youtubeSearchQuery: "bulbar vs pseudobulbar palsy neurological examination jaw jerk",
    videos: [
      {
        id: "bulbar-pseudobulbar-signs-1",
        youtubeId: "VDuyJtlBxl8",
        title: "Pseudobulbar Palsy vs Bulbar Palsy",
        channel: "Dr. Najeeb Lectures",
        startSeconds: 0,
        note: "延髓與假性延髓麻痺徵象臨床示範與檢查重點",
      },
      {
        id: "bulbar-pseudobulbar-signs-2",
        youtubeId: "SXGA4gOxT1E",
        title: "Cranial Nerve Exam: Pseudobulbar Palsy",
        channel: "Eccles Health Sciences Library Digital Publishing",
        startSeconds: 0,
        note: "延髓與假性延髓麻痺徵象延伸教學與案例解析",
      },
    ],
  },
  {
    id: "hutchinson-triad",
    name: "Hutchinson Triad",
    zhName: "哈欽森三聯徵",
    aliases: [
      "Hutchinson's triad",
      "Hutchinson teeth",
      "Interstitial keratitis",
      "先天性梅毒三聯徵",
    ],
    conditions: [
      {
        name: "Late Congenital Syphilis",
        zhName: "晚期先天性梅毒",
        aliases: ["congenital syphilis", "Treponema pallidum"],
      },
    ],
    categories: ["neurocutaneous-cranial", "pediatrics"],
    elicitation:
      "檢視恆齒上門齒形態、進行眼科角膜裂隙燈檢查，並安排聽力學評估第八對腦神經功能。",
    positiveFinding:
      "同時具備三大特徵：(1) 第八對腦神經感音性耳聾（sensorineural deafness）、(2) 間質性角膜炎（interstitial keratitis）、(3) 釘狀或中央切跡狀上門齒（Hutchinson teeth）。",
    clinicalPearl:
      "屬於晚期先天性梅毒（通常在 2 歲以後逐漸表現）的經典診斷三聯徵，常另伴隨馬鞍鼻（saddle nose）與軍刀脛（saber shins）。",
    youtubeSearchQuery: "Hutchinson triad congenital syphilis teeth keratitis",
    videos: [
      {
        id: "hutchinson-triad-1",
        youtubeId: "h7-OynSK2x0",
        title: "What is congenital syphilis? | Infectious diseases | NCLEX-RN | Khan Academy",
        channel: "khanacademymedicine",
        startSeconds: 0,
        note: "哈欽森三聯徵臨床示範與檢查重點",
      },
      {
        id: "hutchinson-triad-2",
        youtubeId: "BK0WFy-Szss",
        title: "Mnemonic For Congenital Syphilis & Hutchinson Triad",
        channel: "Medicowesome",
        startSeconds: 0,
        note: "哈欽森三聯徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "kleeblattschadel",
    name: "Kleeblattschädel",
    zhName: "三葉草頭顱（Cloverleaf Skull）",
    aliases: [
      "Cloverleaf skull",
      "Kleeblattschadel deformity",
      "三葉草形顱骨畸形",
    ],
    conditions: [
      {
        name: "Multiple Craniosynostosis Syndromes",
        zhName: "多重顱縫早閉症候群",
        aliases: ["Pfeiffer syndrome", "Crouzon syndrome", "Carpenter syndrome"],
      },
      {
        name: "Thanatophoric Dysplasia Type II",
        zhName: "致死性骨發育不良第二型",
        aliases: ["FGFR3"],
      },
    ],
    categories: ["neurocutaneous-cranial", "pediatrics"],
    elicitation:
      "新生兒外觀檢視頭顱形狀與眼球突出情形，並配合頭顱 X 光或三維腦部 CT 確認顱縫閉合狀態。",
    positiveFinding:
      "因冠狀縫、人字縫與矢狀縫等多重顱縫同時早閉，顱頂與雙側顳部向外膨出形成明顯的「三葉草形（cloverleaf）」頭顱外觀，常伴隨嚴重眼球突出與水腦。",
    clinicalPearl:
      "屬嚴重顱縫早閉急症，極易合併顱內壓升高、水腦、氣道阻塞與角膜暴露潰瘍，需要神經外科、顱顏外科與眼科早期跨團隊介入。",
    youtubeSearchQuery: "Kleeblattschadel cloverleaf skull craniosynostosis",
    videos: [
      {
        id: "kleeblattschadel-1",
        youtubeId: "Cc0EdDSC_jQ",
        title: "The Girl with the Cloverleaf Skull",
        channel: "Sargent Cleft and Craniofacial Center Utah",
        startSeconds: 0,
        note: "三葉草頭顱（Cloverleaf Skull）臨床示範與檢查重點",
      },
      {
        id: "kleeblattschadel-2",
        youtubeId: "eGO0uynYCoU",
        title: "What is Craniosynostosis",
        channel: "The Bone Museum",
        startSeconds: 0,
        note: "三葉草頭顱（Cloverleaf Skull）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "morning-glory-disk",
    name: "Morning Glory Disk",
    zhName: "牽牛花視神經盤（Morning Glory 異常）",
    aliases: [
      "Morning glory disc anomaly",
      "MGDA",
      "Morning glory syndrome",
      "牽牛花症候群",
    ],
    conditions: [
      {
        name: "Congenital Optic Disc Anomaly",
        zhName: "先天性視神經盤發育異常",
        aliases: ["optic nerve coloboma"],
      },
      {
        name: "Basal Encephalocele & Moyamoya Vasculopathy",
        zhName: "顱底腦膨出與毛毛樣腦血管病變",
        aliases: ["transsphenoidal encephalocele", "moyamoya", "PHACE syndrome"],
      },
    ],
    categories: [
      "neurocutaneous-cranial",
      "ophthalmology-brainstem",
      "pediatrics",
    ],
    elicitation:
      "因單側斜視、弱視或白瞳症接受眼科散瞳眼底鏡檢查。",
    positiveFinding:
      "視神經盤顯著擴大呈漏斗狀凹陷，中央有白色膠質組織簇、周圍環繞色素沉著環，視網膜血管自盤緣呈放射狀直行而出，外觀酷似盛開的牽牛花。",
    clinicalPearl:
      "發現牽牛花視神經盤時，務必安排腦部 MRI 與 MRA 檢查！因其與中線顱底異常（經蝶竇腦膨出 transsphenoidal encephalocele）、腦垂體功能低下及毛毛樣血管病變（moyamoya）具重要關聯。",
    youtubeSearchQuery: "morning glory disc anomaly fundoscopy ophthalmology",
    videos: [
      {
        id: "morning-glory-disk-1",
        youtubeId: "5ijkorVtXE0",
        title: "Dynamic Color Doppler Imaging of Morning Glory Disc Anomaly",
        channel: "JAMA Network",
        startSeconds: 0,
        note: "牽牛花視神經盤（Morning Glory 異常）臨床示範與檢查重點",
      },
      {
        id: "morning-glory-disk-2",
        youtubeId: "m7PKifQ1Dlo",
        title: "Morning glory disc",
        channel: "Neuro-Ophthalmology with Dr. Andrew G. Lee",
        startSeconds: 0,
        note: "牽牛花視神經盤（Morning Glory 異常）延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 七、神經影像學徵象（Neuroimaging Signs）
  // =========================================================================
  {
    id: "eye-of-the-tiger-sign",
    name: "Eye-of-the-Tiger Sign",
    zhName: "虎眼徵",
    aliases: ["Eye of the tiger", "PKAN MRI sign", "NBIA"],
    conditions: [
      {
        name: "Pantothenate Kinase-Associated Neurodegeneration (PKAN)",
        zhName: "泛酸激酶相關神經退化性疾病（PKAN）",
        aliases: ["PANK2", "Hallervorden-Spatz disease", "NBIA1"],
      },
    ],
    categories: ["neuroimaging", "movement-disorders", "pediatrics"],
    elicitation:
      "檢視腦部軸位（axial）T2 加權磁振造影（T2-weighted MRI）之基底核蒼白球（globus pallidus）切面。",
    positiveFinding:
      "雙側蒼白球（globus pallidus）因鐵質異常沉積呈現明顯低訊號（黑色），其中央前內側伴隨一處對稱的高訊號（白色）膠質增生與壞死區，宛如老虎雙眼。",
    clinicalPearl:
      "虎眼徵對 PANK2 基因突變所致之 PKAN 具有極高專一性；典型孩童於 10 歲前發病，表現為進行性肌張力不全（dystonia）、構音障礙、痙攣及色素性視網膜病變。",
    youtubeSearchQuery: "eye of the tiger sign MRI PKAN globus pallidus",
    videos: [
      {
        id: "eye-of-the-tiger-sign-1",
        youtubeId: "n2MOY3gUQ5M",
        title: "Eye of the tiger sign of globus pallidus - Neurodegeneration&brain iron accumulation-BASIC RADIOLOGY",
        channel: "Basic Radiology",
        startSeconds: 0,
        note: "虎眼徵臨床示範與檢查重點",
      },
      {
        id: "eye-of-the-tiger-sign-2",
        youtubeId: "QhqPVIwuoiY",
        title: "Eye of The Tiger Sign MRI- PKAN Hallervorden Spatz Syndrome #mri",
        channel: "Dr. SHALABH BANSAL-TESLA IMAGING",
        startSeconds: 0,
        note: "虎眼徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "tram-track-sign",
    name: "Tram-Track Sign",
    zhName: "電車軌道徵",
    aliases: [
      "Tram-track calcification",
      "Railroad track calcification",
      "Gyral calcification",
    ],
    conditions: [
      {
        name: "Sturge-Weber Syndrome",
        zhName: "史特奇-韋伯症候群",
        aliases: ["SWS", "encephalotrigeminal angiomatosis", "軟腦膜血管瘤"],
      },
    ],
    categories: ["neuroimaging", "neurocutaneous-cranial", "pediatrics"],
    elicitation:
      "檢視 Sturge-Weber 症候群病童之頭顱側面 X 光或腦部無顯影 CT（特別是頂枕葉皮質區）。",
    positiveFinding:
      "軟腦膜血管瘤下方之大腦皮質呈現沿腦回輪廓排列的平行雙線狀鈣化，外觀如同電車軌道（tram-track）。",
    clinicalPearl:
      "皮質鈣化通常在 2 歲以後於 X 光上才較明顯（CT 可更早發現）；在嬰兒早期則以顯影劑增強 MRI 顯示同側軟腦膜血管瘤（leptomeningeal enhancement）最具診斷敏感度。",
    youtubeSearchQuery: "tram track sign Sturge Weber syndrome radiology CT X-ray",
    videos: [
      {
        id: "tram-track-sign-2",
        youtubeId: "ZSiEwHHm_d8",
        title: "Sturge weber syndrome radiology",
        channel: "radiologyonline",
        startSeconds: 0,
        note: "Sturge-Weber 症候群電車軌道徵（Tram-track sign）影像判讀",
      },
      {
        id: "tram-track-sign-1",
        youtubeId: "FIt5-sF_Ils",
        title: "Radiology Spotters Part 7 Sturge Weber Syndrome",
        channel: "DAMS : NEET PG, MBBS, FMGE, USMLE Prep",
        startSeconds: 0,
        note: "電車軌道徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "empty-delta-sign",
    name: "Empty Delta Sign",
    zhName: "空三角徵",
    aliases: ["Empty triangle sign", "CSVT MRI sign", "上矢狀竇充盈缺損"],
    conditions: [
      {
        name: "Cerebral Sinovenous Thrombosis (CSVT)",
        zhName: "腦靜脈竇血栓",
        aliases: ["CVST", "superior sagittal sinus thrombosis", "上矢狀竇血栓"],
      },
    ],
    categories: ["neuroimaging", "pediatrics"],
    elicitation:
      "檢視顯影劑增強 T1 加權 MRI（contrast-enhanced T1 MRI）、MRV 或增強腦部 CT 之軸位／冠狀位上矢狀竇切面。",
    positiveFinding:
      "上矢狀竇（superior sagittal sinus）管壁周圍顯影強化呈三角形，但中央因血栓阻擋顯影劑而呈低訊號／低密度的三角狀充盈缺損（空心三角形）。",
    clinicalPearl:
      "兒科腦靜脈竇血栓常發生於脫水、中耳炎／乳突炎、敗血症或凝血異常孩童，表現為急性頭痛、嘔吐、視乳頭水腫或癲癇；若高度懷疑應加做 MRV（磁振靜脈造影）確認。",
    youtubeSearchQuery: "empty delta sign cerebral venous sinus thrombosis MRI CT",
    videos: [
      {
        id: "empty-delta-sign-1",
        youtubeId: "U8Hx-AkoD0o",
        title: "Dural venous sinus thrombosis - Radiopaedia's Emergency Radiology Course",
        channel: "Radiology Channel",
        startSeconds: 0,
        note: "空三角徵臨床示範與檢查重點",
      },
      {
        id: "empty-delta-sign-2",
        youtubeId: "f-IHKYVnQYo",
        title: "MRI Brain - Empty delta sign - CVST(cerebral venous sinus thrombosis )- Neuroradiology",
        channel: "Dr Arshad Mehmood - Child Neurologist ",
        startSeconds: 0,
        note: "空三角徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "molar-tooth-sign",
    name: "Molar Tooth Malformation / Sign",
    zhName: "臼齒徵",
    aliases: ["Molar tooth sign", "MTS", "Joubert syndrome MRI"],
    conditions: [
      {
        name: "Joubert Syndrome & Related Disorders (JSRD)",
        zhName: "朱伯特症候群及相關疾病",
        aliases: ["Joubert syndrome", "ciliopathy", "纖毛病變"],
      },
    ],
    categories: ["neuroimaging", "neurodevelopment", "pediatrics"],
    elicitation:
      "檢視腦部軸位（axial）MRI 經過中腦與小腦上腳交界（ponto-mesencephalic junction）之切面。",
    positiveFinding:
      "由三大解剖異常共同構成酷似臼齒的影像：(1) 小腦蚓部發育不全／缺如、(2) 水平走向且異常增厚拉長的小腦上腳（superior cerebellar peduncles）、(3) 明顯加深的腳間窩（deep interpeduncular fossa）。",
    clinicalPearl:
      "Joubert 症候群患兒於新生兒與嬰兒期常出現低張力、陣發性呼吸急促與呼吸暫停（episodic tachypnea/apnea）及眼球運動失用症（oculomotor apraxia），合併臼齒徵即可確立影像診斷。",
    youtubeSearchQuery: "molar tooth sign Joubert syndrome brain MRI",
    videos: [
      {
        id: "molar-tooth-sign-1",
        youtubeId: "hs5XbJXEjC0",
        title: "Diagnosing Joubert Syndrome: Molar Tooth Sign & Classic Triad | FMGE & Medical Exam Insights",
        channel: "DocTutorials FMGE",
        startSeconds: 0,
        note: "臼齒徵臨床示範與檢查重點",
      },
      {
        id: "molar-tooth-sign-2",
        youtubeId: "eaqyIhn0iDA",
        title: "Joubert Syndrome Explained | Molar Tooth Sign MRI ☢️ #mdradiology",
        channel: "Dr.D.Rajitha MD Radiology",
        startSeconds: 0,
        note: "臼齒徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "bat-wing-appearance",
    name: "Bat-Wing Appearance",
    zhName: "蝙蝠翼外觀",
    aliases: ["Bat-wing dilatation", "Widened Sylvian fissures", "外側裂增寬"],
    conditions: [
      {
        name: "Glutaric Aciduria Type I (GAI)",
        zhName: "第一型戊二酸血症（GAI）",
        aliases: ["GA1", "GCDH deficiency", "有機酸血症"],
      },
    ],
    categories: ["neuroimaging", "metabolic-electrolyte", "pediatrics"],
    elicitation:
      "檢視大頭圍嬰兒之腦部軸位 T1／T2 MRI 額顳葉與外側裂（Sylvian fissure）切面。",
    positiveFinding:
      "因雙側額顳葉發育不全／萎縮與島蓋發育不足（underoperculization），使雙側外側裂對稱性大幅增寬並充滿腦脊髓液，在軸位影像上呈對稱的「蝙蝠翼」外觀。",
    clinicalPearl:
      "第一型戊二酸血症嬰兒常先表現巨頭症（macrocephaly），在發燒感染等代謝壓力下可能突發紋狀體壞死與嚴重肌張力不全；早期透過新生兒篩檢與影像辨識可及時介入飲食與肉鹼治療，且切勿將合併的硬腦膜下出血誤判為受虐性腦傷。",
    youtubeSearchQuery: "bat wing appearance glutaric aciduria type 1 MRI Sylvian fissure",
    videos: [
      {
        id: "bat-wing-appearance-1",
        youtubeId: "ASTPlecfELw",
        title: "Radiology Spotters Part 27 Glutaric Aciduria Type I Dr Sumer Sethi",
        channel: "DAMS : NEET PG, MBBS, FMGE, USMLE Prep",
        startSeconds: 0,
        note: "蝙蝠翼外觀臨床示範與檢查重點",
      },
      {
        id: "bat-wing-appearance-2",
        youtubeId: "c_V-CkEy6lI",
        title: "Glutaric aciduria type 1 (GA-1)",
        channel: "Nutricia Metabolics Canada",
        startSeconds: 0,
        note: "蝙蝠翼外觀延伸教學與案例解析",
      },
    ],
  },
  {
    id: "beaten-copper-appearance",
    name: "Beaten Copper Appearance",
    zhName: "槌打銅箔外觀（銅錘狀顱骨）",
    aliases: [
      "Copper-beaten skull",
      "Beaten silver appearance",
      "Prominent convolutional markings",
    ],
    conditions: [
      {
        name: "Multiple Craniosynostosis",
        zhName: "多重顱縫早閉",
        aliases: ["Crouzon syndrome", "Apert syndrome", "craniosynostosis"],
      },
      {
        name: "Chronic Increased Intracranial Pressure",
        zhName: "慢性顱內壓升高",
        aliases: ["chronic IICP", "hydrocephalus"],
      },
    ],
    categories: ["neuroimaging", "neurocutaneous-cranial", "pediatrics"],
    elicitation:
      "檢視頭顱 X 光片（skull radiograph）之顱蓋內板骨質印跡。",
    positiveFinding:
      "因成長中的大腦腦回長期壓迫變薄的顱骨內板，在 X 光上呈現廣泛、深凹的指壓狀透亮印跡，宛如經手工槌打過的銅箔表面。",
    clinicalPearl:
      "少數局部輕微腦回印跡在 4–10 歲快速生長期兒童可能是正常變異；但若呈現「瀰漫性整個顱骨皆明顯」的槌打銅箔外觀，則強烈提示多重顱縫早閉或慢性顱內壓升高。",
    youtubeSearchQuery: "beaten copper skull craniosynostosis X-ray radiology",
    videos: [
      {
        id: "beaten-copper-appearance-1",
        youtubeId: "h0EmCXFIQwU",
        title: "Copper Beaten Skull Sign Explained | Raised Intracranial Pressure X-ray #xray #radiology",
        channel: "AI in medicine",
        startSeconds: 0,
        note: "槌打銅箔外觀（銅錘狀顱骨）臨床示範與檢查重點",
      },
      {
        id: "beaten-copper-appearance-2",
        youtubeId: "GkgLYefOD8k",
        title: "Beaten Copper Sign",
        channel: "Hopkins eRad",
        startSeconds: 0,
        note: "槌打銅箔外觀（銅錘狀顱骨）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "iris-sign",
    name: "Iris Sign",
    zhName: "虹膜徵",
    aliases: ["SWI iris sign", "Deep cerebral venous thrombosis SWI"],
    conditions: [
      {
        name: "Deep Cerebral Venous Sinus Thrombosis with Hemorrhage",
        zhName: "深層腦靜脈竇血栓合併出血",
        aliases: ["DCVT", "CSVT", "venous hemorrhagic infarction"],
      },
    ],
    categories: ["neuroimaging", "pediatrics"],
    elicitation:
      "檢視腦部磁敏感加權影像（SWI, Susceptibility-Weighted Imaging）評估深層腦靜脈系統與靜脈性出血病灶。",
    positiveFinding:
      "SWI 磁振造影上於深層腦靜脈竇血栓合併靜脈性出血處，呈現中央與周邊磁敏感低訊號交錯之放射／環狀結構，形似虹膜（iris sign）。",
    clinicalPearl:
      "SWI 對去氧血紅素與血液分解產物極為敏感，相較傳統 T1/T2 序列能更早期且清晰地偵測深層腦靜脈血栓、擴張的髓質靜脈以及伴隨的靜脈性出血。",
    youtubeSearchQuery: "iris sign SWI MRI deep cerebral venous thrombosis",
    videos: [
      {
        id: "iris-sign-1",
        youtubeId: "nNnVThrdra8",
        title: "Cerebral Venous Sinus Thrombosis, CVST, Animation",
        channel: "Alila Medical Media",
        startSeconds: 0,
        note: "虹膜徵臨床示範與檢查重點",
      },
      {
        id: "iris-sign-2",
        youtubeId: "f-IHKYVnQYo",
        title: "MRI Brain - Empty delta sign - CVST(cerebral venous sinus thrombosis )- Neuroradiology",
        channel: "Dr Arshad Mehmood - Child Neurologist ",
        startSeconds: 0,
        note: "虹膜徵延伸教學與案例解析",
      },
    ],
  },
];
