export type AgeStageId = "neonate" | "infant" | "child";

export interface AgeStageMeta {
  id: AgeStageId;
  title: string;
  ageRange: string;
  subtitle: string;
  strategy: string;
}

export interface AgeExamBullet {
  label: string;
  detail: string;
  signIds?: string[];
}

export interface AgeExamDomain {
  id: string;
  title: string;
  subtitle: string;
  stages: Record<AgeStageId, AgeExamBullet[]>;
}

export const AGE_STAGES: AgeStageMeta[] = [
  {
    id: "neonate",
    title: "新生兒期",
    ageRange: "含早產兒 · 出生至 1 個月",
    subtitle: "重視矯正胎齡（gestational age）與醒睡狀態",
    strategy:
      "依醒睡與餵食前狀態調整，並須考量矯正胎齡（gestational age）；不對稱往往比單一數值更具診斷價值。",
  },
  {
    id: "infant",
    title: "嬰幼兒期",
    ageRange: "1 個月後至 2 歲",
    subtitle: "四階段檢查（Four-stage）與發展動態追蹤",
    strategy:
      "採四階段檢查：從遠距離觀察開始，經抱在照護者腿上檢查，再逐步進行接觸測試，最後至地板觀察自發移動與遊戲。",
  },
  {
    id: "child",
    title: "較大兒童與學齡期",
    ageRange: "2 歲以上至青少年",
    subtitle: "站立步態快速篩檢＋完整定位神經檢查",
    strategy:
      "先進行快速站立與步態篩檢（Tandem、腳尖／腳跟走、轉圈），再依序完成腦神經、肌力分級、皮質感覺與協調測試。",
  },
];

export const AGE_EXAM_DOMAINS: AgeExamDomain[] = [
  {
    id: "posture-tone",
    title: "姿勢與肌張力徵象",
    subtitle: "Posture & Muscle Tone",
    stages: {
      neonate: [
        {
          label: "早產兒低張姿勢",
          detail: "34 週早產兒仰臥常見雙髖外展外旋呈青蛙腿姿勢（Frog-leg posture）。",
          signIds: ["frog-leg-posture"],
        },
        {
          label: "胎齡成熟度評估",
          detail:
            "圍巾徵（足月兒手肘不過中線）、膕窩角（28 週 180° 降至足月 < 90°）、腳跟碰耳朵、方窗徵與上下肢回彈。",
          signIds: [
            "scarf-sign",
            "popliteal-angle",
            "heel-to-ear",
            "square-window-sign",
            "arm-leg-recoil",
          ],
        },
        {
          label: "懸吊與牽引測試",
          detail:
            "牽引反應（38 週起頭可短暫跟隨軀幹，足月僅輕微 Head lag）、垂直懸吊滑脫（Slip-through）、水平懸吊倒逗號姿勢（Inverted comma）。",
          signIds: ["head-lag", "slip-through-sign", "ventral-suspension"],
        },
      ],
      infant: [
        {
          label: "早期痙攣警訊",
          detail:
            "持續握拳／皮質拇指（Persistent fisting / Cortical thumb）、垂直懸吊剪刀腳（Scissoring）、水平懸吊頭頸與下肢過度伸展。",
          signIds: ["cortical-thumb", "scissoring-gait", "ventral-suspension"],
        },
        {
          label: "早期不對稱警訊",
          detail:
            "12 個月前（至遲 18 個月前）出現明確慣用手（如總是跨越中線用同一手抓物）屬異常，可搭配蓋臉試驗篩檢早期偏癱。",
          signIds: ["cloth-on-face"],
        },
        {
          label: "髖關節篩檢",
          detail: "觀察 Galeazzi 徵（股骨不等長）與大腿內側皮紋不對稱。",
          signIds: ["galeazzi-sign", "asymmetric-thigh-folds"],
        },
      ],
      child: [
        {
          label: "痙攣與錐體外僵直",
          detail:
            "被動快速伸展出現痙攣卡頓感（Spastic catch）；錐體外路徑病變可見鉛管狀／齒輪狀僵直。",
          signIds: ["spastic-catch", "parkinsonian-signs"],
        },
        {
          label: "肌強直徵象",
          detail: "輕敲大魚際肌或三角肌誘發敲擊性肌強直（Percussion myotonia）。",
          signIds: ["percussion-myotonia"],
        },
        {
          label: "關節過度活動",
          detail: "以 Beighton score 量化評估全身韌帶鬆弛與良性低張力鑑別。",
          signIds: ["beighton-score"],
        },
      ],
    },
  },
  {
    id: "strength-gait",
    title: "肌力與步態徵象",
    subtitle: "Strength, Fine Motor & Gait",
    stages: {
      neonate: [
        {
          label: "抗重力自發動作與臂神經叢",
          detail:
            "觀察四肢活動對稱性；上臂神經叢（C5–C7）受損呈現典型侍者小費姿勢（Waiter's tip posture）。",
          signIds: ["waiters-tip-posture"],
        },
        {
          label: "呼吸與哭聲線索",
          detail:
            "肋間肌無力可見胸骨凹陷或矛盾呼吸；微弱哭聲或高尖哭聲提示不同神經定位。",
        },
      ],
      infant: [
        {
          label: "地板自發移動與近端肌力",
          detail:
            "於地板觀察爬行、站立與走路；懷疑近端肌無力時觀察是否出現 Gowers 徵（手撐大腿站起）。",
          signIds: ["gowers-sign"],
        },
        {
          label: "精細抓握進程",
          detail:
            "4–5 個月全手抓握 → 7 個月拇指與兩指抓握 → 9–11 個月發展出指尖捏握（Pincer grasp）。",
          signIds: ["pincer-grasp"],
        },
      ],
      child: [
        {
          label: "步態篩檢與異常步態",
          detail:
            "直線串聯行走（Tandem walk）、腳尖／腳跟走、繞圈走（單側小腦病變偏向患側）；辨識畫圈步態、跨閾步態、剪刀步態與共濟失調步態。",
          signIds: [
            "circumduction-gait-veering",
            "steppage-gait",
            "scissoring-gait",
            "cerebellar-signs",
          ],
        },
        {
          label: "正式肌力分級與起身測試",
          detail:
            "0–5 分肌力測試、伏地挺身與 Gowers 徵（3–4 歲應能快速由仰臥直接起身）。",
          signIds: ["gowers-sign", "lmn-signs"],
        },
      ],
    },
  },
  {
    id: "cranial-eye-vestibular",
    title: "腦神經、眼科與前庭",
    subtitle: "Cranial Nerves, Ophthalmology & Vestibular",
    stages: {
      neonate: [
        {
          label: "洋娃娃眼反應（Doll's-eye）",
          detail: "早產兒與足月新生兒皆清楚可見，是新生兒評估水平眼球運動（CN III／VI）的標準方法；生後數週至 2–3 個月隨視覺固視成熟逐漸被抑制。",
          signIds: ["dolls-eye-oculocephalic"],
        },
        {
          label: "對光與炫光反射",
          detail: "31 週後穩定出現對光收縮與炫光反射（Dazzle reflex）。",
          signIds: ["dazzle-blink-threat-reflex"],
        },
        {
          label: "哭泣時臉部對稱鑑別",
          detail:
            "區分顏面神經無力（無法埋住角膜緣）與先天性降口角肌發育不良（不對稱哭泣臉）。",
          signIds: ["asymmetric-crying-facies", "bell-phenomenon"],
        },
      ],
      infant: [
        {
          label: "視覺發展與眨眼反應",
          detail: "2 個月大應能固視與追視（Fix and follow）；5 個月出現視覺威脅眨眼反射。",
          signIds: ["dazzle-blink-threat-reflex"],
        },
        {
          label: "視野、眼位與視覺行為",
          detail:
            "雙重同時刺激測偏盲、交替遮蓋測試觀察再固視、偏視行為（Overlooking）與眼指徵（Oculodigital sign）。",
          signIds: [
            "sensory-extinction-dss",
            "alternate-cover-test",
            "overlooking-behavior",
            "franceschetti-oculodigital-sign",
          ],
        },
        {
          label: "顱內壓與腦幹眼球徵象",
          detail:
            "嬰兒水腦可見落日徵（Setting-sun sign，早產兒多不明顯），並可搭配白瞳症篩檢。",
          signIds: ["setting-sun-sign", "colliers-sign", "leukocoria"],
        },
      ],
      child: [
        {
          label: "視力、瞳孔與眼底",
          detail:
            "4 歲以上可用 E 字表或 Snellen 視力表測視力；眼底鏡評估視乳頭水腫、自發性靜脈搏動消失與瞳孔異常。",
          signIds: [
            "loss-of-svp",
            "afferent-pupillary-defect",
            "argyll-robertson-pupil",
          ],
        },
        {
          label: "眼球運動與前庭測試",
          detail:
            "Bielschowsky 歪頭試驗（CN IV 麻痺）、斜偏視（Skew deviation）、Dix–Hallpike 誘發試驗與冷熱試驗（COWS）。",
          signIds: [
            "bielschowsky-test",
            "skew-deviation",
            "dix-hallpike-maneuver",
            "caloric-testing-cows",
          ],
        },
      ],
    },
  },
  {
    id: "reflexes-pathologic",
    title: "反射與病理徵象",
    subtitle: "Reflexes & Pathologic Signs",
    stages: {
      neonate: [
        {
          label: "原始反射評估",
          detail:
            "以 Moro、吸吮與尋乳、ATNR、交叉伸張、恥骨上伸張、足跟與羅索里莫反射評估腦幹與脊髓完整性。",
          signIds: [
            "moro-reflex",
            "rooting-sucking",
            "atnr-reflex",
            "crossed-extensor-reflex",
            "suprapubic-extensor-reflex",
            "heel-reflex",
            "rossolimo-reflex",
          ],
        },
        {
          label: "深部肌腱反射與生理界線",
          detail:
            "33 週後 DTR 多可穩定誘發；新生兒期數下踝陣攣與伸展性足底反應可為正常，但兩側不對稱皆屬異常。",
          signIds: ["ankle-clonus", "babinski-sign"],
        },
      ],
      infant: [
        {
          label: "病理反射年齡界線",
          detail:
            "伸展性足底反應（Babinski）持續超過 12 個月或單側出現、踝陣攣超過 2 個月仍存，提示上運動神經元病變。",
          signIds: ["babinski-sign", "ankle-clonus", "umn-pyramidal-signs"],
        },
        {
          label: "姿勢與保護反應",
          detail:
            "降落傘反應（Parachute）約 8 個月成熟（>9 個月可測推小車測試），並搭配支撐保護反應（Buttress）評估偏癱。",
          signIds: ["parachute-reflex", "buttress-response"],
        },
      ],
      child: [
        {
          label: "錐體徑與淺層反射",
          detail:
            "Babinski、Chaddock、Oppenheim、Hoffmann 徵，以及腹壁反射或提睪反射單側消失。",
          signIds: [
            "babinski-sign",
            "chaddock-sign",
            "oppenheim-sign",
            "hoffmann-sign",
            "abdominal-reflexes",
            "cremasteric-reflex",
          ],
        },
        {
          label: "強化法與腦膜刺激徵",
          detail:
            "反射微弱時使用 Jendrassik 強化法；腦膜炎評估 Kernig 與 Brudzinski 徵（6–12 個月以下嬰兒多不明顯）。",
          signIds: ["jendrassik-maneuver", "kernig-brudzinski"],
        },
      ],
    },
  },
  {
    id: "sensory-coordination",
    title: "感覺與協調／軟性徵象",
    subtitle: "Sensory, Coordination & Soft Signs",
    stages: {
      neonate: [
        {
          label: "震顫與抽搐鑑別",
          detail:
            "Jitteriness（震顫）由刺激誘發、無眼動異常且被動屈曲可抑制，須與新生兒抽搐（Neonatal seizures）區分。",
          signIds: ["neonatal-jitteriness", "neonatal-seizures"],
        },
        {
          label: "新生兒感覺評估",
          detail: "主要以輕觸、音叉震動或最後的痛覺刺激觀察退縮反應與臉部表情變化。",
        },
      ],
      infant: [
        {
          label: "小腦功能與姿勢穩定",
          detail:
            "主要透過坐、站、走或伸手抓玩具，觀察是否有辨距不良（Dysmetria）、意向性震顫或軀幹擺動（Titubation）。",
          signIds: ["cerebellar-signs"],
        },
      ],
      child: [
        {
          label: "協調與平衡測試",
          detail:
            "Romberg 徵（閉眼站立搖晃）、指鼻測試（3 歲以上可閉眼完成）、跟膝脛測試（4 歲以上較能執行）與後拉測試。",
          signIds: [
            "romberg-sign",
            "cerebellar-signs",
            "pull-test-retropulsion",
          ],
        },
        {
          label: "皮質感覺測試",
          detail:
            "實體覺喪失（Astereognosis）、兩點辨別覺、皮膚書寫覺障礙（Dysgraphesthesia，8 歲以上應能辨識單個數字）與雙重同時刺激消退。",
          signIds: [
            "astereognosis",
            "two-point-discrimination",
            "dysgraphesthesia",
            "sensory-extinction-dss",
          ],
        },
        {
          label: "軟性神經徵兆（Soft Signs）",
          detail:
            "踮腳尖走、鏡像動作（Synkinesia）、快速輪替運動障礙（Dysdiadochokinesis）與動作不持久。",
          signIds: ["soft-neurologic-signs", "milkmaids-grip"],
        },
      ],
    },
  },
];
