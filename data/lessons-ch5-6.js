// Auto-verified Victorian Curriculum V2.0 Year 10 & 10A lessons (LESSONS_CH5_6)
export const LESSONS_CH5_6 = [
  {
    "id": "exp-graphs-eq",
    "chapterId": "ch5-exp-log",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10AA05",
    "durationMin": 16,
    "titleEn": "Exponential Graphs, Growth & Decay, and Same-Base Equations",
    "titleZh": "指数函数图像、增长与衰减及同底指数方程",
    "objectiveEn": "Sketch transformed exponential curves with asymptotes, model compound growth and decay, and solve exponential equations by rewriting terms to a common base.",
    "objectiveZh": "掌握平移伸缩后的指数函数图像与渐近线、复利增长与衰减建模，以及通过化为同底数解指数方程。",
    "summaryEn": "Unlike polynomials where the variable is in the base, an exponential function y = k · aˣ + c puts the variable in the exponent, creating rapid growth (a > 1) or decay (0 < a < 1) bounded by a horizontal asymptote y = c. In Year 10 and VCE Mathematical Methods, always sketch the asymptote and y-intercept first, and solve exact equations by expressing every factor with the smallest prime base.",
    "summaryZh": "指数函数的核心直觉是“每增加一个单位，数值就按固定倍率乘一次”，因此图像会贴近水平渐近线 y = c 却永远碰不到。最常见陷阱有三个：一是忘记 y = k·aˣ + c 的 y 截距是 (0, k + c) 而不是 (0, c)；二是把 (1/2)⁻ˣ 误当成衰减（它其实等于 2ˣ，是增长！）；三是化同底时漏给整个指数加括号，如把 (3²)ˣ⁻¹ 错写成 3²ˣ⁻¹。",
    "keyFormulas": [
      {
        "labelEn": "Basic Exponential Curve",
        "labelZh": "基本指数函数图像",
        "formula": "y = aˣ (a > 0, a ≠ 1): y-intercept (0, 1), horizontal asymptote y = 0"
      },
      {
        "labelEn": "Transformed Exponential",
        "labelZh": "平移与伸缩形式",
        "formula": "y = k · aˣ + c → asymptote y = c, y-intercept (0, k + c)"
      },
      {
        "labelEn": "Growth & Decay Model",
        "labelZh": "指数增长与衰减模型",
        "formula": "A = A₀(1 + r)ᵗ (growth)   |   A = A₀(1 − r)ᵗ (decay)"
      },
      {
        "labelEn": "Equating Exponents (Same Base)",
        "labelZh": "同底数幂相等法则",
        "formula": "aᵐ = aⁿ ⇔ m = n   (for a > 0, a ≠ 1)"
      }
    ],
    "workedExample": {
      "promptEn": "Solve the exponential equation 9ˣ⁻¹ = 27 · 3ˣ for x.",
      "promptZh": "解指数方程：9ˣ⁻¹ = 27 · 3ˣ。",
      "steps": [
        {
          "en": "Rewrite every power using the common prime base 3: 9 = 3² and 27 = 3³, giving (3²)ˣ⁻¹ = 3³ · 3ˣ.",
          "zh": "统一化成最小质数底 3：9 = 3²，27 = 3³，方程变为 (3²)ˣ⁻¹ = 3³ · 3ˣ。"
        },
        {
          "en": "Apply index laws carefully (distribute the 2 across x − 1): 3²⁽ˣ⁻¹⁾ = 3³⁺ˣ, so 3²ˣ⁻² = 3ˣ⁺³.",
          "zh": "运用指数律并注意括号分配：左边是 3²⁽ˣ⁻¹⁾ = 3²ˣ⁻²，右边同底相乘指数相加得 3ˣ⁺³。"
        },
        {
          "en": "Since the positive bases are equal (base 3 ≠ 1), equate the exponents: 2x − 2 = x + 3.",
          "zh": "底数相同且大于 0 不等于 1，直接令指数相等：2x − 2 = x + 3。"
        },
        {
          "en": "Solve the linear equation to get x = 5. Check: LHS = 9⁴ = 6561; RHS = 27 × 3⁵ = 27 × 243 = 6561.",
          "zh": "解得 x = 5。代入检验：左边 9⁴ = 6561，右边 27 × 243 = 6561，完全成立。"
        }
      ],
      "answer": "x = 5"
    },
    "diagram": {
      "type": "exp-growth-decay",
      "captionEn": "Comparison of exponential growth (a > 1) and decay (0 < a < 1) passing through (0, 1) with horizontal asymptote y = 0.",
      "captionZh": "指数增长（a > 1）与指数衰减（0 < a < 1）图像对比：共同经过 (0, 1)，以 y = 0 为水平渐近线。"
    },
    "videos": [
      {
        "title": "How To Graph Exponential Functions",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=DASfP8KAyvs",
        "duration": "10:49",
        "viewsLabel": "830K 播放",
        "focusZh": "手把手画指数函数 y = a·b^x + k，标清水平渐近线、截距与增减形态"
      },
      {
        "title": "Exponential Growth and Decay Word Problems & Functions - Algebra & Precalculus",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=e5nwJKUc3bA",
        "duration": "12:49",
        "viewsLabel": "1.1M 播放",
        "focusZh": "指数增长与衰减（Growth & Decay）应用题全题型精讲"
      },
      {
        "title": "Exponential growth and epidemics",
        "author": "3Blue1Brown",
        "url": "https://www.youtube.com/watch?v=Kas0tIxDvrg",
        "duration": "8:57",
        "viewsLabel": "6.1M 播放",
        "focusZh": "3Blue1Brown 顶级动画：建立指数爆炸增长的深刻数学直觉"
      }
    ],
    "interactiveLab": {
      "title": "Desmos Exponential Graph Lab",
      "provider": "Desmos",
      "url": "https://www.desmos.com/calculator",
      "noteZh": "在 Desmos 中输入 y = k * a^x + c 并添加滑块，观察 k < 0（上下翻转）、0 < a < 1（衰减）与 c（平移渐近线）如何瞬间改变图像。"
    },
    "glossary": [
      {
        "term": "Horizontal asymptote",
        "zh": "水平渐近线",
        "note": "A line y = c that the curve approaches closer and closer as x → ±∞ without touching it."
      },
      {
        "term": "Exponential growth / decay",
        "zh": "指数增长 / 指数衰减",
        "note": "Repeated multiplication by a constant factor > 1 (growth) or between 0 and 1 (decay)."
      },
      {
        "term": "Compound interest (p.a.)",
        "zh": "年复利（per annum）",
        "note": "Australian finance term: interest earned on both principal and accumulated interest each period."
      },
      {
        "term": "Common base",
        "zh": "同底数",
        "note": "Rewriting powers like 4, 8, and 1/16 all as powers of 2 so their exponents can be equated."
      }
    ],
    "questions": [
      {
        "id": "exp-graphs-eq-q1",
        "promptEn": "What are the horizontal asymptote and y-intercept of y = 2 · 3ˣ − 5?",
        "promptZh": "函数 y = 2 · 3ˣ − 5 的水平渐近线和 y 截距分别是什么？",
        "options": [
          "Asymptote y = −5, y-intercept (0, −5)",
          "Asymptote y = −5, y-intercept (0, −3)",
          "Asymptote y = 0, y-intercept (0, −3)",
          "Asymptote y = 2, y-intercept (0, −5)"
        ],
        "answerIndex": 1,
        "hintEn": "As x → −∞, 3ˣ → 0. For the y-intercept, substitute x = 0 and remember 3⁰ = 1.",
        "hintZh": "当 x → −∞ 时 3ˣ → 0 可得渐近线；求 y 截距代入 x = 0，注意 3⁰ = 1 而非 0。",
        "explanationEn": "As x → −∞, 2 · 3ˣ → 0, so the horizontal asymptote is y = −5. At x = 0, y = 2(3⁰) − 5 = 2(1) − 5 = −3, giving y-intercept (0, −3).",
        "explanationZh": "当 x → −∞ 时 2·3ˣ → 0，故水平渐近线为 y = −5；代入 x = 0 得 y = 2×1 − 5 = −3，y 截距为 (0, −3)。"
      },
      {
        "id": "exp-graphs-eq-q2",
        "promptEn": "A Melbourne savings account starts with $4000 and grows at 5% p.a. compounded annually using A = 4000(1.05)ᵗ. What is the balance after 3 years (to the nearest cent)?",
        "promptZh": "墨尔本某储蓄账户存入 $4000，按年复利 5% 计息，公式为 A = 4000(1.05)ᵗ。3 年后的余额是多少（精确到分）？",
        "options": [
          "$4600.00",
          "$4620.00",
          "$4630.50",
          "$4862.03"
        ],
        "answerIndex": 2,
        "hintEn": "Evaluate 1.05³ = 1.05 × 1.05 × 1.05 first, then multiply by 4000.",
        "hintZh": "先计算 1.05³ = 1.1025 × 1.05 = 1.157625，再乘以 4000。",
        "explanationEn": "1.05³ = 1.157625, so A = 4000 × 1.157625 = $4630.50. ($4600 is simple interest — a common trap!)",
        "explanationZh": "1.05³ = 1.157625，乘以 4000 得 $4630.50。$4600 是单利结果，不是复利。"
      },
      {
        "id": "exp-graphs-eq-q3",
        "promptEn": "Solve 4²ˣ⁻¹ = 1/8 for x.",
        "promptZh": "解方程：4²ˣ⁻¹ = 1/8。",
        "options": [
          "x = −1/4",
          "x = −1/2",
          "x = 1/4",
          "x = −5/4"
        ],
        "answerIndex": 0,
        "hintEn": "Rewrite both 4 and 1/8 with base 2: 4 = 2² and 1/8 = 2⁻³.",
        "hintZh": "把 4 和 1/8 都写成以 2 为底的幂：4 = 2²，1/8 = 2⁻³。",
        "explanationEn": "4²ˣ⁻¹ = (2²)²ˣ⁻¹ = 2⁴ˣ⁻², and 1/8 = 2⁻³. Equating exponents gives 4x − 2 = −3 → 4x = −1 → x = −1/4.",
        "explanationZh": "左边 (2²)²ˣ⁻¹ = 2⁴ˣ⁻²，右边 1/8 = 2⁻³。令 4x − 2 = −3，得 4x = −1，故 x = −1/4。"
      },
      {
        "id": "exp-graphs-eq-q4",
        "promptEn": "Which equation represents exponential decay (as x increases, y decreases toward 0)?",
        "promptZh": "下列哪个方程表示指数衰减（随着 x 增大，y 逐渐减小并趋近于 0）？",
        "options": [
          "y = 2 · 3ˣ",
          "y = −3 · 2ˣ",
          "y = (1/2)⁻ˣ",
          "y = 5 · 2⁻ˣ"
        ],
        "answerIndex": 3,
        "hintEn": "Rewrite negative exponents using a⁻ˣ = (1/a)ˣ to spot the true base.",
        "hintZh": "利用 a⁻ˣ = (1/a)ˣ 把负指数改写成正指数，再判断底数是否在 0 与 1 之间。",
        "explanationEn": "y = 5 · 2⁻ˣ = 5 · (1/2)ˣ has base 1/2 (between 0 and 1) and positive k = 5, so y decays toward 0. Watch out: (1/2)⁻ˣ = 2ˣ is actually growth!",
        "explanationZh": "y = 5·2⁻ˣ = 5·(1/2)ˣ，底数为 1/2 且系数为正，随 x 增大趋近 0。注意陷阱：(1/2)⁻ˣ = 2ˣ 其实是增长！"
      }
    ]
  },
  {
    "id": "log-intro-laws",
    "chapterId": "ch5-exp-log",
    "level": "10A",
    "vcaaCode": "VC2M10AN03",
    "durationMin": 16,
    "titleEn": "Introduction to Logarithms & Logarithm Laws",
    "titleZh": "对数概念与对数运算法则",
    "objectiveEn": "Convert fluently between exponential and logarithmic forms and simplify numerical and algebraic expressions using the logarithm laws.",
    "objectiveZh": "熟练进行指数与对数的互化，并运用对数加减、幂法则化简数值与代数对数式。",
    "summaryEn": "A logarithm answers one simple question: \"What power must I raise the base a to in order to get y?\" Because y = logₐ(x) is the inverse of y = aˣ, every index law flips directly into a logarithm law — multiplying inside a log becomes adding logs outside. Mastering these laws without a calculator is a cornerstone of 10A and VCE Methods.",
    "summaryZh": "理解对数只需要记住一句话：“logₐ(y) 就是问 a 的多少次方等于 y”，所以对数本质上就是指数的逆运算（图像关于 y = x 对称）。所有对数律都来自指数律：真数相乘变对数相加、真数相除变对数相减、真数的幂直接提到前面当系数。两大头号禁忌：log(x + y) 绝对不能拆成 log x + log y，且 (log x)² ≠ 2 log x！",
    "keyFormulas": [
      {
        "labelEn": "Logarithm Definition (Inverse of Power)",
        "labelZh": "对数定义（指对互化）",
        "formula": "aˣ = y  ⇔  logₐ(y) = x   (a > 0, a ≠ 1, y > 0)"
      },
      {
        "labelEn": "Product & Quotient Laws",
        "labelZh": "乘除法则（同底）",
        "formula": "logₐ(xy) = logₐ(x) + logₐ(y)   |   logₐ(x/y) = logₐ(x) − logₐ(y)"
      },
      {
        "labelEn": "Power Law",
        "labelZh": "幂法则",
        "formula": "logₐ(xⁿ) = n · logₐ(x)"
      },
      {
        "labelEn": "Essential Identities",
        "labelZh": "常用特殊对数值",
        "formula": "logₐ(1) = 0,   logₐ(a) = 1,   logₐ(aˣ) = x,   a^(logₐ x) = x"
      }
    ],
    "workedExample": {
      "promptEn": "Evaluate 2 log₆(3) + log₆(4) − log₆(1/6) without a calculator.",
      "promptZh": "不使用计算器，化简求值：2 log₆(3) + log₆(4) − log₆(1/6)。",
      "steps": [
        {
          "en": "Use the power law to bring any front coefficient inside the logarithm: 2 log₆(3) = log₆(3²) = log₆(9).",
          "zh": "先用幂法则把系数收回真数的指数位置：2 log₆(3) = log₆(3²) = log₆(9)。"
        },
        {
          "en": "Combine all same-base logs using the product and quotient laws: log₆(9) + log₆(4) − log₆(1/6) = log₆((9 × 4) ÷ (1/6)).",
          "zh": "底数都是 6，利用加变乘、减变除合并为一个对数：log₆((9 × 4) ÷ (1/6))。"
        },
        {
          "en": "Simplify the argument inside the brackets: 36 ÷ (1/6) = 36 × 6 = 216 = 6³.",
          "zh": "化简真数：36 ÷ (1/6) = 36 × 6 = 216，正好等于 6³。"
        },
        {
          "en": "Apply log₆(6³) = 3 to finish.",
          "zh": "由 log₆(6³) = 3 直接得出最终答案 3。"
        }
      ],
      "answer": "3"
    },
    "diagram": {
      "type": "log-inverse",
      "captionEn": "y = logₐ(x) is the reflection of y = aˣ across the line y = x, with x-intercept (1, 0) and vertical asymptote x = 0.",
      "captionZh": "y = logₐ(x) 与 y = aˣ 关于直线 y = x 对称，过点 (1, 0)，以 y 轴（x = 0）为垂直渐近线。"
    },
    "videos": [
      {
        "title": "Logarithms - The Easy Way!",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=kqVpPSzkTYA",
        "duration": "10:20",
        "viewsLabel": "3.7M 播放",
        "focusZh": "10 分钟打通对数本质：b^y = x 与 log_b(x) = y 的互化与心算"
      },
      {
        "title": "Properties of Logarithms",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=Jtv9Lnf7Zw8",
        "duration": "5:40",
        "viewsLabel": "1.3M 播放",
        "focusZh": "不到 6 分钟高效梳理对数加减乘幂三大运算法则（Log Laws）"
      },
      {
        "title": "Logarithms, Explained - Steve Kelly",
        "author": "TED-Ed",
        "url": "https://www.youtube.com/watch?v=zzu2POfYv0Y",
        "duration": "3:34",
        "viewsLabel": "2.6M 播放",
        "focusZh": "TED-Ed 动画短片：从历史与尺规直觉讲清为什么人类需要「对数」"
      }
    ],
    "interactiveLab": {
      "title": "Eddie Woo Complete Logarithms Playlist",
      "provider": "Wootube Playlist",
      "url": "https://www.youtube.com/playlist?list=PL5KkMZvBpo5D2djP07pTNWY3QnBqEASKf",
      "noteZh": "按顺序刷完这套澳洲 10A/VCE 衔接对数系列，重点练“无计算器合并与展开对数式”。"
    },
    "glossary": [
      {
        "term": "Logarithm (log)",
        "zh": "对数",
        "note": "The exponent to which a base must be raised to produce a given positive number."
      },
      {
        "term": "Argument (of a log)",
        "zh": "真数",
        "note": "The input number y inside logₐ(y); it must always be strictly positive (y > 0)."
      },
      {
        "term": "Common logarithm",
        "zh": "常用对数（以 10 为底）",
        "note": "Base-10 logarithm written log₁₀(x) or simply log(x) on Australian scientific calculators."
      },
      {
        "term": "Vertical asymptote",
        "zh": "垂直渐近线",
        "note": "For y = logₐ(x), the line x = 0 where the curve dives toward −∞ as x → 0⁺."
      }
    ],
    "questions": [
      {
        "id": "log-intro-laws-q1",
        "promptEn": "Evaluate log₂(1/16) without a calculator.",
        "promptZh": "不使用计算器，求 log₂(1/16) 的值。",
        "options": [
          "−8",
          "1/4",
          "−4",
          "4"
        ],
        "answerIndex": 2,
        "hintEn": "Ask yourself: 2 to what power equals 1/16? Write 1/16 as a negative power of 2.",
        "hintZh": "问自己“2 的几次方等于 1/16”？先把 1/16 写成 2 的负整数次幂。",
        "explanationEn": "Since 16 = 2⁴, we have 1/16 = 2⁻⁴. Therefore log₂(1/16) = log₂(2⁻⁴) = −4.",
        "explanationZh": "因为 16 = 2⁴，所以 1/16 = 2⁻⁴，故 log₂(2⁻⁴) = −4。"
      },
      {
        "id": "log-intro-laws-q2",
        "promptEn": "Simplify 3 log₁₀(2) + log₁₀(25) − log₁₀(2) to a single integer.",
        "promptZh": "将 3 log₁₀(2) + log₁₀(25) − log₁₀(2) 化简为一个整数。",
        "options": [
          "2",
          "1",
          "3",
          "10"
        ],
        "answerIndex": 0,
        "hintEn": "Rewrite 3 log₁₀(2) as log₁₀(2³) = log₁₀(8), then combine into one base-10 log.",
        "hintZh": "先把 3 log₁₀(2) 写成 log₁₀(2³) = log₁₀(8)，再按同底加乘减除合并。",
        "explanationEn": "3 log₁₀(2) + log₁₀(25) − log₁₀(2) = log₁₀((8 × 25) ÷ 2) = log₁₀(100) = log₁₀(10²) = 2.",
        "explanationZh": "合并为 log₁₀((8 × 25) ÷ 2) = log₁₀(100) = 2。"
      },
      {
        "id": "log-intro-laws-q3",
        "promptEn": "If logₐ(3) = p and logₐ(5) = q, express logₐ(45/a) in terms of p and q.",
        "promptZh": "已知 logₐ(3) = p，logₐ(5) = q，用 p 和 q 表示 logₐ(45/a)。",
        "options": [
          "p² + q − 1",
          "2p + q + 1",
          "p + 2q − 1",
          "2p + q − 1"
        ],
        "answerIndex": 3,
        "hintEn": "Factorise 45 = 3² × 5 and remember logₐ(a) = 1.",
        "hintZh": "把 45 质因数分解为 3² × 5，并记住 logₐ(a) = 1。",
        "explanationEn": "logₐ(45/a) = logₐ(3² × 5) − logₐ(a) = 2 logₐ(3) + logₐ(5) − 1 = 2p + q − 1.",
        "explanationZh": "logₐ(45/a) = logₐ(3²) + logₐ(5) − logₐ(a) = 2p + q − 1。"
      },
      {
        "id": "log-intro-laws-q4",
        "promptEn": "Which statement is ALWAYS true for all positive numbers x > 0 and y > 0?",
        "promptZh": "对所有正数 x > 0 和 y > 0，下列哪一个恒等式一定成立？",
        "options": [
          "log₁₀(x + y) = log₁₀(x) + log₁₀(y)",
          "log₁₀(√x) = (1/2) log₁₀(x)",
          "log₁₀(x) / log₁₀(y) = log₁₀(x − y)",
          "(log₁₀ x)² = 2 log₁₀(x)"
        ],
        "answerIndex": 1,
        "hintEn": "Write √x as a fractional power x^(1/2) and check which option correctly uses a log law.",
        "hintZh": "将 √x 写成分数指数 x^(1/2)，逐项排查常见的对数假公式陷阱。",
        "explanationEn": "Because √x = x^(1/2), the power law gives log₁₀(√x) = (1/2) log₁₀(x). The other three are classic algebra traps.",
        "explanationZh": "因为 √x = x^(1/2)，由幂法则得 log₁₀(√x) = (1/2) log₁₀(x)。其余三项都是高频错用公式。"
      }
    ]
  },
  {
    "id": "log-equations",
    "chapterId": "ch5-exp-log",
    "level": "10A",
    "vcaaCode": "VC2M10AN03",
    "durationMin": 17,
    "titleEn": "Solving Exponential & Logarithmic Equations and Change of Base",
    "titleZh": "用对数解指数与对数方程及换底公式",
    "objectiveEn": "Solve exponential equations with different bases using logarithms, apply the change of base formula, and reject extraneous roots in logarithmic equations.",
    "objectiveZh": "熟练用取对数法解异底指数方程、掌握换底公式，并在解对数方程时严格检验真数定义域以剔除增根。",
    "summaryEn": "When an exponential equation like 3ˣ = 20 cannot be written with a common base, taking log₁₀ (or ln) of both sides brings the unknown x down from the exponent in one move. For logarithmic equations, combine logs on each side first, convert to exponential form, and ALWAYS check that every candidate solution keeps all original log arguments strictly greater than zero.",
    "summaryZh": "当 3ˣ = 20 无法凑成同底时，两边同时取 log₁₀ 就能用幂法则把 x“拉下来”，这正是换底公式 logₐ(b) = log₁₀(b)/log₁₀(a) 的本质。解对数方程（尤其是合并后变成二次方程时）的铁律是“先写定义域、最后必验根”——一旦某个解让原方程任意一个真数 ≤ 0，就必须是增根（extraneous root），必须果断舍去！",
    "keyFormulas": [
      {
        "labelEn": "Change of Base Formula",
        "labelZh": "换底公式",
        "formula": "logₐ(b) = log_c(b) / log_c(a) = log₁₀(b) / log₁₀(a)"
      },
      {
        "labelEn": "Solving Unlike-Base Exponentials",
        "labelZh": "解异底指数方程",
        "formula": "aˣ = k  ⇒  x = logₐ(k) = log₁₀(k) / log₁₀(a)   (k > 0)"
      },
      {
        "labelEn": "One-to-One Log Property",
        "labelZh": "同底对数相等法则",
        "formula": "logₐ(M) = logₐ(N)  ⇒  M = N   (check M > 0 and N > 0)"
      },
      {
        "labelEn": "Domain Restriction Rule",
        "labelZh": "真数正定性检验",
        "formula": "Every logₐ(f(x)) in the original equation requires f(x) > 0"
      }
    ],
    "workedExample": {
      "promptEn": "Solve log₂(x) + log₂(x − 2) = 3 for x.",
      "promptZh": "解对数方程：log₂(x) + log₂(x − 2) = 3。",
      "steps": [
        {
          "en": "State the domain first: we need x > 0 and x − 2 > 0, so any valid solution must satisfy x > 2.",
          "zh": "先定定义域：真数必须严格为正，即 x > 0 且 x − 2 > 0，综合要求 x > 2。"
        },
        {
          "en": "Combine the left-hand side using the product law: log₂(x(x − 2)) = 3.",
          "zh": "利用对数加法法则合并左边：log₂(x(x − 2)) = 3。"
        },
        {
          "en": "Convert to exponential form and solve the quadratic: x(x − 2) = 2³ = 8 → x² − 2x − 8 = 0 → (x − 4)(x + 2) = 0, so x = 4 or x = −2.",
          "zh": "化为指数形式得 x(x − 2) = 2³ = 8，整理为 x² − 2x − 8 = 0，因式分解 (x − 4)(x + 2) = 0，得 x = 4 或 x = −2。"
        },
        {
          "en": "Check against x > 2: x = −2 makes log₂(−2) undefined (extraneous), so reject it. Only x = 4 is valid (log₂ 4 + log₂ 2 = 2 + 1 = 3).",
          "zh": "检验定义域 x > 2：x = −2 会使原式出现 log₂(−2) 无意义，属增根舍去；仅 x = 4 成立。"
        }
      ],
      "answer": "x = 4"
    },
    "diagram": {
      "type": "log-scale-solve",
      "captionEn": "Solving aˣ = k visually finds the intersection of y = aˣ and y = k, whose x-coordinate is logₐ(k) = log₁₀(k) / log₁₀(a).",
      "captionZh": "解方程 aˣ = k 几何上即求 y = aˣ 与水平线 y = k 的交点横坐标 x = logₐ(k) = log₁₀(k) / log₁₀(a)。"
    },
    "videos": [
      {
        "title": "Solving Exponential Equations With Different Bases Using Logarithms - Algebra",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=oVUJMVR1JpA",
        "duration": "10:52",
        "viewsLabel": "1.4M 播放",
        "focusZh": "重点掌握「不同底数指数方程两边取对数」的标准解法"
      },
      {
        "title": "Solving Logarithmic Equations... How? (NancyPi)",
        "author": "NancyPi",
        "url": "https://www.youtube.com/watch?v=rBnQiLa2TYo",
        "duration": "15:05",
        "viewsLabel": "973K 播放",
        "focusZh": "NancyPi 一步步讲透对数方程合并与验根（排除增根真数 ≤ 0）"
      },
      {
        "title": "Change of Base Formula - Logarithms",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=FFm-zaFW_X4",
        "duration": "2:39",
        "viewsLabel": "818K 播放",
        "focusZh": "2 分半钟搞定换底公式（Change of Base）与计算器按键技巧"
      }
    ],
    "interactiveLab": {
      "title": "Desmos Log & Exponential Equation Solver",
      "provider": "Desmos",
      "url": "https://www.desmos.com/calculator",
      "noteZh": "在 Desmos 中分别画出 y = log₂(x) + log₂(x − 2) 与 y = 3，亲眼验证为什么交点只有一个（x = 4），x = −2 在图像上根本不存在！"
    },
    "glossary": [
      {
        "term": "Change of base",
        "zh": "换底公式",
        "note": "Rewriting logₐ(b) as log₁₀(b) / log₁₀(a) so any base can be evaluated or simplified."
      },
      {
        "term": "Extraneous solution",
        "zh": "增根",
        "note": "An algebraic root that fails the original domain condition (e.g. giving a non-positive log argument)."
      },
      {
        "term": "Exact value",
        "zh": "精确值",
        "note": "Leaving answers in log form such as log₁₀(20)/log₁₀(3) rather than rounding to decimals (VCE standard)."
      },
      {
        "term": "Logarithmic scale",
        "zh": "对数刻度",
        "note": "A scale where each +1 step multiplies intensity by 10 (used in Richter earthquakes, pH, and decibels)."
      }
    ],
    "questions": [
      {
        "id": "log-equations-q1",
        "promptEn": "Solve 3ˣ = 20 for x, expressing the exact answer using base-10 logarithms.",
        "promptZh": "解方程 3ˣ = 20，用常用对数（log₁₀）表示 x 的精确值。",
        "options": [
          "x = log₁₀(20 / 3)",
          "x = log₁₀(3) / log₁₀(20)",
          "x = log₁₀(20) − log₁₀(3)",
          "x = log₁₀(20) / log₁₀(3)"
        ],
        "answerIndex": 3,
        "hintEn": "Take log₁₀ of both sides, bring x to the front using the power law, then divide.",
        "hintZh": "两边同时取 log₁₀，用幂法则把 x 提出来，再除以 log₁₀(3)。",
        "explanationEn": "Taking log₁₀ of both sides gives x log₁₀(3) = log₁₀(20), so x = log₁₀(20) / log₁₀(3). Note this is NOT log₁₀(20/3)!",
        "explanationZh": "两边取对数得 x log₁₀(3) = log₁₀(20)，故 x = log₁₀(20) / log₁₀(3)。切忌错写成 log₁₀(20/3)！"
      },
      {
        "id": "log-equations-q2",
        "promptEn": "Solve log₃(2x − 1) = 4 for x.",
        "promptZh": "解对数方程：log₃(2x − 1) = 4。",
        "options": [
          "x = 41",
          "x = 7",
          "x = 32.5",
          "x = 40"
        ],
        "answerIndex": 0,
        "hintEn": "Convert log₃(2x − 1) = 4 directly to exponential form: 2x − 1 = 3⁴.",
        "hintZh": "直接指对互化：2x − 1 = 3⁴（注意是 3 的 4 次方，不是 4 的 3 次方或 3×4）。",
        "explanationEn": "Converting to exponential form gives 2x − 1 = 3⁴ = 81, so 2x = 82 and x = 41 (check: 2(41) − 1 = 81 > 0).",
        "explanationZh": "指对互化得 2x − 1 = 3⁴ = 81，所以 2x = 82，x = 41。检验真数为 81 > 0，成立。"
      },
      {
        "id": "log-equations-q3",
        "promptEn": "Solve log₅(x + 3) + log₅(x − 1) = 1.",
        "promptZh": "解方程：log₅(x + 3) + log₅(x − 1) = 1。",
        "options": [
          "x = 2 or x = −4",
          "x = 2 only",
          "x = 4",
          "x = 1"
        ],
        "answerIndex": 1,
        "hintEn": "Combine the logs into log₅((x + 3)(x − 1)) = 1, solve the quadratic, and check the domain x > 1.",
        "hintZh": "先合并为 log₅((x + 3)(x − 1)) = 1，化二次方程求解后务必检验 x − 1 > 0。",
        "explanationEn": "(x + 3)(x − 1) = 5¹ = 5 → x² + 2x − 8 = 0 → (x + 4)(x − 2) = 0, giving x = 2 or x = −4. Since x − 1 > 0 requires x > 1, reject x = −4. Only x = 2 is valid.",
        "explanationZh": "展开得 (x + 3)(x − 1) = 5，即 x² + 2x − 8 = 0，解得 x = 2 或 x = −4。因为原方程要求 x − 1 > 0（即 x > 1），舍去增根 x = −4，只保留 x = 2。"
      },
      {
        "id": "log-equations-q4",
        "promptEn": "Use the change of base formula to find the exact value of log₄(9) × log₃(8).",
        "promptZh": "运用换底公式求 log₄(9) × log₃(8) 的精确值。",
        "options": [
          "2",
          "3/2",
          "3",
          "6"
        ],
        "answerIndex": 2,
        "hintEn": "Change both logs to base 2 (or base 10) and rewrite 9 = 3², 4 = 2², 8 = 2³.",
        "hintZh": "统一换底为以 2（或 10）为底，再把 9 = 3²、4 = 2²、8 = 2³ 提指数约分。",
        "explanationEn": "log₄(9) × log₃(8) = [log₂(3²) / log₂(2²)] × [log₂(2³) / log₂(3)] = [(2 log₂ 3) / 2] × [3 / log₂ 3] = 3.",
        "explanationZh": "换为以 2 为底：(2 log₂ 3 / 2) × (3 / log₂ 3)，log₂ 3 与 2 全部约掉，结果精确等于 3。"
      }
    ]
  },
  {
    "id": "geo-proofs",
    "chapterId": "ch6-geometry",
    "level": "Year 10",
    "vcaaCode": "VC2M10SP01",
    "durationMin": 15,
    "titleEn": "Deductive Geometry Proofs: Congruence & Similarity",
    "titleZh": "演绎几何证明：全等与相似三角形",
    "objectiveEn": "Construct formal deductive proofs using congruence and similarity tests, and apply length, area, and volume scale factors accurately.",
    "objectiveZh": "规范书写三角形全等（≅）与相似（~）的演绎证明，并精准运用长度、面积与体积的相似比关系。",
    "summaryEn": "A formal geometry proof never relies on \"it looks equal\" — every claim needs an explicit geometric reason (such as alternate angles on parallel lines or opposite sides of a parallelogram) leading to a valid test (SSS, SAS, AAS, RHS for congruence; AAA, SSS, SAS, RHS for similarity). When scaling similar shapes by factor k, lengths scale by k, areas by k², and volumes by k³.",
    "summaryZh": "澳洲 Year 10 几何证明最看重“步步有理、顶点对应有序”：写出 △ABC ≅ △DEF 或 △ADE ~ △ABC 时，字母顺序必须严格对应相等的角与边。两大高频扣分点：一是误用 SSA（两边一非夹角）或 AAA 来证全等；二是在 A 字型相似（DE ∥ BC）中把部分边 DB 当成整条边 AB 来算相似比，以及算相似图形面积时忘记把相似比平方成 k²！",
    "keyFormulas": [
      {
        "labelEn": "Congruence Tests (≅)",
        "labelZh": "三角形全等判定",
        "formula": "SSS,  SAS (included angle),  AAS,  RHS (90° + hypotenuse + side)"
      },
      {
        "labelEn": "Similarity Tests (~)",
        "labelZh": "三角形相似判定",
        "formula": "AAA (two equal angles suffice),  SSS (in ratio),  SAS (in ratio + included ∠),  RHS (in ratio)"
      },
      {
        "labelEn": "Scale Factors (k)",
        "labelZh": "相似比：长度、面积与体积",
        "formula": "Length ratio = k   |   Area ratio = k²   |   Volume ratio = k³"
      },
      {
        "labelEn": "Parallel Line Reasons",
        "labelZh": "平行线角度依据",
        "formula": "Alternate ∠s equal (Z)  |  Corresponding ∠s equal (F)  |  Co-interior ∠s sum to 180° (C)"
      }
    ],
    "workedExample": {
      "promptEn": "In △ABC, point D lies on AB and E lies on AC with DE ∥ BC. Given AD = 4 cm, DB = 6 cm, and DE = 6 cm, prove △ADE ~ △ABC and find BC.",
      "promptZh": "在 △ABC 中，D 在 AB 上，E 在 AC 上，且 DE ∥ BC。已知 AD = 4 cm，DB = 6 cm，DE = 6 cm，证明 △ADE ~ △ABC 并求 BC。",
      "steps": [
        {
          "en": "Compare angles in △ADE and △ABC: ∠ADE = ∠ABC (corresponding angles, DE ∥ BC) and ∠AED = ∠ACB (corresponding angles, DE ∥ BC), with ∠A common.",
          "zh": "对比两三角形内角：因为 DE ∥ BC，同位角相等得 ∠ADE = ∠ABC、∠AED = ∠ACB，且 ∠A 为公共角。"
        },
        {
          "en": "Conclude △ADE ~ △ABC (AAA similarity test — vertices match in corresponding order).",
          "zh": "由 AAA（两角对应相等即可）判定 △ADE ~ △ABC，注意字母顺序一一对应。"
        },
        {
          "en": "Find the full side length AB = AD + DB = 4 + 6 = 10 cm (do NOT use DB = 6 alone!), so scale factor k = AB / AD = 10 / 4 = 2.5.",
          "zh": "先求大三角形完整边长 AB = AD + DB = 4 + 6 = 10 cm（切勿误用 DB = 6！），故相似比 k = 10 / 4 = 2.5。"
        },
        {
          "en": "Scale the corresponding base: BC = k × DE = 2.5 × 6 = 15 cm.",
          "zh": "由对应边成比例得 BC = 2.5 × 6 = 15 cm。"
        }
      ],
      "answer": "BC = 15 cm"
    },
    "diagram": {
      "type": "congruence-sim",
      "captionEn": "Congruent triangles (≅) match in both shape and size, while similar triangles (~) preserve angles and scale every side by factor k.",
      "captionZh": "全等三角形（≅）形状与大小完全一致；相似三角形（~）对应角相等、对应边按相似比 k 缩放。"
    },
    "videos": [
      {
        "title": "GCSE Maths - Congruent Triangle Rules (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=aK8i7LKZd9o",
        "duration": "5:59",
        "viewsLabel": "628K 播放",
        "focusZh": "高清动画讲清全等三角形四大判定（SSS / SAS / ASA / RHS）及反例 ASS"
      },
      {
        "title": "GCSE Maths - Similar Shapes (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=8-4KQw8unfY",
        "duration": "5:19",
        "viewsLabel": "270K 播放",
        "focusZh": "动画辨析相似三角形（Similar Shapes）比例尺与对应边找法"
      },
      {
        "title": "Triangle Similarity - AA SSS SAS & AAA Postulates, Proving Similar Triangles, Two Column Proofs",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=VXlFEilh-cw",
        "duration": "29:23",
        "viewsLabel": "640K 播放",
        "focusZh": "系统规范双栏几何证明（Two-Column Proofs）的严谨书写格式（可挑前 3 道例题看）"
      }
    ],
    "interactiveLab": {
      "title": "Eddie Woo Properties of Geometrical Figures Playlist",
      "provider": "Wootube Playlist",
      "url": "https://www.youtube.com/playlist?list=PL5KkMZvBpo5B1WTc4rBI3Jk_QM954sK8w",
      "noteZh": "涵盖平行四边形性质、全等证明与相似比例完整专题，适合考前集中练证明表述。"
    },
    "glossary": [
      {
        "term": "Congruent (≅)",
        "zh": "全等",
        "note": "Identical in shape and size; one figure can be mapped onto the other by rigid motions."
      },
      {
        "term": "Similar (~)",
        "zh": "相似",
        "note": "Same shape with equal corresponding angles and proportional corresponding sides."
      },
      {
        "term": "Included angle",
        "zh": "夹角",
        "note": "The angle formed directly between two given sides — essential for the SAS test."
      },
      {
        "term": "Deductive proof",
        "zh": "演绎证明",
        "note": "A logical chain of statements where each step is justified by a known theorem or given fact."
      }
    ],
    "questions": [
      {
        "id": "geo-proofs-q1",
        "promptEn": "Which combination of measurements is NOT a valid test for triangle congruence?",
        "promptZh": "下列哪一组条件不能用来判定两个三角形全等？",
        "options": [
          "RHS (right angle, hypotenuse, and one side)",
          "SAS (two sides and the included angle)",
          "SSA (two sides and a non-included angle)",
          "AAS (two angles and a corresponding side)"
        ],
        "answerIndex": 2,
        "hintEn": "Think about the \"ambiguous case\" where swinging a shorter side creates two different triangles.",
        "hintZh": "回想“边边角”的歧义情况：非夹角对应的边可以摆出两个不同三角形。",
        "explanationEn": "SSA (two sides and a non-included angle) is NOT a valid congruence test because two non-congruent triangles can share the same SSA measurements.",
        "explanationZh": "SSA（两边及其中一边的对角）不能保证三角形唯一，因此不是有效的全等判定定理。"
      },
      {
        "id": "geo-proofs-q2",
        "promptEn": "Two similar trapeziums have corresponding side lengths in the ratio 2 : 5. If the smaller trapezium has an area of 24 cm², what is the area of the larger trapezium?",
        "promptZh": "两个相似梯形的对应边长之比为 2 : 5。若较小梯形的面积为 24 cm²，求较大梯形的面积。",
        "options": [
          "150 cm²",
          "60 cm²",
          "120 cm²",
          "300 cm²"
        ],
        "answerIndex": 0,
        "hintEn": "Remember that areas scale by the SQUARE of the length scale factor: k² = (5/2)².",
        "hintZh": "面积之比等于边长相似比的平方：k² = (5/2)² = 25/4，千万不要直接乘 5/2！",
        "explanationEn": "The length scale factor is k = 5/2, so the area scale factor is k² = 25/4. Larger area = 24 × (25/4) = 6 × 25 = 150 cm².",
        "explanationZh": "长度比 k = 5/2，面积比 k² = 25/4，大梯形面积 = 24 × 25/4 = 150 cm²。"
      },
      {
        "id": "geo-proofs-q3",
        "promptEn": "In △PQR, S lies on PQ and T lies on PR such that ST ∥ QR. If PS = 6 cm, SQ = 3 cm, and QR = 12 cm, find ST.",
        "promptZh": "在 △PQR 中，S 在 PQ 上，T 在 PR 上，且 ST ∥ QR。若 PS = 6 cm，SQ = 3 cm，QR = 12 cm，求 ST 的长。",
        "options": [
          "6 cm",
          "8 cm",
          "9 cm",
          "4 cm"
        ],
        "answerIndex": 1,
        "hintEn": "Use the full side length PQ = PS + SQ = 9 cm in the similarity ratio ST / QR = PS / PQ.",
        "hintZh": "大三角形完整边长 PQ = PS + SQ = 9 cm，列比例 ST / QR = PS / PQ。",
        "explanationEn": "△PST ~ △PQR (AAA). Since PQ = 6 + 3 = 9 cm, ST / 12 = 6 / 9 = 2/3, giving ST = 8 cm.",
        "explanationZh": "△PST ~ △PQR，PQ = 6 + 3 = 9 cm，故 ST / 12 = 6 / 9 = 2/3，解得 ST = 8 cm。"
      },
      {
        "id": "geo-proofs-q4",
        "promptEn": "ABCD is a general parallelogram and diagonal AC is drawn. Which proof correctly justifies △ABC ≅ △CDA?",
        "promptZh": "ABCD 是一般平行四边形，连接对角线 AC。下列哪项能正确证明 △ABC ≅ △CDA？",
        "options": [
          "AAA, because opposite angles of a parallelogram are equal",
          "RHS, because all interior angles of a parallelogram are 90°",
          "SSA, using two sides and a non-included angle",
          "SSS, because AB = CD, BC = DA (opposite sides of a parallelogram) and AC is common"
        ],
        "answerIndex": 3,
        "hintEn": "Check which congruence test is valid and uses facts true for EVERY parallelogram (not just rectangles).",
        "hintZh": "排除只适用于矩形的条件和无效的判定法，选出对所有平行四边形都成立的全等定理。",
        "explanationEn": "In any parallelogram, opposite sides are equal (AB = CD and BC = DA) and diagonal AC is shared by both triangles, proving △ABC ≅ △CDA by SSS.",
        "explanationZh": "平行四边形对边相等（AB = CD，BC = DA）且 AC 为公共边，由 SSS 严格证得 △ABC ≅ △CDA。"
      }
    ]
  },
  {
    "id": "geo-solids",
    "chapterId": "ch6-geometry",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10M01",
    "durationMin": 16,
    "titleEn": "Surface Area & Volume of Pyramids, Cones, Spheres & Composite Solids",
    "titleZh": "棱锥、圆锥、球体与组合体的表面积与体积",
    "objectiveEn": "Calculate exact and approximate surface areas and volumes of right pyramids, cones, spheres, hemispheres, and composite 3D solids.",
    "objectiveZh": "熟练计算正棱锥、圆锥、球体、半球及组合立体图形的精确（含 π）与近似表面积和体积。",
    "summaryEn": "Every pointed solid (pyramid or cone) holds exactly one-third the volume of the matching prism or cylinder with the same base area and perpendicular height: V = (1/3)Ah. For surface area, always \"unfold\" the solid mentally into every exposed face — and watch out for the classic hemisphere trap and the difference between perpendicular height h and slant height s.",
    "summaryZh": "所有“尖顶”立体（棱锥、圆锥）的体积都是同底等高柱体的三分之一：V = (1/3)Ah，务必用垂直高度 h（perpendicular height），绝不能代斜高 s！相反，算圆锥侧面积 πrs 时必须用斜高 s = √(r² + h²)。另一大高频陷阱是实心半球表面积：除了外曲面 2πr²，切开的平面圆形底面 πr² 也暴露在外，总表面积是 3πr² 而非 2πr²！",
    "keyFormulas": [
      {
        "labelEn": "Pyramid & Cone Volume",
        "labelZh": "棱锥与圆锥体积",
        "formula": "V = (1/3)Ah   |   Cone: V = (1/3)πr²h"
      },
      {
        "labelEn": "Closed Cone Surface Area",
        "labelZh": "封闭圆锥总表面积",
        "formula": "SA = πr² + πrs,   where slant height s = √(r² + h²)"
      },
      {
        "labelEn": "Sphere Volume & Surface Area",
        "labelZh": "球体体积与表面积",
        "formula": "V = (4/3)πr³   |   SA = 4πr²"
      },
      {
        "labelEn": "Solid Hemisphere Surface Area",
        "labelZh": "实心半球总表面积（含底圆）",
        "formula": "SA = 2πr² (curved) + πr² (flat base) = 3πr²"
      }
    ],
    "workedExample": {
      "promptEn": "A solid right circular cone has base radius r = 6 cm and perpendicular height h = 8 cm. Find its exact total surface area and exact volume (in terms of π).",
      "promptZh": "一个实心正圆锥底面半径 r = 6 cm，高 h = 8 cm。求其精确总表面积和体积（用 π 表示）。",
      "steps": [
        {
          "en": "Find the slant height s using Pythagoras’ theorem: s = √(r² + h²) = √(6² + 8²) = √100 = 10 cm.",
          "zh": "先用勾股定理求圆锥母线/斜高 s = √(6² + 8²) = √100 = 10 cm。"
        },
        {
          "en": "Calculate total surface area (flat base + curved surface): SA = πr² + πrs = π(6²) + π(6)(10) = 36π + 60π = 96π cm².",
          "zh": "总表面积 = 底圆面积 + 侧面积 = π(6²) + π(6)(10) = 36π + 60π = 96π cm²。"
        },
        {
          "en": "Calculate volume using perpendicular height h = 8 cm (NOT slant height 10): V = (1/3)πr²h = (1/3)π(36)(8) = 96π cm³.",
          "zh": "体积用垂直高 h = 8 cm（切勿代入斜高 10）：V = (1/3)π(36)(8) = 96π cm³。"
        }
      ],
      "answer": "SA = 96π cm², V = 96π cm³"
    },
    "diagram": {
      "type": "solids-3d",
      "captionEn": "Key dimensions of cones (r, h, slant height s), pyramids (base A, height h), and spheres/hemispheres (radius r).",
      "captionZh": "圆锥（半径 r、高 h、斜高 s）、棱锥与球体/半球的核心度量要素示意。"
    },
    "videos": [
      {
        "title": "Volume and Surface Area of a Cone & Lateral Area Formula- Basic Geometry",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=JN3LhO0YXw8",
        "duration": "13:47",
        "viewsLabel": "403K 播放",
        "focusZh": "圆锥表面积与体积精讲：重点看用勾股定理求母线长 l（Slant Height）"
      },
      {
        "title": "Volume and Surface Area of a Sphere Formula, Examples, Word Problems, Geometry",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=EbiwNnyDUoM",
        "duration": "11:09",
        "viewsLabel": "333K 播放",
        "focusZh": "球体与半球表面积、体积公式及复合立体题实战"
      },
      {
        "title": "GCSE Maths - How to find the Volumes of Cones and Pyramids (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=e_jqJtObKfI",
        "duration": "2:31",
        "viewsLabel": "127K 播放",
        "focusZh": "2 分半动画牢记锥体 V = ⅓Ah 与柱体的三分之一关系"
      }
    ],
    "interactiveLab": {
      "title": "3 Pyramids = 1 Cube 3D Visual Proof",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/HqrxWawT",
      "noteZh": "拖动 3D 滑块展开与合拢三个全等四棱锥，直观验证为什么锥体体积恰好是同底等高柱体的 1/3。"
    },
    "glossary": [
      {
        "term": "Slant height (s)",
        "zh": "斜高（圆锥母线 / 棱锥侧面高）",
        "note": "The tilted distance from the apex along the outer face to the base edge; used for surface area."
      },
      {
        "term": "Perpendicular height (h)",
        "zh": "垂直高度",
        "note": "The straight vertical distance at 90° from the apex to the base plane; used for volume."
      },
      {
        "term": "Hemisphere",
        "zh": "半球体",
        "note": "Half of a sphere; a solid hemisphere has curved area 2πr² plus a flat circular face πr²."
      },
      {
        "term": "Composite solid",
        "zh": "组合立体图形",
        "note": "A 3D shape formed by joining or removing basic solids; exclude hidden internal faces from surface area!"
      }
    ],
    "questions": [
      {
        "id": "geo-solids-q1",
        "promptEn": "A solid hemisphere has radius r = 5 cm. What is its exact total surface area (including the flat circular base)?",
        "promptZh": "一个实心半球的半径为 r = 5 cm，求它的精确总表面积（包含平面圆形底面）。",
        "options": [
          "50π cm²",
          "75π cm²",
          "100π cm²",
          "25π cm²"
        ],
        "answerIndex": 1,
        "hintEn": "Add the curved half-sphere (2πr²) AND the flat circular base (πr²).",
        "hintZh": "实心半球表面积 = 半球曲面 2πr² + 底部切面圆 πr² = 3πr²。",
        "explanationEn": "Total SA = 2πr² + πr² = 3πr² = 3π(5²) = 75π cm².",
        "explanationZh": "总表面积 = 2πr² + πr² = 3πr² = 3π × 25 = 75π cm²。"
      },
      {
        "id": "geo-solids-q2",
        "promptEn": "A square-based right pyramid has base side length 10 cm and perpendicular height 12 cm. Find its volume.",
        "promptZh": "一个正四棱锥的底面正方形边长为 10 cm，垂直高为 12 cm，求其体积。",
        "options": [
          "1200 cm³",
          "600 cm³",
          "400 cm³",
          "360 cm³"
        ],
        "answerIndex": 2,
        "hintEn": "Base area A = 10² = 100 cm², then apply V = (1/3)Ah.",
        "hintZh": "先算底面积 A = 10 × 10 = 100 cm²，再代入 V = (1/3)Ah。",
        "explanationEn": "V = (1/3)Ah = (1/3)(10 × 10)(12) = (1/3)(1200) = 400 cm³.",
        "explanationZh": "V = (1/3) × 100 × 12 = 400 cm³。忘记乘 1/3 会误选 1200 cm³。"
      },
      {
        "id": "geo-solids-q3",
        "promptEn": "A closed right cone has base radius 5 cm and perpendicular height 12 cm. Find its exact total surface area.",
        "promptZh": "一个封闭正圆锥的底面半径为 5 cm，高为 12 cm，求其精确总表面积。",
        "options": [
          "90π cm²",
          "65π cm²",
          "85π cm²",
          "100π cm²"
        ],
        "answerIndex": 0,
        "hintEn": "First find slant height s = √(5² + 12²), then compute SA = πr² + πrs.",
        "hintZh": "先用 5-12-13 勾股数算出斜高 s = 13 cm，再算 SA = πr² + πrs。",
        "explanationEn": "Slant height s = √(5² + 12²) = 13 cm. Total SA = π(5²) + π(5)(13) = 25π + 65π = 90π cm².",
        "explanationZh": "斜高 s = √(25 + 144) = 13 cm，总表面积 = 25π + 65π = 90π cm²。"
      },
      {
        "id": "geo-solids-q4",
        "promptEn": "A sphere has volume 288π cm³. What is its exact surface area?",
        "promptZh": "一个球体的体积为 288π cm³，求它的精确表面积。",
        "options": [
          "72π cm²",
          "96π cm²",
          "288π cm²",
          "144π cm²"
        ],
        "answerIndex": 3,
        "hintEn": "Solve (4/3)πr³ = 288π to find the radius r, then substitute r into SA = 4πr².",
        "hintZh": "先由 (4/3)πr³ = 288π 反求半径 r，再代入球表面积公式 4πr²。",
        "explanationEn": "(4/3)πr³ = 288π ⇒ r³ = 288 × 3 / 4 = 216 ⇒ r = 6 cm. Therefore SA = 4π(6²) = 144π cm².",
        "explanationZh": "由 (4/3)r³ = 288 得 r³ = 216，即 r = 6 cm；代入表面积得 4π × 36 = 144π cm²。"
      }
    ]
  },
  {
    "id": "geo-circle-angles",
    "chapterId": "ch6-geometry",
    "level": "10A",
    "vcaaCode": "VC2M10ASP01",
    "durationMin": 17,
    "titleEn": "Circle Geometry I: Angle Theorems & Cyclic Quadrilaterals",
    "titleZh": "圆几何（上）：圆心角、圆周角与圆内接四边形",
    "objectiveEn": "Apply circle angle theorems — angle at the centre, angle in a semicircle, angles in the same segment, and cyclic quadrilaterals — to calculate angles and write formal reasons.",
    "objectiveZh": "灵活运用圆心角定理、直径所对圆周角为直角、同弧圆周角相等及圆内接四边形定理求角度并写出规范理由。",
    "summaryEn": "Almost every circle angle theorem grows from one master fact: the angle at the centre is twice the angle at the circumference standing on the same arc. Putting the arc at 180° immediately gives Thales’ Theorem (angle in a semicircle = 90°), moving the vertex along the same arc gives equal angles in the same segment, and four vertices on a circle form a cyclic quadrilateral whose opposite angles sum to 180°.",
    "summaryZh": "圆的角度定理其实全部源自一个“母定理”：同弧所对的圆心角等于圆周角的 2 倍！只要看准“弧”（arc）的两端点，其他定理都能秒推。两大常见陷阱：一是把圆心 O 误当成圆周上的点，把四边形 ABCO 当成圆内接四边形（必须四个顶点全在圆周上才叫 cyclic quadrilateral！）；二是看到两根半径 OA、OB 时忘记 △OAB 是等腰三角形。",
    "keyFormulas": [
      {
        "labelEn": "Angle at the Centre Theorem",
        "labelZh": "圆心角定理",
        "formula": "Angle at centre = 2 × angle at circumference (same arc)"
      },
      {
        "labelEn": "Angle in a Semicircle (Thales)",
        "labelZh": "直径所对圆周角",
        "formula": "If AB is a diameter and C lies on the circle, then ∠ACB = 90°"
      },
      {
        "labelEn": "Angles in the Same Segment",
        "labelZh": "同弧所对圆周角相等",
        "formula": "Angles at the circumference standing on the same arc (or chord) are equal"
      },
      {
        "labelEn": "Cyclic Quadrilateral Theorems",
        "labelZh": "圆内接四边形定理",
        "formula": "Opposite ∠s sum to 180° (∠A + ∠C = 180°)  |  Exterior ∠ = interior opposite ∠"
      }
    ],
    "workedExample": {
      "promptEn": "Points A, B, C, D lie in order on a circle with centre O, with B on minor arc AC and D on major arc AC. If the minor central angle ∠AOC = 130°, find ∠ADC and ∠ABC.",
      "promptZh": "点 A、B、C、D 依次位于以 O 为圆心的圆周上（B 在劣弧 AC 上，D 在优弧 AC 上）。若劣弧所对圆心角 ∠AOC = 130°，求 ∠ADC 和 ∠ABC。",
      "steps": [
        {
          "en": "Notice that both ∠AOC (at the centre) and ∠ADC (at the circumference) stand on minor arc AC.",
          "zh": "找准同一条弧：圆心角 ∠AOC 与圆周角 ∠ADC 都对准劣弧 AC。"
        },
        {
          "en": "By the Angle at the Centre Theorem: ∠ADC = 130° ÷ 2 = 65°.",
          "zh": "由圆心角定理：∠ADC = 130° ÷ 2 = 65°。"
        },
        {
          "en": "Since all four vertices A, B, C, D lie on the circle, ABCD is a cyclic quadrilateral, so opposite angles are supplementary: ∠ABC + ∠ADC = 180°.",
          "zh": "A、B、C、D 四点共圆，构成圆内接四边形，对角互补：∠ABC + ∠ADC = 180°。"
        },
        {
          "en": "Therefore ∠ABC = 180° − 65° = 115°. (Check via reflex angle: reflex ∠AOC = 230°, and 230° ÷ 2 = 115°!)",
          "zh": "故 ∠ABC = 180° − 65° = 115°。（交叉验证：优弧所对优圆心角为 360° − 130° = 230°，其一半正好也是 115°！）"
        }
      ],
      "answer": "∠ADC = 65°, ∠ABC = 115°"
    },
    "diagram": {
      "type": "circle-angles",
      "captionEn": "Central angle 2θ, inscribed angle θ on the same arc, 90° angle in a semicircle, and supplementary opposite angles in a cyclic quadrilateral.",
      "captionZh": "同弧圆心角 2θ 与圆周角 θ、直径所对直角以及圆内接四边形对角互补关系图。"
    },
    "videos": [
      {
        "title": "Circle Theorems - GCSE Higher Maths",
        "author": "1st Class Maths",
        "url": "https://www.youtube.com/watch?v=dBIlCD_JF9Q",
        "duration": "13:53",
        "viewsLabel": "2.2M 播放",
        "focusZh": "215 万播放爆款课：一次讲透圆心角/圆周角、半圆直角、同弧圆周角与圆内接四边形"
      },
      {
        "title": "Everything About Circle Theorems - In 3 minutes!",
        "author": "EasiAsPi",
        "url": "https://www.youtube.com/watch?v=XUus6-9E9sQ",
        "duration": "4:11",
        "viewsLabel": "3.4M 播放",
        "focusZh": "340 万播放高能动画：4 分钟把全部圆定理图形特征印进脑子"
      },
      {
        "title": "All of the Circle Theorems in 10 Minutes!! | Circle Theorem Series Part 1 | GCSE Maths Tutor",
        "author": "The GCSE Maths Tutor",
        "url": "https://www.youtube.com/watch?v=3qwP-zMfCDw",
        "duration": "13:20",
        "viewsLabel": "509K 播放",
        "focusZh": "清晰图解逐条演示圆内角定理的识别与标准理由表述"
      }
    ],
    "interactiveLab": {
      "title": "Angle at the Centre Dynamic Proof",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/kxgHfpBT#material/UdXwSHVj",
      "noteZh": "拖动圆周上的顶点感受：不管怎么拉动，只要站在同一条弧上，圆周角永远严格等于圆心角的一半。"
    },
    "glossary": [
      {
        "term": "Subtend",
        "zh": "（弧或弦）所对的（角）",
        "note": "An arc AB subtends ∠ACB if the rays CA and CB pass through endpoints A and B."
      },
      {
        "term": "Cyclic quadrilateral",
        "zh": "圆内接四边形",
        "note": "A four-sided polygon whose all four vertices lie on the circumference of a single circle."
      },
      {
        "term": "Segment (of a circle)",
        "zh": "弓形",
        "note": "A region bounded by a chord and an arc; \"angles in the same segment\" share the same bounding chord."
      },
      {
        "term": "Reflex angle",
        "zh": "优角（大于 180° 小于 360°）",
        "note": "Used when an inscribed angle stands on a major arc (e.g. reflex ∠AOC = 230° gives 115°)."
      }
    ],
    "questions": [
      {
        "id": "geo-circle-angles-q1",
        "promptEn": "O is the centre of a circle, with points A, B, C on the circumference such that B lies on major arc AC. If ∠ABC = 54°, find minor angle ∠AOC.",
        "promptZh": "O 为圆心，A、B、C 在圆周上且 B 位于优弧 AC 上。若 ∠ABC = 54°，求圆心角 ∠AOC。",
        "options": [
          "27°",
          "126°",
          "108°",
          "54°"
        ],
        "answerIndex": 2,
        "hintEn": "Both ∠AOC and ∠ABC stand on minor arc AC, and the angle at the centre is twice the angle at the circumference.",
        "hintZh": "∠AOC 与 ∠ABC 同对劣弧 AC，圆心角是圆周角的 2 倍。",
        "explanationEn": "By the Angle at the Centre Theorem, ∠AOC = 2 × ∠ABC = 2 × 54° = 108°.",
        "explanationZh": "由圆心角定理：∠AOC = 2 × 54° = 108°。"
      },
      {
        "id": "geo-circle-angles-q2",
        "promptEn": "AB is a diameter of a circle and C is a point on the circumference. If ∠CAB = 32°, find ∠CBA.",
        "promptZh": "AB 是圆的直径，C 是圆周上一点。若 ∠CAB = 32°，求 ∠CBA。",
        "options": [
          "32°",
          "58°",
          "64°",
          "148°"
        ],
        "answerIndex": 1,
        "hintEn": "What is ∠ACB when AB is a diameter? Then use the angle sum of △ABC.",
        "hintZh": "直径所对的圆周角 ∠ACB = 90°，再用三角形内角和求 ∠CBA。",
        "explanationEn": "∠ACB = 90° (angle in a semicircle), so ∠CBA = 180° − 90° − 32° = 58°.",
        "explanationZh": "直径所对圆周角 ∠ACB = 90°，故 ∠CBA = 180° − 90° − 32° = 58°。"
      },
      {
        "id": "geo-circle-angles-q3",
        "promptEn": "PQRS is a cyclic quadrilateral with ∠P = (2x + 10)° and opposite angle ∠R = (3x − 20)°. Find x.",
        "promptZh": "PQRS 是圆内接四边形，其中 ∠P = (2x + 10)°，对角 ∠R = (3x − 20)°。求 x 的值。",
        "options": [
          "x = 38",
          "x = 30",
          "x = 34",
          "x = 40"
        ],
        "answerIndex": 0,
        "hintEn": "Opposite angles in a cyclic quadrilateral add to 180°, not equal each other!",
        "hintZh": "圆内接四边形的对角之和等于 180°（互补，不是相等！）。",
        "explanationEn": "(2x + 10) + (3x − 20) = 180 ⇒ 5x − 10 = 180 ⇒ 5x = 190 ⇒ x = 38. (Check: 86° + 94° = 180°.)",
        "explanationZh": "列方程 (2x + 10) + (3x − 20) = 180，得 5x = 190，故 x = 38（验证 86° + 94° = 180°）。"
      },
      {
        "id": "geo-circle-angles-q4",
        "promptEn": "Points A, B, C, D lie in order on a circle, and diagonals AC and BD intersect at E. If ∠DAC = 41° and ∠ACB = 35°, find ∠BEC.",
        "promptZh": "点 A、B、C、D 依次在圆周上，对角线 AC 与 BD 交于点 E。已知 ∠DAC = 41°，∠ACB = 35°，求 ∠BEC。",
        "options": [
          "76°",
          "82°",
          "98°",
          "104°"
        ],
        "answerIndex": 3,
        "hintEn": "Find another angle standing on the same arc DC as ∠DAC, then use △EBC.",
        "hintZh": "先找与 ∠DAC 同对弧 DC 的另一个圆周角（∠DBC），再在 △EBC 中用内角和求解。",
        "explanationEn": "∠DBC = ∠DAC = 41° (angles in the same segment standing on arc DC). In △EBC, ∠BEC = 180° − 41° − 35° = 104°.",
        "explanationZh": "∠DBC 与 ∠DAC 同对弧 DC，由同弧圆周角相等得 ∠EBC = 41°。在 △EBC 中，∠BEC = 180° − 41° − 35° = 104°。"
      }
    ]
  },
  {
    "id": "geo-circle-tangents",
    "chapterId": "ch6-geometry",
    "level": "10A",
    "vcaaCode": "VC2M10ASP01",
    "durationMin": 18,
    "titleEn": "Circle Geometry II: Tangents, Alternate Segment & Intersecting Chords",
    "titleZh": "圆几何（下）：切线定理、弦切角定理与相交弦定理",
    "objectiveEn": "Solve angle and length problems involving tangents, the Alternate Segment Theorem, intersecting chords, and the secant–tangent theorem.",
    "objectiveZh": "掌握切线垂直半径、切线长相等、弦切角定理以及相交弦与切割线长度比例定理，攻克 10A 压轴圆几何题。",
    "summaryEn": "A tangent kisses a circle at exactly one point of contact, always forming a 90° angle with the radius there, and two tangents from an external point P are always equal in length (forming an isosceles triangle △PAB). Add the Alternate Segment Theorem (tangent–chord angle equals the inscribed angle across the chord) and chord/secant product theorems, and you can crack every Year 10A circle geometry problem.",
    "summaryZh": "圆的切线类题目记住三大抓手：见切点连半径得 90°；见圆外一点双切线得等腰三角形（PA = PB）；见切线配弦立刻想弦切角定理（弦切角等于弦所对的另一侧圆周角）。算长度时最致命的陷阱在切割线定理 PT² = PA · PB：PB 是从圆外点 P 到远交点 B 的整段长（PA + AB），绝不是圆内弦长 AB！",
    "keyFormulas": [
      {
        "labelEn": "Radius–Tangent & Two-Tangent Theorems",
        "labelZh": "切线垂直半径与切线长定理",
        "formula": "Radius OT ⊥ tangent PT (90°)   |   External tangents PA = PB"
      },
      {
        "labelEn": "Alternate Segment Theorem",
        "labelZh": "弦切角定理",
        "formula": "Angle between tangent & chord = inscribed angle in the alternate segment"
      },
      {
        "labelEn": "Intersecting Chords Theorem",
        "labelZh": "相交弦定理",
        "formula": "Chords AB and CD crossing at E inside circle: AE · EB = CE · ED"
      },
      {
        "labelEn": "Secant–Tangent Theorem",
        "labelZh": "切割线定理（注意 PB = PA + AB）",
        "formula": "Tangent PT and secant PAB from external point P: PT² = PA · PB"
      }
    ],
    "workedExample": {
      "promptEn": "Line PT is tangent to a circle at T, and △TAB is inscribed in the circle. The angle between tangent PT and chord TA is ∠PTA = 58° (with B in the alternate segment), and ∠TAB = 67°. Find ∠TBA and ∠ATB.",
      "promptZh": "直线 PT 与圆相切于点 T，△TAB 内接于该圆。已知弦切角 ∠PTA = 58°（B 位于所夹弧的另一侧圆周上），且 ∠TAB = 67°。求 ∠TBA 和 ∠ATB。",
      "steps": [
        {
          "en": "Identify the chord forming the tangent–chord angle: chord TA separates the circle into two segments, and vertex B sits in the alternate segment.",
          "zh": "先找弦切角所夹的弦：∠PTA 夹住弦 TA，而圆周角 ∠TBA 正好对准弦 TA 且在另一侧弓形中。"
        },
        {
          "en": "Apply the Alternate Segment Theorem directly: ∠TBA = ∠PTA = 58°.",
          "zh": "由弦切角定理直接得 ∠TBA = ∠PTA = 58°。"
        },
        {
          "en": "Use the angle sum of △TAB: ∠ATB = 180° − ∠TAB − ∠TBA = 180° − 67° − 58° = 55°.",
          "zh": "利用 △TAB 内角和：∠ATB = 180° − 67° − 58° = 55°。"
        },
        {
          "en": "Sanity check: extending the tangent to Q on the other side gives ∠QTB = ∠TAB = 67°, and 58° + 55° + 67° = 180° along straight line PTQ.",
          "zh": "快速验算：切线另一侧弦切角 ∠QTB = ∠TAB = 67°，三者之和 58° + 55° + 67° = 180°（平角），无懈可击！"
        }
      ],
      "answer": "∠TBA = 58°, ∠ATB = 55°"
    },
    "diagram": {
      "type": "circle-tangents",
      "captionEn": "Tangent–radius right angle, equal external tangents PA = PB, Alternate Segment Theorem, and intersecting chord products.",
      "captionZh": "切线垂直半径、等长双切线、弦切角定理与相交弦乘积关系总览。"
    },
    "videos": [
      {
        "title": "Power Theorems - Chords, Secants & Tangents - Circle Theorems - Geometry",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=KFV70dj5OMw",
        "duration": "23:01",
        "viewsLabel": "557K 播放",
        "focusZh": "完整讲透相交弦定理、割线定理与切割线定理（Intersecting Chords & Tangents）"
      },
      {
        "title": "Alternate Segment Theorem Proof",
        "author": "corbettmaths",
        "url": "https://www.youtube.com/watch?v=U33XHR9faUE",
        "duration": "3:14",
        "viewsLabel": "255K 播放",
        "focusZh": "3 分钟极简证明弦切角定理（Alternate Segment Theorem），不再死记硬背"
      },
      {
        "title": "Tangent Lines & Secant Lines of Circles, Walk Around Problem - Geometry",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=XWqP9T7-HXM",
        "duration": "19:16",
        "viewsLabel": "72K 播放",
        "focusZh": "圆外切线等长性质与半径垂直切线的综合几何求长题"
      }
    ],
    "interactiveLab": {
      "title": "Intersecting Tangents Dynamic Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/kxgHfpBT#material/nPWzTnAq",
      "noteZh": "拖动圆外点 P 观察两条切线长 PA、PB 与夹角 ∠APB 如何联动变化，强化等腰三角形与直角三角形结构感。"
    },
    "glossary": [
      {
        "term": "Tangent (to a circle)",
        "zh": "圆的切线",
        "note": "A straight line that touches a circle at exactly one point (point of contact) and is perpendicular to the radius there."
      },
      {
        "term": "Alternate Segment Theorem",
        "zh": "弦切角定理",
        "note": "The angle between a tangent and a chord equals the inscribed angle in the opposite (alternate) segment."
      },
      {
        "term": "Chord",
        "zh": "弦",
        "note": "A line segment joining two points on the circumference; a diameter is the longest chord."
      },
      {
        "term": "Secant",
        "zh": "割线",
        "note": "A line that cuts through a circle at two distinct points; used in PT² = PA · PB."
      }
    ],
    "questions": [
      {
        "id": "geo-circle-tangents-q1",
        "promptEn": "From an external point P, a tangent touches a circle (centre O, radius 6 cm) at T. If OP = 10 cm, find the length of tangent PT.",
        "promptZh": "从圆外一点 P 向圆（圆心 O，半径 6 cm）作切线，切点为 T。若 OP = 10 cm，求切线长 PT。",
        "options": [
          "4 cm",
          "√136 cm",
          "8 cm",
          "12 cm"
        ],
        "answerIndex": 2,
        "hintEn": "Radius OT is perpendicular to tangent PT, so △OTP is right-angled at T with hypotenuse OP.",
        "hintZh": "连结半径 OT 得 ∠OTP = 90°，OP 是斜边，用勾股定理求直角边 PT。",
        "explanationEn": "Since OT ⊥ PT, PT = √(OP² − OT²) = √(10² − 6²) = √64 = 8 cm. (Watch out: OP is the hypotenuse, not PT!)",
        "explanationZh": "因为 OT ⊥ PT，△OTP 是以 OP 为斜边的直角三角形，PT = √(10² − 6²) = √64 = 8 cm。"
      },
      {
        "id": "geo-circle-tangents-q2",
        "promptEn": "Two tangents PA and PB are drawn from an external point P to a circle. If ∠APB = 48°, find ∠PAB.",
        "promptZh": "从圆外一点 P 向圆引两条切线 PA 与 PB。若 ∠APB = 48°，求 ∠PAB。",
        "options": [
          "66°",
          "48°",
          "42°",
          "132°"
        ],
        "answerIndex": 0,
        "hintEn": "Tangents from an external point are equal (PA = PB), making △PAB isosceles.",
        "hintZh": "切线长定理给出 PA = PB，因此 △PAB 是以 ∠APB 为顶角的等腰三角形。",
        "explanationEn": "Since PA = PB, ∠PAB = ∠PBA = (180° − 48°) ÷ 2 = 132° ÷ 2 = 66°.",
        "explanationZh": "由 PA = PB 知 ∠PAB = ∠PBA = (180° − 48°) ÷ 2 = 66°。"
      },
      {
        "id": "geo-circle-tangents-q3",
        "promptEn": "Chords AB and CD intersect inside a circle at E. Given AE = 4 cm, EB = 9 cm, and CE = 6 cm, find ED.",
        "promptZh": "圆内两条弦 AB 与 CD 相交于点 E。已知 AE = 4 cm，EB = 9 cm，CE = 6 cm，求 ED。",
        "options": [
          "3 cm",
          "6 cm",
          "7 cm",
          "13.5 cm"
        ],
        "answerIndex": 1,
        "hintEn": "Apply the Intersecting Chords Theorem: AE · EB = CE · ED.",
        "hintZh": "套用相交弦定理：AE · EB = CE · ED（同一条弦上的两段相乘）。",
        "explanationEn": "AE · EB = CE · ED ⇒ 4 × 9 = 6 × ED ⇒ 36 = 6 × ED ⇒ ED = 6 cm.",
        "explanationZh": "由相交弦定理 4 × 9 = 6 × ED，得 36 = 6 × ED，故 ED = 6 cm。"
      },
      {
        "id": "geo-circle-tangents-q4",
        "promptEn": "From an external point P, tangent PT touches the circle at T, and secant PAB cuts the circle at A (closer to P) and B. If PA = 4 cm and AB = 5 cm, find the exact length of PT.",
        "promptZh": "从圆外一点 P 作圆的切线 PT（切点为 T）和割线 PAB（先交圆于 A，再交于 B）。若 PA = 4 cm，AB = 5 cm，求 PT 的精确长度。",
        "options": [
          "√20 cm",
          "9 cm",
          "4.5 cm",
          "6 cm"
        ],
        "answerIndex": 3,
        "hintEn": "Find the FULL secant length PB = PA + AB = 9 cm before applying PT² = PA · PB!",
        "hintZh": "小心陷阱！切割线定理 PT² = PA · PB 中的 PB 是整段长 PA + AB = 9 cm，不是 5 cm！",
        "explanationEn": "PB = PA + AB = 4 + 5 = 9 cm. By the Secant–Tangent Theorem, PT² = PA · PB = 4 × 9 = 36, so PT = 6 cm.",
        "explanationZh": "先求整段割线长 PB = 4 + 5 = 9 cm，代入 PT² = PA · PB = 4 × 9 = 36，得 PT = 6 cm。"
      }
    ]
  }
];
