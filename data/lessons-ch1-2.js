// Auto-verified Victorian Curriculum V2.0 Year 10 & 10A lessons (LESSONS_CH1_2)
export const LESSONS_CH1_2 = [
  {
    "id": "num-indices",
    "chapterId": "ch1-number",
    "level": "Year 10",
    "vcaaCode": "VC2M10N01",
    "durationMin": 15,
    "titleEn": "Index Laws, Negative Indices & Scientific Notation",
    "titleZh": "指数律、负指数与科学记数法",
    "objectiveEn": "Apply index laws fluently to simplify algebraic expressions with zero and negative indices, and compute in scientific notation.",
    "objectiveZh": "熟练运用指数律化简含零指数与负指数的代数式，并准确完成科学记数法运算。",
    "summaryEn": "Index laws turn repeated multiplication and division of matching bases into simple addition, subtraction, and multiplication of exponents. Zero indices give 1 (for any non-zero base) and negative indices represent reciprocals rather than negative numbers. Scientific notation extends these same laws to very large and very small real-world measurements.",
    "summaryZh": "指数律的本质是降级运算：同底数乘除变成指数加减，幂的乘方变成指数相乘。最常见的两大坑是把 a⁰ 错写成 0（正确为 1，a ≠ 0），以及把负指数误解成负数（a⁻ⁿ 是倒数 1/aⁿ，只翻位置不改符号）。科学记数法计算后记得检查系数是否严格落在 1 ≤ a < 10 之间。",
    "keyFormulas": [
      {
        "labelEn": "Product & Quotient Laws",
        "labelZh": "同底数乘除律",
        "formula": "aᵐ × aⁿ = aᵐ⁺ⁿ ,   aᵐ ÷ aⁿ = aᵐ⁻ⁿ  (a ≠ 0)"
      },
      {
        "labelEn": "Power of a Power & Product",
        "labelZh": "幂的乘方与积的乘方",
        "formula": "(aᵐ)ⁿ = aᵐⁿ ,   (ab)ⁿ = aⁿbⁿ"
      },
      {
        "labelEn": "Zero & Negative Index Laws",
        "labelZh": "零指数与负指数定义",
        "formula": "a⁰ = 1 ,   a⁻ⁿ = 1 / aⁿ ,   (a / b)⁻ⁿ = (b / a)ⁿ  (a, b ≠ 0)"
      },
      {
        "labelEn": "Scientific Notation Form",
        "labelZh": "科学记数法标准形式",
        "formula": "a × 10ᵏ   where 1 ≤ a < 10 and k ∈ ℤ"
      }
    ],
    "workedExample": {
      "promptEn": "Simplify (3x⁻²y³)² ÷ (9x⁻⁵y⁴) and express your answer with positive indices only.",
      "promptZh": "化简 (3x⁻²y³)² ÷ (9x⁻⁵y⁴)，并将结果写成仅含正指数的形式。",
      "steps": [
        {
          "en": "Apply the power of a product law to the first bracket — remember to square the coefficient 3 as well: (3x⁻²y³)² = 3² × x⁽⁻²⁾×² × y³×² = 9x⁻⁴y⁶.",
          "zh": "先对第一个括号使用积的乘方，千万别漏掉给系数 3 平方：(3x⁻²y³)² = 9x⁻⁴y⁶。"
        },
        {
          "en": "Divide the coefficients and subtract indices for matching bases: (9 ÷ 9) × x⁻⁴⁻⁽⁻⁵⁾ × y⁶⁻⁴.",
          "zh": "系数相除，同底数字母指数相减：(9 ÷ 9) × x⁻⁴⁻⁽⁻⁵⁾ × y⁶⁻⁴。"
        },
        {
          "en": "Carefully simplify the double negative in the x-index: -4 - (-5) = -4 + 5 = 1, giving 1 × x¹y² = xy².",
          "zh": "小心处理 x 指数里的负负得正：-4 - (-5) = 1，y 的指数为 2，化简得 xy²。"
        }
      ],
      "answer": "xy²"
    },
    "diagram": {
      "type": "indices-scale",
      "captionEn": "Powers of 10 scale showing how negative indices shrink values toward zero without ever becoming negative.",
      "captionZh": "10 的幂次标尺图：直观展示负指数代表不断缩小为倒数，而非变成负数。"
    },
    "videos": [
      {
        "title": "Algebra Basics: Laws Of Exponents - Math Antics",
        "author": "mathantics",
        "url": "https://www.youtube.com/watch?v=LkhPRz7Hocg",
        "duration": "13:46",
        "viewsLabel": "4.1M 播放",
        "focusZh": "用高质量动画从零建立全部指数运算律的直觉，重点看乘除幂与零指数为何成立"
      },
      {
        "title": "Simplifying Exponents With Fractions, Variables, Negative Exponents, Multiplication & Division, Math",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=Zt2fdy3zrZU",
        "duration": "11:48",
        "viewsLabel": "4.2M 播放",
        "focusZh": "一步步精讲含负指数、分数与多层括号的综合化简题，对照澳洲 Year 10 考题风格"
      },
      {
        "title": "GCSE Maths - What do you do with Negative Powers? (Powers Part 5/6) (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=FvRDjFHg0E8",
        "duration": "2:57",
        "viewsLabel": "156K 播放",
        "focusZh": "3 分钟高清动画专门击破负指数（Negative Powers）为何等于倒数而非负数"
      }
    ],
    "interactiveLab": {
      "title": "Eddie Woo Further Indices Playlist",
      "provider": "Wootube Playlist",
      "url": "https://www.youtube.com/playlist?list=PL5KkMZvBpo5BMrygdJYxqIZ0aZwihKu0e",
      "noteZh": "澳洲名师 Eddie Woo 的进阶指数专题合集，贴合本地 Year 10 课堂讲解节奏。"
    },
    "glossary": [
      {
        "term": "Index / Indices (Exponent)",
        "zh": "指数（澳洲课堂常用 index，复数 indices）",
        "note": "In 5³, 5 is the base and 3 is the index (exponent)."
      },
      {
        "term": "Reciprocal",
        "zh": "倒数",
        "note": "Flipping a fraction upside down; a⁻ⁿ is the reciprocal of aⁿ."
      },
      {
        "term": "Scientific notation (Standard form)",
        "zh": "科学记数法",
        "note": "Writing numbers as a × 10ᵏ with 1 ≤ a < 10."
      },
      {
        "term": "Pronumeral",
        "zh": "字母变量 / 代数元",
        "note": "Standard Australian school term for a letter such as x or a representing a number."
      }
    ],
    "questions": [
      {
        "id": "num-indices-q1",
        "promptEn": "Simplify 4x³y⁻² × 3x⁻⁵y⁴ and express with positive indices only.",
        "promptZh": "化简 4x³y⁻² × 3x⁻⁵y⁴，结果只保留正指数。",
        "options": [
          "12x²y²",
          "12y² / x²",
          "7y² / x²",
          "12 / (x²y²)"
        ],
        "answerIndex": 1,
        "hintEn": "Multiply the coefficients (4 × 3), add indices of matching bases, then move any negative-index factor to the denominator.",
        "hintZh": "先把系数相乘（4 × 3），再把同底数指数相加，最后把负指数项移到分母。",
        "explanationEn": "4 × 3 = 12, x³⁺⁽⁻⁵⁾ = x⁻², and y⁻²⁺⁴ = y². Moving x⁻² to the denominator gives 12y² / x².",
        "explanationZh": "系数 4 × 3 = 12，x 的指数为 3 + (-5) = -2，y 的指数为 -2 + 4 = 2。将 x⁻² 移至分母，得 12y² / x²。"
      },
      {
        "id": "num-indices-q2",
        "promptEn": "Evaluate 5⁰ + 2⁻³ × 16 without a calculator.",
        "promptZh": "不使用计算器，求 5⁰ + 2⁻³ × 16 的值。",
        "options": [
          "2",
          "1/2",
          "3",
          "7"
        ],
        "answerIndex": 2,
        "hintEn": "Remember 5⁰ = 1 (not 0) and 2⁻³ = 1 / 2³ = 1/8.",
        "hintZh": "牢记 5⁰ = 1（不是 0！），且 2⁻³ = 1 / 2³ = 1/8。",
        "explanationEn": "5⁰ = 1 and 2⁻³ = 1/8. By order of operations, multiply first: (1/8) × 16 = 2, then 1 + 2 = 3.",
        "explanationZh": "5⁰ = 1，2⁻³ = 1/8。按先乘后加顺序：(1/8) × 16 = 2，再算 1 + 2 = 3。"
      },
      {
        "id": "num-indices-q3",
        "promptEn": "Simplify (2a⁻¹b²)⁻³ and write your answer using positive indices only.",
        "promptZh": "化简 (2a⁻¹b²)⁻³，并仅用正指数表示。",
        "options": [
          "a³ / (8b⁶)",
          "a³ / (6b⁶)",
          "8a³ / b⁶",
          "-8a³ / b⁶"
        ],
        "answerIndex": 0,
        "hintEn": "Raise EVERY factor inside the brackets — including the number 2 — to the power of -3.",
        "hintZh": "括号里的每一项（包括数字 2）都要取 -3 次方，注意 2⁻³ = 1/8 而非 -8 或 1/6。",
        "explanationEn": "(2a⁻¹b²)⁻³ = 2⁻³ × a⁽⁻¹⁾⁽⁻³⁾ × b²⁽⁻³⁾ = (1/8) × a³ × b⁻⁶ = a³ / (8b⁶).",
        "explanationZh": "逐项乘方得 2⁻³ · a³ · b⁻⁶ = (1/8)a³ · (1/b⁶) = a³ / (8b⁶)。"
      },
      {
        "id": "num-indices-q4",
        "promptEn": "A microchip feature is 4.5 × 10⁻⁷ m wide. What is the total width of 4 × 10⁴ identical features placed side by side, in scientific notation?",
        "promptZh": "某芯片结构宽 4.5 × 10⁻⁷ 米。把 4 × 10⁴ 个相同结构并排放置，总宽度用科学记数法表示是多少？",
        "options": [
          "1.8 × 10⁻⁴ m",
          "1.8 × 10⁻³ m",
          "18 × 10⁻³ m",
          "1.8 × 10⁻² m"
        ],
        "answerIndex": 3,
        "hintEn": "Multiply 4.5 × 4 and add the powers of 10, then adjust so the leading number is between 1 and 10.",
        "hintZh": "先算 4.5 × 4 与 10 的幂次相加，再把 18 改写成 1.8 × 10¹ 并调整指数。",
        "explanationEn": "(4.5 × 10⁻⁷) × (4 × 10⁴) = 18 × 10⁻³ = (1.8 × 10¹) × 10⁻³ = 1.8 × 10⁻² m.",
        "explanationZh": "乘积为 18 × 10⁻³，因为 18 ≥ 10 不符合标准形式，化为 1.8 × 10¹ × 10⁻³ = 1.8 × 10⁻² m。"
      }
    ]
  },
  {
    "id": "num-compound",
    "chapterId": "ch1-number",
    "level": "Year 10",
    "vcaaCode": "VC2M10N01",
    "durationMin": 14,
    "titleEn": "Compound Interest & Reducing-Balance Depreciation",
    "titleZh": "复利计算与余额递减折旧",
    "objectiveEn": "Model financial growth and decay using compound interest and reducing-balance depreciation formulas across different compounding periods.",
    "objectiveZh": "运用复利与余额递减折旧公式建立金融增长与衰减模型，并正确换算不同计息周期。",
    "summaryEn": "Compound interest earns \"interest on interest\" because each period multiplies the entire current balance by a constant growth factor (1 + r). When interest compounds monthly, quarterly, or fortnightly, you must divide the annual rate by the number of periods per year and multiply the number of years by the same factor. Reducing-balance depreciation uses the exact same exponential structure with a decay factor (1 - r).",
    "summaryZh": "复利的核心是“利滚利”——每过一个周期都把当前总额乘以增长因子 (1 + r)，它本质上是指数增长的金融体现。澳洲考题最高频的陷阱有两个：一是月复利/季复利时忘了同时把年利率除以 k、把年数乘以 k；二是把公式算出的本息合计 A 当成纯利息 I（忘了再减去本金 P）。余额递减折旧只需把加号换成减号 (1 - r)。",
    "keyFormulas": [
      {
        "labelEn": "Compound Interest (Final Amount)",
        "labelZh": "复利终值公式",
        "formula": "A = P(1 + r)ⁿ   and   I = A - P"
      },
      {
        "labelEn": "Non-Annual Compounding Adjustment",
        "labelZh": "非按年复利周期换算",
        "formula": "r = R / k ,   n = t × k   (k = 12 monthly, 4 quarterly, 26 fortnightly)"
      },
      {
        "labelEn": "Reducing-Balance Depreciation",
        "labelZh": "余额递减折旧公式",
        "formula": "V = P(1 - r)ⁿ"
      },
      {
        "labelEn": "Solving for Principal",
        "labelZh": "反求初始本金",
        "formula": "P = A / (1 + r)ⁿ"
      }
    ],
    "workedExample": {
      "promptEn": "Mia invests $8,000 at 6% p.a., compounded monthly, for 3 years. Find the final amount and the total interest earned, to the nearest cent.",
      "promptZh": "Mia 将 $8,000 存入年利率 6% p.a.、按月复利的账户，存期 3 年。求到期本息合计与总利息（精确到分）。",
      "steps": [
        {
          "en": "Convert the annual rate and time to monthly periods (k = 12): r = 6% ÷ 12 = 0.5% = 0.005 per month, and n = 3 × 12 = 36 months.",
          "zh": "按月复利（k = 12），同步换算每期利率与总期数：r = 6% ÷ 12 = 0.005，n = 3 × 12 = 36 个月。"
        },
        {
          "en": "Substitute P = 8000, r = 0.005, n = 36 into A = P(1 + r)ⁿ: A = 8000 × (1.005)³⁶.",
          "zh": "代入复利终值公式：A = 8000 × (1.005)³⁶。"
        },
        {
          "en": "Evaluate carefully without early rounding: (1.005)³⁶ ≈ 1.19668052, so A ≈ $9,573.44.",
          "zh": "中间过程保留足够小数位避免舍入误差：(1.005)³⁶ ≈ 1.19668052，得 A ≈ $9,573.44。"
        },
        {
          "en": "Subtract the original principal to find interest earned: I = $9,573.44 - $8,000 = $1,573.44.",
          "zh": "用终值减去本金得到纯利息：I = $9,573.44 - $8,000 = $1,573.44。"
        }
      ],
      "answer": "A = $9,573.44, Interest = $1,573.44"
    },
    "diagram": {
      "type": "compound-growth",
      "captionEn": "Comparison of linear simple interest versus curved exponential compound growth over time.",
      "captionZh": "单利（直线增长）与复利（指数曲线加速增长）随时间拉开差距的直观对比。"
    },
    "videos": [
      {
        "title": "Compound Interest Formula Explained, Investment, Monthly & Continuously, Word Problems, Algebra",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=P182Abv3fOk",
        "duration": "22:06",
        "viewsLabel": "2.5M 播放",
        "focusZh": "系统讲透复利公式 A = P(1 + r/n)^(nt)、按月/按季计息与典型应用题（可按需分段看）"
      },
      {
        "title": "Compound Interest and Depreciation",
        "author": "Maths Genie",
        "url": "https://www.youtube.com/watch?v=1C0WUwl2LsU",
        "duration": "17:23",
        "viewsLabel": "538K 播放",
        "focusZh": "专门对比复利增长与余额递减折旧（Depreciation）的乘数写法与高频考点"
      },
      {
        "title": "What Is Compound Interest? | Investopedia",
        "author": "Investopedia",
        "url": "https://www.youtube.com/watch?v=wf91rEGw88Q",
        "duration": "2:00",
        "viewsLabel": "2.1M 播放",
        "focusZh": "2 分钟动画直观感受复利与单利长期差距，快速建立金融数学直觉"
      }
    ],
    "interactiveLab": {
      "title": "Compound Interest & Depreciation Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/snTNQAgy",
      "noteZh": "拖动利率、本金与计息频率滑块，实时观察复利曲线与折旧曲线的弯曲变化。"
    },
    "glossary": [
      {
        "term": "Per annum (p.a.)",
        "zh": "每年（年利率缩写）",
        "note": "Latin for \"per year\"; always check whether compounding is more frequent than p.a."
      },
      {
        "term": "Principal (P)",
        "zh": "本金 / 初始价值",
        "note": "The starting sum invested, borrowed, or the original purchase price of an asset."
      },
      {
        "term": "Compounding period",
        "zh": "计息周期 / 复利周期",
        "note": "How often interest is calculated and added to the balance (e.g. monthly, quarterly, fortnightly)."
      },
      {
        "term": "Reducing-balance depreciation",
        "zh": "余额递减折旧",
        "note": "Asset value drops by a fixed percentage of its current value each period: V = P(1 - r)ⁿ."
      }
    ],
    "questions": [
      {
        "id": "num-compound-q1",
        "promptEn": "$5,000 is invested at 8% p.a., compounded quarterly for 2 years. Which expression gives the final amount A?",
        "promptZh": "将 $5,000 按年利率 8% p.a.、每季度复利投资 2 年，哪个算式表示最终本息合计 A？",
        "options": [
          "5000(1.08)²",
          "5000(1.02)⁸",
          "5000(1.04)⁸",
          "5000(1.02)²"
        ],
        "answerIndex": 1,
        "hintEn": "Quarterly means 4 compounding periods per year: divide 8% by 4 and multiply 2 years by 4.",
        "hintZh": "季度复利每年计息 4 次：利率除以 4，年数乘以 4。",
        "explanationEn": "Quarterly rate r = 8% ÷ 4 = 2% = 0.02, and total periods n = 2 × 4 = 8. Hence A = 5000(1.02)⁸.",
        "explanationZh": "每季利率 r = 8% ÷ 4 = 0.02，总计息期数 n = 2 × 4 = 8，所以 A = 5000(1.02)⁸。"
      },
      {
        "id": "num-compound-q2",
        "promptEn": "A laptop purchased for $2,000 depreciates at 20% p.a. using reducing-balance depreciation. What is its value after 3 years?",
        "promptZh": "一台 $2,000 购入的笔记本电脑按每年 20% 进行余额递减折旧，3 年后价值多少？",
        "options": [
          "$800",
          "$1,280",
          "$1,024",
          "$1,600"
        ],
        "answerIndex": 2,
        "hintEn": "Each year the laptop keeps 80% (0.8) of its previous year value — do NOT subtract $400 three times.",
        "hintZh": "每年保留上年价值的 80%（即乘以 0.8），不要误用直线折旧每年减 $400。",
        "explanationEn": "V = 2000 × (1 - 0.20)³ = 2000 × 0.8³ = 2000 × 0.512 = $1,024.",
        "explanationZh": "代入折旧公式：V = 2000 × (0.8)³ = 2000 × 0.512 = $1,024。"
      },
      {
        "id": "num-compound-q3",
        "promptEn": "$10,000 is invested at 10% p.a. compounded annually for 2 years. How much MORE interest does it earn than simple interest at the same rate and duration?",
        "promptZh": "$10,000 按 10% p.a. 每年复利投资 2 年，比同利率同期限的单利多赚多少利息？",
        "options": [
          "$100",
          "$200",
          "$1,000",
          "$2,100"
        ],
        "answerIndex": 0,
        "hintEn": "Compute compound interest I_c = A - P and simple interest I_s = Prt, then find I_c - I_s.",
        "hintZh": "分别算出复利纯利息与单利纯利息，再相减（其实就是第一年利息 $1,000 在第二年产生的利息）。",
        "explanationEn": "Compound final amount A = 10000(1.1)² = $12,100, so I_c = $2,100. Simple interest I_s = 10000 × 0.10 × 2 = $2,000. The difference is $2,100 - $2,000 = $100.",
        "explanationZh": "复利终值 $12,100，复利利息 $2,100；单利利息 10000 × 10% × 2 = $2,000，两者相差 $100。"
      },
      {
        "id": "num-compound-q4",
        "promptEn": "After 3 years at 10% p.a. compounded annually, an investment grows to $5,324. What was the original principal P?",
        "promptZh": "某笔投资按 10% p.a. 每年复利 3 年后增长至 $5,324，最初投入的本金 P 是多少？",
        "options": [
          "$3,726.80",
          "$4,100",
          "$4,324",
          "$4,000"
        ],
        "answerIndex": 3,
        "hintEn": "Rearrange A = P(1 + r)ⁿ to P = A ÷ (1.1)³, noting that 1.1³ = 1.331.",
        "hintZh": "由 A = P(1 + r)ⁿ 反推 P = A ÷ (1.1)³，其中 1.1³ = 1.331。",
        "explanationEn": "P = 5324 ÷ (1.1)³ = 5324 ÷ 1.331 = $4,000. Check: 4000 × 1.1³ = 5324.",
        "explanationZh": "P = 5324 ÷ 1.331 = $4,000。验算：4000 × 1.1³ = 5324，完全吻合。"
      }
    ]
  },
  {
    "id": "num-surds",
    "chapterId": "ch1-number",
    "level": "10A",
    "vcaaCode": "VC2M10AN02",
    "durationMin": 16,
    "titleEn": "Surds: Simplifying, Operations & Expanding",
    "titleZh": "根式（Surds）：化简、加减与乘法展开",
    "objectiveEn": "Identify irrational surds, simplify them into simplest surd form, and perform addition, subtraction, multiplication, and binomial expansion accurately.",
    "objectiveZh": "识别无理根式，熟练化为最简根式，并准确进行根式加减、乘法及括号展开运算。",
    "summaryEn": "A surd is an irrational root such as √2 or √5 that cannot be written as an exact fraction, making it essential for exact answers in VCE Mathematical Methods. Simplifying a surd means extracting the largest perfect-square factor from under the root sign. Just like algebra, only \"like surds\" with the same radicand can be added or subtracted, while multiplication combines numbers inside the root.",
    "summaryZh": "Surd（无理根式）是 VCE Mathematical Methods 中保留精确值（exact value）的基石，切忌随手按计算器四舍五入。化简根式一定要找最大的完全平方数因子（如 √72 = 6√2，而不是停在 2√18）。两大高频雷区：一是误以为 √(a + b) = √a + √b（绝对错误！），二是展开 (√5 - 2)² 时漏掉中间交叉项 -4√5。",
    "keyFormulas": [
      {
        "labelEn": "Multiplication & Division of Surds",
        "labelZh": "根式乘除法法则",
        "formula": "√a × √b = √(ab) ,   √a ÷ √b = √(a / b)   (a ≥ 0, b > 0)"
      },
      {
        "labelEn": "Simplifying Surds",
        "labelZh": "提取完全平方数化简",
        "formula": "√(a²b) = a√b   (a ≥ 0, b ≥ 0)"
      },
      {
        "labelEn": "Collecting Like Surds",
        "labelZh": "合并同类根式",
        "formula": "m√a ± n√a = (m ± n)√a   (√(a + b) ≠ √a + √b)"
      },
      {
        "labelEn": "Perfect Square & Difference of Squares",
        "labelZh": "根式完全平方与平方差",
        "formula": "(√a ± √b)² = a ± 2√(ab) + b ,   (√a - √b)(√a + √b) = a - b"
      }
    ],
    "workedExample": {
      "promptEn": "Simplify √72 + 2√18 - √50 into simplest surd form.",
      "promptZh": "将 √72 + 2√18 - √50 化简为最简根式形式。",
      "steps": [
        {
          "en": "Pull out the largest perfect square factor from each surd: √72 = √(36 × 2) = 6√2, √18 = √(9 × 2) = 3√2, and √50 = √(25 × 2) = 5√2.",
          "zh": "分别提取每个被开方数中最大的完全平方数：√72 = 6√2，√18 = 3√2，√50 = 5√2。"
        },
        {
          "en": "Substitute each simplified surd back into the expression: 6√2 + 2(3√2) - 5√2 = 6√2 + 6√2 - 5√2.",
          "zh": "代回原式并把系数相乘：6√2 + 2(3√2) - 5√2 = 6√2 + 6√2 - 5√2。"
        },
        {
          "en": "Combine the coefficients of the like surd √2: (6 + 6 - 5)√2 = 7√2.",
          "zh": "合并同类根式 √2 的系数：(6 + 6 - 5)√2 = 7√2。"
        }
      ],
      "answer": "7√2"
    },
    "diagram": {
      "type": "surds-pythag",
      "captionEn": "Right-angled triangles with legs 1, 1 and 1, √2 show exact geometric lengths √2 and √3 on the number line.",
      "captionZh": "借助直角三角形勾股定理直观构造 √2、√3，理解无理根式对应真实精确的几何长度。"
    },
    "videos": [
      {
        "title": "GCSE Maths - What on Earth are Surds??? And How do You Simplify Them? (Part 1/3) (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=wzAotwNPhm8",
        "duration": "5:37",
        "viewsLabel": "1.3M 播放",
        "focusZh": "高颜值动画讲清什么是 Surds（根式），以及如何用最大完全平方数快速化简"
      },
      {
        "title": "GCSE Maths - Surd Rules and Simplifying Expressions Containing Surds (Part 2/3) (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=ApPCgZWxzro",
        "duration": "7:51",
        "viewsLabel": "427K 播放",
        "focusZh": "紧接上一节，精讲根式乘除、合并同类根式与展开含根式括号的常见陷阱"
      },
      {
        "title": "Simplifying Radicals With Variables, Exponents, Fractions, Cube Roots - Algebra",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=Llrngdh3Rrg",
        "duration": "11:52",
        "viewsLabel": "2.9M 播放",
        "focusZh": "海量阶梯例题手写演示复杂根式化简，适合边暂停边自己算一遍"
      }
    ],
    "interactiveLab": {
      "title": "Simplifying Surds Practice Lab",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/n24Mj5F3#material/g7UAQHDK",
      "noteZh": "互动刷题练习：随机生成根式化简题并即时反馈，练熟 4、9、16、25、36、49 等平方因数。"
    },
    "glossary": [
      {
        "term": "Surd",
        "zh": "无理根式",
        "note": "An irrational number written with a root sign, like √3 or 2√5 (whereas √9 = 3 is NOT a surd)."
      },
      {
        "term": "Radicand",
        "zh": "被开方数",
        "note": "The expression inside the radical (√) sign; in 5√7, the radicand is 7."
      },
      {
        "term": "Like surds",
        "zh": "同类根式",
        "note": "Surds with identical simplified radicands, such as 3√2 and -7√2, which can be added or subtracted."
      },
      {
        "term": "Exact value",
        "zh": "精确值",
        "note": "An unrounded answer kept in surd, fraction, or π form — mandatory in Year 10A and VCE Methods."
      }
    ],
    "questions": [
      {
        "id": "num-surds-q1",
        "promptEn": "Express √108 in simplest surd form.",
        "promptZh": "将 √108 化为最简根式。",
        "options": [
          "3√12",
          "6√3",
          "9√2",
          "18√3"
        ],
        "answerIndex": 1,
        "hintEn": "Find the largest perfect square that divides evenly into 108 (try 36).",
        "hintZh": "找能整除 108 的最大完全平方数（36 × 3 = 108），注意 3√12 还没化简到底。",
        "explanationEn": "108 = 36 × 3, so √108 = √36 × √3 = 6√3. Note that 3√12 is incomplete because √12 = 2√3.",
        "explanationZh": "108 = 36 × 3，因此 √108 = 6√3。选项 3√12 中的 √12 还可继续化为 2√3，不是最简形式。"
      },
      {
        "id": "num-surds-q2",
        "promptEn": "Simplify 3√12 - √27 + 2√3.",
        "promptZh": "化简 3√12 - √27 + 2√3。",
        "options": [
          "5√3",
          "4√3",
          "3√3",
          "11√3"
        ],
        "answerIndex": 0,
        "hintEn": "First rewrite √12 as 2√3 and √27 as 3√3 so all terms become like surds.",
        "hintZh": "先把 √12 化为 2√3、√27 化为 3√3，变成同类根式后再合并系数。",
        "explanationEn": "3√12 = 3(2√3) = 6√3 and √27 = 3√3. Collecting like surds: 6√3 - 3√3 + 2√3 = 5√3.",
        "explanationZh": "3√12 = 6√3，√27 = 3√3，合并得 (6 - 3 + 2)√3 = 5√3。"
      },
      {
        "id": "num-surds-q3",
        "promptEn": "Expand and simplify (2√3 - 1)(√3 + 4).",
        "promptZh": "展开并化简 (2√3 - 1)(√3 + 4)。",
        "options": [
          "2 + 9√3",
          "10 + 7√3",
          "2 + 7√3",
          "6 + 7√3"
        ],
        "answerIndex": 2,
        "hintEn": "Use FOIL carefully and remember √3 × √3 = 3.",
        "hintZh": "按多项式展开四项逐一相乘，注意 2√3 × √3 = 2 × 3 = 6。",
        "explanationEn": "2√3(√3) + 2√3(4) - 1(√3) - 1(4) = 6 + 8√3 - √3 - 4 = 2 + 7√3.",
        "explanationZh": "逐项展开得 6 + 8√3 - √3 - 4 = (6 - 4) + (8 - 1)√3 = 2 + 7√3。"
      },
      {
        "id": "num-surds-q4",
        "promptEn": "Expand and simplify (√5 - 2)².",
        "promptZh": "展开并化简 (√5 - 2)²。",
        "options": [
          "1",
          "9",
          "9 - 2√5",
          "9 - 4√5"
        ],
        "answerIndex": 3,
        "hintEn": "Use (a - b)² = a² - 2ab + b² — do not forget the middle term -2ab!",
        "hintZh": "套用完全平方公式 (a - b)² = a² - 2ab + b²，切勿漏掉中间项 -2ab。",
        "explanationEn": "(√5 - 2)² = (√5)² - 2(√5)(2) + 2² = 5 - 4√5 + 4 = 9 - 4√5.",
        "explanationZh": "展开得 (√5)² - 2 × √5 × 2 + 2² = 5 - 4√5 + 4 = 9 - 4√5。"
      }
    ]
  },
  {
    "id": "num-fractional",
    "chapterId": "ch1-number",
    "level": "10A",
    "vcaaCode": "VC2M10AN02",
    "durationMin": 16,
    "titleEn": "Fractional Indices & Rationalising the Denominator",
    "titleZh": "分数指数与分母有理化",
    "objectiveEn": "Convert seamlessly between fractional indices and radical form, evaluate rational powers without a calculator, and rationalise monomial and binomial surd denominators.",
    "objectiveZh": "在分数指数与根号形式间自如转换，无计算器求解分数次幂，并掌握单项式与二项式分母有理化。",
    "summaryEn": "Fractional indices unify roots and powers into one consistent algebra system: in aᵐ⁄ⁿ, the denominator n is the root and the numerator m is the power. Taking the root first before raising to the power keeps mental arithmetic small and error-free. Rationalising the denominator clears surds from the bottom of a fraction using √b / √b for single surds or the conjugate pair for binomial denominators.",
    "summaryZh": "分数指数把开方和乘方统一进指数律，口诀是“分母开方、分子乘方”（aᵐ⁄ⁿ = (ⁿ√a)ᵐ）。手算时强烈建议“先开方把数变小，再乘方”，算 16³⁄⁴ 先算 ⁴√16 = 2 再算 2³ = 8 轻松十倍。分母有理化遇到二项式 √a - √b 时，分子分母同乘共轭式 √a + √b，利用平方差公式一举消去根号。",
    "keyFormulas": [
      {
        "labelEn": "Unit Fractional Index",
        "labelZh": "单位分数指数（开 n 次方）",
        "formula": "a¹⁄ⁿ = ⁿ√a   (n ∈ ℤ⁺)"
      },
      {
        "labelEn": "General Rational Index",
        "labelZh": "一般分数指数（先开方更易算）",
        "formula": "aᵐ⁄ⁿ = (ⁿ√a)ᵐ = ⁿ√(aᵐ)"
      },
      {
        "labelEn": "Rationalising a Single Surd",
        "labelZh": "单项根式分母有理化",
        "formula": "a / √b = (a√b) / b   (b > 0)"
      },
      {
        "labelEn": "Rationalising with a Conjugate",
        "labelZh": "二项根式共轭有理化",
        "formula": "1 / (√a - √b) = (√a + √b) / (a - b)   (a ≠ b)"
      }
    ],
    "workedExample": {
      "promptEn": "Rationalise the denominator and simplify: 6 / (√5 - √2).",
      "promptZh": "将 6 / (√5 - √2) 进行分母有理化并化简。",
      "steps": [
        {
          "en": "Identify the conjugate of the denominator (√5 - √2): flip the middle sign to get (√5 + √2).",
          "zh": "写出分母 √5 - √2 的共轭式（只改变中间加减号）：√5 + √2。"
        },
        {
          "en": "Multiply both numerator and denominator by (√5 + √2): [6(√5 + √2)] / [(√5 - √2)(√5 + √2)].",
          "zh": "分子分母同乘共轭式：[6(√5 + √2)] / [(√5 - √2)(√5 + √2)]。"
        },
        {
          "en": "Expand the denominator with difference of two squares: (√5)² - (√2)² = 5 - 2 = 3.",
          "zh": "分母套用平方差公式，根号彻底消失：(√5)² - (√2)² = 5 - 2 = 3。"
        },
        {
          "en": "Cancel the common factor of 3 between numerator and denominator: 6(√5 + √2) / 3 = 2(√5 + √2) = 2√5 + 2√2.",
          "zh": "分子先别急着展开，直接与分母 3 约分得 2(√5 + √2) = 2√5 + 2√2。"
        }
      ],
      "answer": "2√5 + 2√2"
    },
    "diagram": {
      "type": "fractional-root",
      "captionEn": "Mapping the fractional exponent m/n: denominator n takes the root first, then numerator m raises to the power.",
      "captionZh": "分数指数 m/n 结构示意图：分母 n 决定开几次方，分子 m 决定做几次幂。"
    },
    "videos": [
      {
        "title": "GCSE Maths - What to do when Powers are Fractions (Powers Part 6/6) (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=DvNYkbafpIY",
        "duration": "6:55",
        "viewsLabel": "217K 播放",
        "focusZh": "清晰动画讲透分数指数 a^(m/n) 的「先开根再乘方」巧算与负分数指数"
      },
      {
        "title": "Fractional Exponents",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=GipavLCnke0",
        "duration": "11:32",
        "viewsLabel": "1.7M 播放",
        "focusZh": "完整带刷分数指数与负分数指数的数值及代数化简题"
      },
      {
        "title": "GCSE Maths - How to Rationalise the Denominator of a Surd (Part 3/3) (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=-5Z0xfYr0yE",
        "duration": "5:28",
        "viewsLabel": "494K 播放",
        "focusZh": "高清动画演示单项与共轭二项分母有理化（Rationalising the Denominator）"
      }
    ],
    "interactiveLab": {
      "title": "Dividing & Rationalising Surds Lab",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/n24Mj5F3#material/nufHUrek",
      "noteZh": "在互动题库中演练根式除法与分母有理化，检验每一步约分是否彻底。"
    },
    "glossary": [
      {
        "term": "Fractional (rational) index",
        "zh": "分数指数 / 有理指数",
        "note": "An exponent written as a fraction m/n representing both a root (n) and a power (m)."
      },
      {
        "term": "Rationalise the denominator",
        "zh": "分母有理化",
        "note": "Rewriting a fraction so that no surd (irrational root) remains in the denominator."
      },
      {
        "term": "Conjugate (surd conjugate)",
        "zh": "共轭根式",
        "note": "For √a - √b, the conjugate is √a + √b; multiplying them produces the rational number a - b."
      },
      {
        "term": "Difference of two squares (DOTS)",
        "zh": "平方差公式",
        "note": "The identity (a - b)(a + b) = a² - b², the engine behind binomial rationalisation."
      }
    ],
    "questions": [
      {
        "id": "num-fractional-q1",
        "promptEn": "Evaluate 16³⁄⁴ without a calculator.",
        "promptZh": "不使用计算器，求 16³⁄⁴ 的值。",
        "options": [
          "12",
          "8",
          "4",
          "64"
        ],
        "answerIndex": 1,
        "hintEn": "Take the 4th root of 16 first (which number to the power of 4 equals 16?), then cube the result.",
        "hintZh": "先开 4 次方（几的 4 次方等于 16？），再做 3 次方，切忌算成 16 × 3/4。",
        "explanationEn": "16³⁄⁴ = (⁴√16)³ = 2³ = 8.",
        "explanationZh": "16 的 4 次方根为 2，再立方得 2³ = 8。"
      },
      {
        "id": "num-fractional-q2",
        "promptEn": "Evaluate 27⁻²⁄³ as an exact fraction.",
        "promptZh": "求 27⁻²⁄³ 的精确分数值。",
        "options": [
          "-9",
          "-1/9",
          "1/9",
          "1/18"
        ],
        "answerIndex": 2,
        "hintEn": "The negative sign flips the power to the denominator: 1 / 27²⁄³. Then take the cube root of 27 before squaring.",
        "hintZh": "负指数先取倒数变成 1 / 27²⁄³，再把 27 先开立方得 3，然后平方。",
        "explanationEn": "27⁻²⁄³ = 1 / (³√27)² = 1 / 3² = 1/9.",
        "explanationZh": "27⁻²⁄³ = 1 / (³√27)² = 1 / 3² = 1/9（负指数绝不产生负号）。"
      },
      {
        "id": "num-fractional-q3",
        "promptEn": "Rationalise the denominator of 10 / √5 and simplify completely.",
        "promptZh": "对 10 / √5 进行分母有理化并化到最简。",
        "options": [
          "2√5",
          "5√2",
          "10√5",
          "√5 / 2"
        ],
        "answerIndex": 0,
        "hintEn": "Multiply top and bottom by √5, then simplify 10 / 5.",
        "hintZh": "分子分母同乘 √5，再将整数 10 与分母 5 约分。",
        "explanationEn": "(10 / √5) × (√5 / √5) = 10√5 / 5 = 2√5.",
        "explanationZh": "(10 × √5) / (√5 × √5) = 10√5 / 5 = 2√5。"
      },
      {
        "id": "num-fractional-q4",
        "promptEn": "Rationalise the denominator of 4 / (√7 - √3) and simplify.",
        "promptZh": "对 4 / (√7 - √3) 进行分母有理化并化简。",
        "options": [
          "√7 - √3",
          "4√7 + 4√3",
          "(√7 + √3) / 4",
          "√7 + √3"
        ],
        "answerIndex": 3,
        "hintEn": "Multiply numerator and denominator by the conjugate (√7 + √3) and simplify the denominator 7 - 3.",
        "hintZh": "分子分母同乘共轭式 (√7 + √3)，分母利用平方差变为 7 - 3 = 4 后与分子约分。",
        "explanationEn": "4(√7 + √3) / [(√7 - √3)(√7 + √3)] = 4(√7 + √3) / (7 - 3) = 4(√7 + √3) / 4 = √7 + √3.",
        "explanationZh": "分母 (√7)² - (√3)² = 7 - 3 = 4，与分子的 4 直接约掉，剩下 √7 + √3。"
      }
    ]
  },
  {
    "id": "lin-equations",
    "chapterId": "ch2-linear",
    "level": "Year 10",
    "vcaaCode": "VC2M10A01",
    "durationMin": 15,
    "titleEn": "Linear Equations, Algebraic Fractions & Rearranging Formulas",
    "titleZh": "线性方程、代数分式与公式变形",
    "objectiveEn": "Solve linear equations involving algebraic fractions, identify restricted domain values, and transpose literal formulas to make any pronumeral the subject.",
    "objectiveZh": "熟练求解含代数分式的线性方程，识别分母不为零的限制条件，并把任意字母设为公式主元。",
    "summaryEn": "When solving equations with algebraic fractions, multiplying every term on both sides by the lowest common denominator (LCD) clears denominators cleanly in one step. Rearranging (transposing) a formula uses the same inverse operations; if the target pronumeral appears twice, collect those terms on one side and factor it out. Always note restricted values that would make any denominator zero.",
    "summaryZh": "解含分母方程的最高效策略是“两边每一项同乘最小公分母（LCD）”，但最容易犯两个低级错误：一是忘了给不含分母的常数项也乘 LCD，二是减号后跟分式时没加括号导致分子漏变号。公式变形时若目标字母出现两次（例如在分子分母各一次），固定套路是：去分母 → 移项归拢 → 提取公因式 → 除系数。",
    "keyFormulas": [
      {
        "labelEn": "Clearing Denominators",
        "labelZh": "去分母法（同乘最小公分母）",
        "formula": "A/p - B/q = c  ⇒  qA - pB = pqc   (p, q ≠ 0)"
      },
      {
        "labelEn": "Cross-Multiplication",
        "labelZh": "比例式交叉相乘",
        "formula": "A / B = C / D  ⇒  AD = BC   (B ≠ 0, D ≠ 0)"
      },
      {
        "labelEn": "Factoring to Isolate a Repeated Subject",
        "labelZh": "目标字母出现两次时提公因式",
        "formula": "ax + bx = c  ⇒  x(a + b) = c  ⇒  x = c / (a + b)   (a + b ≠ 0)"
      },
      {
        "labelEn": "Restricted Values (Domain Check)",
        "labelZh": "分母限制条件（定义域检查）",
        "formula": "For 1 / (x - k), always require x ≠ k"
      }
    ],
    "workedExample": {
      "promptEn": "Make x the subject of the formula y = (3x + 2) / (x - 1), where x ≠ 1 and y ≠ 3.",
      "promptZh": "将公式 y = (3x + 2) / (x - 1)（其中 x ≠ 1 且 y ≠ 3）变形，使 x 成为主元（subject）。",
      "steps": [
        {
          "en": "Multiply both sides by (x - 1) to clear the denominator, then expand: y(x - 1) = 3x + 2  ⇒  xy - y = 3x + 2.",
          "zh": "两边同乘 (x - 1) 去分母并展开：xy - y = 3x + 2。"
        },
        {
          "en": "Move every term containing x to the left-hand side and all other terms to the right: xy - 3x = y + 2.",
          "zh": "把所有含 x 的项移到左边，不含 x 的项移到右边：xy - 3x = y + 2。"
        },
        {
          "en": "Factor x out on the left-hand side so x appears only once: x(y - 3) = y + 2.",
          "zh": "左边提取公因式 x，让 x 只出现一次：x(y - 3) = y + 2。"
        },
        {
          "en": "Divide both sides by (y - 3) (valid since y ≠ 3): x = (y + 2) / (y - 3).",
          "zh": "两边同除以 (y - 3)（要求 y ≠ 3），得 x = (y + 2) / (y - 3)。"
        }
      ],
      "answer": "x = (y + 2) / (y - 3)"
    },
    "diagram": {
      "type": "formula-balance",
      "captionEn": "Balance model of formula transposition: every inverse operation applied to one side must mirror on the other.",
      "captionZh": "天平变形示意图：每次移项、乘除或开方都必须在等号两边同步执行逆运算。"
    },
    "videos": [
      {
        "title": "How To Solve Linear Equations With Fractions",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=GYNK6NDNEFk",
        "duration": "5:36",
        "viewsLabel": "1.1M 播放",
        "focusZh": "5 分钟拿下含分母一元一次方程的最小公倍数（LCD）去分母标准步骤"
      },
      {
        "title": "GCSE Maths - How to Rearrange Formulas (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=_BYxuxEIZqw",
        "duration": "4:16",
        "viewsLabel": "625K 播放",
        "focusZh": "精炼动画演示公式变形（Rearranging Formulas / Changing the Subject）核心顺序"
      },
      {
        "title": "GCSE Maths - Rearranging Formulas Part 2 - When The Subject Appears Twice (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=5lcefrczJlE",
        "duration": "7:35",
        "viewsLabel": "220K 播放",
        "focusZh": "专攻高分题型：目标字母出现两次时如何移项并提取公因式（Factorise）求解"
      }
    ],
    "interactiveLab": {
      "title": "Eddie Woo Further Algebraic Techniques Playlist",
      "provider": "Wootube Playlist",
      "url": "https://www.youtube.com/playlist?list=PL5KkMZvBpo5ATGZobbZgt78rXma1cidQB",
      "noteZh": "进阶代数技巧专题播放列表，涵盖分式化简、方程变形与常见易错点。"
    },
    "glossary": [
      {
        "term": "Subject of a formula",
        "zh": "公式的主元",
        "note": "The pronumeral standing alone on one side of the equation (e.g. A in A = πr²)."
      },
      {
        "term": "Transpose / Rearrange",
        "zh": "公式变形 / 移项换主元",
        "note": "Rewriting an equation to isolate a different pronumeral as the subject."
      },
      {
        "term": "Lowest common denominator (LCD)",
        "zh": "最小公分母",
        "note": "The smallest common multiple of all denominators in an equation."
      },
      {
        "term": "Restricted value",
        "zh": "受限值 / 增根禁区",
        "note": "Any value of a pronumeral that makes a denominator equal to zero (undefined)."
      }
    ],
    "questions": [
      {
        "id": "lin-equations-q1",
        "promptEn": "Solve (2x + 1) / 3 - (x - 1) / 2 = 2.",
        "promptZh": "解方程 (2x + 1) / 3 - (x - 1) / 2 = 2。",
        "options": [
          "x = 7",
          "x = 13",
          "x = -3",
          "x = 9"
        ],
        "answerIndex": 0,
        "hintEn": "Multiply ALL three terms by 6, and keep brackets around (x - 1) after the minus sign!",
        "hintZh": "两边所有项（包括右边的 2）都乘以 6，且减号后的 (x - 1) 一定要保留括号。",
        "explanationEn": "Multiply by 6: 2(2x + 1) - 3(x - 1) = 12 ⇒ 4x + 2 - 3x + 3 = 12 ⇒ x + 5 = 12 ⇒ x = 7.",
        "explanationZh": "同乘 6 得 2(2x + 1) - 3(x - 1) = 12，展开注意 -3(-1) = +3：4x + 2 - 3x + 3 = 12，解得 x = 7。"
      },
      {
        "id": "lin-equations-q2",
        "promptEn": "Rearrange the kinematics formula v² = u² + 2as to make a the subject (s ≠ 0).",
        "promptZh": "将运动学公式 v² = u² + 2as 变形，使加速度 a 成为主元（s ≠ 0）。",
        "options": [
          "a = (v² + u²) / (2s)",
          "a = (v² - u²) / (2s)",
          "a = v² - u² / (2s)",
          "a = (v - u)² / (2s)"
        ],
        "answerIndex": 1,
        "hintEn": "Subtract u² from both sides first, then divide the entire expression (v² - u²) by 2s.",
        "hintZh": "先两边减去 u²，再把整个 (v² - u²) 一起除以 2s（注意 v² - u² ≠ (v - u)²）。",
        "explanationEn": "v² - u² = 2as. Dividing the whole left-hand side by 2s gives a = (v² - u²) / (2s).",
        "explanationZh": "移项得 2as = v² - u²，两边整体除以 2s 得 a = (v² - u²) / (2s)。"
      },
      {
        "id": "lin-equations-q3",
        "promptEn": "Make r the subject of the simple-interest formula A = P(1 + rt), assuming P ≠ 0 and t ≠ 0.",
        "promptZh": "将单利终值公式 A = P(1 + rt) 变形，把 r 设为公式主元（P ≠ 0, t ≠ 0）。",
        "options": [
          "r = A / (Pt) - 1",
          "r = (A - 1) / (Pt)",
          "r = (A - P) / (Pt)",
          "r = (A + P) / (Pt)"
        ],
        "answerIndex": 2,
        "hintEn": "Expand to A = P + Prt first (or divide by P first), isolate Prt, then divide by Pt.",
        "hintZh": "可先展开为 A = P + Prt，再移项得 Prt = A - P，最后两边同除以 Pt。",
        "explanationEn": "Expanding gives A = P + Prt ⇒ Prt = A - P ⇒ r = (A - P) / (Pt).",
        "explanationZh": "展开得 A = P + Prt，移项 Prt = A - P，除以 Pt 即得 r = (A - P) / (Pt)。"
      },
      {
        "id": "lin-equations-q4",
        "promptEn": "Solve 2 / (x - 3) = 4 / (x + 1), where x ≠ 3 and x ≠ -1.",
        "promptZh": "解分式方程 2 / (x - 3) = 4 / (x + 1)（x ≠ 3 且 x ≠ -1）。",
        "options": [
          "x = -5",
          "x = 3",
          "x = 5",
          "x = 7"
        ],
        "answerIndex": 3,
        "hintEn": "Cross-multiply to get 2(x + 1) = 4(x - 3), expand, and check your answer is not 3 or -1.",
        "hintZh": "交叉相乘得 2(x + 1) = 4(x - 3)，展开求解后再检验分母不为零。",
        "explanationEn": "2(x + 1) = 4(x - 3) ⇒ 2x + 2 = 4x - 12 ⇒ 14 = 2x ⇒ x = 7. Since 7 ≠ 3 and 7 ≠ -1, x = 7 is valid.",
        "explanationZh": "交叉相乘得 2x + 2 = 4x - 12，解得 2x = 14 即 x = 7；代入检验分母非零且两边均为 1/2。"
      }
    ]
  },
  {
    "id": "lin-inequalities",
    "chapterId": "ch2-linear",
    "level": "Year 10",
    "vcaaCode": "VC2M10A02",
    "durationMin": 13,
    "titleEn": "Linear Inequalities & Number-Line Representation",
    "titleZh": "线性不等式与数轴表示",
    "objectiveEn": "Solve single and compound linear inequalities, reverse inequality signs accurately when multiplying or dividing by negatives, and represent solution sets on a number line.",
    "objectiveZh": "准确求解一元线性不等式及双边复合不等式，牢记乘除负数变号规则，并用数轴规范表示解集。",
    "summaryEn": "Linear inequalities (often called inequations in Australian textbooks) are solved almost identically to equations, with one golden exception: multiplying or dividing both sides by a negative number flips the inequality sign. On a number line, an open (hollow) circle marks an excluded endpoint (< or >) while a closed (solid) dot marks an included endpoint (≤ or ≥). In word problems, always check whether the answer requires a strict inequality and a whole-number round-up.",
    "summaryZh": "澳洲教材常把不等式称为 inequation。解不等式几乎和解方程一模一样，唯一死命令是：两边同乘或同除以负数时，不等号方向必须立刻翻转！数轴作图区分“空心圈（不包含，对应 < 或 >）”和“实心点（包含，对应 ≤ 或 ≥）”。应用题问“至少多少次才严格更便宜”时，算出 n > 15 要选 16 而不是 15。",
    "keyFormulas": [
      {
        "labelEn": "Negative Multiplication / Division Rule",
        "labelZh": "乘除负数变号律",
        "formula": "If a < b and c < 0, then ac > bc and a / c > b / c"
      },
      {
        "labelEn": "Compound Inequality",
        "labelZh": "双边复合不等式",
        "formula": "a ≤ mx + c < b  ⇒  apply each step to all three parts"
      },
      {
        "labelEn": "Number-Line Endpoints",
        "labelZh": "数轴端点规范",
        "formula": "○ open circle for < , >     ● closed dot for ≤ , ≥"
      },
      {
        "labelEn": "Interval Notation Preview (VCE Bridge)",
        "labelZh": "区间记法衔接（VCE 预备）",
        "formula": "-2 < x ≤ 5  ⇔  x ∈ (-2, 5]"
      }
    ],
    "workedExample": {
      "promptEn": "Solve 5 - 3x ≥ 14 and describe how to sketch the solution on a number line.",
      "promptZh": "解不等式 5 - 3x ≥ 14，并说明如何在数轴上标出解集。",
      "steps": [
        {
          "en": "Subtract 5 from both sides (subtraction never flips the sign): -3x ≥ 9.",
          "zh": "两边同减 5（加减运算不改变不等号方向）：-3x ≥ 9。"
        },
        {
          "en": "Divide both sides by -3 and FLIP the inequality sign from ≥ to ≤: x ≤ -3.",
          "zh": "两边同除以负数 -3，立刻把 ≥ 翻转为 ≤：x ≤ -3。"
        },
        {
          "en": "Check with a test point such as x = -4: 5 - 3(-4) = 17 ≥ 14 (true), whereas x = 0 gives 5 ≥ 14 (false).",
          "zh": "代入检验点 x = -4：5 - 3(-4) = 17 ≥ 14 成立；x = 0 时 5 ≥ 14 不成立，方向正确。"
        },
        {
          "en": "Number line: draw a closed (solid) dot at -3 (included) with an arrow extending left toward -∞.",
          "zh": "数轴画法：在 -3 处画实心点（因为包含等号），向左画箭头指向 -∞。"
        }
      ],
      "answer": "x ≤ -3 (closed dot at -3, arrow left)"
    },
    "diagram": {
      "type": "inequality-line",
      "captionEn": "Number-line notation comparing open circles (<, >) with closed dots (≤, ≥) and bounded compound intervals.",
      "captionZh": "数轴图示：清晰对比空心圈与实心点以及有界双边区间的标准画法。"
    },
    "videos": [
      {
        "title": "How To Solve Linear Inequalities, Basic Introduction, Algebra",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=DrZJKdXlZ3I",
        "duration": "6:24",
        "viewsLabel": "3M 播放",
        "focusZh": "6 分钟讲透一元一次不等式解法与「乘除负数必须翻转不等号」铁律"
      },
      {
        "title": "How To Plot Inequalities on a Number Line",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=KkiYqww4eg0",
        "duration": "6:04",
        "viewsLabel": "200K 播放",
        "focusZh": "手把手演示数轴空心/实心圆点与区间表示法（Interval Notation）"
      },
      {
        "title": "Algebra Basics: Inequalities In Algebra - Math Antics",
        "author": "mathantics",
        "url": "https://www.youtube.com/watch?v=RyesLifeUBw",
        "duration": "14:11",
        "viewsLabel": "889K 播放",
        "focusZh": "Math Antics 动画用数轴直观解释为何乘以 -1 会让不等号反向"
      }
    ],
    "interactiveLab": {
      "title": "Linear Inequality Interactive Generator",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/ubFgtQcw",
      "noteZh": "自动生成一元线性不等式练习题，并同步对照数轴解集检查方向与端点。"
    },
    "glossary": [
      {
        "term": "Inequation / Inequality",
        "zh": "不等式（澳洲常用 inequation）",
        "note": "A mathematical statement comparing two expressions using <, >, ≤, or ≥."
      },
      {
        "term": "Strict inequality",
        "zh": "严格不等式",
        "note": "Uses < or > only; the boundary value itself is NOT part of the solution set."
      },
      {
        "term": "Open / Closed circle",
        "zh": "空心圈 / 实心点",
        "note": "Number-line symbols distinguishing excluded (<, >) from included (≤, ≥) endpoints."
      },
      {
        "term": "Compound inequality",
        "zh": "复合不等式 / 双边不等式",
        "note": "Two inequalities joined together, such as -5 ≤ 2x - 1 < 7."
      }
    ],
    "questions": [
      {
        "id": "lin-inequalities-q1",
        "promptEn": "Solve 7 - 2x < 15.",
        "promptZh": "解不等式 7 - 2x < 15。",
        "options": [
          "x < -4",
          "x > -4",
          "x > 4",
          "x < 11"
        ],
        "answerIndex": 1,
        "hintEn": "Subtract 7 to get -2x < 8, then remember to flip the sign when dividing by -2.",
        "hintZh": "先移项得 -2x < 8，除以 -2 时别忘翻转不等号！",
        "explanationEn": "7 - 2x < 15 ⇒ -2x < 8. Dividing by -2 flips < to >, giving x > -4.",
        "explanationZh": "移项得 -2x < 8，两边同除以负数 -2 并翻转不等号，得 x > -4。"
      },
      {
        "id": "lin-inequalities-q2",
        "promptEn": "A number line shows an open circle at -2, a closed dot at 5, and a solid bar joining them. Which inequality matches this graph?",
        "promptZh": "数轴上在 -2 处为空心圈、在 5 处为实心点，中间用实线相连，它表示哪个不等式？",
        "options": [
          "-2 ≤ x < 5",
          "-2 < x < 5",
          "-2 < x ≤ 5",
          "x < -2 or x ≥ 5"
        ],
        "answerIndex": 2,
        "hintEn": "Open circle means strictly less than (<); closed dot means less than or equal to (≤).",
        "hintZh": "空心圈代表不含端点（<），实心点代表包含端点（≤），中间相连表示介于两者之间。",
        "explanationEn": "Since x lies between -2 (excluded) and 5 (included), the inequality is -2 < x ≤ 5.",
        "explanationZh": "x 位于 -2（不含）和 5（包含）之间，故写为 -2 < x ≤ 5。"
      },
      {
        "id": "lin-inequalities-q3",
        "promptEn": "Solve the compound inequality -5 ≤ 2x - 1 < 7.",
        "promptZh": "解双边复合不等式 -5 ≤ 2x - 1 < 7。",
        "options": [
          "-2 ≤ x < 4",
          "-3 ≤ x < 3",
          "-2 < x ≤ 4",
          "-4 ≤ x < 8"
        ],
        "answerIndex": 0,
        "hintEn": "Add 1 to all three parts first, then divide all three parts by +2.",
        "hintZh": "三段同时加 1，再同时除以正数 2（不等号方向不变）。",
        "explanationEn": "Add 1: -4 ≤ 2x < 8. Divide by 2: -2 ≤ x < 4.",
        "explanationZh": "三边同加 1 得 -4 ≤ 2x < 8，同除以 2 得 -2 ≤ x < 4。"
      },
      {
        "id": "lin-inequalities-q4",
        "promptEn": "A Melbourne commuter pass costs $45 upfront plus $2.50 per trip, whereas pay-as-you-go costs $5.50 per trip. What is the minimum whole number of trips n for which the pass is strictly cheaper?",
        "promptZh": "某墨尔本通勤卡需先付 $45，每次额外乘车 $2.50；按次付费为每次 $5.50。至少乘坐多少整数次 n，办卡才会严格更便宜？",
        "options": [
          "14",
          "15",
          "17",
          "16"
        ],
        "answerIndex": 3,
        "hintEn": "Solve 45 + 2.5n < 5.5n. Because it must be STRICTLY cheaper, check whether the boundary value n = 15 works.",
        "hintZh": "列不等式 45 + 2.5n < 5.5n。注意题目要求“严格更便宜”，n = 15 时两者费用相等！",
        "explanationEn": "45 + 2.5n < 5.5n ⇒ 45 < 3n ⇒ n > 15. At n = 15 both cost $82.50, so the minimum whole number is n = 16.",
        "explanationZh": "解得 3n > 45 即 n > 15。15 次时两者同为 $82.50，因此至少要乘 16 次才严格更省钱。"
      }
    ]
  },
  {
    "id": "lin-parallel-perp",
    "chapterId": "ch2-linear",
    "level": "Year 10",
    "vcaaCode": "VC2M10A03",
    "durationMin": 16,
    "titleEn": "Parallel & Perpendicular Lines, Midpoint & Distance",
    "titleZh": "平行线与垂直线、中点与距离公式",
    "objectiveEn": "Determine equations of parallel and perpendicular lines using gradient relationships, and compute exact midpoints and distances between coordinate points.",
    "objectiveZh": "运用斜率关系求解平行线与垂直线方程，并熟练使用中点公式与两点间距离公式。",
    "summaryEn": "Coordinate geometry turns geometric relationships into clean algebra using gradients. Parallel lines share identical gradients (m₁ = m₂), while non-vertical perpendicular lines have gradients that are negative reciprocals of each other (m₁ × m₂ = -1). Midpoints simply average the x- and y-coordinates, while the distance formula is Pythagoras theorem applied to horizontal run (Δx) and vertical rise (Δy).",
    "summaryZh": "解析几何把图形位置关系翻译成斜率（gradient，澳洲很少说 slope）的代数关系：平行斜率相等（m₁ = m₂），垂直斜率互为负倒数（m₁m₂ = -1，切记既要取倒数又要变正负号！）。如果题目给的是 ax + by = c 一般式，必须先化为 y = mx + c 才能读出斜率。求线段另一端点时，千万别把“给中点反求端点”做成“直接求中点”。",
    "keyFormulas": [
      {
        "labelEn": "Parallel & Perpendicular Gradients",
        "labelZh": "平行与垂直斜率判定",
        "formula": "Parallel: m₁ = m₂     Perpendicular: m₁ × m₂ = -1  (m₂ = -1 / m₁)"
      },
      {
        "labelEn": "Gradient-Intercept & Point-Gradient Forms",
        "labelZh": "斜截式与点斜式方程",
        "formula": "y = mx + c ,   y - y₁ = m(x - x₁)"
      },
      {
        "labelEn": "Midpoint Formula",
        "labelZh": "中点坐标公式",
        "formula": "M = ( (x₁ + x₂) / 2 , (y₁ + y₂) / 2 )"
      },
      {
        "labelEn": "Distance Formula",
        "labelZh": "两点间距离公式（勾股定理）",
        "formula": "d = √[ (x₂ - x₁)² + (y₂ - y₁)² ]"
      }
    ],
    "workedExample": {
      "promptEn": "Find the equation of the line perpendicular to 2x + 3y = 6 that passes through (4, -1).",
      "promptZh": "求垂直于直线 2x + 3y = 6 且经过点 (4, -1) 的直线方程。",
      "steps": [
        {
          "en": "Rearrange 2x + 3y = 6 into y = mx + c to read its gradient: 3y = -2x + 6 ⇒ y = -(2/3)x + 2, so m₁ = -2/3.",
          "zh": "先将一般式化为斜截式读斜率：3y = -2x + 6 ⇒ y = -(2/3)x + 2，得 m₁ = -2/3。"
        },
        {
          "en": "Take the negative reciprocal for the perpendicular gradient: m₂ = -1 / (-2/3) = 3/2.",
          "zh": "求垂直线斜率（取倒数并变号）：m₂ = 3/2（验证：(-2/3)(3/2) = -1）。"
        },
        {
          "en": "Substitute m = 3/2 and (x₁, y₁) = (4, -1) into point-gradient form: y - (-1) = (3/2)(x - 4) ⇒ y + 1 = (3/2)x - 6.",
          "zh": "代入点斜式方程：y - (-1) = (3/2)(x - 4)，展开得 y + 1 = (3/2)x - 6。"
        },
        {
          "en": "Subtract 1 from both sides to finish in gradient-intercept form: y = (3/2)x - 7.",
          "zh": "两边减 1 整理为斜截式：y = (3/2)x - 7。"
        }
      ],
      "answer": "y = (3/2)x - 7"
    },
    "diagram": {
      "type": "parallel-perp",
      "captionEn": "Coordinate plane illustrating parallel lines with equal rise/run and a perpendicular line meeting at 90° with negative reciprocal gradient.",
      "captionZh": "平面直角坐标系中平行线（同斜率）与垂直线（90° 夹角、负倒数斜率）的几何直观。"
    },
    "videos": [
      {
        "title": "Writing Equations of Lines Parallel and Perpendicular to a Given Line Through a Point",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=LTb2-LE7StE",
        "duration": "11:57",
        "viewsLabel": "2M 播放",
        "focusZh": "系统演练如何求过已知点的平行线（m₁ = m₂）与垂直线（m₁·m₂ = -1）方程"
      },
      {
        "title": "GCSE Maths - Perpendicular Lines (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=tXxIwT6ZSwQ",
        "duration": "5:20",
        "viewsLabel": "186K 播放",
        "focusZh": "5 分钟动画快速掌握负倒数斜率（Negative Reciprocal）求垂线技巧"
      },
      {
        "title": "Midpoint Formula",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=pzDfd8NXRXk",
        "duration": "11:12",
        "viewsLabel": "966K 播放",
        "focusZh": "结合距离公式与中点公式（Midpoint & Distance），打通解析几何核心计算"
      }
    ],
    "interactiveLab": {
      "title": "Perpendicular Lines Gradient Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/WHxmVN3F#material/zFg9JDNN",
      "noteZh": "拖动直线观察旋转 90° 后 rise 与 run 如何互换并变号，亲眼验证 m₁ × m₂ = -1。"
    },
    "glossary": [
      {
        "term": "Gradient (m)",
        "zh": "斜率（澳洲标准术语）",
        "note": "Measure of steepness: m = rise / run = (y₂ - y₁) / (x₂ - x₁)."
      },
      {
        "term": "Negative reciprocal",
        "zh": "负倒数",
        "note": "Flip the fraction and reverse the sign; perpendicular gradients are negative reciprocals."
      },
      {
        "term": "Perpendicular bisector",
        "zh": "垂直平分线（中垂线）",
        "note": "A line that cuts a segment at 90° right through its midpoint."
      },
      {
        "term": "y-intercept (c)",
        "zh": "y 轴截距",
        "note": "The value of y where a line crosses the y-axis (when x = 0)."
      }
    ],
    "questions": [
      {
        "id": "lin-parallel-perp-q1",
        "promptEn": "Find the exact distance between the points A(-2, 5) and B(4, -3).",
        "promptZh": "求两点 A(-2, 5) 与 B(4, -3) 之间的精确距离。",
        "options": [
          "10",
          "√28",
          "14",
          "2√7"
        ],
        "answerIndex": 0,
        "hintEn": "Find Δx = 4 - (-2) = 6 and Δy = -3 - 5 = -8, then apply d = √(Δx² + Δy²).",
        "hintZh": "先算水平差 Δx = 6 和竖直差 Δy = -8，再套用勾股定理（6-8-10 常见勾股数！）。",
        "explanationEn": "d = √[(4 - (-2))² + (-3 - 5)²] = √[6² + (-8)²] = √(36 + 64) = √100 = 10.",
        "explanationZh": "Δx = 6，Δy = -8，距离 d = √(6² + (-8)²) = √100 = 10。"
      },
      {
        "id": "lin-parallel-perp-q2",
        "promptEn": "The midpoint of segment PQ is M(3, -1). If P is (-1, 5), what are the coordinates of Q?",
        "promptZh": "线段 PQ 的中点是 M(3, -1)。已知端点 P(-1, 5)，求另一端点 Q 的坐标。",
        "options": [
          "(1, 2)",
          "(7, -7)",
          "(5, -7)",
          "(7, 3)"
        ],
        "answerIndex": 1,
        "hintEn": "Set (-1 + x)/2 = 3 and (5 + y)/2 = -1 — do NOT find the midpoint of P and M.",
        "hintZh": "列方程 (-1 + x)/2 = 3 与 (5 + y)/2 = -1 反解 Q，或从 P 到 M 再走同样位移。",
        "explanationEn": "(-1 + x)/2 = 3 ⇒ x = 7; (5 + y)/2 = -1 ⇒ y = -7. So Q is (7, -7).",
        "explanationZh": "由 (-1 + x)/2 = 3 得 x = 7，由 (5 + y)/2 = -1 得 y = -7，故 Q(7, -7)。"
      },
      {
        "id": "lin-parallel-perp-q3",
        "promptEn": "Which equation represents the line parallel to 4x - 2y = 10 passing through (0, -3)?",
        "promptZh": "哪条直线与 4x - 2y = 10 平行，且经过点 (0, -3)？",
        "options": [
          "y = -2x - 3",
          "y = (1/2)x - 3",
          "y = 2x - 3",
          "y = -(1/2)x - 3"
        ],
        "answerIndex": 2,
        "hintEn": "Rewrite 4x - 2y = 10 in the form y = mx + c first to find its true gradient m.",
        "hintZh": "先把 4x - 2y = 10 化为 y = mx + c 读出斜率 m，再代入 y 截距 -3。",
        "explanationEn": "4x - 2y = 10 ⇒ 2y = 4x - 10 ⇒ y = 2x - 5, so m = 2. A parallel line through (0, -3) has equation y = 2x - 3.",
        "explanationZh": "原直线化为 y = 2x - 5，斜率 m = 2。平行线同斜率且过 y 轴截距 (0, -3)，即 y = 2x - 3。"
      },
      {
        "id": "lin-parallel-perp-q4",
        "promptEn": "A straight line has gradient m₁ = -4/5. What is the gradient m₂ of any line perpendicular to it?",
        "promptZh": "一条直线的斜率为 m₁ = -4/5，与它垂直的直线斜率 m₂ 是多少？",
        "options": [
          "-5/4",
          "4/5",
          "-4/5",
          "5/4"
        ],
        "answerIndex": 3,
        "hintEn": "Perpendicular lines satisfy m₁ × m₂ = -1: flip the fraction AND change the sign.",
        "hintZh": "垂直斜率互为负倒数：分子分母翻转，同时负号变正号。",
        "explanationEn": "m₂ = -1 / (-4/5) = 5/4. Check: (-4/5) × (5/4) = -1.",
        "explanationZh": "取倒数得 -5/4，再变号得 5/4；验算 (-4/5) × (5/4) = -1。"
      }
    ]
  },
  {
    "id": "lin-simultaneous",
    "chapterId": "ch2-linear",
    "level": "Year 10",
    "vcaaCode": "VC2M10A02",
    "durationMin": 17,
    "titleEn": "Simultaneous Linear Equations & Solution Types",
    "titleZh": "联立线性方程：代入法、消元法与解的判定",
    "objectiveEn": "Solve simultaneous linear equations by substitution and elimination, model real-world two-variable problems, and determine when a system has one, none, or infinitely many solutions.",
    "objectiveZh": "灵活选用代入法与消元法求解二元一次联立方程组，解决应用题，并能判断唯一解、无解与无穷多解条件。",
    "summaryEn": "A solution to two simultaneous linear equations is the exact point (x, y) where their straight-line graphs intersect. Choose substitution when one pronumeral is already isolated (like y = 3x - 5), and elimination when both equations are lined up in standard form ax + by = c. Geometrically, different gradients give a unique intersection, equal gradients with different y-intercepts give parallel lines (no solution), and identical lines give infinitely many solutions.",
    "summaryZh": "二元一次方程组的解在几何上就是两条直线的交点。选方法要看题型：已有一个字母单独在等号一边时用代入法（substitution），两式都整齐排成 ax + by = c 时用消元法（elimination，同号相减、异号相加）。VCE Mathematical Methods 极爱考含参数 k 的解的个数判定：斜率不同有唯一解；斜率相同截距不同则平行无解；斜率截距全相同则重合有无穷多解。",
    "keyFormulas": [
      {
        "labelEn": "Unique Solution (Intersecting Lines)",
        "labelZh": "唯一解（两直线相交）",
        "formula": "m₁ ≠ m₂   ⇔   a₁ / a₂ ≠ b₁ / b₂"
      },
      {
        "labelEn": "No Solution (Parallel Distinct Lines)",
        "labelZh": "无解（平行不重合）",
        "formula": "m₁ = m₂  and  c₁ ≠ c₂   ⇔   a₁ / a₂ = b₁ / b₂ ≠ d₁ / d₂"
      },
      {
        "labelEn": "Infinitely Many Solutions (Coincident Lines)",
        "labelZh": "无穷多解（两直线重合）",
        "formula": "m₁ = m₂  and  c₁ = c₂   ⇔   a₁ / a₂ = b₁ / b₂ = d₁ / d₂"
      },
      {
        "labelEn": "Elimination Sign Rule",
        "labelZh": "消元法加减口诀",
        "formula": "Same signs → Subtract (同号相减)     Opposite signs → Add (异号相加)"
      }
    ],
    "workedExample": {
      "promptEn": "Solve the simultaneous equations 3x + 2y = 16 and 2x - 5y = -2 using the elimination method.",
      "promptZh": "用消元法解联立方程组：3x + 2y = 16 与 2x - 5y = -2。",
      "steps": [
        {
          "en": "Match the y-coefficients to 10 by multiplying equation (1) by 5 and equation (2) by 2: (1') 15x + 10y = 80 and (2') 4x - 10y = -4.",
          "zh": "把两式的 y 系数配成相反数 ±10：(1)×5 得 15x + 10y = 80，(2)×2 得 4x - 10y = -4。"
        },
        {
          "en": "Since +10y and -10y have opposite signs, ADD the two new equations: 19x = 76 ⇒ x = 4.",
          "zh": "因为 +10y 与 -10y 异号，两式直接相加消去 y：19x = 76 ⇒ x = 4。"
        },
        {
          "en": "Substitute x = 4 back into original equation (1): 3(4) + 2y = 16 ⇒ 12 + 2y = 16 ⇒ 2y = 4 ⇒ y = 2.",
          "zh": "将 x = 4 代回原方程 (1)：12 + 2y = 16 ⇒ y = 2。"
        },
        {
          "en": "Verify in equation (2): 2(4) - 5(2) = 8 - 10 = -2 ✓. The unique intersection is (4, 2).",
          "zh": "代入方程 (2) 验算：2(4) - 5(2) = -2 成立，唯一交点为 (4, 2)。"
        }
      ],
      "answer": "x = 4, y = 2  or  (4, 2)"
    },
    "diagram": {
      "type": "simultaneous-intersect",
      "captionEn": "Two lines intersecting at one unique point (x, y), contrasted with parallel lines (no solution).",
      "captionZh": "两条直线交于唯一一点的图像意义，以及平行无解情形的几何对比。"
    },
    "videos": [
      {
        "title": "Solving Systems of Equations By Elimination & Substitution With 2 Variables",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=oKqtgz2eo-Y",
        "duration": "10:27",
        "viewsLabel": "4.1M 播放",
        "focusZh": "同一套清晰手写板书同时对比代入法（Substitution）与消元法（Elimination）"
      },
      {
        "title": "GCSE Maths - How to Solve Simultaneous Equations - Using the Elimination Technique (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=68hMhae269k",
        "duration": "8:22",
        "viewsLabel": "855K 播放",
        "focusZh": "动画分步拆解消元法配系数与符号相减时的易错点"
      },
      {
        "title": "Solving Systems of Equations... Substitution Method (NancyPi)",
        "author": "NancyPi",
        "url": "https://www.youtube.com/watch?v=YriMMWbndn0",
        "duration": "18:30",
        "viewsLabel": "773K 播放",
        "focusZh": "NancyPi 放慢节奏细讲代入法全流程及无解/无穷多解的判定"
      }
    ],
    "interactiveLab": {
      "title": "Solving Linear Systems Graphically",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/k4pKgSpW",
      "noteZh": "拖动两条直线的斜率与截距，动态体验唯一交点、平行无解与完全重合三种状态。"
    },
    "glossary": [
      {
        "term": "Simultaneous equations",
        "zh": "联立方程组",
        "note": "Two or more equations sharing the same variables that must be satisfied at the same time."
      },
      {
        "term": "Substitution method",
        "zh": "代入消元法",
        "note": "Expressing one pronumeral in terms of the other and substituting into the second equation."
      },
      {
        "term": "Elimination method",
        "zh": "加减消元法",
        "note": "Scaling and adding/subtracting equations to cancel out one pronumeral."
      },
      {
        "term": "Point of intersection (POI)",
        "zh": "交点",
        "note": "The coordinate pair (x, y) where two graphs cross — the graphical solution to the system."
      }
    ],
    "questions": [
      {
        "id": "lin-simultaneous-q1",
        "promptEn": "Solve the simultaneous equations y = 3x - 5 and 2x + y = 10.",
        "promptZh": "解联立方程组：y = 3x - 5 与 2x + y = 10。",
        "options": [
          "(3, 4)",
          "(4, 3)",
          "(1, -2)",
          "(5, 0)"
        ],
        "answerIndex": 0,
        "hintEn": "y is already isolated in the first equation — substitute (3x - 5) directly for y in the second equation.",
        "hintZh": "第一式已经把 y 单独放在左边，直接把 (3x - 5) 代入第二式的 y 即可。",
        "explanationEn": "2x + (3x - 5) = 10 ⇒ 5x = 15 ⇒ x = 3. Then y = 3(3) - 5 = 4, giving (3, 4).",
        "explanationZh": "代入得 2x + 3x - 5 = 10 ⇒ 5x = 15 ⇒ x = 3，再算 y = 3(3) - 5 = 4，解为 (3, 4)。"
      },
      {
        "id": "lin-simultaneous-q2",
        "promptEn": "Solve by elimination: 4x + 3y = 6 and 2x - 3y = 12.",
        "promptZh": "用消元法解联立方程组：4x + 3y = 6 与 2x - 3y = 12。",
        "options": [
          "(3, 2)",
          "(3, -2)",
          "(-3, 6)",
          "(1, 2)"
        ],
        "answerIndex": 1,
        "hintEn": "The y-terms +3y and -3y already have opposite signs, so add the two equations straight away.",
        "hintZh": "+3y 与 -3y 系数互为相反数，直接两式相加就能立刻消掉 y。",
        "explanationEn": "Adding gives 6x = 18 ⇒ x = 3. Substituting into 4(3) + 3y = 6 gives 3y = -6 ⇒ y = -2. Check: 2(3) - 3(-2) = 12 ✓.",
        "explanationZh": "两式相加得 6x = 18 ⇒ x = 3；代回第一式 12 + 3y = 6 ⇒ y = -2。"
      },
      {
        "id": "lin-simultaneous-q3",
        "promptEn": "For what value of k does the system 2x - 3y = 6 and kx - 6y = 10 have NO solution?",
        "promptZh": "当参数 k 取何值时，方程组 2x - 3y = 6 与 kx - 6y = 10 无解（两直线平行不重合）？",
        "options": [
          "k = -4",
          "k = 2",
          "k = 4",
          "k = 6"
        ],
        "answerIndex": 2,
        "hintEn": "For parallel lines, the x- and y-coefficients must stay in the same ratio: k / 2 = (-6) / (-3).",
        "hintZh": "平行无解要求 x 与 y 的系数成比例，且常数项不成同一比例：k / 2 = (-6) / (-3)。",
        "explanationEn": "Multiplying 2x - 3y = 6 by 2 gives 4x - 6y = 12. Setting k = 4 yields 4x - 6y = 10, which has the same gradient (2/3) but a different y-intercept, so the lines never meet.",
        "explanationZh": "把第一式乘以 2 得 4x - 6y = 12。当 k = 4 时第二式为 4x - 6y = 10，斜率相同但常数项不同（12 ≠ 10），两线严格平行无解。"
      },
      {
        "id": "lin-simultaneous-q4",
        "promptEn": "At a Melbourne café, 2 flat whites and 3 croissants cost $25.50, while 4 flat whites and 1 croissant cost $26.00. What is the price of ONE croissant?",
        "promptZh": "在墨尔本一家咖啡馆，2 杯澳白（flat white）加 3 个可颂共 $25.50；4 杯澳白加 1 个可颂共 $26.00。一个可颂多少钱？",
        "options": [
          "$4.50",
          "$5.25",
          "$5.50",
          "$5.00"
        ],
        "answerIndex": 3,
        "hintEn": "Let f = flat white price and c = croissant price. Double the first equation to match 4f, then subtract the second to solve directly for c.",
        "hintZh": "设澳白 f 元、可颂 c 元。将 2f + 3c = 25.5 两边乘 2 得 4f + 6c = 51，减去第二式直接消去 f，注意别把澳白价格 $5.25 当答案！",
        "explanationEn": "Doubling 2f + 3c = 25.5 gives 4f + 6c = 51. Subtracting 4f + c = 26 leaves 5c = 25, so c = $5.00 (and f = $5.25).",
        "explanationZh": "第一式乘 2 得 4f + 6c = 51，减去 4f + c = 26 得 5c = 25，故每个可颂 $5.00（澳白每杯 $5.25）。"
      }
    ]
  }
];
