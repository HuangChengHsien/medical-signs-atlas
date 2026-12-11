import type { SignEntry } from "@/types/signs";

/**
 * Additional neurological and physical examination signs, maneuvers, and
 * reflexes from Swaiman's & Fenichel's pediatric neurology examination chapters.
 */
export const NEURO_EXAM_SIGNS: SignEntry[] = [
  // =========================================================================
  // 一、新生兒與嬰幼兒肌張力、姿勢與成熟度徵象
  // =========================================================================
  {
    id: "galeazzi-sign",
    name: "Galeazzi's Sign",
    zhName: "加萊阿齊徵（股骨不等長徵）",
    aliases: ["Allis sign", "Galeazzi test", "股骨不等長徵"],
    conditions: [
      {
        name: "Developmental Dysplasia of the Hip (DDH)",
        zhName: "發展性髖關節發育不良／脫臼",
        aliases: ["hip dislocation", "hip subluxation", "CDH"],
      },
      {
        name: "Spastic Hemiplegia / Limb Length Discrepancy",
        zhName: "痙攣造成之髖半脫臼或肢體短縮",
        aliases: ["cerebral palsy", "CP"],
      },
    ],
    categories: ["pediatrics", "neurodevelopment", "neurological-exam"],
    elicitation:
      "讓孩童仰臥於平坦檢查台，雙側髖關節屈曲 90 度、雙膝屈曲且雙腳腳底平貼對齊於床面，由前方與側面觀察雙膝高度。",
    positiveFinding:
      "一側膝蓋明顯低於對側（兩側股骨高度不對稱），提示患側股骨短縮或髖關節向後上方脫臼／半脫臼。",
    clinicalPearl:
      "在單側髖關節脫臼或痙攣型腦性麻痺合併單側髖半脫臼時最明顯；但若為「雙側對稱性」髖脫臼，Galeazzi 徵可能呈偽陰性，仍須搭配 Barlow、Ortolani 測試與髖外展角度檢查。",
    youtubeSearchQuery: "Galeazzi sign Allis test hip dysplasia pediatric exam",
    videos: [
      {
        id: "galeazzi-sign-1",
        youtubeId: "Qy3uSkDhMZs",
        title: "How to Test for Newborn Hip Dysplasia by N. Gold | OPENPediatrics",
        channel: "OPENPediatrics",
        startSeconds: 0,
        note: "加萊阿齊徵（股骨不等長徵）臨床示範與檢查重點",
      },
      {
        id: "galeazzi-sign-2",
        youtubeId: "QYezLZ5qRSs",
        title: "Examining for a Dislocated Hip in Infants",
        channel: "JAMA Network",
        startSeconds: 0,
        note: "加萊阿齊徵（股骨不等長徵）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "square-window-sign",
    name: "Square Window Sign",
    zhName: "方窗徵（手腕屈曲角）",
    aliases: ["Square window", "Ballard square window", "Wrist flexion angle"],
    conditions: [
      {
        name: "Prematurity (New Ballard Score)",
        zhName: "早產兒神經肌肉成熟度評估",
        aliases: ["Ballard score", "gestational age"],
      },
      {
        name: "Infantile Hypotonia",
        zhName: "嬰兒低張力",
        aliases: ["floppy infant"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "握住新生兒前臂固定，輕柔將手掌向腹側（前臂內側）屈曲，測量大魚際肌與前臂腹側之間形成的夾角（切勿旋轉手腕）。",
    positiveFinding:
      "早產兒因關節囊與腕部張力較鬆，夾角常達 60°–90°；足月成熟新生兒手腕可完全折平貼近前臂（夾角達 0°）。",
    clinicalPearl:
      "為 New Ballard Score 評估早產兒妊娠週數的六大神經肌肉指標之一，適合於出生後 24–48 小時內在嬰兒安靜清醒狀態評估。",
    youtubeSearchQuery: "square window sign Ballard score newborn exam",
    videos: [
      {
        id: "square-window-sign-1",
        youtubeId: "4AqX9ew_KGQ",
        title: "Square Window Test | Newborn Examination | Pediatrics",
        channel: "Learning Pediatrics",
        startSeconds: 0,
        note: "方窗徵（手腕屈曲角）臨床示範與檢查重點",
      },
      {
        id: "square-window-sign-2",
        youtubeId: "lSokCsdqYg4",
        title: "New Ballard Score: Neuromuscular Maturity Assessment",
        channel: "XY Nursing Skills",
        startSeconds: 0,
        note: "方窗徵（手腕屈曲角）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "arm-leg-recoil",
    name: "Arm Recoil & Leg Recoil",
    zhName: "上肢與下肢回彈反應",
    aliases: ["Arm recoil", "Leg recoil", "Ballard arm recoil", "肢體回彈反應"],
    conditions: [
      {
        name: "Prematurity (New Ballard Score)",
        zhName: "早產兒胎齡與神經肌肉成熟度評估",
        aliases: ["Ballard score", "gestational age"],
      },
      {
        name: "Infantile Hypotonia",
        zhName: "嬰兒低張力",
        aliases: ["floppy infant", "低張兒"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒仰臥且頭置中線，先將雙側手臂（或雙下肢）完全屈曲維持 5 秒，再輕柔完全拉直貼床後立刻放開，觀察肢體彈回屈曲姿勢的速度與角度。",
    positiveFinding:
      "足月正常張力嬰兒會迅速且明顯回彈至屈曲位置（肘角 < 90°）；早產兒或低張力嬰兒則回彈緩慢、幅度微弱甚至停留在伸直位置不回彈。",
    clinicalPearl:
      "正常胎兒屈肌張力由下肢往頭端（caudocranial）成熟，因此雙側回彈不對稱或足月兒完全缺乏回彈，常提示低張力、臂神經叢損傷或中樞神經抑制。",
    youtubeSearchQuery: "arm recoil newborn Ballard score neurological exam",
    videos: [
      {
        id: "arm-leg-recoil-1",
        youtubeId: "97I03A8eg_Y",
        title: "physical exam -Newborn Normal: Tone - Arm Recoil",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "上肢與下肢回彈反應臨床示範與檢查重點",
      },
      {
        id: "arm-leg-recoil-2",
        youtubeId: "lSokCsdqYg4",
        title: "New Ballard Score: Neuromuscular Maturity Assessment",
        channel: "XY Nursing Skills",
        startSeconds: 0,
        note: "上肢與下肢回彈反應延伸教學與案例解析",
      },
    ],
  },
  {
    id: "popliteal-angle",
    name: "Popliteal Angle",
    zhName: "膕窩角",
    aliases: ["Popliteal angle test", "Ballard popliteal angle", "Hamstring tone"],
    conditions: [
      {
        name: "Prematurity (New Ballard Score)",
        zhName: "早產兒神經肌肉成熟度評估",
        aliases: ["Ballard score"],
      },
      {
        name: "Infantile Hypotonia / Spasticity",
        zhName: "下肢肌張力異常（低張力或痙攣）",
        aliases: ["cerebral palsy", "hamstring spasticity"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "neurological-exam"],
    elicitation:
      "嬰兒仰臥且骨盆平貼床面，檢查者將一側大腿屈曲緊貼胸腹固定，再以另一手輕輕將小腿向上伸直直至遇明顯阻力，測量大腿與小腿後側之夾角。",
    positiveFinding:
      "早產兒或低張力嬰兒膕窩角很大（可達 150°–180° 幾乎完全打直）；足月成熟兒因屈肌張力較高，膕窩角約 80°–90°；較大兒童若明顯偏小（緊繃受限）則提示膕繩肌痙攣。",
    clinicalPearl:
      "測量時務必確保臀部與骨盆平貼床面不可離床，並左右對照；在腦性麻痺孩童追蹤中，膕窩角是量化膕繩肌痙攣與復健成效的重要客觀指標。",
    youtubeSearchQuery: "popliteal angle newborn Ballard score examination",
    videos: [
      {
        id: "popliteal-angle-1",
        youtubeId: "bOh5tkdUwC0",
        title: "neurology exam: newborn-abnormal: Tone - Popliteal Angle",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "膕窩角臨床示範與檢查重點",
      },
      {
        id: "popliteal-angle-2",
        youtubeId: "pAWjTRzQxAs",
        title: "New ballards score for gestational age assessment #pediatrics #ballardscore #historytaking #newborn ",
        channel: "The baby doctor",
        startSeconds: 0,
        note: "膕窩角延伸教學與案例解析",
      },
    ],
  },
  {
    id: "slip-through-sign",
    name: "Slip-Through Sign (Vertical Suspension)",
    zhName: "垂直懸吊滑脫徵",
    aliases: ["Slip-through", "Vertical suspension", "Axillary suspension", "滑脫徵"],
    conditions: [
      {
        name: "Infantile Hypotonia",
        zhName: "嬰兒低張力",
        aliases: ["floppy baby", "低張兒"],
      },
      {
        name: "Shoulder Girdle Weakness / Neuromuscular Disease",
        zhName: "肩胛帶肌無力／神經肌肉疾病",
        aliases: ["SMA", "congenital myopathy", "Prader-Willi syndrome"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "檢查者雙手由後方托住嬰兒腋下（避免壓迫胸廓）將其垂直懸空抱起，觀察肩胛帶肌群的抗重力支撐力與下肢姿勢。",
    positiveFinding:
      "因肩胛帶肌肉無力或張力過低，嬰兒雙肩向上聳起至耳旁，身體宛如「從檢查者手中向下滑脫（slip through）」。",
    clinicalPearl:
      "垂直懸吊可同時鑑別低張與高張：低張嬰兒會「向下滑脫（slip-through）」且雙腿軟垂；痙攣高張嬰兒則會出現「雙腿交叉（scissoring）」。",
    youtubeSearchQuery: "vertical suspension slip through hypotonia infant exam",
    videos: [
      {
        id: "slip-through-sign-1",
        youtubeId: "tw6hhPD-3Aw",
        title: "neurology exam: newborn-abnormal: Positions - Vertical Suspension",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "垂直懸吊滑脫徵臨床示範與檢查重點",
      },
      {
        id: "slip-through-sign-2",
        youtubeId: "_m9Ignj8Ay0",
        title: "10/23. Clinical Pediatrics:  Hypotonia 4",
        channel: "TVMariel",
        startSeconds: 0,
        note: "垂直懸吊滑脫徵延伸教學與案例解析",
      },
    ],
  },
  {
    id: "frog-leg-posture",
    name: "Frog-Leg Posture",
    zhName: "青蛙腿姿勢",
    aliases: ["Frog posture", "Frog-like posture", "Floppy infant posture"],
    conditions: [
      {
        name: "Infantile Hypotonia (Central or Peripheral)",
        zhName: "嬰兒低張力（中樞型或周邊型）",
        aliases: ["floppy infant", "低張兒"],
      },
      {
        name: "Spinal Muscular Atrophy (SMA Type 1)",
        zhName: "第一型脊髓性肌肉萎縮症",
        aliases: ["Werdnig-Hoffmann disease", "congenital myopathy", "Down syndrome"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "讓嬰兒在溫暖安靜的環境下自然仰臥於檢查台，不施加干擾觀察其休息時的四肢擺放與抗重力自發動作。",
    positiveFinding:
      "雙上肢鬆弛外展伸展（或呈把手狀 jug-handle posture），雙側髖關節完全外展外旋、膝蓋彎曲貼平床面，呈現典型的「青蛙腿」姿勢，且缺乏抗重力抬腿動作。",
    clinicalPearl:
      "青蛙腿姿勢配合腹部懸抱倒 U 字型、拉坐頭部後仰（head lag）及垂直懸吊滑脫（slip-through）為低張兒四大外觀特徵；下一步須靠「抗重力肌力與深部肌腱反射」區分中樞型與周邊型低張力。",
    youtubeSearchQuery: "frog leg posture hypotonia floppy infant SMA exam",
    videos: [
      {
        id: "frog-leg-posture-1",
        youtubeId: "pZHhAcSrFIY",
        title: "Learn to Spot the Warning Signs of SMA – Floppy Baby (Video 5)",
        channel: "Cure SMA",
        startSeconds: 0,
        note: "青蛙腿姿勢臨床示範與檢查重點",
      },
      {
        id: "frog-leg-posture-2",
        youtubeId: "eca4nsjehUs",
        title: "Hypotonia Explained: What You Need to Know",
        channel: "Medical Centric Podcast",
        startSeconds: 0,
        note: "青蛙腿姿勢延伸教學與案例解析",
      },
    ],
  },
  {
    id: "spastic-catch",
    name: "Spastic Catch",
    zhName: "痙攣卡頓感",
    aliases: ["Clasp-knife phenomenon", "Velocity-dependent hypertonia", "Tardieu catch"],
    conditions: [
      {
        name: "Spasticity / Upper Motor Neuron Lesion",
        zhName: "痙攣／上運動神經元病變",
        aliases: ["UMN", "cerebral palsy", "腦性麻痺"],
      },
    ],
    categories: ["neurological-exam", "movement-disorders", "pediatrics"],
    elicitation:
      "讓病患肢體放鬆，分別以「慢速」與「快速」被動伸展手肘屈肌、手腕或踝關節蹠屈肌（如 Tardieu scale 檢查方式）。",
    positiveFinding:
      "慢速活動時阻力輕微，但在快速被動伸展至特定角度時，肌肉突然出現短暫且明顯的「卡住阻力（catch）」，持續施力後阻力可能突然放鬆（摺刀現象 clasp-knife）。",
    clinicalPearl:
      "「速度依賴性（velocity-dependent）」的 spastic catch 是區分痙攣（spasticity，錐體徑病變）與僵直（rigidity，基底核／錐體外徑病變，各速度阻力均勻）的關鍵床邊特徵。",
    youtubeSearchQuery: "spastic catch spasticity vs rigidity neurological exam",
    videos: [
      {
        id: "spastic-catch-1",
        youtubeId: "gLZoYLxdXCQ",
        title: "Spasticity versus Rigidity (Stanford 25 Skills Symposium, 2015)",
        channel: "Stanford Medicine 25",
        startSeconds: 0,
        note: "痙攣卡頓感臨床示範與檢查重點",
      },
      {
        id: "spastic-catch-2",
        youtubeId: "SS6w5fnY7Bg",
        title: "Rigidity vs Spasticity Explained",
        channel: "Make a Medic",
        startSeconds: 0,
        note: "痙攣卡頓感延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 二、嬰幼兒原始與發展性反射徵象
  // =========================================================================
  {
    id: "galant-reflex",
    name: "Galant Reflex",
    zhName: "加蘭特反射（軀幹側彎反射）",
    aliases: ["Truncal incurvation reflex", "Galant's reflex", "軀幹內彎反射"],
    conditions: [
      {
        name: "Normal Neonatal Primitive Reflex",
        zhName: "正常新生兒原始反射",
        aliases: ["infant development"],
      },
      {
        name: "Spinal Cord Lesion / Transverse Myelopathy",
        zhName: "脊髓病變（胸腰髓節段評估）",
        aliases: ["spina bifida", "cerebral palsy"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "以手托住嬰兒胸腹部呈俯臥懸抱（或俯臥於床面），用手指沿脊椎旁約 2–3 公分處由肩胛骨向下輕劃至腰臀部。",
    positiveFinding:
      "嬰兒軀幹立即向受刺激同側彎曲凹陷（骨盆與臀部朝刺激側擺動）。",
    clinicalPearl:
      "正常新生兒雙側對稱存在，約於 4 個月大時消失。單側消失或不對稱有助定位胸腰髓病變；若超過 6 個月仍強烈殘留，則屬神經發展警兆。",
    youtubeSearchQuery: "Galant reflex truncal incurvation newborn pediatric exam",
    videos: [
      {
        id: "galant-reflex-1",
        youtubeId: "Yy9R3pF1rJc",
        title: "physical exam -Newborn Normal: Primitive Reflexes - Galant",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "加蘭特反射（軀幹側彎反射）臨床示範與檢查重點",
      },
      {
        id: "galant-reflex-2",
        youtubeId: "l2itbP3jfnM",
        title: "5.15 - Primitive Reflexes, Galant Reflex - 3 Months - Infant Clinical Examination (MRCP)",
        channel: "Dr. Prodigious",
        startSeconds: 0,
        note: "加蘭特反射（軀幹側彎反射）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "suprapubic-extensor-reflex",
    name: "Suprapubic Extensor Reflex",
    zhName: "恥骨上伸張反射",
    aliases: ["Suprapubic reflex", "Neonatal suprapubic extensor response"],
    conditions: [
      {
        name: "Normal Early Neonatal Reflex (Disappears ~4 wk)",
        zhName: "正常早期新生兒反射（約 4 週消失）",
      },
      {
        name: "Spasticity / Cerebral Palsy (Persistent)",
        zhName: "痙攣或腦性麻痺（持續殘留異常）",
        aliases: ["CP", "UMN lesion"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒仰臥放鬆，檢查者以指腹輕壓恥骨聯合（symphysis pubis）上方皮膚。",
    positiveFinding:
      "雙側下肢立即出現反射性伸直、大腿內收與內旋，足部呈馬蹄內翻（equinovarus）姿勢。",
    clinicalPearl:
      "正常僅見於出生後約 4 週內的新生兒；若在較大嬰兒仍持續容易誘發，提示脊髓與皮質脊髓徑抑制不足，常見於早期痙攣型腦性麻痺。",
    youtubeSearchQuery: "suprapubic extensor reflex newborn primitive reflexes",
    videos: [
      {
        id: "suprapubic-extensor-reflex-1",
        youtubeId: "KvLCm_J0fsM",
        title: "Crossed Extension Reflex",
        channel: "Nicole Edmonds",
        startSeconds: 0,
        note: "恥骨上伸張反射臨床示範與檢查重點",
      },
      {
        id: "suprapubic-extensor-reflex-2",
        youtubeId: "0vrdkzOnGgo",
        title: "Newborn Reflexes:  The Power of Your Newborn",
        channel: "Inter-Tribal Council of Michigan",
        startSeconds: 0,
        note: "恥骨上伸張反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "crossed-extensor-reflex",
    name: "Crossed Extensor Reflex",
    zhName: "交叉伸張反射",
    aliases: ["Crossed extension reflex", "Neonatal crossed extensor"],
    conditions: [
      {
        name: "Normal Early Neonatal Reflex (Disappears ~6 wk)",
        zhName: "正常早期新生兒反射（約 6 週消失）",
      },
      {
        name: "Spinal Cord / UMN Abnormality (Persistent)",
        zhName: "脊髓或上運動神經元異常（持續殘留）",
        aliases: ["cerebral palsy", "UMN lesion"],
      },
    ],
    categories: ["neurodevelopment", "pediatrics", "neurological-exam"],
    elicitation:
      "嬰兒仰臥，檢查者將一側下肢被動完全屈曲（或伸直固定並刺激同側足底），觀察對側下肢的反應。",
    positiveFinding:
      "對側下肢隨之出現反射性伸直、大腿內收與內旋（有時伴隨腳趾張開並朝受刺激側推開）。",
    clinicalPearl:
      "正常約於出生後 6 週左右消失；若超過 2 個月仍強烈存在或雙側明顯不對稱，須懷疑中樞神經系統損傷或早期痙攣。",
    youtubeSearchQuery: "crossed extensor reflex newborn neurological examination",
    videos: [
      {
        id: "crossed-extensor-reflex-1",
        youtubeId: "KvLCm_J0fsM",
        title: "Crossed Extension Reflex",
        channel: "Nicole Edmonds",
        startSeconds: 0,
        note: "交叉伸張反射臨床示範與檢查重點",
      },
      {
        id: "crossed-extensor-reflex-2",
        youtubeId: "qmrE-631YW8",
        title: "Crossed Extension 2",
        channel: "Jennifer Priore",
        startSeconds: 0,
        note: "交叉伸張反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "rossolimo-reflex",
    name: "Rossolimo Reflex",
    zhName: "羅索里莫反射",
    aliases: ["Rossolimo sign", "Rossolimo's reflex", "Plantar toe flexor reflex"],
    conditions: [
      {
        name: "Normal Early Neonatal Reflex (Disappears ~4 wk)",
        zhName: "正常早期新生兒反射（約 4 週消失）",
      },
      {
        name: "Upper Motor Neuron / Pyramidal Tract Lesion",
        zhName: "上運動神經元／錐體徑病變（較大兒童與成人）",
        aliases: ["UMN", "pyramidal tract"],
      },
    ],
    categories: ["neurological-exam", "neurodevelopment"],
    elicitation:
      "病患仰臥放鬆，以檢查者指尖或反射錘輕輕快速敲擊第 2 至第 4 腳趾跖面（足底側指腹）。",
    positiveFinding:
      "腳趾出現快速的強直性跖屈（向下彎曲）；新生兒期於約 4 週內屬正常生理表現，但較大兒童或成人出現則為病理性錐體徑徵象。",
    clinicalPearl:
      "Rossolimo 反射本質上相當於下肢版的 Hoffmann 徵（肌肉牽張反射亢進表現），與新生兒早期原始反射一樣，超過月齡後再度出現即提示皮質脊髓徑受損。",
    youtubeSearchQuery: "Rossolimo sign reflex neurological examination",
    videos: [
      {
        id: "rossolimo-reflex-1",
        youtubeId: "Q68lEnXtgao",
        title: "Pathological Reflexes Rossolimo's Sign",
        channel: "PalmerNMS",
        startSeconds: 0,
        note: "羅索里莫反射臨床示範與檢查重點",
      },
      {
        id: "rossolimo-reflex-2",
        youtubeId: "I-PoQRfQsPU",
        title: "Rossolimo sign : sign of reflex hyperactivity seen in corticospinal tract lesions",
        channel: "Dr Sandhya Manorenj",
        startSeconds: 0,
        note: "羅索里莫反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "heel-reflex",
    name: "Heel Reflex",
    zhName: "足跟反射",
    aliases: ["Neonatal heel reflex", "Heel tap reflex"],
    conditions: [
      {
        name: "Normal Early Neonatal Reflex (Disappears ~3 wk)",
        zhName: "正常早期新生兒反射（約 3 週消失）",
      },
      {
        name: "Early Spasticity / Pyramidal Abnormality",
        zhName: "早期痙攣或錐體徑異常（持續殘留）",
      },
    ],
    categories: ["neurodevelopment", "pediatrics"],
    elicitation:
      "嬰兒仰臥，將一側髖關節與膝關節輕微屈曲、踝關節置於中立位，以手指或反射錘輕敲足跟底部。",
    positiveFinding:
      "引發該側下肢快速反射性伸直（extensor thrust）。",
    clinicalPearl:
      "正常於出生後約 3 週內即逐漸消失；與恥骨上伸張反射、交叉伸張反射同屬早期伸肌優勢反射，若持續殘留是腦性麻痺早期肌張力異常的線索之一。",
    youtubeSearchQuery: "neonatal primitive reflexes lower extremity heel extensor thrust",
    videos: [
      {
        id: "heel-reflex-1",
        youtubeId: "rHYk1sYsge0",
        title: "Newborn Reflexes Assessment (Infant) Nursing Pediatric NCLEX Review",
        channel: "RegisteredNurseRN",
        startSeconds: 0,
        note: "足跟反射臨床示範與檢查重點",
      },
      {
        id: "heel-reflex-2",
        youtubeId: "wjo1ZP48irA",
        title: "Neonatal reflex -Spinal level - Extensor Thrust #bpt #mpt #neurorehab #pediatricphysio",
        channel: "GPTC Jamnagar",
        startSeconds: 0,
        note: "足跟反射延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 三、表淺反射、腦神經下運動神經元與肌肉檢查徵象
  // =========================================================================
  {
    id: "abdominal-reflexes",
    name: "Abdominal Reflexes",
    zhName: "腹壁反射",
    aliases: ["Superficial abdominal reflex", "Cutaneous abdominal reflex"],
    conditions: [
      {
        name: "Acquired Corticospinal Tract Lesion",
        zhName: "後天性皮質脊髓徑異常（單側消失）",
        aliases: ["UMN lesion", "multiple sclerosis", "spinal cord lesion"],
      },
      {
        name: "Thoracic Spinal Cord Lesion (T8–T12)",
        zhName: "胸髓病變（T8–T12 節段定位）",
        aliases: ["syringomyelia", "Chiari malformation", "scoliosis"],
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "病患仰臥且腹肌放鬆，以棉棒木端或鈍針由腹部外側向肚臍方向，分別輕劃左上、右上（T8–T10）與左下、右下（T10–T12）四象限皮膚。",
    positiveFinding:
      "正常時腹肌短暫收縮且肚臍向受刺激側移動；異常時為單側消失或上下不對稱。",
    clinicalPearl:
      "兒科特發性脊椎側彎（scoliosis）孩童若發現單側腹壁反射消失，是安排脊椎 MRI 排除脊髓空洞症（syringomyelia）或 Chiari 畸形的重要臨床指標！",
    youtubeSearchQuery: "superficial abdominal reflex neurological examination",
    videos: [
      {
        id: "abdominal-reflexes-1",
        youtubeId: "v4FyZydgHs0",
        title: "Abdominal reflex",
        channel: "Clinical Examination Videos",
        startSeconds: 0,
        note: "腹壁反射臨床示範與檢查重點",
      },
      {
        id: "abdominal-reflexes-2",
        youtubeId: "Ku4wpdOY5ws",
        title: "Absent Superficial Abdominal Reflex | NEJM",
        channel: "NEJM Group",
        startSeconds: 0,
        note: "腹壁反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "cremasteric-reflex",
    name: "Cremasteric Reflex",
    zhName: "提睪反射",
    aliases: ["Cremaster reflex", "L1-L2 superficial reflex"],
    conditions: [
      {
        name: "Corticospinal Tract Abnormality (L1–L2)",
        zhName: "皮質脊髓徑異常或 L1–L2 神經病變",
        aliases: ["UMN lesion", "genitofemoral nerve"],
      },
      {
        name: "Testicular Torsion (Acute Scrotum Differential)",
        zhName: "睪丸扭轉（急性陰囊痛鑑別）",
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "男童仰臥雙腿微張放鬆，以鈍器或手指由下往上（或由上往下）輕劃大腿內側上方皮膚（對應 L1–L2 皮節）。",
    positiveFinding:
      "正常時同側提睪肌收縮、陰囊上縮且睪丸明顯向上提起；消失或單側不對稱提示上運動神經元／皮質脊髓徑異常、L1–L2 病變或急性睪丸扭轉。",
    clinicalPearl:
      "提睪反射的傳入與傳出神經皆經由生殖股神經（genitofemoral nerve, L1–L2），在 2 歲以上男童通常非常活躍；檢查時須注意手部保暖以免冷刺激干擾。",
    youtubeSearchQuery: "cremasteric reflex neurological examination L1 L2",
    videos: [
      {
        id: "cremasteric-reflex-1",
        youtubeId: "SzeEnd6QL1Y",
        title: "🧠 Cremasteric Reflex Examination Tutorial 🎥",
        channel: "Rx MEDICAL ACADEMY",
        startSeconds: 0,
        note: "提睪反射臨床示範與檢查重點",
      },
      {
        id: "cremasteric-reflex-2",
        youtubeId: "sibOKqmq_Ng",
        title: "Cremasteric Reflex | Procedure & Results Interpretation",
        channel: "Catalyst University",
        startSeconds: 0,
        note: "提睪反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "bulbocavernosus-reflex",
    name: "Bulbocavernosus Reflex",
    zhName: "球海綿體肌反射",
    aliases: ["Osinski reflex", "Bulbocavernosus response", "S2-S4 sacral reflex"],
    conditions: [
      {
        name: "Sacral LMN Lesion / Pelvic Floor Denervation (S2–S4)",
        zhName: "薦髓完全性下運動神經元病變與骨盆底去神經化",
        aliases: ["conus medullaris", "cauda equina", "馬尾症候群"],
      },
      {
        name: "Spinal Shock Recovery Assessment",
        zhName: "脊髓休克期結束評估",
      },
    ],
    categories: ["neurological-exam"],
    elicitation:
      "輕捏龜頭或陰蒂（或輕拉留置導尿管氣囊），同時以手指觸診或肌電圖觀察外肛門括約肌與球海綿體肌之收縮反應。",
    positiveFinding:
      "正常時可立即感覺肛門括約肌反射性收縮；反射持續消失代表 S2–S4 薦髓反射弧中斷（完全性下運動神經元病變或仍處於脊髓休克期）。",
    clinicalPearl:
      "在急性脊髓損傷評估中，球海綿體肌反射恢復（通常於傷後 24–72 小時）標誌著「脊髓休克（spinal shock）」結束，此時才能準確判斷神經功能損傷是完全性或不完全性。",
    youtubeSearchQuery: "bulbocavernosus reflex spinal shock S2 S4 neurological exam",
    videos: [
      {
        id: "bulbocavernosus-reflex-1",
        youtubeId: "SyFhQOXmyxk",
        title: "Bulbocavernosus Reflex | First Reflex to Return After Spinal Shock (S2–S4) #science #neuro #facts",
        channel: "Dr.Muhammad Ismail",
        startSeconds: 0,
        note: "球海綿體肌反射臨床示範與檢查重點",
      },
      {
        id: "bulbocavernosus-reflex-2",
        youtubeId: "jMYsMxZjZwQ",
        title: "Bulbocavernosus Reflex, Spinal shock  - Everything You Need To Know - Dr. Nabil Ebraheim",
        channel: "nabil ebraheim",
        startSeconds: 0,
        note: "球海綿體肌反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "jaw-reflex-clonus",
    name: "Jaw Reflex & Jaw Clonus",
    zhName: "下頷反射與下頷陣攣",
    aliases: ["Jaw jerk reflex", "Masseter reflex", "Jaw clonus"],
    conditions: [
      {
        name: "Supranuclear / Bilateral Corticobulbar Lesion",
        zhName: "核上性／雙側皮質延髓束病變",
        aliases: ["pseudobulbar palsy", "假性延髓麻痺", "UMN lesion"],
      },
      {
        name: "Trigeminal Nerve (CN V) Reflex Arc",
        zhName: "三叉神經（CN V）反射弧評估",
      },
    ],
    categories: ["neurological-exam", "ophthalmology-brainstem"],
    elicitation:
      "請病患嘴巴微微自然張開放鬆，檢查者將食指平放於下巴中央，以反射錘輕輕向下敲擊檢查者自己的手指。",
    positiveFinding:
      "正常時為微弱閉口或無明顯反應；若出現劇烈快速閉口（下頷反射亢進）甚至節律性上下抖動（下頷陣攣 jaw clonus），強烈提示橋腦以上之雙側核上性（皮質延髓束）病變。",
    clinicalPearl:
      "下頷反射的傳入與傳出路徑皆為三叉神經下頷支（CN V3），是極少數可用來定位「橋腦以上」雙側上運動神經元病變的腦幹牽張反射。",
    youtubeSearchQuery: "jaw jerk reflex clonus cranial nerve examination",
    videos: [
      {
        id: "jaw-reflex-clonus-1",
        youtubeId: "Da6TnoMyfls",
        title: "Cranial Nerve V: Jaw Jerk Reflex",
        channel: "Dr. Ray Pulmano DC",
        startSeconds: 0,
        note: "下頷反射與下頷陣攣臨床示範與檢查重點",
      },
      {
        id: "jaw-reflex-clonus-2",
        youtubeId: "OZ7dxqU7aB8",
        title: "Trigeminal Nerve Assessment | CN V | OSCE Clip | UKMLA | CPSA | PLAB 2",
        channel: "Geeky Medics",
        startSeconds: 0,
        note: "下頷反射與下頷陣攣延伸教學與案例解析",
      },
    ],
  },
  {
    id: "jendrassik-maneuver",
    name: "Jendrassik Maneuver",
    zhName: "延德拉西克強化法",
    aliases: ["Reinforcement maneuver", "Jendrassik reinforcement", "反射強化法"],
    conditions: [
      {
        name: "Hyporeflexia / Areflexia Verification",
        zhName: "深部肌腱反射減弱或消失之確認",
        aliases: ["LMN lesion", "peripheral neuropathy", "GBS"],
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "當膝反射或踝反射看似減弱或消失時，請孩童雙手手指互扣置於胸前，在敲擊肌腱瞬間用力向兩側拉開（年幼孩童可請其用力緊握玩具或咬緊牙關）。",
    positiveFinding:
      "透過遠端肌肉等長收縮降低中樞抑制並提升伽瑪運動神經元活性，原本看似消失的深部肌腱反射得以成功誘發。",
    clinicalPearl:
      "神經學檢查基本原則：在判定病患為「真正反射消失（true areflexia，如 GBS 或 SMA）」之前，務必先執行 Jendrassik 強化法確認並非因過度緊張所致。",
    youtubeSearchQuery: "Jendrassik maneuver deep tendon reflex reinforcement exam",
    videos: [
      {
        id: "jendrassik-maneuver-1",
        youtubeId: "Y6vZzG-DylE",
        title: "Jendrassik Maneuver",
        channel: "Doctor O'Donovan",
        startSeconds: 0,
        note: "延德拉西克強化法臨床示範與檢查重點",
      },
      {
        id: "jendrassik-maneuver-2",
        youtubeId: "tiwgSz48BC4",
        title: "DEEP TENDON REFLEXES",
        channel: "The Physio Channel",
        startSeconds: 0,
        note: "延德拉西克強化法延伸教學與案例解析",
      },
    ],
  },
  {
    id: "percussion-myotonia",
    name: "Percussion Myotonia",
    zhName: "敲擊性肌強直",
    aliases: ["Thenar percussion myotonia", "Myotonic dimpling", "Action myotonia"],
    conditions: [
      {
        name: "Myotonic Dystrophy (DM1 / DM2)",
        zhName: "肌強直性肌肉失養症",
        aliases: ["Steinert disease", "DMPK", "congenital myotonic dystrophy"],
      },
      {
        name: "Myotonia Congenita / Channelopathies",
        zhName: "先天性肌強直／離子通道肌病",
        aliases: ["Thomsen disease", "Becker myotonia", "paramyotonia congenita"],
      },
    ],
    categories: ["neurological-exam", "movement-disorders", "pediatrics"],
    elicitation:
      "以反射錘快速輕敲病患手掌大魚際肌（thenar eminence）、前臂伸肌或三角肌（或舌面），觀察局部肌肉收縮後的放鬆速度。",
    positiveFinding:
      "受敲擊肌肉立即產生局部持續性收縮凹陷或拇指內收僵住，且需數秒鐘才緩慢放鬆（delayed relaxation）；常合併用力握拳後無法立即張開（grip / action myotonia）。",
    clinicalPearl:
      "兒科診斷秘訣：若新生兒呈現嚴重低張力與呼吸吞嚥困難（先天性肌強直性失養症），嬰兒本身往往尚未出現敲擊性肌強直，此時「檢查母親的握手放鬆與大魚際肌敲擊」常能瞬間揭曉診斷！",
    youtubeSearchQuery: "percussion myotonia thenar eminence myotonic dystrophy exam",
    videos: [
      {
        id: "percussion-myotonia-1",
        youtubeId: "Wg1SVoa-8JE",
        title: "Myotonic Dystrophy | NEJM",
        channel: "NEJM Group",
        startSeconds: 0,
        note: "敲擊性肌強直臨床示範與檢查重點",
      },
      {
        id: "percussion-myotonia-2",
        youtubeId: "x2D7vdAot4k",
        title: "Grip and percussion myotonia",
        channel: "neurosigns.org",
        startSeconds: 0,
        note: "敲擊性肌強直延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 四、腦神經、眼科與前庭檢查徵象
  // =========================================================================
  {
    id: "asymmetric-crying-facies",
    name: "Inability to Bury the Limbus & Asymmetric Crying Facies",
    zhName: "哭泣時無法埋住角膜緣與不對稱哭泣臉",
    aliases: [
      "Asymmetric crying facies",
      "ACF",
      "Cayler cardiofacial syndrome",
      "Inability to bury eyelashes",
      "CN VII palsy",
    ],
    conditions: [
      {
        name: "Facial Nerve (CN VII) Palsy",
        zhName: "第七對腦神經（顏面神經）麻痺",
        aliases: ["Bell palsy", "forceps injury", "產傷顏面麻痺"],
      },
      {
        name: "Congenital Hypoplasia of Depressor Anguli Oris Muscle",
        zhName: "先天性降口角肌發育不良（DAOM）",
        aliases: ["DAOM", "22q11.2 deletion", "Cayler syndrome"],
      },
    ],
    categories: ["ophthalmology-brainstem", "pediatrics", "neurological-exam"],
    elicitation:
      "觀察嬰兒安靜休息及大聲哭泣時，雙側額頭皺紋、眼瞼閉合緊密程度（是否埋住眼白／角膜緣與睫毛）、鼻唇溝深淺與嘴角下拉對稱性。",
    positiveFinding:
      "顏面神經麻痺：哭泣時患側眼瞼裂變寬、無法緊閉埋住角膜緣與睫毛、鼻唇溝變平且嘴角向健側牽拉；先天性降口角肌發育不良：哭泣時僅單側下唇無法下拉，但皺眉、閉眼與鼻唇溝完全對稱正常。",
    clinicalPearl:
      "臨床鑑別至關重要！若為先天性降口角肌發育不良（asymmetric crying facies），需進一步篩檢是否合併先天性心臟病或 22q11.2 微缺失（Cayler 症候群）。",
    youtubeSearchQuery: "asymmetric crying facies newborn facial nerve palsy exam",
    videos: [
      {
        id: "asymmetric-crying-facies-1",
        youtubeId: "H-UmybyTBEY",
        title: "congenital absence of depressor angularis oris muscle |  #crying-baby #nicu  #shorts",
        channel: "NEURON BUNDLE",
        startSeconds: 0,
        note: "哭泣時無法埋住角膜緣與不對稱哭泣臉臨床示範與檢查重點",
      },
      {
        id: "asymmetric-crying-facies-2",
        youtubeId: "W5hXdbfrwMo",
        title: "Easiest way to remember Facial Nerve Palsy",
        channel: "Dr. Nikita Nanwani",
        startSeconds: 0,
        note: "哭泣時無法埋住角膜緣與不對稱哭泣臉延伸教學與案例解析",
      },
    ],
  },
  {
    id: "afferent-pupillary-defect",
    name: "Afferent Pupillary Defect (RAPD / Marcus Gunn Pupil)",
    zhName: "傳入性瞳孔反應障礙（相對性傳入瞳孔缺損）",
    aliases: [
      "RAPD",
      "APD",
      "Marcus Gunn pupil",
      "Swinging flashlight test",
      "擺動手電筒測試",
    ],
    conditions: [
      {
        name: "Optic Nerve Lesion / Optic Neuritis",
        zhName: "同側視神經損傷／視神經炎",
        aliases: ["optic atrophy", "optic nerve glioma", "MS", "MOGAD"],
      },
      {
        name: "Severe Retinal Disease",
        zhName: "嚴重單側視網膜病變",
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "於暗室請病患注視遠處，以亮手電筒執行擺動手電筒測試（swinging flashlight test），每隔 2–3 秒在左右眼之間快速來回照射，觀察光照移至各眼時的初始瞳孔反應。",
    positiveFinding:
      "照射健側眼時雙眼瞳孔均正常收縮；當光線迅速擺動至患側眼時，患眼瞳孔非但不收縮反而出現「反常擴大（paradoxical dilatation）」。",
    clinicalPearl:
      "RAPD 是最客觀的「前視徑（視網膜或視神經）」單側或不對稱病變指標；單純白內障、屈光不正或視交叉後（大腦視覺皮質）病變通常不會造成 RAPD。",
    youtubeSearchQuery: "relative afferent pupillary defect RAPD swinging flashlight test",
    videos: [
      {
        id: "afferent-pupillary-defect-1",
        youtubeId: "U4egomrjao8",
        title: "How to Diagnose RAPD/ Marcus Gunn Pupil",
        channel: "Brainiacs",
        startSeconds: 0,
        note: "傳入性瞳孔反應障礙（相對性傳入瞳孔缺損）臨床示範與檢查重點",
      },
      {
        id: "afferent-pupillary-defect-2",
        youtubeId: "63h5YDXDIik",
        title: "What causes a Relative Afferent Pupillary Defect (RAPD)? 🔦",
        channel: "EyeLab",
        startSeconds: 0,
        note: "傳入性瞳孔反應障礙（相對性傳入瞳孔缺損）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "dazzle-blink-threat-reflex",
    name: "Dazzle Reflex & Blink Response to Threat",
    zhName: "炫光反射與威脅眨眼反射",
    aliases: [
      "Dazzle reflex",
      "Blink to threat",
      "Menace reflex",
      "Visual threat response",
    ],
    conditions: [
      {
        name: "Visual Pathway & Brainstem Integrity",
        zhName: "視神經、皮質與腦幹視覺通路評估",
        aliases: ["cortical visual impairment", "CVI", "hemianopia"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurodevelopment", "pediatrics"],
    elicitation:
      "炫光反射：以強光直接照射嬰兒雙眼觀察閉眼反應；威脅眨眼反射：手掌從視野外側（避免產生氣流吹到角膜）突然朝眼部靠近，觀察眨眼反應。",
    positiveFinding:
      "炫光反射（妊娠 31 週後即出現）：強光照射立即引發雙眼眨眼或緊閉；視覺威脅眨眼反射（約 5 個月大出現）：手掌突近時雙眼立即防禦性眨眼。",
    clinicalPearl:
      "炫光反射屬皮質下腦幹反射（即使皮質性失明仍可能保留）；而威脅眨眼反射（blink to threat）需要完整的視覺皮質與聯合路徑，若單側視野缺如提示對側同向偏盲（homonymous hemianopia）。",
    youtubeSearchQuery: "blink to threat menace reflex visual pathway neurological exam",
    videos: [
      {
        id: "dazzle-blink-threat-reflex-1",
        youtubeId: "FBo8EIv30xQ",
        title: "Neurology - Blink to Threat - اسره صوتك",
        channel: "Mostafa Mohamed",
        startSeconds: 0,
        note: "炫光反射與威脅眨眼反射臨床示範與檢查重點",
      },
      {
        id: "dazzle-blink-threat-reflex-2",
        youtubeId: "oz-3eYoLCxg",
        title: "Practical Ophthalmoscopy. The Neurological Examination",
        channel: "CPD Solutions",
        startSeconds: 0,
        note: "炫光反射與威脅眨眼反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "hippus",
    name: "Hippus",
    zhName: "瞳孔震顫（虹膜不安）",
    aliases: ["Pupillary unrest", "Pupillary athetosis", "Physiologic hippus"],
    conditions: [
      {
        name: "Normal Physiologic Finding",
        zhName: "正常生理現象（非顱內病變）",
        aliases: ["autonomic balance", "normal variant"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "在穩定光線下以手電筒持續照射清醒病患瞳孔數秒，近距離觀察瞳孔直徑變化。",
    positiveFinding:
      "瞳孔受光線與交感／副交感自主神經動態平衡影響，出現持續、微幅且略帶節律的縮小與擴大跳動（約 0.5–1 mm）。",
    clinicalPearl:
      "臨床常被誤認為異常神經學徵象，但單純的 hippus 在清醒兒童與青少年屬於常見的正常生理現象，並不代表顱內壓升高或腦幹病變。",
    youtubeSearchQuery: "hippus pupillary unrest eye examination ophthalmology",
    videos: [
      {
        id: "hippus-1",
        youtubeId: "I7L7ilnanEc",
        title: "Hippus",
        channel: "AP's Ophthalmology pearls",
        startSeconds: 0,
        note: "瞳孔震顫（虹膜不安）臨床示範與檢查重點",
      },
      {
        id: "hippus-2",
        youtubeId: "Sjzn0_K-o_Q",
        title: "HIPPUS: Alternate constriction and dilation of the pupil. #hippus #pupil #medicine",
        channel: "Dr. Ajeeta Dubey",
        startSeconds: 0,
        note: "瞳孔震顫（虹膜不安）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "skew-deviation",
    name: "Skew Deviation",
    zhName: "斜偏視（垂直眼位偏斜）",
    aliases: ["Vertical ocular misalignment", "Ocular tilt reaction", "HINTS exam"],
    conditions: [
      {
        name: "Brainstem or Cerebellar Lesion",
        zhName: "腦幹或小腦病變（中樞性眩暈警訊）",
        aliases: ["posterior fossa stroke", "brainstem tumor", "central vertigo"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "請病患直視檢查者鼻尖，以手掌或遮眼板交替遮蓋左眼與右眼（alternate cover test），觀察剛被移開遮蓋的那隻眼睛有無垂直方向重新對焦移動。",
    positiveFinding:
      "雙眼呈現一眼高於另一眼的垂直性眼位偏斜（交替遮蓋時一眼向上跳、另一眼向下跳），常合併頭部歪斜與眼球旋轉（ocular tilt reaction）。",
    clinicalPearl:
      "在急性頭暈／眩暈的 HINTS 床邊檢查（Head Impulse, Nystagmus, Test of Skew）中，出現 skew deviation 高度提示中樞性（腦幹／小腦）病變，而非良性周邊前庭炎。",
    youtubeSearchQuery: "skew deviation test of skew HINTS exam neurology",
    videos: [
      {
        id: "skew-deviation-1",
        youtubeId: "p0mA1pja4es",
        title: "Does the Test of Skew Differ w/ Central vs. Peripheral Etiologies in Dizziness and Vertigo Patients?",
        channel: "FERNE",
        startSeconds: 0,
        note: "斜偏視（垂直眼位偏斜）臨床示範與檢查重點",
      },
      {
        id: "skew-deviation-2",
        youtubeId: "zgqCXef-qPs",
        title: "Positive Test of Skew",
        channel: "Peter Johns",
        startSeconds: 0,
        note: "小腦中風病人床邊交替遮蓋：移開遮蓋的眼睛出現垂直再固視（陽性 test of skew）",
      },
    ],
  },
  {
    id: "alternate-cover-test",
    name: "Alternate Cover Test Refixation",
    zhName: "交替遮蓋測試再固視（斜視評估）",
    aliases: [
      "Cover-uncover test",
      "Alternate cover test",
      "Strabismus screening",
      "遮蓋去遮蓋試驗",
    ],
    conditions: [
      {
        name: "Strabismus (Esotropia / Exotropia / Hypertropia)",
        zhName: "顯性或隱性斜視（內斜、外斜、上斜視）",
        aliases: ["amblyopia", "弱視", "phoria", "tropia"],
      },
      {
        name: "Cranial Nerve III, IV, VI Palsy",
        zhName: "動眼、滑車或外展神經麻痺",
      },
    ],
    categories: ["ophthalmology-brainstem", "pediatrics"],
    elicitation:
      "讓孩童注視前方有趣玩具或光點，先執行單眼遮蓋-去遮蓋（cover-uncover）檢查顯性斜視，再左右眼輪流交替遮蓋（alternate cover test）打斷雙眼融合並觀察去遮蓋眼的移動方向。",
    positiveFinding:
      "移開遮蓋時眼球出現明顯的再固視（refixation）移動：由內向外移為內斜（esodeviation）、由外向內移為外斜（exodeviation）、垂直移動則為上／下斜視。",
    clinicalPearl:
      "兒科視覺發育黃金期內，早期以角膜光反射（Hirschberg）與交替遮蓋測試偵測斜視並轉診眼科，是預防不可逆弱視（amblyopia）的關鍵。",
    youtubeSearchQuery: "cover uncover alternate cover test strabismus ophthalmology",
    videos: [
      {
        id: "alternate-cover-test-1",
        youtubeId: "_NcjHCILjmY",
        title: "Cover uncover test Vs Alternate cover test",
        channel: "Neuro-Ophthalmology with Dr. Andrew G. Lee",
        startSeconds: 0,
        note: "交替遮蓋測試再固視（斜視評估）臨床示範與檢查重點",
      },
      {
        id: "alternate-cover-test-2",
        youtubeId: "Wf8DGL7WE8U",
        title: "Cover Test",
        channel: "U-M Kellogg Eye Center in Ann Arbor",
        startSeconds: 0,
        note: "交替遮蓋測試再固視（斜視評估）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "overlooking-behavior",
    name: "Overlooking Behavior",
    zhName: "偏視行為（偏心注視）",
    aliases: ["Eccentric viewing", "Visual field preference", "CVI behavior"],
    conditions: [
      {
        name: "Cortical / Cerebral Visual Impairment (CVI)",
        zhName: "皮質性／大腦性視覺障礙（CVI）",
        aliases: ["CVI", "PVL", "HIE", "腦傷視覺障礙"],
      },
    ],
    categories: ["ophthalmology-brainstem", "neurodevelopment", "pediatrics"],
    elicitation:
      "於安靜少干擾環境中，將高對比或發光目標物置於嬰幼兒正前方及周邊視野，觀察其轉頭、注視方向及伸手抓取目標時的眼神位置。",
    positiveFinding:
      "患兒不直接以中央視線注視目標，而是刻意轉頭或將視線偏向一側／上方（eccentric viewing / overlooking），以利用損傷較輕的周邊視野來辨識或抓取物體。",
    clinicalPearl:
      "皮質性視覺障礙（CVI）已是已開發國家兒童視覺障礙的首要原因；患兒的眼球結構與瞳孔對光反射通常正常，卻表現偏視行為、視覺延遲（visual latency）與偏愛單色／動態目標。",
    youtubeSearchQuery: "cortical visual impairment CVI eccentric viewing child signs",
    videos: [
      {
        id: "overlooking-behavior-1",
        youtubeId: "RfXsFQaMh4Q",
        title: "See how VIPS helps a young child with Cortical Visual Impairment",
        channel: "VIPS",
        startSeconds: 0,
        note: "偏視行為（偏心注視）臨床示範與檢查重點",
      },
      {
        id: "overlooking-behavior-2",
        youtubeId: "3vVdTi4BNSk",
        title: "What people with CVI see",
        channel: "Perkins School for the Blind",
        startSeconds: 0,
        note: "偏視行為（偏心注視）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "dix-hallpike-maneuver",
    name: "Dix–Hallpike Maneuver",
    zhName: "迪克斯-霍爾派克誘發試驗",
    aliases: ["Dix-Hallpike test", "Hallpike maneuver", "BPPV positional test"],
    conditions: [
      {
        name: "Benign Paroxysmal Positional Vertigo (BPPV)",
        zhName: "良性陣發性姿勢性眩暈（耳石脫落症）",
        aliases: ["posterior canal BPPV", "vertigo", "眩暈"],
      },
      {
        name: "Central Positional Nystagmus (Differential)",
        zhName: "中樞性姿勢性眼震（鑑別診斷）",
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "病患坐於檢查床，將頭轉向受測側 45 度，檢查者穩托頭頸並快速將其放平躺下，使頭部略垂於床緣下方約 20–30 度，保持張眼觀察眼球至少 30 秒。",
    positiveFinding:
      "典型周邊型 BPPV 陽性表現：經數秒潛伏期（latency）後出現突發劇烈眩暈與向上旋轉性眼震（upbeating torsional nystagmus），持續 < 60 秒並隨維持姿勢而衰減疲乏。",
    clinicalPearl:
      "若完全無潛伏期、眼震持續不衰減或呈純垂直向下跳動（downbeating），須高度警覺小腦或腦幹病變所致之中樞性姿勢性眼震，而非良性 BPPV。",
    youtubeSearchQuery: "Dix Hallpike maneuver test positive BPPV nystagmus",
    videos: [
      {
        id: "dix-hallpike-maneuver-1",
        youtubeId: "G3xPpkGPEvE",
        title: "Dix Hallpike Maneuver to Diagnose BPPV - What Side and What Type for Proper Treatment",
        channel: "Fauquier ENT",
        startSeconds: 0,
        note: "迪克斯-霍爾派克誘發試驗臨床示範與檢查重點",
      },
      {
        id: "dix-hallpike-maneuver-2",
        youtubeId: "cZlXvRlxrRE",
        title: "Positive Dix-Hallpike and Vestibular Neuritis and Gaze Evoked Nystagmus",
        channel: "Peter Johns",
        startSeconds: 0,
        note: "迪克斯-霍爾派克誘發試驗延伸教學與案例解析",
      },
    ],
  },
  {
    id: "caloric-testing-cows",
    name: "Caloric Testing (COWS)",
    zhName: "冷熱前庭試驗（COWS）",
    aliases: [
      "Oculovestibular reflex",
      "Cold caloric test",
      "COWS Cold Opposite Warm Same",
      "前庭眼反射試驗",
    ],
    conditions: [
      {
        name: "Brainstem Integrity / Brain Death Evaluation",
        zhName: "昏迷腦幹功能與腦死評估",
        aliases: ["coma", "brain death", "vestibulo-ocular reflex"],
      },
      {
        name: "Vestibular Hypofunction",
        zhName: "周邊前庭功能低下",
      },
    ],
    categories: ["ophthalmology-brainstem", "neurological-exam"],
    elicitation:
      "先以耳鏡確認鼓膜完整且無耳垢阻塞，將頭部抬高 30 度，緩慢將冰水（或溫水）灌入單側外耳道並觀察雙眼運動。",
    positiveFinding:
      "意識清醒者遵循 COWS（Cold Opposite, Warm Same）：灌冷水產生快相朝向「對側」的眼震（灌溫水則快相朝向同側）；昏迷但腦幹完整者無皮質校正快相，會出現雙眼緩慢向灌冷水「同側」共軛偏斜；若雙眼完全無反應代表腦幹嚴重受損。",
    clinicalPearl:
      "記憶重點：COWS 指的是清醒病患「眼震快相（fast corrective phase，由大腦皮質產生）」的方向；在昏迷病患評估腦幹時，只會看到受前庭驅動的「慢相朝向冷水側偏斜」。",
    youtubeSearchQuery: "cold caloric testing oculovestibular reflex COWS brainstem",
    videos: [
      {
        id: "caloric-testing-cows-1",
        youtubeId: "IiE0_AKGlWA",
        title: "Cold Water Calorics - COWS",
        channel: "Nick Sawyer, MD, MBA, FACEP",
        startSeconds: 0,
        note: "冷熱前庭試驗（COWS）臨床示範與檢查重點",
      },
      {
        id: "caloric-testing-cows-2",
        youtubeId: "6F1sSfGnTXk",
        title: "Caloric test [Essential medicine]",
        channel: "Kristoffer Lund Hansen",
        startSeconds: 0,
        note: "冷熱前庭試驗（COWS）延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 五、皮質感覺與高階感覺徵象
  // =========================================================================
  {
    id: "sensory-extinction-dss",
    name: "Extinction on Double Simultaneous Stimulation",
    zhName: "雙重同時刺激消退現象",
    aliases: [
      "Sensory extinction",
      "Visual extinction",
      "Double simultaneous stimulation",
      "DSS",
      "Hemineglect",
    ],
    conditions: [
      {
        name: "Contralateral Parietal Lobe Dysfunction",
        zhName: "對側頂葉功能障礙（半側忽略）",
        aliases: ["parietal lobe lesion", "neglect", "stroke"],
      },
      {
        name: "Homonymous Hemianopia (Visual Extinction)",
        zhName: "同向偏盲（視野同時刺激消退）",
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "先確認左右兩側單獨輕觸（或單側視野玩具）皆能正確感知，接著請孩童閉眼並「同時」輕觸雙側對稱肢體（或將兩個玩具同時放入左右視野），詢問感覺到哪一側。",
    positiveFinding:
      "單獨刺激兩側都能正確指出，但雙側同時刺激時總是忽略（消退）其中一側的刺激，分別提示對側頂葉感覺皮質功能障礙或視野缺損。",
    clinicalPearl:
      "右頂葉（非優勢半球）病變引起的左側忽略與消退現象尤為常見且明顯；在評估較小兒童時，將兩個彩色玩具同時置於左右視野是極佳的床邊檢查方式。",
    youtubeSearchQuery: "double simultaneous stimulation sensory extinction parietal lobe exam",
    videos: [
      {
        id: "sensory-extinction-dss-1",
        youtubeId: "CoqUNoTSYYk",
        title: "Extinction",
        channel: "MDforAll",
        startSeconds: 0,
        note: "雙重同時刺激消退現象臨床示範與檢查重點",
      },
      {
        id: "sensory-extinction-dss-2",
        youtubeId: "8gMGJSmjc2g",
        title: "Simultaneous Stimulation",
        channel: "OTGeddie",
        startSeconds: 0,
        note: "雙重同時刺激消退現象延伸教學與案例解析",
      },
    ],
  },
  {
    id: "astereognosis",
    name: "Astereognosis",
    zhName: "實體覺喪失（觸覺辨物不能）",
    aliases: ["Tactile agnosia", "Stereognosis test", "觸覺辨物障礙"],
    conditions: [
      {
        name: "Contralateral Parietal Lobe Lesion",
        zhName: "對側頂葉皮質病變",
        aliases: ["cortical sensory loss", "stroke", "hemiplegic CP"],
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "確認初級觸覺與手部抓握動作完整後，請孩童閉眼，將日常熟悉小物件（如硬幣、鑰匙、鈕扣、迴紋針）逐一放入左、右手掌中觸摸辨識。",
    positiveFinding:
      "雖能感覺手中握有東西，卻無法單憑觸摸辨認物品的形狀、質地與名稱，提示對側頂葉感覺聯合區病變。",
    clinicalPearl:
      "偏癱型腦性麻痺孩童常同時存在患手實體覺障礙（astereognosis），這也是即使肌力尚可卻不願使用患手（developmental disregard）的重要原因之一。",
    youtubeSearchQuery: "stereognosis astereognosis cortical sensory neurological exam",
    videos: [
      {
        id: "astereognosis-1",
        youtubeId: "6fyiGUAg2GY",
        title: "Normal Sensory Exam ; Stereognosis",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "實體覺喪失（觸覺辨物不能）臨床示範與檢查重點",
      },
      {
        id: "astereognosis-2",
        youtubeId: "xhygnHkC-9Y",
        title: "Two point discrimination - Graphesthesia - Stereognosis",
        channel: "Clinical Examination Videos",
        startSeconds: 0,
        note: "實體覺喪失（觸覺辨物不能）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "dysgraphesthesia",
    name: "Dysgraphesthesia",
    zhName: "皮膚書寫覺障礙",
    aliases: ["Agraphesthesia", "Graphesthesia test", "皮膚書寫覺測試"],
    conditions: [
      {
        name: "Contralateral Parietal Lobe Lesion",
        zhName: "對側頂葉皮質感覺病變",
        aliases: ["cortical sensory dysfunction", "posterior column lesion"],
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "請孩童閉眼並伸出手掌（或前臂），檢查者以鈍頭筆端在其皮膚上書寫單個清晰數字（如 0、3、8）或簡單幾何圖形（圓形、叉叉），請其說出所寫內容並左右手比較。",
    positiveFinding:
      "初級觸覺正常卻無法辨認書寫於手掌或前臂的數字與符號，稱為皮膚書寫覺障礙（dysgraphesthesia / agraphesthesia）。",
    clinicalPearl:
      "兒科年齡發展參考：8 歲以上正常學齡兒童通常已能正確辨識單個數字；若針對 5–7 歲幼童，可改用圓圈、十字或簡單圖形測試以避免識字程度干擾。",
    youtubeSearchQuery: "graphesthesia agraphesthesia cortical sensory exam",
    videos: [
      {
        id: "dysgraphesthesia-1",
        youtubeId: "yuRLPSh6hnA",
        title: "Normal Sensory Exam ; Graphesthesia",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "皮膚書寫覺障礙臨床示範與檢查重點",
      },
      {
        id: "dysgraphesthesia-2",
        youtubeId: "xhygnHkC-9Y",
        title: "Two point discrimination - Graphesthesia - Stereognosis",
        channel: "Clinical Examination Videos",
        startSeconds: 0,
        note: "皮膚書寫覺障礙延伸教學與案例解析",
      },
    ],
  },
  {
    id: "two-point-discrimination",
    name: "Impaired Two-Point Discrimination",
    zhName: "兩點辨別覺異常",
    aliases: ["Two-point discrimination test", "2-point discrimination", "兩點區辨異常"],
    conditions: [
      {
        name: "Parietal Lobe Lesion",
        zhName: "頂葉皮質病變",
        aliases: ["cortical sensory loss"],
      },
      {
        name: "Dorsal Column / Peripheral Nerve Lesion",
        zhName: "脊髓後索或周邊感覺神經病變",
      },
    ],
    categories: ["neurological-exam"],
    elicitation:
      "請病患閉眼，以彎曲迴紋針或兩點測規（esthesiometer）隨機用「一點」或「兩點」同時輕觸指尖皮膚，逐漸縮小兩點間距，測定能穩定分辨為兩點的最小距離。",
    positiveFinding:
      "正常指尖約 2–5 mm 即能清楚分辨兩點；若最小分辨距離顯著增大或兩側明顯不對稱，提示頂葉皮質感覺障礙或後索／周邊感覺神經受損。",
    clinicalPearl:
      "測試時兩端必須「完全同時」且以相同輕微力道接觸皮膚（不可壓凹皮膚），並交錯穿插單點刺激以防止猜測。",
    youtubeSearchQuery: "two point discrimination sensory neurological examination",
    videos: [
      {
        id: "two-point-discrimination-1",
        youtubeId: "QplcT2MjuEc",
        title: "Normal Sensory Exam ; Two-Point Discrimination",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "兩點辨別覺異常臨床示範與檢查重點",
      },
      {
        id: "two-point-discrimination-2",
        youtubeId: "xhygnHkC-9Y",
        title: "Two point discrimination - Graphesthesia - Stereognosis",
        channel: "Clinical Examination Videos",
        startSeconds: 0,
        note: "兩點辨別覺異常延伸教學與案例解析",
      },
    ],
  },

  // =========================================================================
  // 六、步態、一般理學與其他床邊徵象
  // =========================================================================
  {
    id: "asymmetric-thigh-folds",
    name: "Asymmetric Thigh Skin Folds",
    zhName: "大腿內側皮紋不對稱",
    aliases: ["Asymmetric gluteal folds", "Asymmetric inguinal creases", "大腿皮紋不對稱"],
    conditions: [
      {
        name: "Developmental Dysplasia of the Hip (DDH)",
        zhName: "先天性／發展性髖關節脫臼或半脫臼",
        aliases: ["DDH", "hip subluxation", "CDH"],
      },
    ],
    categories: ["pediatrics", "neurodevelopment"],
    elicitation:
      "讓嬰兒仰臥與俯臥並將雙下肢自然對齊伸直，檢視雙側大腿內側、腹股溝及臀部下方皮紋的數量、深度與位置對稱性。",
    positiveFinding:
      "患側大腿內側或臀部皮紋數量較多、較深或高度明顯不對稱，常伴隨髖外展受限或 Galeazzi 徵陽性。",
    clinicalPearl:
      "約有 20–30% 正常嬰兒也可見輕微大腿皮紋不對稱，因此單憑此徵不能確診髖脫臼，但它是提醒檢查者務必仔細評估髖外展角度、Galeazzi 徵及安排髖關節超音波的重要線索。",
    youtubeSearchQuery: "asymmetric thigh skin folds DDH hip dysplasia infant exam",
    videos: [
      {
        id: "asymmetric-thigh-folds-1",
        youtubeId: "Qy3uSkDhMZs",
        title: "How to Test for Newborn Hip Dysplasia by N. Gold | OPENPediatrics",
        channel: "OPENPediatrics",
        startSeconds: 0,
        note: "大腿內側皮紋不對稱臨床示範與檢查重點",
      },
      {
        id: "asymmetric-thigh-folds-2",
        youtubeId: "c4xvZZ-nwjI",
        title: "How to Screen Infant Hips for Dislocation 👶",
        channel: "Lecturio Medical",
        startSeconds: 0,
        note: "大腿內側皮紋不對稱延伸教學與案例解析",
      },
    ],
  },
  {
    id: "circumduction-gait-veering",
    name: "Circumduction Gait & Veering",
    zhName: "畫圈步態與繞圈偏斜",
    aliases: [
      "Hemiplegic gait",
      "Circumduction gait",
      "Cerebellar veering",
      "偏癱步態",
    ],
    conditions: [
      {
        name: "Spastic Hemiplegia (Circumduction Gait)",
        zhName: "痙攣性偏癱（畫圈步態）",
        aliases: ["hemiplegic CP", "stroke", "UMN lesion"],
      },
      {
        name: "Unilateral Cerebellar Hemisphere Lesion (Veering)",
        zhName: "單側小腦半球病變（偏向患側）",
        aliases: ["cerebellar ataxia"],
      },
    ],
    categories: ["movement-disorders", "neurological-exam", "pediatrics"],
    elicitation:
      "觀察孩童自然來回行走、快走（或跑步）時的上下肢擺動，並請其繞著檢查者走圓圈觀察行進軌跡是否固定偏移。",
    positiveFinding:
      "畫圈步態：痙攣性偏癱患兒患側骨盆上提、下肢僵直伸展以向外畫半圓弧方式向前擺盪，且同側手臂屈曲少擺動；繞圈偏斜（veering）：單側小腦半球病變者在行走或繞圈時身體會固定偏向「患側」。",
    clinicalPearl:
      "輕微偏癱在慢走時常不明顯，讓孩童「跑步」或做「足跟走／足外側走（Fog test）」常會瞬間暴露出同側手臂屈曲內收與畫圈步態！",
    youtubeSearchQuery: "hemiplegic circumduction gait neurological examination",
    videos: [
      {
        id: "circumduction-gait-veering-1",
        youtubeId: "y160w4sAQNw",
        title: "Abnormal Gait Exam : Hemiplegic Gait Demonstration",
        channel: "onlinemedicalvideo",
        startSeconds: 0,
        note: "畫圈步態與繞圈偏斜臨床示範與檢查重點",
      },
      {
        id: "circumduction-gait-veering-2",
        youtubeId: "FFki8FtaByw",
        title: "Gaits Examination (Stanford Medicine 25)",
        channel: "Stanford Medicine 25",
        startSeconds: 0,
        note: "畫圈步態與繞圈偏斜延伸教學與案例解析",
      },
    ],
  },
  {
    id: "steppage-gait",
    name: "Steppage Gait",
    zhName: "跨閾步態（高抬腿步態）",
    aliases: ["High-stepping gait", "Foot drop gait", "Slapping gait", "垂足步態"],
    conditions: [
      {
        name: "Foot Drop / Peripheral Neuropathy",
        zhName: "垂足／周邊神經病變（腓總神經、CMT）",
        aliases: ["peroneal nerve palsy", "Charcot-Marie-Tooth", "CMT", "LMN"],
      },
      {
        name: "Sensory Ataxia (Posterior Column Loss)",
        zhName: "感覺性共濟失調（踏步拍地步態）",
        aliases: ["proprioceptive loss"],
      },
    ],
    categories: ["movement-disorders", "neurological-exam", "pediatrics"],
    elicitation:
      "讓孩童赤腳於長廊自然行走，同時觀察下肢抬起高度、足部著地順序，並聆聽腳步聲響；可加測腳跟走路（heel walking）。",
    positiveFinding:
      "為避免下垂的腳尖拖地絆倒，患兒行走時髖與膝關節過度高抬（宛如跨過門檻）；感覺性共濟失調或垂足著地時可能出現腳跟重擊後腳尖拍地的「雙重拍擊聲響」，且無法用腳跟行走。",
    clinicalPearl:
      "雙側跨閾步態合併高足弓（pes cavus）、槌狀趾與遠端肌萎縮是兒童遺傳性運動感覺神經病變（Charcot-Marie-Tooth, CMT）的經典組合。",
    youtubeSearchQuery: "steppage gait high stepping foot drop neurology exam",
    videos: [
      {
        id: "steppage-gait-1",
        youtubeId: "rfj8pK3KT_w",
        title: "Curious about foot drop?",
        channel: "AECorner Community ",
        startSeconds: 0,
        note: "跨閾步態（高抬腿步態）臨床示範與檢查重點",
      },
      {
        id: "steppage-gait-2",
        youtubeId: "4TE4xGXnoec",
        title: "Types of neurological gait disorders #doctorexplains #neurology #neurosurgery #gaitdisorders",
        channel: "Ladyspinedoc⚡️ - Dr. Betsy Grunch 🧠",
        startSeconds: 0,
        note: "跨閾步態（高抬腿步態）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "pull-test-retropulsion",
    name: "Pull Test & Retropulsion",
    zhName: "後拉測試與後退步態",
    aliases: ["Retropulsion test", "Postural instability test", "Pull test"],
    conditions: [
      {
        name: "Parkinsonism / Basal Ganglia Disease",
        zhName: "巴金森氏症候群／基底核病變",
        aliases: ["juvenile parkinsonism", "Wilson disease", "postural instability"],
      },
    ],
    categories: ["movement-disorders", "neurological-exam"],
    elicitation:
      "站立於病患正後方（確保隨時能穩妥接住），先告知病患將向後輕拉其雙肩並請其盡力站穩，接著快速、短促地向後拉動雙肩。",
    positiveFinding:
      "正常人僅退 1–2 小步即可穩住重心；姿勢反射失調者會出現無法自行止步的連續向後小碎步（retropulsion），或毫無保護反應地直接向後傾倒需檢查者接住。",
    clinicalPearl:
      "執行 pull test 時檢查者必須預留後方空間且重心穩固，以防病患直接後倒受傷；在兒科出現姿勢不穩合併僵直／動作遲緩時，務必排查威爾森氏症與藥物性巴金森氏症。",
    youtubeSearchQuery: "pull test retropulsion postural instability parkinsonism exam",
    videos: [
      {
        id: "pull-test-retropulsion-1",
        youtubeId: "ni3qfU9T8O0",
        title: "Postural Instability in Parkinson's Disease | Dr. Paresh Doshi | Jaslok Hospital Mumbai",
        channel: "Dr. Paresh Doshi –Parkinson's & DBS Surgery Expert",
        startSeconds: 0,
        note: "後拉測試與後退步態臨床示範與檢查重點",
      },
      {
        id: "pull-test-retropulsion-2",
        youtubeId: "dUfXIUFht2U",
        title: "Retropulsion Test in Parkinson's Disease patients",
        channel: "Dr Pawan Soni Neurologist",
        startSeconds: 0,
        note: "後拉測試與後退步態延伸教學與案例解析",
      },
    ],
  },
  {
    id: "eyelash-blink-reflex",
    name: "Eyelash Blink Reflex",
    zhName: "睫毛眨眼反射",
    aliases: [
      "Eyelash reflex",
      "Ciliary reflex",
      "Functional coma sign",
      "Psychogenic unresponsiveness",
    ],
    conditions: [
      {
        name: "Psychogenic / Functional Unresponsiveness (Conversion)",
        zhName: "心因性無反應／轉化症",
        aliases: ["functional neurological disorder", "FND", "PNES"],
      },
    ],
    categories: ["neurological-exam", "ophthalmology-brainstem"],
    elicitation:
      "對看似無反應且緊閉雙眼的患者，以指尖或棉絮極輕柔地拂過上眼瞼睫毛（避免碰觸角膜），觀察眼瞼反應。",
    positiveFinding:
      "若輕觸睫毛即誘發明顯眨眼、眼瞼顫動或主動用力緊閉對抗撐眼，高度提示為心因性或轉化症反應，而非真正的器質性深度昏迷。",
    clinicalPearl:
      "在青少年疑似「昏迷」或心因性非癲癇發作（PNES）的床邊鑑別中，可搭配「手落試驗（arm-drop test，鬆手讓患手落向臉部時會刻意偏開）」綜合評估，同時仍須先排除低血糖、中毒等器質性急症。",
    youtubeSearchQuery: "functional coma psychogenic unresponsiveness eyelash reflex exam",
    videos: [
      {
        id: "eyelash-blink-reflex-1",
        youtubeId: "nddp2RoyZ9Q",
        title: "Examination of a Comatose Patient - American Academy of Neurology",
        channel: "American Academy of Neurology",
        startSeconds: 0,
        note: "睫毛眨眼反射臨床示範與檢查重點",
      },
      {
        id: "eyelash-blink-reflex-2",
        youtubeId: "CUaEwgfKOEc",
        title: "Neurological Examination of the Unconscious Patient",
        channel: "jamieskaff",
        startSeconds: 0,
        note: "睫毛眨眼反射延伸教學與案例解析",
      },
    ],
  },
  {
    id: "intracranial-bruits",
    name: "Intracranial Bruits",
    zhName: "顱內血管雜音",
    aliases: ["Cranial bruit", "Ocular bruit", "Carotid bruit", "Vein of Galen bruit"],
    conditions: [
      {
        name: "Arteriovenous Malformation / Vein of Galen Malformation",
        zhName: "腦動靜脈畸形／蓋倫靜脈畸形",
        aliases: ["AVM", "VOGM", "cerebrovascular malformation"],
      },
      {
        name: "Carotid Stenosis / Moyamoya / Severe Anemia",
        zhName: "頸動脈狹窄、毛毛樣血管病變或嚴重貧血",
        aliases: ["moyamoya", "anemia"],
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "於安靜環境下使用聽診器鐘面（bell）輕貼閉合的眼球眼瞼、雙側太陽穴（顳部）、前囟門（嬰兒）及頸動脈處仔細聽診。",
    positiveFinding:
      "聽見與心跳脈搏同步的吹風樣收縮期或連續性血管雜音（bruit），特別是單側明顯、響亮且壓迫同側頸動脈後減弱者具高度病理意義。",
    clinicalPearl:
      "5 歲以下健康幼童有時可在雙側聽到輕微、對稱且隨體位改變的生理性顱內雜音；但若於新生兒合併高輸出心衰竭、大頭圍與前囟門響亮連續雜音，經典指向蓋倫靜脈畸形（Vein of Galen malformation）。",
    youtubeSearchQuery: "cranial bruit vein of Galen malformation auscultation pediatrics",
    videos: [
      {
        id: "intracranial-bruits-1",
        youtubeId: "qxwYEP-jXKw",
        title: "Vein of Galen malformation (VOGM) | Boston Children's Hospital",
        channel: "Boston Children's Hospital",
        startSeconds: 0,
        note: "顱內血管雜音臨床示範與檢查重點",
      },
      {
        id: "intracranial-bruits-2",
        youtubeId: "_5vSQmCnZ-w",
        title: "Listening to a head can be illuminating! #SummerOnShorts #pediatrics #neurosurgeon",
        channel: "NICU_musings",
        startSeconds: 0,
        note: "顱內血管雜音延伸教學與案例解析",
      },
    ],
  },
  {
    id: "beighton-score",
    name: "Beighton Score (Joint Hypermobility)",
    zhName: "關節過度活動評分（Beighton Score）",
    aliases: ["Beighton criteria", "Joint hypermobility", "Ligamentous laxity"],
    conditions: [
      {
        name: "Connective Tissue Disorders (EDS / Marfan)",
        zhName: "結締組織疾病（Ehlers-Danlos / 馬凡氏症候群）",
        aliases: ["EDS", "Ehlers-Danlos syndrome", "Marfan syndrome"],
      },
      {
        name: "Benign Joint Hypermobility / Congenital Myopathy",
        zhName: "良性關節過度活動或先天性肌病（如 Ullrich）",
        aliases: ["Ullrich congenital muscular dystrophy", "hypotonia"],
      },
    ],
    categories: ["pediatrics", "neurological-exam", "neurodevelopment"],
    elicitation:
      "依 9 分制依序檢查：(1) 雙側小指背伸 > 90°（各 1 分）、(2) 雙側拇指被動貼觸前臂屈側（各 1 分）、(3) 雙側手肘過伸 > 10°（各 1 分）、(4) 雙側膝蓋過伸 > 10°（各 1 分）、(5) 雙膝打直彎腰雙掌平貼地面（1 分）。",
    positiveFinding:
      "兒童一般以 ≥ 6/9 分（青春期後 ≥ 5/9 分）作為全身性關節過度活動（generalized joint hypermobility）的量化指標。",
    clinicalPearl:
      "在評估低張力、動作發展遲緩或頻繁扭傷的孩童時，Beighton Score 有助辨識結締組織疾病（EDS、Marfan）或合併遠端關節過度鬆弛的膠原蛋白肌病（如 Bethlem / Ullrich 肌病）。",
    youtubeSearchQuery: "Beighton score joint hypermobility assessment clinical exam",
    videos: [
      {
        id: "beighton-score-1",
        youtubeId: "ZwWts_P-Xws",
        title: "The Beighton Score | Generalized Joint Hypermobility (Laxity)",
        channel: "Physiotutors",
        startSeconds: 0,
        note: "關節過度活動評分（Beighton Score）臨床示範與檢查重點",
      },
      {
        id: "beighton-score-2",
        youtubeId: "LN0YE0odRyU",
        title: "How to Assess Joint Hypermobility | Dr. Clair Explains",
        channel: "Doctor Clair",
        startSeconds: 0,
        note: "關節過度活動評分（Beighton Score）延伸教學與案例解析",
      },
    ],
  },
  {
    id: "anal-sphincter-laxity",
    name: "Anal Sphincter Laxity",
    zhName: "肛門括約肌鬆弛",
    aliases: ["Patulous anus", "Decreased rectal tone", "Neurogenic bowel"],
    conditions: [
      {
        name: "Neurogenic Bowel / Sacral Cord Lesion (S2–S4)",
        zhName: "神經性腸道／薦髓與馬尾病變",
        aliases: ["spina bifida", "tethered cord", "cauda equina syndrome"],
      },
      {
        name: "Chronic Severe Constipation / Encopresis",
        zhName: "慢性嚴重便祕與滲便",
      },
    ],
    categories: ["neurological-exam", "pediatrics"],
    elicitation:
      "在有臨床適應症（如疑似脊髓壓迫、脊柱裂、馬尾症候群或難治性排便異常）時，檢視肛門外觀張力並配合肛門眨眼反射（anal wink）評估括約肌收縮力。",
    positiveFinding:
      "靜止時肛門括約肌呈鬆弛張開（patulous anus）或指診張力明顯減弱、主動收縮無力，常合併會陰鞍區感覺減退與尿失禁。",
    clinicalPearl:
      "急性下肢無力合併肛門括約肌鬆弛、尿滯留與鞍區麻木屬於馬尾症候群／脊髓壓迫神經急症，須立即安排緊急脊椎 MRI 評估減壓手術。",
    youtubeSearchQuery: "cauda equina syndrome sacral nerve S2 S4 neurological exam",
    videos: [
      {
        id: "anal-sphincter-laxity-1",
        youtubeId: "XgICvMtbYuU",
        title: "𝑪𝒂𝒖𝒅𝒂 𝑬𝒒𝒖𝒊𝒏𝒂 𝑺𝒚𝒏𝒅𝒓𝒐𝒎𝒆 (EXPLAINED By A TEXAN Spine Surgeon 🤠)",
        channel: "Chester Donnally III, MD, Texan Spine Surgeon",
        startSeconds: 0,
        note: "肛門括約肌鬆弛臨床示範與檢查重點",
      },
      {
        id: "anal-sphincter-laxity-2",
        youtubeId: "4nvDqfpXU98",
        title: "Lumbosacral Spine Examination for On-Call Doctors (+Cauda Equina Syndrome)",
        channel: "National Education and Mentorship Society",
        startSeconds: 0,
        note: "肛門括約肌鬆弛延伸教學與案例解析",
      },
    ],
  },
];
