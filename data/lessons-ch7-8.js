// Auto-verified Victorian Curriculum V2.0 Year 10 & 10A lessons (LESSONS_CH7_8)
export const LESSONS_CH7_8 = [
  {
    "id": "trig-bearings-3d",
    "chapterId": "ch7-trig",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10ASP05",
    "durationMin": 16,
    "titleEn": "Bearings, Angles of Elevation & 3D Trigonometry",
    "titleZh": "方位角、仰角俯角与三维直角三角学",
    "objectiveEn": "Convert between true and compass bearings, model elevation/depression problems, and extract 2D right-angled triangles from 3D shapes.",
    "objectiveZh": "熟练互化真方位角与罗盘方位角，建立仰俯角模型，并从三维立体中拆解直角三角形求解。",
    "summaryEn": "True bearings are always measured clockwise from North as three digits (000°T to 360°T), while angles of elevation and depression are always measured from the horizontal. For 3D shapes such as prisms or pyramids, the key strategy is slicing the problem into two linked 2D right-angled triangles — usually one flat on the base and one standing vertically.",
    "summaryZh": "真方位角（True Bearing）永远从正北顺时针量且写足三位数（如 040°T），仰角和俯角永远相对水平线度量、绝不能量到竖直线上。面对长方体或棱锥等三维题，核心秘诀是“降维拆图”：先在底面用勾股定理求对角线，再竖起一个直角三角形求空间角或高。",
    "keyFormulas": [
      {
        "labelEn": "SOH CAH TOA (Right-Angled Trig)",
        "labelZh": "直角三角形三角比",
        "formula": "sin θ = Opp / Hyp,   cos θ = Adj / Hyp,   tan θ = Opp / Adj"
      },
      {
        "labelEn": "Back Bearing (Reverse Direction)",
        "labelZh": "反方位角（B 看 A）",
        "formula": "Back bearing = θ + 180° (if θ < 180°)  or  θ − 180° (if θ ≥ 180°)"
      },
      {
        "labelEn": "Elevation–Depression Equality",
        "labelZh": "仰角与俯角内错角相等",
        "formula": "Angle of depression from A to B = Angle of elevation from B to A"
      },
      {
        "labelEn": "3D Cuboid Space Diagonal",
        "labelZh": "长方体空间对角线",
        "formula": "d_base = √(l² + w²),   d_space = √(l² + w² + h²),   tan θ = h / d_base"
      }
    ],
    "workedExample": {
      "promptEn": "A hiker walks 6 km on a true bearing of 040°T from camp O to point A, then turns and walks 8 km on a true bearing of 130°T to point B. Find the straight-line distance OB and the true bearing of B from O (nearest degree).",
      "promptZh": "一名徒步者从营地 O 出发，沿真方位角 040°T 行走 6 km 到达 A 点，随后转向 130°T 行走 8 km 到达 B 点。求 O 到 B 的直线距离以及 B 相对 O 的真方位角（精确到整数度）。",
      "steps": [
        {
          "en": "Draw North arrows at both O and A. Since O → A is 040°T, the back bearing A → O is 040° + 180° = 220°T.",
          "zh": "在 O 和 A 两点都画正北箭头。O 到 A 是 040°T，所以 A 回看 O 的反方位角是 040° + 180° = 220°T。"
        },
        {
          "en": "Find the interior angle at A: ∠OAB = 220° − 130° = 90°, so △OAB is right-angled at A.",
          "zh": "计算 A 点夹角：∠OAB = 220° − 130° = 90°，因此 △OAB 是以 A 为直角的直角三角形！"
        },
        {
          "en": "Use Pythagoras for the hypotenuse OB: OB = √(6² + 8²) = √(36 + 64) = 10 km.",
          "zh": "用勾股定理求斜边：OB = √(6² + 8²) = √100 = 10 km。"
        },
        {
          "en": "Find ∠AOB: tan(∠AOB) = 8 / 6 = 4/3, so ∠AOB = tan⁻¹(4/3) ≈ 53°. Adding clockwise from OA (040°T) gives 040° + 53° = 093°T.",
          "zh": "求夹角 ∠AOB：tan(∠AOB) = 8/6 = 4/3，得 ∠AOB ≈ 53°。从 OA（040°T）顺时针再转 53°，得真方位角 093°T。"
        }
      ],
      "answer": "OB = 10 km; true bearing of B from O ≈ 093°T"
    },
    "diagram": {
      "type": "bearings-3d",
      "captionEn": "True bearing clockwise from North (left) and slicing a 3D prism into base and vertical right triangles (right).",
      "captionZh": "左：以正北顺时针度量的真方位角与反方位角；右：长方体底面与竖直剖面双直角三角形拆解。"
    },
    "videos": [
      {
        "title": "GCSE Maths - What are Bearings? (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=pm8i-thxvCo",
        "duration": "5:28",
        "viewsLabel": "1.3M 播放",
        "focusZh": "134 万播放高清动画：真方位角（True Bearings）从正北顺时针三位数的画图法则"
      },
      {
        "title": "Angle of Elevation and Depression Word Problems Trigonometry, Finding Sides, Angles, Right Triangles",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=uyKvSe6Ltgs",
        "duration": "10:33",
        "viewsLabel": "1.7M 播放",
        "focusZh": "仰角与俯角（Elevation & Depression）高频应用题拆解"
      },
      {
        "title": "3D Trigonometry and Pythagoras - GCSE Higher Maths",
        "author": "1st Class Maths",
        "url": "https://www.youtube.com/watch?v=99CL-tNyNR0",
        "duration": "16:43",
        "viewsLabel": "355K 播放",
        "focusZh": "专门突破 3D 立体三角学：如何从长方体/金字塔中抽出两个直角三角形"
      }
    ],
    "interactiveLab": {
      "title": "True Bearings Dynamic Illustrator",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/nXNFgdvf",
      "noteZh": "拖动目标点实时观察正北箭头、三位数真方位角与反方位角（相差 180°）的联动变化。"
    },
    "glossary": [
      {
        "term": "True bearing",
        "zh": "真方位角",
        "note": "Angle measured clockwise from North, always written with three digits (e.g. 045°T)."
      },
      {
        "term": "Compass bearing",
        "zh": "罗盘方位角",
        "note": "Angle ≤ 90° measured from North or South towards East or West (e.g. N30°E, S35°W)."
      },
      {
        "term": "Angle of depression",
        "zh": "俯角",
        "note": "Angle measured downwards from the horizontal line of sight — never from the vertical wall."
      },
      {
        "term": "Projection onto a plane",
        "zh": "线段在平面上的投影",
        "note": "The shadow of a 3D diagonal on the horizontal base; used to define its angle of elevation."
      }
    ],
    "questions": [
      {
        "id": "trig-bearings-3d-q1",
        "promptEn": "Convert the compass bearing S35°W into a three-figure true bearing.",
        "promptZh": "将罗盘方位角 S35°W 转换为三位数真方位角。",
        "options": [
          "145°T",
          "215°T",
          "235°T",
          "325°T"
        ],
        "answerIndex": 1,
        "hintEn": "South is 180°T. Moving 35° towards West goes further clockwise.",
        "hintZh": "正南是 180°T，从正南偏向正西是顺时针增加角度。",
        "explanationEn": "South lies at 180°T. Turning 35° clockwise towards West gives 180° + 35° = 215°T.",
        "explanationZh": "正南对应 180°T，向西转 35° 沿顺时针方向累加：180° + 35° = 215°T（注意 145°T 是 S35°E，别把东西搞反）。"
      },
      {
        "id": "trig-bearings-3d-q2",
        "promptEn": "The true bearing of lighthouse L from port P is 068°T. What is the true bearing of port P from lighthouse L?",
        "promptZh": "从港口 P 看灯塔 L 的真方位角是 068°T，那么从灯塔 L 看港口 P 的真方位角是多少？",
        "options": [
          "112°T",
          "248°T",
          "292°T",
          "338°T"
        ],
        "answerIndex": 1,
        "hintEn": "A back bearing differs from the forward bearing by exactly 180°.",
        "hintZh": "审题抓关键词 \"from L\"：反方位角与原方位角相差 180°。",
        "explanationEn": "Since 068° < 180°, add 180° to obtain the back bearing: 068° + 180° = 248°T.",
        "explanationZh": "因为 068° 小于 180°，直接加 180° 得反方位角：068° + 180° = 248°T。"
      },
      {
        "id": "trig-bearings-3d-q3",
        "promptEn": "From the top of a 45 m vertical cliff, the angle of depression to a kayak on the sea is 30°. What is the exact horizontal distance from the kayak to the base of the cliff?",
        "promptZh": "从高 45 m 的垂直悬崖顶看海面一艘皮划艇，俯角为 30°。求皮划艇到崖底的精确水平距离。",
        "options": [
          "15√3 m",
          "45 m",
          "45√3 m",
          "90 m"
        ],
        "answerIndex": 2,
        "hintEn": "By alternate angles, the angle of elevation from the kayak is also 30°. Use tan(30°) = 1/√3.",
        "hintZh": "利用平行线内错角，皮划艇看崖顶的仰角也是 30°，再用 tan(30°) = 对边 / 邻边。",
        "explanationEn": "In the right triangle, tan(30°) = 45 / d, so d = 45 / (1/√3) = 45√3 m.",
        "explanationZh": "俯角 = 仰角 = 30°。由 tan(30°) = 45 / d = 1/√3，解得 d = 45√3 m（常见错题是把 30° 画在崖顶竖直边旁，误算成 15√3 m）。"
      },
      {
        "id": "trig-bearings-3d-q4",
        "promptEn": "A rectangular prism has base length 8 cm, base width 6 cm, and vertical height 10 cm. What is the angle of elevation θ of its space diagonal from the horizontal base?",
        "promptZh": "一个长方体底面长 8 cm、宽 6 cm，高 10 cm。求体对角线与水平底面所成的仰角 θ。",
        "options": [
          "30°",
          "45°",
          "51.3°",
          "60°"
        ],
        "answerIndex": 1,
        "hintEn": "First find the base diagonal using 6 and 8, then use tan(θ) = height / base diagonal.",
        "hintZh": "分两步拆图：先求底面矩形对角线，再用竖直高除以底面对角线求 tan(θ)。",
        "explanationEn": "Base diagonal = √(8² + 6²) = 10 cm. In the vertical right triangle, tan(θ) = 10 / 10 = 1, so θ = 45°.",
        "explanationZh": "底面对角线 = √(8² + 6²) = 10 cm；竖直直角三角形中高也是 10 cm，故 tan(θ) = 10/10 = 1，得 θ = 45°。"
      }
    ]
  },
  {
    "id": "trig-sine-cosine",
    "chapterId": "ch7-trig",
    "level": "10A",
    "vcaaCode": "VC2M10ASP02",
    "durationMin": 18,
    "titleEn": "Sine Rule, Ambiguous Case, Cosine Rule & Area",
    "titleZh": "正弦定理、SSA 模糊情形、余弦定理与三角形面积",
    "objectiveEn": "Solve non-right-angled triangles using the Sine Rule, Cosine Rule, and area formula, and detect the SSA ambiguous case.",
    "objectiveZh": "运用正弦定理、余弦定理及面积公式解任意三角形，并准确识别 SSA 两解（模糊情形）。",
    "summaryEn": "When a triangle has no right angle, the Sine Rule links opposite side–angle pairs (best for AAS, ASA, or SSA), whereas the Cosine Rule handles SAS (two sides and the included angle) and SSS (all three sides). Whenever you use the Sine Rule to find an unknown angle from SSA data, always test the obtuse supplement 180° − θ because sin(180° − θ) = sin(θ).",
    "summaryZh": "遇到非直角三角形，先看已知条件选武器：已知“一对对边对角”用正弦定理，已知“两边夹一角（SAS）或三边（SSS）”用余弦定理。Year 10A 和 VCE 最大坑点是正弦定理求角（SSA）：计算器只会给锐角 θ，必须检查钝角 180° − θ 与已知角之和是否小于 180°，否则直接漏解！",
    "keyFormulas": [
      {
        "labelEn": "Sine Rule (Finding Sides or Angles)",
        "labelZh": "正弦定理",
        "formula": "a / sin A = b / sin B = c / sin C"
      },
      {
        "labelEn": "Cosine Rule (Finding a Side — SAS)",
        "labelZh": "余弦定理（求边）",
        "formula": "c² = a² + b² − 2ab cos C"
      },
      {
        "labelEn": "Cosine Rule (Finding an Angle — SSS)",
        "labelZh": "余弦定理（求角）",
        "formula": "cos C = (a² + b² − c²) / (2ab)"
      },
      {
        "labelEn": "Area of Any Triangle (SAS)",
        "labelZh": "任意三角形面积公式",
        "formula": "Area = (1/2)ab sin C"
      }
    ],
    "workedExample": {
      "promptEn": "In △ABC, a = 10 cm, b = 14 cm, and ∠A = 30°. Show that two distinct triangles are possible and find both possible sizes of ∠B (to 1 decimal place).",
      "promptZh": "在 △ABC 中，a = 10 cm，b = 14 cm，∠A = 30°。证明存在两个不同三角形，并求 ∠B 的两个可能值（保留 1 位小数）。",
      "steps": [
        {
          "en": "Apply the Sine Rule with the unknown angle in the numerator: sin B / 14 = sin 30° / 10.",
          "zh": "套用正弦定理（把未知角放分子更省事）：sin B / 14 = sin 30° / 10。"
        },
        {
          "en": "Solve for sin B: sin B = (14 × 0.5) / 10 = 0.7.",
          "zh": "算得 sin B = (14 × 0.5) / 10 = 0.7。"
        },
        {
          "en": "Find both angles in (0°, 180°) with sine 0.7: acute B₁ = sin⁻¹(0.7) ≈ 44.4°, and obtuse B₂ = 180° − 44.4° = 135.6°.",
          "zh": "因为 sin(180° − θ) = sin θ，得到锐角 B₁ ≈ 44.4° 和钝角 B₂ = 180° − 44.4° = 135.6°。"
        },
        {
          "en": "Verify angle sum for the obtuse case: ∠A + B₂ = 30° + 135.6° = 165.6° < 180° (leaving ∠C₂ = 14.4° > 0°), so both triangles are valid.",
          "zh": "检验钝角解是否合法：30° + 135.6° = 165.6° < 180°（剩角 C₂ = 14.4° > 0°），因此两解全部成立！"
        }
      ],
      "answer": "∠B ≈ 44.4° or ∠B ≈ 135.6° (two valid triangles)"
    },
    "diagram": {
      "type": "sine-cosine-tri",
      "captionEn": "Standard vertex–side labelling (a opposite A) and the SSA swinging-arc ambiguous case creating two valid triangles.",
      "captionZh": "标准“角对边”标注与 SSA 摆动圆弧：当 h < a < b 时，边 a 扫出两个交点形成锐角、钝角双解。"
    },
    "videos": [
      {
        "title": "The Sine Rule - GCSE Higher Maths",
        "author": "1st Class Maths",
        "url": "https://www.youtube.com/watch?v=7xeLeDulY60",
        "duration": "13:46",
        "viewsLabel": "587K 播放",
        "focusZh": "清晰板书讲清正弦定理（Sine Rule）求边与求角，贴合澳/英教材记号"
      },
      {
        "title": "Ambiguous Case Law of Sines",
        "author": "Mario's Math Tutoring",
        "url": "https://www.youtube.com/watch?v=S1oDtGHC2iA",
        "duration": "5:12",
        "viewsLabel": "304K 播放",
        "focusZh": "5 分钟精准击破正弦定理「两解模糊情况」（Ambiguous Case: θ 与 180° - θ）"
      },
      {
        "title": "Law of Cosines, Finding Angles & Sides, SSS & SAS Triangles - Trigonometry",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=9CGY0s-uCUE",
        "duration": "10:18",
        "viewsLabel": "1.9M 播放",
        "focusZh": "余弦定理（Cosine Rule）SAS 求边与 SSS 求角完整例题演练"
      }
    ],
    "interactiveLab": {
      "title": "Ambiguous Case SSA Triangle Illustrator",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/hjrdtes4",
      "noteZh": "拉动对边长度滑块，亲眼看圆弧如何与底边相离（0解）、相切（1解）或交于两点（2解）。"
    },
    "glossary": [
      {
        "term": "Included angle",
        "zh": "夹角",
        "note": "The angle sandwiched directly between two known sides (required for SAS Cosine Rule and Area)."
      },
      {
        "term": "Ambiguous case (SSA)",
        "zh": "模糊情形（边边角两解）",
        "note": "When two sides and a non-included acute angle allow both an acute and an obtuse triangle."
      },
      {
        "term": "Supplementary angles",
        "zh": "互补角",
        "note": "Two angles summing to 180°; they share the exact same sine value."
      },
      {
        "term": "Obtuse angle",
        "zh": "钝角",
        "note": "An angle between 90° and 180°; its cosine is negative, which the Cosine Rule detects automatically."
      }
    ],
    "questions": [
      {
        "id": "trig-sine-cosine-q1",
        "promptEn": "In △ABC, ∠A = 30°, ∠B = 45°, and a = 8 cm. Find the exact length of side b.",
        "promptZh": "在 △ABC 中，∠A = 30°，∠B = 45°，a = 8 cm。求边 b 的精确长度。",
        "options": [
          "4√2 cm",
          "8√2 cm",
          "8√3 cm",
          "16 cm"
        ],
        "answerIndex": 1,
        "hintEn": "Use b / sin 45° = a / sin 30° with sin 30° = 1/2 and sin 45° = √2/2.",
        "hintZh": "套用正弦定理 b / sin 45° = 8 / sin 30°，代入特殊角精确值。",
        "explanationEn": "b / (√2/2) = 8 / (1/2) = 16, so b = 16 × (√2/2) = 8√2 cm.",
        "explanationZh": "由 b / (√2/2) = 8 / (1/2) = 16，解得 b = 16 × √2/2 = 8√2 cm。"
      },
      {
        "id": "trig-sine-cosine-q2",
        "promptEn": "In △PQR, p = 5 cm, q = 8 cm, and the included angle ∠R = 60°. Find the exact length of side r.",
        "promptZh": "在 △PQR 中，p = 5 cm，q = 8 cm，夹角 ∠R = 60°。求边 r 的精确长度。",
        "options": [
          "6 cm",
          "7 cm",
          "√89 cm",
          "√129 cm"
        ],
        "answerIndex": 1,
        "hintEn": "SAS calls for the Cosine Rule: r² = p² + q² − 2pq cos R, with cos 60° = 1/2.",
        "hintZh": "两边夹一角用余弦定理：r² = 5² + 8² − 2×5×8×cos 60°。",
        "explanationEn": "r² = 25 + 64 − 2(5)(8)(1/2) = 89 − 40 = 49, so r = √49 = 7 cm.",
        "explanationZh": "r² = 25 + 64 − 80×0.5 = 49，开方得 r = 7 cm（经典的 5-7-8 含 60° 整数三角形！）。"
      },
      {
        "id": "trig-sine-cosine-q3",
        "promptEn": "A triangle has side lengths 3 cm, 5 cm, and 7 cm. What is the exact size of its largest angle?",
        "promptZh": "一个三角形的三边长分别为 3 cm、5 cm 和 7 cm，求它最大角的精确度数。",
        "options": [
          "60°",
          "90°",
          "120°",
          "150°"
        ],
        "answerIndex": 2,
        "hintEn": "The largest angle sits opposite the longest side (7 cm). Use cos C = (3² + 5² − 7²) / (2 × 3 × 5).",
        "hintZh": "大边对大角，最大角对准边长 7，用 SSS 余弦定理求 cos C。",
        "explanationEn": "cos C = (9 + 25 − 49) / 30 = −15 / 30 = −1/2. A negative cosine means an obtuse angle: C = 120°.",
        "explanationZh": "cos C = (9 + 25 − 49)/30 = −15/30 = −1/2。余弦为负代表钝角，故 C = 120°（3-5-7 含 120° 也是高频特例）。"
      },
      {
        "id": "trig-sine-cosine-q4",
        "promptEn": "In △XYZ, x = 10 cm, y = 12 cm, and ∠Z = 150°. What is the exact area of △XYZ?",
        "promptZh": "在 △XYZ 中，x = 10 cm，y = 12 cm，∠Z = 150°。求 △XYZ 的精确面积。",
        "options": [
          "30 cm²",
          "30√3 cm²",
          "60 cm²",
          "60√3 cm²"
        ],
        "answerIndex": 0,
        "hintEn": "Use Area = (1/2)xy sin Z and recall that sin 150° = sin 30° = 1/2.",
        "hintZh": "代入面积公式 (1/2)xy sin Z，注意 sin 150° = sin 30° = 1/2。",
        "explanationEn": "Area = (1/2)(10)(12) sin 150° = 60 × (1/2) = 30 cm².",
        "explanationZh": "Area = (1/2) × 10 × 12 × sin 150° = 60 × 1/2 = 30 cm²（记得别漏乘前面的 1/2）。"
      }
    ]
  },
  {
    "id": "trig-unit-circle",
    "chapterId": "ch7-trig",
    "level": "10A",
    "vcaaCode": "VC2M10ASP03",
    "durationMin": 18,
    "titleEn": "The Unit Circle, Radians & Exact Values",
    "titleZh": "单位圆、弧度制与三角函数精确值",
    "objectiveEn": "Convert between degrees and radians, define cos θ and sin θ as unit-circle coordinates, and evaluate exact values across all four quadrants.",
    "objectiveZh": "掌握角度与弧度互化，理解单位圆坐标定义，并结合 CAST 法则秒算四象限精确值。",
    "summaryEn": "On the unit circle x² + y² = 1, any angle θ measured anticlockwise from the positive x-axis lands at P(cos θ, sin θ), extending trigonometry beyond 90° to all real angles. Radians measure angle by arc length (π rad = 180°) and are the native language of VCE Mathematical Methods, while the CAST rule and reference angles give exact values without a calculator.",
    "summaryZh": "在半径为 1 的单位圆上，从 x 轴正半轴逆时针转过 θ 落下的点坐标直接就是 (cos θ, sin θ)，这让三角函数突破了直角三角形的 90° 限制。VCE Methods 全程默认用弧度（π rad = 180°）；求任意象限精确值只需三步：定象限 → 找与 x 轴的参考角 → 按 CAST 口诀配正负号。",
    "keyFormulas": [
      {
        "labelEn": "Unit Circle Coordinates & Tangent",
        "labelZh": "单位圆坐标定义",
        "formula": "P(θ) = (cos θ, sin θ),   tan θ = sin θ / cos θ   (cos θ ≠ 0)"
      },
      {
        "labelEn": "Pythagorean Identity",
        "labelZh": "三角平方恒等式",
        "formula": "sin² θ + cos² θ = 1"
      },
      {
        "labelEn": "Degrees ↔ Radians Conversion",
        "labelZh": "角度与弧度互化",
        "formula": "rad = deg × (π / 180°),   deg = rad × (180° / π),   π rad = 180°"
      },
      {
        "labelEn": "Key Exact Values (First Quadrant)",
        "labelZh": "第一象限核心特殊角",
        "formula": "sin(π/6) = 1/2,  sin(π/4) = √2/2,  sin(π/3) = √3/2"
      }
    ],
    "workedExample": {
      "promptEn": "Convert 240° to exact radians, then find the exact values of sin(4π/3), cos(4π/3), and tan(4π/3) using the unit circle.",
      "promptZh": "将 240° 化为精确弧度，并用单位圆与 CAST 法则求 sin(4π/3)、cos(4π/3) 与 tan(4π/3) 的精确值。",
      "steps": [
        {
          "en": "Convert to radians: 240° × (π / 180°) = 4π/3 rad.",
          "zh": "化弧度：240° × (π / 180°) = 4π/3 弧度。"
        },
        {
          "en": "Locate the quadrant: since π < 4π/3 < 3π/2, the angle lies in Quadrant 3 where x < 0 and y < 0 (only tan is positive — T in CAST).",
          "zh": "定象限：π < 4π/3 < 3π/2，落在第三象限（x、y 皆负，由 CAST 知只有 tan 为正）。"
        },
        {
          "en": "Find the acute reference angle to the x-axis: 4π/3 − π = π/3 (60°).",
          "zh": "求与 x 轴的锐角参考角：4π/3 − π = π/3（即 60°）。"
        },
        {
          "en": "Attach Quadrant 3 signs to the π/3 exact values: sin(4π/3) = −√3/2, cos(4π/3) = −1/2, and tan(4π/3) = (−√3/2) ÷ (−1/2) = √3.",
          "zh": "套入 π/3 的精确值并配第三象限符号：sin(4π/3) = −√3/2，cos(4π/3) = −1/2，tan(4π/3) = √3。"
        }
      ],
      "answer": "240° = 4π/3 rad;  sin(4π/3) = −√3/2,  cos(4π/3) = −1/2,  tan(4π/3) = √3"
    },
    "diagram": {
      "type": "unit-circle",
      "captionEn": "Unit circle showing P(cos θ, sin θ), CAST quadrant signs, and exact-value symmetry around the x-axis.",
      "captionZh": "单位圆上的点 P(cos θ, sin θ)、四象限 CAST 符号法则与对称参考角。"
    },
    "videos": [
      {
        "title": "The Unit Circle, Basic Introduction, Trigonometry",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=57VrEiEPD1I",
        "duration": "12:49",
        "viewsLabel": "579K 播放",
        "focusZh": "从零建立单位圆（Unit Circle）与 (cos θ, sin θ) 坐标定义的清晰体系"
      },
      {
        "title": "Radians and Degrees (NancyPi)",
        "author": "NancyPi",
        "url": "https://www.youtube.com/watch?v=l6hSY2Pcch0",
        "duration": "14:05",
        "viewsLabel": "308K 播放",
        "focusZh": "NancyPi 温柔讲透弧度制（Radians）的几何含义与角度/弧度互换"
      },
      {
        "title": "Trig Visualized: One Diagram to Rule them All (six trig functions in one diagram)",
        "author": "Mathematical Visual Proofs",
        "url": "https://www.youtube.com/watch?v=dUkCgTOOpQ0",
        "duration": "4:15",
        "viewsLabel": "1M 播放",
        "focusZh": "100 万播放顶级几何动画：一张图看懂所有三角函数在单位圆上的位置"
      }
    ],
    "interactiveLab": {
      "title": "Interactive Unit Circle Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/KkxPdm2y",
      "noteZh": "逆时针拖动圆上动点，同步观察角度、弧度与 (cos θ, sin θ) 符号在四个象限的切换。"
    },
    "glossary": [
      {
        "term": "Radian",
        "zh": "弧度",
        "note": "The angle subtended at the centre of a circle by an arc equal in length to the radius (1 rad ≈ 57.3°)."
      },
      {
        "term": "Reference angle",
        "zh": "参考角",
        "note": "The acute angle formed between the terminal ray and the horizontal x-axis (never the y-axis!)."
      },
      {
        "term": "CAST rule",
        "zh": "CAST 符号法则",
        "note": "Quadrant mnemonic from Q4 anticlockwise: C (Q4 cos+), A (Q1 all+), S (Q2 sin+), T (Q3 tan+)."
      },
      {
        "term": "Exact value",
        "zh": "精确值",
        "note": "An unrounded value written using fractions and surds (like −√3/2), required on VCE Tech-Free exams."
      }
    ],
    "questions": [
      {
        "id": "trig-unit-circle-q1",
        "promptEn": "Convert 5π/6 radians into degrees.",
        "promptZh": "将 5π/6 弧度转换为角度。",
        "options": [
          "120°",
          "135°",
          "150°",
          "210°"
        ],
        "answerIndex": 2,
        "hintEn": "Replace π with 180° (or multiply by 180°/π).",
        "hintZh": "直接把 π 替换成 180° 计算即可。",
        "explanationEn": "(5π/6) × (180°/π) = 5 × 30° = 150°.",
        "explanationZh": "(5π/6) × (180°/π) = 5 × 30° = 150°（记住 π/6 = 30° 就能一秒口算）。"
      },
      {
        "id": "trig-unit-circle-q2",
        "promptEn": "What is the exact value of cos(3π/4)?",
        "promptZh": "求 cos(3π/4) 的精确值。",
        "options": [
          "−√2/2",
          "√2/2",
          "−1/2",
          "−√3/2"
        ],
        "answerIndex": 0,
        "hintEn": "3π/4 = 135° lies in Quadrant 2, where x = cos θ is negative, with reference angle π/4.",
        "hintZh": "3π/4 = 135° 在第二象限，横坐标 cos 为负，参考角是 π/4。",
        "explanationEn": "In Quadrant 2 cosine is negative and the reference angle is π − 3π/4 = π/4, so cos(3π/4) = −cos(π/4) = −√2/2.",
        "explanationZh": "3π/4 位于第二象限（仅 sin 为正），参考角 π/4，因此 cos(3π/4) = −cos(π/4) = −√2/2。"
      },
      {
        "id": "trig-unit-circle-q3",
        "promptEn": "What is the exact value of tan(330°)?",
        "promptZh": "求 tan(330°) 的精确值。",
        "options": [
          "√3/3",
          "−√3/3",
          "−√3",
          "−1/2"
        ],
        "answerIndex": 1,
        "hintEn": "330° is in Quadrant 4 (reference angle 360° − 330° = 30°), where only cosine is positive.",
        "hintZh": "330° 在第四象限，与 x 轴参考角是 30°，第四象限 tan 为负。",
        "explanationEn": "tan(330°) = −tan(30°) = −1/√3 = −√3/3.",
        "explanationZh": "第四象限 tan 为负，参考角 30°，所以 tan(330°) = −tan(30°) = −1/√3 = −√3/3（记得分母有理化）。"
      },
      {
        "id": "trig-unit-circle-q4",
        "promptEn": "Given sin(θ) = 3/5 and π/2 < θ < π, find the exact value of cos(θ).",
        "promptZh": "已知 sin(θ) = 3/5 且 π/2 < θ < π，求 cos(θ) 的精确值。",
        "options": [
          "4/5",
          "−4/5",
          "−3/4",
          "−2/5"
        ],
        "answerIndex": 1,
        "hintEn": "Use sin²θ + cos²θ = 1, then choose the sign for Quadrant 2 (π/2 < θ < π).",
        "hintZh": "先用 sin²θ + cos²θ = 1 算出数值，再按第二象限决定正负号。",
        "explanationEn": "cos²θ = 1 − (3/5)² = 16/25, so cos θ = ±4/5. Since π/2 < θ < π is Quadrant 2, cos θ < 0, giving cos θ = −4/5.",
        "explanationZh": "cos²θ = 1 − 9/25 = 16/25，开方得 ±4/5。因为 π/2 < θ < π 在第二象限，横坐标为负，必须取 −4/5（漏掉负号是最常见扣分点！）。"
      }
    ]
  },
  {
    "id": "trig-graphs-eq",
    "chapterId": "ch7-trig",
    "level": "10A",
    "vcaaCode": "VC2M10ASP04",
    "durationMin": 19,
    "titleEn": "Trigonometric Graphs & Solving Trig Equations",
    "titleZh": "三角函数图像变换与三角方程求解",
    "objectiveEn": "Sketch transformed sine and cosine waves using amplitude, period, and equilibrium line, and solve trig equations over a restricted domain.",
    "objectiveZh": "利用振幅、周期与中轴线绘制变换后的正余弦图像，并在限定定义域内无遗漏地解三角方程。",
    "summaryEn": "For y = a sin(nx) + c or y = a cos(nx) + c, the amplitude is always positive (|a|), the period shrinks to 2π / |n|, and y = c is the horizontal equilibrium line giving range [c − |a|, c + |a|]. When solving equations like sin(nx) = k on [0, 2π], always scale the domain first (0 ≤ nx ≤ 2nπ) before listing every quadrant solution so you never drop extra cycles.",
    "summaryZh": "画 y = a sin(nx) + c 图像有四大抓手：振幅永远取正值 |a|（若 a < 0 表示沿 x 轴翻转），周期 T = 2π / |n|，中轴线 y = c，值域 [c − |a|, c + |a|]。解像 sin(nx) = k 这类方程时，黄金法则是“先放缩定义域再找解”：先算 nx 的完整范围，转够圈数找出所有解，最后一步再除以 n，绝不漏根！",
    "keyFormulas": [
      {
        "labelEn": "Amplitude & Period (Sine / Cosine)",
        "labelZh": "正余弦振幅与周期",
        "formula": "y = a sin(nx) + c:   Amplitude = |a|,   Period = 2π / |n|"
      },
      {
        "labelEn": "Range & Equilibrium Line",
        "labelZh": "值域与中轴线",
        "formula": "Equilibrium: y = c,   Range: [c − |a|, c + |a|]"
      },
      {
        "labelEn": "Tangent Period & Asymptotes",
        "labelZh": "正切函数周期与渐近线",
        "formula": "y = a tan(nx):   Period = π / |n|,   asymptotes where cos(nx) = 0"
      },
      {
        "labelEn": "Domain Scaling Rule for Equations",
        "labelZh": "三角方程定义域放缩法则",
        "formula": "0 ≤ x ≤ 2π  ⇒  0 ≤ nx ≤ 2nπ   (list all solutions for nx, then divide by n)"
      }
    ],
    "workedExample": {
      "promptEn": "State the amplitude and period of y = 2 sin(2x) + 1, then solve 2 sin(2x) + 1 = 0 for x ∈ [0, 2π].",
      "promptZh": "写出 y = 2 sin(2x) + 1 的振幅与周期，并在 x ∈ [0, 2π] 上解方程 2 sin(2x) + 1 = 0。",
      "steps": [
        {
          "en": "Read graph features: Amplitude = |2| = 2, Period = 2π / 2 = π, and equilibrium line y = 1 (range [−1, 3]).",
          "zh": "读图参数：振幅 = |2| = 2，周期 = 2π / 2 = π，中轴线 y = 1（值域 [−1, 3]）。"
        },
        {
          "en": "Isolate the trig ratio and scale the domain: sin(2x) = −1/2, with 0 ≤ x ≤ 2π ⇒ 0 ≤ 2x ≤ 4π (two full revolutions).",
          "zh": "整理并放缩定义域：sin(2x) = −1/2；由 0 ≤ x ≤ 2π 得 0 ≤ 2x ≤ 4π（要转整整两圈！）。"
        },
        {
          "en": "Reference angle is π/6, and sine is negative in Q3 and Q4. Cycle 1: 2x = 7π/6, 11π/6. Cycle 2 (+2π): 2x = 19π/6, 23π/6.",
          "zh": "参考角 π/6，sin 在第三、四象限为负。第一圈：2x = 7π/6, 11π/6；第二圈各加 2π：2x = 19π/6, 23π/6。"
        },
        {
          "en": "Divide every solution by 2: x = 7π/12, 11π/12, 19π/12, 23π/12 (all lie inside [0, 2π]).",
          "zh": "全部除以 2 得最终解：x = 7π/12, 11π/12, 19π/12, 23π/12（检验均在 [0, 2π] 内）。"
        }
      ],
      "answer": "Amplitude = 2, Period = π;   x = 7π/12, 11π/12, 19π/12, 23π/12"
    },
    "diagram": {
      "type": "trig-waves",
      "captionEn": "Comparing y = sin(x) with a vertically stretched, frequency-doubled wave y = 2 sin(2x) + 1 showing amplitude, period, and horizontal line intersections.",
      "captionZh": "基础波形 y = sin(x) 与变换波形 y = 2 sin(2x) + 1 对比，直观标出振幅、周期与方程交点个数。"
    },
    "videos": [
      {
        "title": "Graphing Sine and Cosine Trig Functions With Transformations, Phase Shifts, Period - Domain & Range",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=Vw-RwPBWS8g",
        "duration": "18:35",
        "viewsLabel": "4M 播放",
        "focusZh": "395 万播放必看：正弦/余弦图像的振幅（Amplitude）、周期（Period）与平移画法"
      },
      {
        "title": "Solving Trigonometric Equations By Finding All Solutions",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=kEcbxiLeGTc",
        "duration": "11:49",
        "viewsLabel": "759K 播放",
        "focusZh": "一步步演示在给定区间 [0, 2π] 内用 ASTC 象限法则找全三角方程所有解"
      },
      {
        "title": "Graphing Sine and Cosine Functions with Transformations (Multiple Examples)",
        "author": "Mario's Math Tutoring",
        "url": "https://www.youtube.com/watch?v=U3ktjhKRdng",
        "duration": "14:07",
        "viewsLabel": "470K 播放",
        "focusZh": "Mario 精选多个变换例题，手把手示范如何标出关键五点画完整周期"
      }
    ],
    "interactiveLab": {
      "title": "Graphing Trig Functions Interactive Lab",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/CSxw82zH",
      "noteZh": "拖动 a、n、c 滑块实时看波形拉伸、压缩与上下平移，重点体会 n 越大周期越短。"
    },
    "glossary": [
      {
        "term": "Amplitude",
        "zh": "振幅",
        "note": "Half the vertical distance between maximum and minimum values: |a| (always positive)."
      },
      {
        "term": "Period",
        "zh": "周期",
        "note": "Horizontal length of one complete wave cycle: 2π / |n| for sine/cosine and π / |n| for tangent."
      },
      {
        "term": "Equilibrium (mean) line",
        "zh": "中轴线（平衡位置）",
        "note": "The horizontal line y = c around which the sine or cosine wave oscillates."
      },
      {
        "term": "Restricted domain",
        "zh": "限定定义域",
        "note": "The given x-interval (e.g. [0, 2π]) that limits the infinitely many periodic solutions."
      }
    ],
    "questions": [
      {
        "id": "trig-graphs-eq-q1",
        "promptEn": "What are the amplitude and period of the function y = −3 cos(4x) + 5?",
        "promptZh": "函数 y = −3 cos(4x) + 5 的振幅和周期分别是多少？",
        "options": [
          "Amplitude = −3, Period = π/2",
          "Amplitude = 3, Period = π/2",
          "Amplitude = 3, Period = 8π",
          "Amplitude = 5, Period = π/2"
        ],
        "answerIndex": 1,
        "hintEn": "Amplitude is |a| (never negative), and Period = 2π / |n|.",
        "hintZh": "振幅必须是正数 |a|（负号只管翻转），周期等于 2π 除以 x 的系数。",
        "explanationEn": "Amplitude = |−3| = 3 (the minus sign reflects the wave vertically). Period = 2π / 4 = π/2.",
        "explanationZh": "振幅 = |−3| = 3（负号代表上下翻转，绝不能把振幅写成 −3！），周期 = 2π / 4 = π/2。"
      },
      {
        "id": "trig-graphs-eq-q2",
        "promptEn": "What is the range of the function y = 4 sin(x) − 1?",
        "promptZh": "求函数 y = 4 sin(x) − 1 的值域。",
        "options": [
          "[−4, 4]",
          "[−5, 3]",
          "[−3, 5]",
          "[−1, 4]"
        ],
        "answerIndex": 1,
        "hintEn": "Since −1 ≤ sin(x) ≤ 1, multiply by 4 and then subtract 1.",
        "hintZh": "利用 −1 ≤ sin(x) ≤ 1，先乘 4 再减 1，或直接套 [c − |a|, c + |a|]。",
        "explanationEn": "Minimum = −1 − 4 = −5 and maximum = −1 + 4 = 3, so the range is [−5, 3].",
        "explanationZh": "中轴线 y = −1，上下各摆动 4 个单位：最小值 −1 − 4 = −5，最大值 −1 + 4 = 3，值域为 [−5, 3]。"
      },
      {
        "id": "trig-graphs-eq-q3",
        "promptEn": "Find all solutions to √2 cos(x) − 1 = 0 for x ∈ [0, 2π].",
        "promptZh": "在 x ∈ [0, 2π] 范围内求方程 √2 cos(x) − 1 = 0 的全部解。",
        "options": [
          "x = π/4, 3π/4",
          "x = π/4, 5π/4",
          "x = π/4, 7π/4",
          "x = 3π/4, 5π/4"
        ],
        "answerIndex": 2,
        "hintEn": "Rearrange to cos(x) = 1/√2 = √2/2, then check which two quadrants have positive cosine.",
        "hintZh": "移项得 cos(x) = √2/2，再由 CAST 找出 cos 为正的两个象限。",
        "explanationEn": "cos(x) = √2/2 has reference angle π/4 and is positive in Q1 (π/4) and Q4 (2π − π/4 = 7π/4).",
        "explanationZh": "cos(x) = √2/2 的参考角为 π/4，由 CAST 知 cos 在第一、四象限为正，故 x = π/4 或 2π − π/4 = 7π/4。"
      },
      {
        "id": "trig-graphs-eq-q4",
        "promptEn": "How many solutions does the equation sin(3x) = 1/2 have on the interval x ∈ [0, 2π]?",
        "promptZh": "方程 sin(3x) = 1/2 在区间 x ∈ [0, 2π] 上一共有多少个解？",
        "options": [
          "2",
          "3",
          "6",
          "9"
        ],
        "answerIndex": 2,
        "hintEn": "Scale the domain: 0 ≤ x ≤ 2π becomes 0 ≤ 3x ≤ 6π (3 full cycles). How many solutions per cycle?",
        "hintZh": "先放缩定义域：0 ≤ 3x ≤ 6π 相当于转了 3 个完整周期，每个周期 sin u = 1/2 有几个解？",
        "explanationEn": "Over 0 ≤ 3x ≤ 6π there are 3 complete cycles. Each cycle gives 2 solutions (Q1 and Q2), making 3 × 2 = 6 solutions in total.",
        "explanationZh": "0 ≤ 3x ≤ 6π 包含 3 个完整周期，每个周期在第一、二象限各有 1 个解（共 2 个），所以总共有 3 × 2 = 6 个解。"
      }
    ]
  },
  {
    "id": "stat-boxplots-iqr",
    "chapterId": "ch8-stats-prob",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10ST02",
    "durationMin": 16,
    "titleEn": "Boxplots, Outliers & Standard Deviation",
    "titleZh": "箱线图、异常值判定与标准差",
    "objectiveEn": "Construct and compare parallel boxplots from five-number summaries, test outliers with the 1.5 × IQR rule, and compute standard deviation.",
    "objectiveZh": "由五数概括绘制并比较平行箱线图，用 1.5 × IQR 规则检验异常值，并掌握标准差计算与含义。",
    "summaryEn": "A boxplot visualises the five-number summary (Min, Q₁, Median, Q₃, Max), dividing the data into four quarters of 25% each. Outliers lie outside the fences [Q₁ − 1.5 × IQR, Q₃ + 1.5 × IQR] and are plotted as dots while the whisker stops at the last non-outlier data point; for symmetrical data without outliers, mean (μ) and standard deviation (σ) are the preferred centre and spread measures.",
    "summaryZh": "箱线图用五数概括（最小值、Q₁、中位数、Q₃、最大值）把数据切成四份各占 25% 的区间，注意“箱子越窄代表数据越集中，不是数据越少”。画带异常值的箱线图时有个高频陷阱：须（whisker）必须停在最大的“非异常真实数据点”上，绝不能画到围栏（fence）位置！对称无异常值看均值+标准差，偏态或有异常值看中位数+IQR。",
    "keyFormulas": [
      {
        "labelEn": "Interquartile Range (IQR)",
        "labelZh": "四分位距",
        "formula": "IQR = Q₃ − Q₁   (spread of the middle 50% of data)"
      },
      {
        "labelEn": "Outlier Fences (1.5 × IQR Rule)",
        "labelZh": "异常值上下围栏",
        "formula": "Lower fence = Q₁ − 1.5 × IQR,   Upper fence = Q₃ + 1.5 × IQR"
      },
      {
        "labelEn": "Population Standard Deviation (σ)",
        "labelZh": "总体标准差",
        "formula": "σ = √[ Σ(xᵢ − μ)² / n ],   where μ = Σxᵢ / n"
      },
      {
        "labelEn": "Sample Standard Deviation (s)",
        "labelZh": "样本标准差（CAS / 统计计算器 sx）",
        "formula": "s = √[ Σ(xᵢ − x̄)² / (n − 1) ]"
      }
    ],
    "workedExample": {
      "promptEn": "The daily maths study times (in minutes) of 9 students are: 20, 24, 28, 30, 32, 34, 36, 40, 65. Find the five-number summary, IQR, and test whether 65 is an outlier.",
      "promptZh": "9 名学生每日数学学习时间（分钟）为：20, 24, 28, 30, 32, 34, 36, 40, 65。求五数概括、IQR，并检验 65 是否为异常值。",
      "steps": [
        {
          "en": "Data is ordered (n = 9). Min = 20, Max = 65, and Median Q₂ is the 5th value = 32.",
          "zh": "数据已排序（n = 9）。Min = 20，Max = 65，中位数 Q₂ 是第 5 个数 = 32。"
        },
        {
          "en": "Exclude the median to split into two halves of 4: Lower half {20, 24, 28, 30} ⇒ Q₁ = (24 + 28)/2 = 26; Upper half {34, 36, 40, 65} ⇒ Q₃ = (36 + 40)/2 = 38.",
          "zh": "奇数个数据求四分位数时去掉中位数：下半组 {20, 24, 28, 30} 得 Q₁ = 26；上半组 {34, 36, 40, 65} 得 Q₃ = 38。"
        },
        {
          "en": "Compute IQR and fences: IQR = 38 − 26 = 12. Lower fence = 26 − 1.5(12) = 8; Upper fence = 38 + 1.5(12) = 56.",
          "zh": "算围栏：IQR = 38 − 26 = 12；下围栏 = 26 − 18 = 8，上围栏 = 38 + 18 = 56。"
        },
        {
          "en": "Since 65 > 56, 65 is an outlier (plotted as a dot). The upper whisker stops at 40, the largest value ≤ 56.",
          "zh": "因为 65 > 56，所以 65 是异常值（画成孤立点）；右须停在最大的非异常值 40 上，而不是 56！"
        }
      ],
      "answer": "5-num summary: 20, 26, 32, 38, 65;  IQR = 12;  65 is an outlier (upper fence = 56, upper whisker ends at 40)"
    },
    "diagram": {
      "type": "boxplot-sd",
      "captionEn": "Parallel boxplots comparing centre (median) and spread (IQR) with an outlier marked past the upper fence, alongside a spread comparison via standard deviation σ.",
      "captionZh": "平行箱线图（标注异常值点与须的真实终点）及两组不同标准差数据分布对比。"
    },
    "videos": [
      {
        "title": "How To Find The Interquartile Range & any Outliers - Descriptive Statistics",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=STSP8gTSdT8",
        "duration": "12:33",
        "viewsLabel": "847K 播放",
        "focusZh": "手写精讲四分位距（IQR）计算与 1.5 × IQR 异常值（Outliers）判定标准"
      },
      {
        "title": "Box Plots and Quartiles - GCSE Higher Maths",
        "author": "1st Class Maths",
        "url": "https://www.youtube.com/watch?v=SUP-mBn2B2E",
        "duration": "16:00",
        "viewsLabel": "299K 播放",
        "focusZh": "紧贴考试要求：画箱线图（Box Plots）并用中位数与 IQR 规范对比两组数据"
      },
      {
        "title": "Standard Deviation - Explained and Visualized",
        "author": "Jeremy Blitz-Jones",
        "url": "https://www.youtube.com/watch?v=MRqtXL2WX2M",
        "duration": "3:43",
        "viewsLabel": "3.1M 播放",
        "focusZh": "310 万播放顶级动画：不到 4 分钟彻底可视化理解标准差（Standard Deviation）"
      }
    ],
    "interactiveLab": {
      "title": "Boxplots & Five-Number Summary Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/p7ehy7kr",
      "noteZh": "拖动单个数据点制造极端值，对比均值与中位数、标准差与 IQR 谁更“抗干扰”（resistant）。"
    },
    "glossary": [
      {
        "term": "Five-number summary",
        "zh": "五数概括",
        "note": "The set [Min, Q₁, Median, Q₃, Max] used to build a boxplot."
      },
      {
        "term": "Interquartile range (IQR)",
        "zh": "四分位距",
        "note": "Q₃ − Q₁; measures the spread of the middle 50% and resists outliers."
      },
      {
        "term": "Positively skewed",
        "zh": "正偏态（右偏）",
        "note": "A distribution with a long tail stretched towards higher values on the right (mean > median)."
      },
      {
        "term": "Standard deviation (σ)",
        "zh": "标准差",
        "note": "Typical distance of data values from the mean; zero only when every value is identical."
      }
    ],
    "questions": [
      {
        "id": "stat-boxplots-iqr-q1",
        "promptEn": "Find the interquartile range (IQR) of the ordered data set: 10, 14, 18, 22, 26, 30, 34, 42.",
        "promptZh": "求有序数据集 10, 14, 18, 22, 26, 30, 34, 42 的四分位距（IQR）。",
        "options": [
          "12",
          "16",
          "24",
          "32"
        ],
        "answerIndex": 1,
        "hintEn": "Split the 8 numbers into two halves of 4, find the median of each half (Q₁ and Q₃), then subtract.",
        "hintZh": "8 个数均分成前 4 个与后 4 个，分别求中位数得到 Q₁ 和 Q₃，再相减。",
        "explanationEn": "Lower half {10, 14, 18, 22} gives Q₁ = (14 + 18)/2 = 16. Upper half {26, 30, 34, 42} gives Q₃ = (30 + 34)/2 = 32. IQR = 32 − 16 = 16.",
        "explanationZh": "下半组中位数 Q₁ = (14+18)/2 = 16，上半组中位数 Q₃ = (30+34)/2 = 32，因此 IQR = 32 − 16 = 16（注意 32 是全距 Range，别和 IQR 混淆）。"
      },
      {
        "id": "stat-boxplots-iqr-q2",
        "promptEn": "A data set has Q₁ = 40 and Q₃ = 56. Using the 1.5 × IQR rule, what is the upper fence, and is 82 an outlier?",
        "promptZh": "某数据集 Q₁ = 40，Q₃ = 56。按 1.5 × IQR 规则，上围栏是多少？82 是否为异常值？",
        "options": [
          "Upper fence = 72; yes, 82 is an outlier",
          "Upper fence = 80; yes, 82 is an outlier",
          "Upper fence = 80; no, 82 is not an outlier",
          "Upper fence = 84; no, 82 is not an outlier"
        ],
        "answerIndex": 1,
        "hintEn": "First compute IQR = Q₃ − Q₁ = 16, then Upper fence = Q₃ + 1.5 × IQR.",
        "hintZh": "先算 IQR = 56 − 40 = 16，再算上围栏 Q₃ + 1.5 × IQR。",
        "explanationEn": "IQR = 56 − 40 = 16. Upper fence = 56 + 1.5 × 16 = 56 + 24 = 80. Because 82 > 80, 82 is an outlier.",
        "explanationZh": "IQR = 16，上围栏 = 56 + 1.5×16 = 80；因为 82 > 80，所以 82 属于异常值。"
      },
      {
        "id": "stat-boxplots-iqr-q3",
        "promptEn": "In a boxplot, the right whisker is much longer than the left whisker and the median sits much closer to Q₁ than to Q₃. How is this distribution best described?",
        "promptZh": "在某箱线图中，右侧须远长于左侧须，且中位数明显靠近 Q₁ 而远离 Q₃。该分布最恰当的描述是？",
        "options": [
          "Positively skewed (skewed right)",
          "Negatively skewed (skewed left)",
          "Perfectly symmetrical",
          "Bimodal with equal spread"
        ],
        "answerIndex": 0,
        "hintEn": "Skewness is named after the direction of the long tail, not where the bulk of data piles up.",
        "hintZh": "澳洲数学记住一句口诀：“尾巴朝哪边拖，就叫哪边偏”！",
        "explanationEn": "A long tail stretching towards larger values on the right means the distribution is positively skewed (skewed right).",
        "explanationZh": "长尾向右（正方向）拖出，属于正偏态（Positively skewed / skewed right），此时均值通常大于中位数。"
      },
      {
        "id": "stat-boxplots-iqr-q4",
        "promptEn": "Calculate the exact population standard deviation σ of the four numbers {2, 4, 4, 6}.",
        "promptZh": "求四个数 {2, 4, 4, 6} 的精确总体标准差 σ。",
        "options": [
          "√2",
          "2",
          "√(8/3)",
          "4"
        ],
        "answerIndex": 0,
        "hintEn": "Find the mean μ = 4, square each deviation (xᵢ − 4)², divide the sum by n = 4, and take the square root.",
        "hintZh": "先求均值 μ = 4，算各偏差平方和除以 n = 4 得方差，再开方。",
        "explanationEn": "μ = (2+4+4+6)/4 = 4. Squared deviations: (−2)² + 0² + 0² + 2² = 8. Variance σ² = 8/4 = 2, so σ = √2.",
        "explanationZh": "均值 μ = 4，偏差平方和 = 4 + 0 + 0 + 4 = 8；总体方差 σ² = 8/4 = 2，开方得 σ = √2（注意题目问总体标准差除以 n = 4，样本标准差 s 才除以 n − 1 = 3）。"
      }
    ]
  },
  {
    "id": "stat-bivariate",
    "chapterId": "ch8-stats-prob",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10ST04",
    "durationMin": 15,
    "titleEn": "Bivariate Data, Scatterplots & Lines of Best Fit",
    "titleZh": "双变量数据、散点图与最佳拟合直线",
    "objectiveEn": "Describe scatterplots by direction, form, and strength, fit and interpret linear models, and distinguish interpolation, extrapolation, and causation.",
    "objectiveZh": "从方向、形态与强度描述散点图，建立并解读线性拟合方程，辨析内插、外推与相关非因果。",
    "summaryEn": "A scatterplot pairs an explanatory (independent) variable on the x-axis with a response (dependent) variable on the y-axis, described by direction, form, and strength. A line of best fit y = mx + c lets you interpret the average rate of change (m) and make reliable predictions inside the data range (interpolation), whereas predicting beyond the observed range (extrapolation) or claiming causation from correlation alone is a major statistical error.",
    "summaryZh": "澳洲课程要求描述散点图必须答全“三要素”：方向（positive/negative）、形态（linear/non-linear）、强度（strong/moderate/weak）。拟合直线 y = mx + c 的斜率 m 代表“x 每增 1，y 平均变化 m”，在数据范围内预测叫内插（interpolation，较可靠），超出范围叫外推（extrapolation，极易失真）；更要警惕“强相关 ≠ 因果关系”，背后常藏着混杂变量（lurking variable）。",
    "keyFormulas": [
      {
        "labelEn": "Line of Best Fit (Two-Point Form)",
        "labelZh": "最佳拟合直线方程",
        "formula": "m = (y₂ − y₁) / (x₂ − x₁),   y = mx + c"
      },
      {
        "labelEn": "Gradient Interpretation",
        "labelZh": "斜率的实际统计含义",
        "formula": "On average, y changes by m units for each +1 unit increase in x"
      },
      {
        "labelEn": "Correlation Coefficient Bounds",
        "labelZh": "皮尔逊相关系数 r 范围",
        "formula": "−1 ≤ r ≤ 1   (|r| near 1 = strong linear, r ≈ 0 = no linear trend)"
      },
      {
        "labelEn": "Residual (Prediction Error)",
        "labelZh": "残差（真实值减预测值）",
        "formula": "Residual = Actual y − Predicted ŷ"
      }
    ],
    "workedExample": {
      "promptEn": "A Melbourne café records daily temperatures x (from 15°C to 35°C) and iced coffee sales y (cups). A line of best fit passes through (20, 46) and (30, 76). Find its equation, predict sales at 26°C, and comment on predicting at 5°C.",
      "promptZh": "墨尔本一家咖啡馆记录日气温 x（15°C 至 35°C）与冰咖啡销量 y（杯）。最佳拟合直线过 (20, 46) 与 (30, 76)。求直线方程，预测 26°C 时的销量，并评价预测 5°C 时的可靠性。",
      "steps": [
        {
          "en": "Find the gradient: m = (76 − 46) / (30 − 20) = 30 / 10 = 3 cups per °C.",
          "zh": "求斜率：m = (76 − 46) / (30 − 20) = 3（气温每升 1°C，冰咖啡平均多卖 3 杯）。"
        },
        {
          "en": "Substitute (20, 46) into y = 3x + c: 46 = 3(20) + c ⇒ c = −14, giving y = 3x − 14.",
          "zh": "代入 (20, 46) 求截距：46 = 60 + c 得 c = −14，方程为 y = 3x − 14。"
        },
        {
          "en": "Predict at x = 26°C: y = 3(26) − 14 = 64 cups. Because 26°C lies within [15°C, 35°C], this is reliable interpolation.",
          "zh": "预测 26°C：y = 3×26 − 14 = 64 杯；26°C 在观测区间 [15, 35] 内，属于较可靠的内插（interpolation）。"
        },
        {
          "en": "At x = 5°C, y = 3(5) − 14 = 1 cup — unreliable extrapolation outside [15°C, 35°C] (at 0°C it even predicts −14 cups, which is impossible).",
          "zh": "预测 5°C 属于区间外的外推（extrapolation），可靠性低（若代 0°C 甚至得出 −14 杯，违背常识）。"
        }
      ],
      "answer": "y = 3x − 14;  predicted sales at 26°C = 64 cups (interpolation);  5°C prediction is unreliable extrapolation"
    },
    "diagram": {
      "type": "scatterplot-lobf",
      "captionEn": "Scatterplot with positive linear trend, fitted line y = mx + c, reliable interpolation zone, and risky extrapolation zone.",
      "captionZh": "正相关线性散点图与最佳拟合直线，标注安全内插区与高风险外推区。"
    },
    "videos": [
      {
        "title": "Correlation Coefficient",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=11c9cs6WpJU",
        "duration": "12:57",
        "viewsLabel": "3M 播放",
        "focusZh": "近 300 万播放：讲清相关系数 r 的方向、强弱及散点图分布形态"
      },
      {
        "title": "Linear Regression Using Least Squares Method - Line of Best Fit Equation",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=P8hT5nDai6A",
        "duration": "15:05",
        "viewsLabel": "2.2M 播放",
        "focusZh": "手把手计算最小二乘拟合直线（Line of Best Fit）并用方程做内插预测"
      },
      {
        "title": "Linear Regression, Clearly Explained!!!",
        "author": "StatQuest with Josh Starmer",
        "url": "https://www.youtube.com/watch?v=nk2CQITm_eo",
        "duration": "27:27",
        "viewsLabel": "1.6M 播放",
        "focusZh": "StatQuest 经典动画课：用最通俗的图形讲透线性回归为何这样拟合（建议先看前 12 分钟）"
      }
    ],
    "interactiveLab": {
      "title": "Sampling & Bivariate Data Lab",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/uk75mjna",
      "noteZh": "拖动数据点体验异常点（leverage point）如何把拟合直线“拽偏”，观察 r 值变化。"
    },
    "glossary": [
      {
        "term": "Explanatory & response variables",
        "zh": "解释变量（自变量）与响应变量（因变量）",
        "note": "Explanatory goes on the x-axis (predictor); response goes on the y-axis (outcome)."
      },
      {
        "term": "Interpolation",
        "zh": "内插预测",
        "note": "Predicting y for an x-value inside the observed data range; generally reliable if correlation is strong."
      },
      {
        "term": "Extrapolation",
        "zh": "外推预测",
        "note": "Predicting y for an x-value outside the observed range; unreliable because the linear trend may not continue."
      },
      {
        "term": "Confounding (lurking) variable",
        "zh": "混杂变量（隐藏第三变量）",
        "note": "An unmeasured third factor driving both x and y, creating correlation without direct causation."
      }
    ],
    "questions": [
      {
        "id": "stat-bivariate-q1",
        "promptEn": "A line of best fit on a scatterplot passes through the points (4, 11) and (10, 29). What is its equation?",
        "promptZh": "散点图上的一条最佳拟合直线经过 (4, 11) 和 (10, 29)，求该直线方程。",
        "options": [
          "y = 3x − 1",
          "y = 3x + 1",
          "y = 2x + 3",
          "y = (1/3)x + 10"
        ],
        "answerIndex": 0,
        "hintEn": "Compute m = (29 − 11) / (10 − 4), then solve 11 = m(4) + c.",
        "hintZh": "先算斜率 m = (29−11)/(10−4)，再代点 (4, 11) 求截距 c。",
        "explanationEn": "m = 18 / 6 = 3. Substituting (4, 11): 11 = 3(4) + c ⇒ c = −1, so y = 3x − 1.",
        "explanationZh": "m = 18/6 = 3，代入 (4, 11) 得 11 = 12 + c ⇒ c = −1，故方程为 y = 3x − 1（代 (10, 29) 验算：30 − 1 = 29 ✓）。"
      },
      {
        "id": "stat-bivariate-q2",
        "promptEn": "A car’s resale value V (in thousands of dollars) is modelled against its age t (in years) by V = −2.4t + 32. What does the gradient −2.4 mean in context?",
        "promptZh": "某汽车二手估价 V（千澳元）与车龄 t（年）的拟合方程为 V = −2.4t + 32。斜率 −2.4 的实际含义是什么？",
        "options": [
          "The car starts with a value of $2,400 when new",
          "On average, the car loses $2,400 in predicted value each year",
          "The car reaches zero value after 2.4 years",
          "Each year, the car value increases by $2,400"
        ],
        "answerIndex": 1,
        "hintEn": "Gradient gives the average change in V (in thousands of dollars) per 1-year increase in t.",
        "hintZh": "注意单位是“千澳元”，斜率表示车龄每增 1 年时估价的平均变化量。",
        "explanationEn": "A gradient of −2.4 thousand dollars per year means the car’s predicted value decreases by $2,400 per year on average.",
        "explanationZh": "斜率 −2.4（千澳元/年）意味着车龄每增加 1 年，车辆预测价值平均贬值 $2,400（32 才是新车初始估价 $32,000）。"
      },
      {
        "id": "stat-bivariate-q3",
        "promptEn": "Experiment data for plant height vs fertiliser dose was collected for doses between 10 g and 50 g. Using the linear model to predict height at a dose of 80 g is an example of:",
        "promptZh": "某植物高度与施肥量实验仅采集了 10 g 到 50 g 的数据。用拟合直线预测 80 g 时的高度属于：",
        "options": [
          "Interpolation, which is always exact",
          "Interpolation, which is reliable inside the data range",
          "Extrapolation, which is less reliable outside the observed data range",
          "Causation, which proves fertiliser alone controls height"
        ],
        "answerIndex": 2,
        "hintEn": "Compare 80 g against the observed interval [10 g, 50 g].",
        "hintZh": "看 80 g 落在 [10 g, 50 g] 里面还是外面。",
        "explanationEn": "80 g lies well outside [10 g, 50 g], so it is extrapolation — unreliable because excessive fertiliser could slow growth or burn the plant.",
        "explanationZh": "80 g 远超观测区间 [10, 50]，属于外推（extrapolation）；施肥过多反而可能烧苗，线性趋势未必成立。"
      },
      {
        "id": "stat-bivariate-q4",
        "promptEn": "A study finds a strong positive correlation (r = 0.89) between monthly ice-cream sales and monthly sunburn cases in Melbourne. What is the best statistical conclusion?",
        "promptZh": "一项研究发现墨尔本每月冰淇淋销量与晒伤病例之间呈强正相关（r = 0.89）。最恰当的统计结论是？",
        "options": [
          "Eating ice cream directly causes sunburn",
          "Sunburn directly causes people to buy ice cream",
          "A lurking variable (hot sunny weather) likely drives both, so correlation does not imply causation",
          "Because r = 0.89 is below 1, there is no relationship between the variables"
        ],
        "answerIndex": 2,
        "hintEn": "Ask what hidden seasonal factor increases both ice-cream consumption and UV exposure at the same time.",
        "hintZh": "想想背后是哪一个季节性第三变量同时推高了这两项数据？",
        "explanationEn": "Hot sunny summer weather is a confounding/lurking variable that raises both ice-cream sales and sunburn; strong correlation never by itself proves causation.",
        "explanationZh": "炎热晴朗的夏季天气是同时驱动两者的混杂变量（lurking variable）；强相关绝不能直接推出因果关系。"
      }
    ]
  },
  {
    "id": "prob-conditional",
    "chapterId": "ch8-stats-prob",
    "level": "Year 10",
    "vcaaCode": "VC2M10P01",
    "durationMin": 17,
    "titleEn": "Conditional Probability, Trees & Independence",
    "titleZh": "条件概率、树状图与事件独立性",
    "objectiveEn": "Calculate conditional probabilities from Venn diagrams, two-way tables, and tree diagrams, and formally test whether two events are independent.",
    "objectiveZh": "借助韦恩图、双向表与树状图求条件概率，并用公式严格检验两个事件是否相互独立。",
    "summaryEn": "Conditional probability P(A | B) shrinks the sample space to only those outcomes where B has already occurred, so the denominator becomes P(B) rather than 1. In multi-step tree diagrams, multiply along branches (adjusting fractions when sampling without replacement) and add across favourable paths; never confuse independent events (P(A ∩ B) = P(A)P(B)) with mutually exclusive events (P(A ∩ B) = 0).",
    "summaryZh": "条件概率 P(A | B) 的核心直觉是“缩小样本空间”：既然已知 B 发生，分母立刻从总数缩成 B 的总数（或 P(B)）。画无放回（without replacement）树状图时，第二层分支的分母和对应分子都要同步减 1；另外千万分清“独立（independent）”与“互斥（mutually exclusive）”——两个非零概率事件互斥反而一定不独立！",
    "keyFormulas": [
      {
        "labelEn": "Conditional Probability Definition",
        "labelZh": "条件概率公式",
        "formula": "P(A | B) = P(A ∩ B) / P(B) = n(A ∩ B) / n(B)   (P(B) > 0)"
      },
      {
        "labelEn": "Addition Rule (Inclusion–Exclusion)",
        "labelZh": "概率加法公式",
        "formula": "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"
      },
      {
        "labelEn": "Multiplication Rule (Tree Branches)",
        "labelZh": "概率乘法公式",
        "formula": "P(A ∩ B) = P(A) × P(B | A)"
      },
      {
        "labelEn": "Independence Tests (Equivalent)",
        "labelZh": "事件独立性判定（二选一）",
        "formula": "P(A ∩ B) = P(A) × P(B)   ⇔   P(A | B) = P(A)"
      }
    ],
    "workedExample": {
      "promptEn": "In a Year 10 cohort of 120 students, 70 study Specialist Prep (S), 50 study Music (M), and 20 study both. Find P(S | M) and determine whether events S and M are independent.",
      "promptZh": "某校 Year 10 共 120 名学生，其中 70 人选高数衔接班（S），50 人选音乐（M），20 人两者兼选。求 P(S | M) 并判断 S 与 M 是否独立。",
      "steps": [
        {
          "en": "List key probabilities from the counts: P(S) = 70/120 = 7/12, P(M) = 50/120 = 5/12, and P(S ∩ M) = 20/120 = 1/6.",
          "zh": "先写出基础概率：P(S) = 70/120 = 7/12，P(M) = 50/120 = 5/12，P(S ∩ M) = 20/120 = 1/6。"
        },
        {
          "en": "Restrict the sample space to Music students: P(S | M) = n(S ∩ M) / n(M) = 20 / 50 = 2/5 (= 0.4).",
          "zh": "已知选了音乐，分母缩为 50：P(S | M) = 20 / 50 = 2/5（= 0.4）。"
        },
        {
          "en": "Test independence by comparing P(S | M) with P(S): 2/5 = 24/60, whereas P(S) = 7/12 = 35/60.",
          "zh": "检验独立性：比较 P(S | M) = 2/5（= 24/60）与 P(S) = 7/12（= 35/60）。"
        },
        {
          "en": "Since P(S | M) ≠ P(S) (equivalently P(S)P(M) = 35/144 ≠ 1/6), events S and M are NOT independent (they are dependent).",
          "zh": "因为 P(S | M) ≠ P(S)，说明选音乐确实影响了选高数衔接班的比例，故 S 与 M 不独立（相关/dependent）。"
        }
      ],
      "answer": "P(S | M) = 2/5 (0.4);   S and M are NOT independent because P(S | M) ≠ P(S)"
    },
    "diagram": {
      "type": "venn-tree",
      "captionEn": "Venn diagram shading the reduced sample space B for P(A | B) (left) and a two-stage without-replacement probability tree (right).",
      "captionZh": "左：条件概率缩小样本空间韦恩图示意；右：两步无放回抽样树状图与分支乘法。"
    },
    "videos": [
      {
        "title": "Conditional Probability With Venn Diagrams & Contingency Tables",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=sqDVrXq_eh0",
        "duration": "16:26",
        "viewsLabel": "1.6M 播放",
        "focusZh": "结合韦恩图（Venn Diagrams）与列联表讲透条件概率 P(A|B) 与独立事件"
      },
      {
        "title": "Probability Tree Diagrams - GCSE Maths",
        "author": "1st Class Maths",
        "url": "https://www.youtube.com/watch?v=Z5BX-LbG7mI",
        "duration": "16:32",
        "viewsLabel": "542K 播放",
        "focusZh": "高清示范不放回抽样的概率树状图（Tree Diagrams）画法与路径乘加"
      },
      {
        "title": "Conditional Probabilities, Clearly Explained!!!",
        "author": "StatQuest with Josh Starmer",
        "url": "https://www.youtube.com/watch?v=_IgyaD7vOOA",
        "duration": "10:56",
        "viewsLabel": "347K 播放",
        "focusZh": "StatQuest 动画直观建立条件概率「缩小样本空间」的核心直觉"
      }
    ],
    "interactiveLab": {
      "title": "Eddie Woo Further Probability Playlist",
      "provider": "Wootube Playlist",
      "url": "https://www.youtube.com/playlist?list=PL5KkMZvBpo5CpoYPRi8Z-iCzBf5Ivyy4Y",
      "noteZh": "按顺序刷完条件概率与独立性系列微课，把韦恩图、列联表、树状图三大工具打通。"
    },
    "glossary": [
      {
        "term": "Conditional probability",
        "zh": "条件概率",
        "note": "Written P(A | B) and read “probability of A given B”; B sets the new reduced denominator."
      },
      {
        "term": "Independent events",
        "zh": "相互独立事件",
        "note": "Knowing B occurred does not change the chance of A: P(A | B) = P(A) and P(A ∩ B) = P(A)P(B)."
      },
      {
        "term": "Mutually exclusive",
        "zh": "互斥事件（不相容）",
        "note": "Events that cannot happen at the same time: P(A ∩ B) = 0. Distinct from independence!"
      },
      {
        "term": "Without replacement",
        "zh": "无放回抽样",
        "note": "First item is kept out, so total items decrease by 1 on the second branch (dependent stages)."
      }
    ],
    "questions": [
      {
        "id": "prob-conditional-q1",
        "promptEn": "Given P(A) = 0.5, P(B) = 0.4, and P(A ∩ B) = 0.15, what is P(A | B)?",
        "promptZh": "已知 P(A) = 0.5，P(B) = 0.4，P(A ∩ B) = 0.15，求 P(A | B)。",
        "options": [
          "0.30",
          "0.375",
          "0.20",
          "0.75"
        ],
        "answerIndex": 1,
        "hintEn": "Use P(A | B) = P(A ∩ B) / P(B). Watch which probability goes in the denominator!",
        "hintZh": "竖线后面是谁，分母就是谁：P(A | B) = P(A ∩ B) / P(B)。",
        "explanationEn": "P(A | B) = 0.15 / 0.4 = 15 / 40 = 3/8 = 0.375.",
        "explanationZh": "P(A | B) = 0.15 / 0.4 = 0.375（若误除以 P(A) = 0.5 会算成 0.30，那是 P(B | A)！）。"
      },
      {
        "id": "prob-conditional-q2",
        "promptEn": "In a survey of 100 Melbourne students, 60 take the train and 40 walk. Of the train riders, 15 arrive late; of the walkers, 5 arrive late. Given that a randomly chosen student arrived late, what is the probability they took the train?",
        "promptZh": "调查 100 名墨尔本学生，60 人坐火车（其中 15 人迟到），40 人步行（其中 5 人迟到）。已知某学生迟到了，他坐火车的概率是多少？",
        "options": [
          "15/100 (0.15)",
          "15/60 (0.25)",
          "15/20 (0.75)",
          "20/60 (0.33)"
        ],
        "answerIndex": 2,
        "hintEn": "The given condition is “arrived late”. Find the total number of late students first.",
        "hintZh": "“已知迟到”意味着样本空间缩小为所有迟到学生，先算总迟到人数！",
        "explanationEn": "Total late students = 15 + 5 = 20, of whom 15 took the train. So P(Train | Late) = 15/20 = 3/4 = 0.75.",
        "explanationZh": "总迟到人数 = 15 + 5 = 20，其中坐火车迟到 15 人，故 P(火车 | 迟到) = 15/20 = 0.75（注意 15/60 是反过来的 P(迟到 | 火车)）。"
      },
      {
        "id": "prob-conditional-q3",
        "promptEn": "A bag contains 5 red and 3 blue marbles. Two marbles are drawn one after another WITHOUT replacement. What is the probability that both marbles are red?",
        "promptZh": "袋中有 5 红 3 蓝共 8 颗弹珠，连续无放回抽取 2 颗。求两颗都是红球的概率。",
        "options": [
          "25/64",
          "5/14",
          "5/16",
          "9/15"
        ],
        "answerIndex": 1,
        "hintEn": "First red is 5/8; after keeping it out, 4 red remain out of 7 marbles.",
        "hintZh": "第一次抽红概率 5/8；不放回后袋里剩 4 红、共 7 颗，再相乘。",
        "explanationEn": "P(R₁ ∩ R₂) = (5/8) × (4/7) = 20/56 = 5/14.",
        "explanationZh": "P(双红) = (5/8) × (4/7) = 20/56 = 5/14（25/64 是忘记减 1 的“有放回”答案）。"
      },
      {
        "id": "prob-conditional-q4",
        "promptEn": "Two events A and B are independent, with P(A) = 0.6 and P(B) = 0.5. What is P(A ∪ B)?",
        "promptZh": "已知事件 A 与 B 相互独立，且 P(A) = 0.6，P(B) = 0.5。求 P(A ∪ B)。",
        "options": [
          "0.3",
          "0.8",
          "0.9",
          "1.1"
        ],
        "answerIndex": 1,
        "hintEn": "First use independence to find P(A ∩ B) = P(A) × P(B), then apply the addition rule.",
        "hintZh": "先由独立性算交集 P(A ∩ B) = P(A)P(B)，再代入加法公式 P(A ∪ B)。",
        "explanationEn": "Because A and B are independent, P(A ∩ B) = 0.6 × 0.5 = 0.3. Therefore P(A ∪ B) = 0.6 + 0.5 − 0.3 = 0.8.",
        "explanationZh": "由独立性得 P(A ∩ B) = 0.6 × 0.5 = 0.3，代入加法公式 P(A ∪ B) = 0.6 + 0.5 − 0.3 = 0.8（概率永远不能大于 1，直接排除 1.1）。"
      }
    ]
  },
  {
    "id": "prob-counting",
    "chapterId": "ch8-stats-prob",
    "level": "10A",
    "vcaaCode": "VC2M10AP01",
    "durationMin": 18,
    "titleEn": "Counting Principles, Permutations & Combinations",
    "titleZh": "计数原理、排列与组合概率",
    "objectiveEn": "Apply the multiplication principle, distinguish ordered permutations (ⁿPᵣ) from unordered combinations (ⁿCᵣ), and solve combinatorial probability problems.",
    "objectiveZh": "灵活运用乘法原理，精准区分有序排列 ⁿPᵣ 与无序组合 ⁿCᵣ，并求解等可能组合概率题。",
    "summaryEn": "Every counting question starts with one crucial fork: does order matter? If swapping two chosen items creates a different outcome (medals, passwords, seating), use permutations ⁿPᵣ; if a committee or hand of cards is unchanged by shuffling its members, divide out the r! internal orders to get combinations ⁿCᵣ. For restricted positions, always fill the most restricted slot first before multiplying the remaining choices.",
    "summaryZh": "做计数题的第一刀永远是问自己：“把选出来的两个人互换位置，算不算新方案？”算不同（领奖台、密码、排座）用排列 ⁿPᵣ，算相同（委员会、抽牌、选代表队）用组合 ⁿCᵣ（本质就是把排列数除以 r! 消去顺序）。遇到带限制条件的排列（如大于 500 的三位数），记住铁律：“先安排受限最多的位置”！",
    "keyFormulas": [
      {
        "labelEn": "Multiplication Principle",
        "labelZh": "分步乘法计数原理",
        "formula": "Total ways = n₁ × n₂ × … × nₖ   (for k independent steps)"
      },
      {
        "labelEn": "Permutations (Order Matters)",
        "labelZh": "排列数公式（讲究顺序）",
        "formula": "ⁿPᵣ = n! / (n − r)! = n(n − 1)…(n − r + 1)"
      },
      {
        "labelEn": "Combinations (Order Does NOT Matter)",
        "labelZh": "组合数公式（不计顺序）",
        "formula": "ⁿCᵣ = ⁿPᵣ / r! = n! / [r!(n − r)!],   with 0! = 1"
      },
      {
        "labelEn": "Combinatorial Probability",
        "labelZh": "组合型等可能概率",
        "formula": "P(Event) = (Favourable combinations) / (Total combinations)"
      }
    ],
    "workedExample": {
      "promptEn": "A maths club has 6 boys and 4 girls (10 students total). A committee of 3 students is chosen at random. How many committees are possible, and what is the probability of selecting exactly 2 girls and 1 boy?",
      "promptZh": "数学社有 6 名男生和 4 名女生（共 10 人），随机选 3 人组成无职务区别的委员会。共有多少种选法？其中恰好 2 女 1 男的概率是多少？",
      "steps": [
        {
          "en": "Committee roles are identical, so order does NOT matter — use combinations ⁿCᵣ.",
          "zh": "委员会成员地位相同，不讲顺序，因此全程使用组合数 ⁿCᵣ。"
        },
        {
          "en": "Count all 3-person committees: ¹⁰C₃ = (10 × 9 × 8) / (3 × 2 × 1) = 720 / 6 = 120.",
          "zh": "总选法数：¹⁰C₃ = (10 × 9 × 8) / (3 × 2 × 1) = 120 种。"
        },
        {
          "en": "Count favourable committees (2 girls AND 1 boy): ⁴C₂ × ⁶C₁ = 6 × 6 = 36.",
          "zh": "符合条件的选法（先选 2 女再选 1 男，分步相乘）：⁴C₂ × ⁶C₁ = 6 × 6 = 36 种。"
        },
        {
          "en": "Divide favourable by total: P(2 girls, 1 boy) = 36 / 120 = 3/10 (= 0.3).",
          "zh": "算概率：P = 36 / 120 = 3/10（= 0.3）。"
        }
      ],
      "answer": "120 total committees;   P(2 girls and 1 boy) = 3/10 (0.3)"
    },
    "diagram": {
      "type": "counting-perm",
      "captionEn": "Decision flowchart comparing ordered slots (ⁿPᵣ) versus unordered groups (ⁿCᵣ = ⁿPᵣ / r!) with a slot-filling visual.",
      "captionZh": "排列 ⁿPᵣ 与组合 ⁿCᵣ 决策对照图：展示除以 r! 消去内部顺序的核心思想。"
    },
    "videos": [
      {
        "title": "Permutations and Combinations Tutorial",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=XJnIdRXUi7A",
        "duration": "17:41",
        "viewsLabel": "5.1M 播放",
        "focusZh": "513 万播放王牌课：彻底分清什么时候用排列 nPr（有序）什么时候用组合 nCr（无序）"
      },
      {
        "title": "Permutation formula | Probability and combinatorics | Probability and Statistics | Khan Academy",
        "author": "Khan Academy",
        "url": "https://www.youtube.com/watch?v=DROZVHObeko",
        "duration": "7:34",
        "viewsLabel": "1.5M 播放",
        "focusZh": "Khan Academy 高中版：从乘法计数原理推导出排列公式"
      },
      {
        "title": "Introduction to combinations | Probability and Statistics | Khan Academy",
        "author": "Khan Academy",
        "url": "https://www.youtube.com/watch?v=iKy-d5_erhI",
        "duration": "6:17",
        "viewsLabel": "864K 播放",
        "focusZh": "Khan Academy 高中版：直观理解为什么组合数要除以 r! 消去顺序"
      }
    ],
    "interactiveLab": {
      "title": "Khan Academy Combinatorics & Probability",
      "provider": "Khan Academy",
      "url": "https://www.khanacademy.org/math/precalculus",
      "noteZh": "在可汗学院预微积分概率与组合单元刷分层闯关题，强化快速分辨排列与组合的题感。"
    },
    "glossary": [
      {
        "term": "Factorial (n!)",
        "zh": "阶乘",
        "note": "Product of all positive integers up to n (e.g. 5! = 5×4×3×2×1 = 120); by definition 0! = 1."
      },
      {
        "term": "Permutation (ⁿPᵣ)",
        "zh": "排列",
        "note": "An ordered arrangement of r items chosen from n distinct items (AB ≠ BA)."
      },
      {
        "term": "Combination (ⁿCᵣ)",
        "zh": "组合",
        "note": "An unordered selection of r items from n distinct items (AB = BA); also written (n choose r)."
      },
      {
        "term": "Symmetry identity",
        "zh": "组合对称性质",
        "note": "ⁿCᵣ = ⁿCₙ₋ᵣ — choosing r people to include equals choosing n − r people to leave out."
      }
    ],
    "questions": [
      {
        "id": "prob-counting-q1",
        "promptEn": "In how many different ways can 1st, 2nd, and 3rd place medals be awarded among 8 runners in a race (assuming no ties)?",
        "promptZh": "8 名运动员赛跑（无并列），颁发金、银、铜三块奖牌共有多少种不同结果？",
        "options": [
          "24",
          "56",
          "336",
          "512"
        ],
        "answerIndex": 2,
        "hintEn": "Gold, silver, and bronze are distinct ranks, so order matters: use ⁸P₃ = 8 × 7 × 6.",
        "hintZh": "金银铜名次有别、讲究顺序，用排列 ⁸P₃ = 8 × 7 × 6。",
        "explanationEn": "Order matters: 8 choices for 1st, 7 for 2nd, and 6 for 3rd give ⁸P₃ = 8 × 7 × 6 = 336 ways.",
        "explanationZh": "讲究顺序用排列：⁸P₃ = 8 × 7 × 6 = 336 种（56 是误用了组合 ⁸C₃，512 是允许同一人包揽三块奖牌的 8³）。"
      },
      {
        "id": "prob-counting-q2",
        "promptEn": "A debating team of 4 students is selected from 9 applicants. How many different teams can be formed?",
        "promptZh": "从 9 名报名者中选 4 人组成辩论队（不分辩位顺序），共有多少种不同组队方案？",
        "options": [
          "36",
          "126",
          "504",
          "3024"
        ],
        "answerIndex": 1,
        "hintEn": "Order does not matter, so compute ⁹C₄ = (9 × 8 × 7 × 6) / (4 × 3 × 2 × 1).",
        "hintZh": "选团队不计顺序，用组合 ⁹C₄ 计算，记得先约分再乘！",
        "explanationEn": "⁹C₄ = (9 × 8 × 7 × 6) / (4 × 3 × 2 × 1) = (9 × 8 × 7 × 6) / 24 = 9 × 7 × 2 = 126 teams.",
        "explanationZh": "⁹C₄ = (9×8×7×6) / (4×3×2×1) = 3024 / 24 = 126 种（3024 是忘记除以 4! 的排列数 ⁹P₄）。"
      },
      {
        "id": "prob-counting-q3",
        "promptEn": "How many 3-digit numbers greater than 500 can be formed using the digits {2, 4, 5, 7, 9} if NO digit may be repeated?",
        "promptZh": "用数字 {2, 4, 5, 7, 9} 组成没有重复数字且大于 500 的三位数，一共可以组成多少个？",
        "options": [
          "24",
          "36",
          "60",
          "75"
        ],
        "answerIndex": 1,
        "hintEn": "Fill the most restricted slot first: the hundreds digit can only be 5, 7, or 9 (3 choices).",
        "hintZh": "铁律“先填受限位”：百位只能选 5、7、9（3 种），再用完一个少一个填十位和个位。",
        "explanationEn": "Hundreds digit: 3 choices (5, 7, or 9). Tens digit: 4 remaining digits. Units digit: 3 remaining digits. Total = 3 × 4 × 3 = 36.",
        "explanationZh": "百位 3 种选法（5/7/9），十位剩 4 种，个位剩 3 种；乘法原理得 3 × 4 × 3 = 36 个（75 是允许重复数字的 3×5×5）。"
      },
      {
        "id": "prob-counting-q4",
        "promptEn": "Seven cards are numbered 1 to 7 (four odd and three even). Two cards are drawn together at random. What is the probability that BOTH cards are odd?",
        "promptZh": "7 张卡片标有数字 1 至 7（4 张奇数、3 张偶数），随机同时抽出 2 张。两张都是奇数的概率是多少？",
        "options": [
          "1/7",
          "2/7",
          "4/7",
          "16/49"
        ],
        "answerIndex": 1,
        "hintEn": "Compute ⁴C₂ / ⁷C₂ (or equivalently (4/7) × (3/6)).",
        "hintZh": "组合法 ⁴C₂ / ⁷C₂，或者无放回顺序法 (4/7) × (3/6)，两种思路答案一致！",
        "explanationEn": "Total pairs = ⁷C₂ = 21. Odd pairs = ⁴C₂ = 6. Probability = 6/21 = 2/7.",
        "explanationZh": "总抽法 ⁷C₂ = 21，两张皆奇数 ⁴C₂ = 6，概率 = 6/21 = 2/7（16/49 是误按有放回算的 (4/7)²）。"
      }
    ]
  }
];
