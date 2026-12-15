// Auto-verified Victorian Curriculum V2.0 Year 10 & 10A lessons (LESSONS_CH3_4)
export const LESSONS_CH3_4 = [
  {
    "id": "quad-expand-factor",
    "chapterId": "ch3-quadratics",
    "level": "Year 10",
    "vcaaCode": "VC2M10A01",
    "durationMin": 16,
    "titleEn": "Expanding & Factorising Monic Quadratics",
    "titleZh": "二次式的展开与首一因式分解",
    "objectiveEn": "Expand binomial products including perfect squares and DOPS, factorise monic quadratics (including surds), and solve equations via the Null Factor Law.",
    "objectiveZh": "熟练展开二项式乘积（含完全平方式与平方差），因式分解首一二次式（含无理数根式），并用零因子律解二次方程。",
    "summaryEn": "Expanding turns factored products into standard polynomials, while factorising reverses the process to expose roots immediately. Always pull out the highest common factor (HCF) first, then check for DOPS (including irrational surds like x² − 7) or sum-and-product pairs before applying the Null Factor Law.",
    "summaryZh": "展开和因式分解是互逆运算，在澳洲 Year 10 考题中“先提公因式（HCF）”永远是第一步。最常见的两个坑：一是把 (a − b)² 漏掉中间项 −2ab；二是以为 x² − 7 不能分解，其实在实数范围内它依然可以用平方差公式（DOPS）配根号分解成 (x − √7)(x + √7)。",
    "keyFormulas": [
      {
        "labelEn": "Binomial Expansion",
        "labelZh": "二项式展开",
        "formula": "(x + a)(x + b) = x² + (a + b)x + ab"
      },
      {
        "labelEn": "Perfect Squares",
        "labelZh": "完全平方公式",
        "formula": "(a ± b)² = a² ± 2ab + b²"
      },
      {
        "labelEn": "Difference of Perfect Squares (DOPS)",
        "labelZh": "平方差公式（含根式推广）",
        "formula": "a² − b² = (a − b)(a + b);  x² − k = (x − √k)(x + √k) for k > 0"
      },
      {
        "labelEn": "Null Factor Law (NFL)",
        "labelZh": "零因子律",
        "formula": "If A × B = 0, then A = 0 or B = 0"
      }
    ],
    "workedExample": {
      "promptEn": "Factorise 2x² − 14x + 24 completely, and hence solve 2x² − 14x + 24 = 0.",
      "promptZh": "将 2x² − 14x + 24 彻底因式分解，并由此解方程 2x² − 14x + 24 = 0。",
      "steps": [
        {
          "en": "Extract the highest common factor (HCF = 2): 2x² − 14x + 24 = 2(x² − 7x + 12).",
          "zh": "先提取最大公因式 2，把式子化成首一二次式：2(x² − 7x + 12)。"
        },
        {
          "en": "Find two integers whose sum is −7 and whose product is +12: −3 and −4 (since −3 + (−4) = −7 and (−3)(−4) = 12).",
          "zh": "找两个整数，和为 −7、积为 +12，显然是 −3 和 −4（同负相乘得正）。"
        },
        {
          "en": "Write the completely factorised form: 2(x − 3)(x − 4).",
          "zh": "写出完整因式分解结果：2(x − 3)(x − 4)。"
        },
        {
          "en": "Set 2(x − 3)(x − 4) = 0 and apply the Null Factor Law: x − 3 = 0 or x − 4 = 0, giving x = 3 or x = 4.",
          "zh": "令 2(x − 3)(x − 4) = 0，由零因子律得 x − 3 = 0 或 x − 4 = 0，解得 x = 3 或 x = 4。"
        }
      ],
      "answer": "2(x − 3)(x − 4);  x = 3 or x = 4"
    },
    "diagram": {
      "type": "binomial-area",
      "captionEn": "Area model for (x + a)(x + b) = x² + ax + bx + ab: the four sub-rectangles visually explain why middle terms never disappear.",
      "captionZh": "(x + a)(x + b) 的面积模型：四块子矩形直观说明为什么展开时不能只算首尾两项。"
    },
    "videos": [
      {
        "title": "GCSE Maths - Factorising Quadratics - Part 1 - (When the x² Coefficient is 1) (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=3kE_Q-JdlO4",
        "duration": "6:24",
        "viewsLabel": "775K 播放",
        "focusZh": "高清动画讲清首项系数为 1 的二次三项式（Monic Quadratics）十字相乘/和积法"
      },
      {
        "title": "GCSE Maths - What is Difference of Two Squares (DOTS) (2026/27 exams)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=JmyBxpYPIS0",
        "duration": "6:17",
        "viewsLabel": "256K 播放",
        "focusZh": "专讲平方差公式（DOPS: a² - b²）的识别与进阶变式"
      },
      {
        "title": "Factoring Quadratics... How? (NancyPi)",
        "author": "NancyPi",
        "url": "https://www.youtube.com/watch?v=YtN9_tCaRQc",
        "duration": "9:14",
        "viewsLabel": "2.8M 播放",
        "focusZh": "NancyPi 极清晰板书总结常见二次因式分解思路，节奏友好零跳步"
      }
    ],
    "interactiveLab": {
      "title": "Algebra Tiles Factorisation Lab",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/fbfhesda",
      "noteZh": "拖动代数拼块（x²、x、1）拼出完整矩形，边长就是两个因式，瞬间建立几何直觉。"
    },
    "glossary": [
      {
        "term": "Monic quadratic",
        "zh": "首一二次式",
        "note": "A quadratic ax² + bx + c whose leading coefficient is a = 1."
      },
      {
        "term": "DOPS (Difference of Perfect Squares)",
        "zh": "平方差公式",
        "note": "Australian classroom shorthand for a² − b² = (a − b)(a + b)."
      },
      {
        "term": "Null Factor Law (NFL)",
        "zh": "零因子律",
        "note": "If a product equals zero, at least one factor equals zero — only valid when RHS = 0."
      },
      {
        "term": "Factorise completely",
        "zh": "彻底因式分解",
        "note": "Always extract the HCF first and check every remaining factor for DOPS or further splits."
      }
    ],
    "questions": [
      {
        "id": "quad-expand-factor-q1",
        "promptEn": "Expand and simplify (2x − 5)² − (x + 3)(x − 3).",
        "promptZh": "展开并化简：(2x − 5)² − (x + 3)(x − 3)。",
        "options": [
          "3x² − 20x + 16",
          "3x² − 20x + 34",
          "3x² + 34",
          "3x² − 10x + 34"
        ],
        "answerIndex": 1,
        "hintEn": "Expand each bracket separately first, then distribute the minus sign across the entire second bracket.",
        "hintZh": "先把两个括号分别展开，特别注意第二个括号前面的负号要分配到每一项。",
        "explanationEn": "(2x − 5)² = 4x² − 20x + 25 and (x + 3)(x − 3) = x² − 9. Subtracting gives 4x² − 20x + 25 − (x² − 9) = 3x² − 20x + 34.",
        "explanationZh": "(2x − 5)² = 4x² − 20x + 25，(x + 3)(x − 3) = x² − 9；相减时 −(−9) = +9，得 3x² − 20x + 34。"
      },
      {
        "id": "quad-expand-factor-q2",
        "promptEn": "Factorise x² − 7 over the real numbers using DOPS.",
        "promptZh": "在实数范围内，用平方差公式因式分解 x² − 7。",
        "options": [
          "(x − √7)(x + √7)",
          "(x − 7)(x + 7)",
          "(x − √7)²",
          "Cannot be factorised over ℝ"
        ],
        "answerIndex": 0,
        "hintEn": "Rewrite 7 as (√7)², then apply a² − b² = (a − b)(a + b).",
        "hintZh": "把 7 写成 (√7)²，再直接套用平方差公式。",
        "explanationEn": "Since 7 = (√7)², x² − 7 = x² − (√7)² = (x − √7)(x + √7).",
        "explanationZh": "因为 7 = (√7)²，所以 x² − 7 = (x − √7)(x + √7)。这是 VCE Methods 常考的无理因式分解。"
      },
      {
        "id": "quad-expand-factor-q3",
        "promptEn": "Factorise 3x² − 15x − 42 completely.",
        "promptZh": "将 3x² − 15x − 42 彻底因式分解。",
        "options": [
          "3(x + 7)(x − 2)",
          "(3x − 21)(x + 2)",
          "3(x − 14)(x + 1)",
          "3(x − 7)(x + 2)"
        ],
        "answerIndex": 3,
        "hintEn": "Take out the HCF of 3 first, then find two numbers with product −14 and sum −5.",
        "hintZh": "先提公因式 3，再找积为 −14、和为 −5 的两个数。",
        "explanationEn": "3x² − 15x − 42 = 3(x² − 5x − 14). The numbers −7 and +2 multiply to −14 and add to −5, giving 3(x − 7)(x + 2).",
        "explanationZh": "先提 3 得 3(x² − 5x − 14)，再由 (−7)×2 = −14、−7 + 2 = −5 得 3(x − 7)(x + 2)。注意 (3x − 21)(x + 2) 没有彻底提公因式。"
      },
      {
        "id": "quad-expand-factor-q4",
        "promptEn": "Solve (x + 2)² − 9 = 0 for x.",
        "promptZh": "解方程：(x + 2)² − 9 = 0。",
        "options": [
          "x = 1 or x = 5",
          "x = −1 or x = 5",
          "x = 1 or x = −5",
          "x = 7 or x = −11"
        ],
        "answerIndex": 2,
        "hintEn": "Treat (x + 2) as one block and use DOPS with 9 = 3², or move 9 to the right and take ±√9.",
        "hintZh": "把 (x + 2) 看作整体用平方差，或移项得 (x + 2)² = 9 后两边开平方（别忘 ±）。",
        "explanationEn": "By DOPS: [(x + 2) − 3][(x + 2) + 3] = (x − 1)(x + 5) = 0, so x = 1 or x = −5.",
        "explanationZh": "用平方差得 (x − 1)(x + 5) = 0，或 x + 2 = ±3，解得 x = 1 或 x = −5。"
      }
    ]
  },
  {
    "id": "quad-non-monic",
    "chapterId": "ch3-quadratics",
    "level": "10A",
    "vcaaCode": "VC2M10AA07",
    "durationMin": 17,
    "titleEn": "Factorising Non-Monic Quadratics & Equations",
    "titleZh": "非首一二次式因式分解与方程求解",
    "objectiveEn": "Factorise non-monic quadratics ax² + bx + c using the ac-splitting (PSF) or cross method, simplify rational expressions, and solve contextual equations.",
    "objectiveZh": "掌握十字相乘法与拆中项法（ac 法）分解非首一二次式 ax² + bx + c，并应用于分式化简与实际建模问题。",
    "summaryEn": "When the leading coefficient a ≠ 1, you cannot just split c; you must account for both a and c using the product ac (splitting the middle term) or the cross method. Always check for an HCF first so numbers stay small, and remember to reject physically impossible solutions in word problems.",
    "summaryZh": "当首项系数 a ≠ 1 时，不能只盯着常数项 c 找因数，而要用“积 = ac、和 = b”拆开中间项再分组提取（或直接用国内熟悉的十字相乘法，两种方法本质完全等价）。在分式化简中只能约去“因式”不能约“加减项”；应用题解完务必检验边长 > 0 等现实约束。",
    "keyFormulas": [
      {
        "labelEn": "Non-Monic Quadratic",
        "labelZh": "非首一二次式标准形式",
        "formula": "ax² + bx + c   (a ≠ 0, a ≠ 1)"
      },
      {
        "labelEn": "PSF / ac-Splitting Rule",
        "labelZh": "拆中项法（ac 法）",
        "formula": "Find p, q such that p × q = ac and p + q = b; rewrite bx = px + qx"
      },
      {
        "labelEn": "Grouping Step",
        "labelZh": "分组提公因式",
        "formula": "ax² + px + qx + c → two pairs sharing an identical binomial factor"
      },
      {
        "labelEn": "Linear Factor Roots",
        "labelZh": "非首一一次因式的根",
        "formula": "(mx + n)(px + q) = 0  ⇒  x = −n/m  or  x = −q/p"
      }
    ],
    "workedExample": {
      "promptEn": "Factorise 6x² + 11x − 10 and hence solve 6x² + 11x − 10 = 0.",
      "promptZh": "因式分解 6x² + 11x − 10，并解方程 6x² + 11x − 10 = 0。",
      "steps": [
        {
          "en": "Identify a = 6, b = 11, c = −10 (HCF = 1). Compute ac = 6 × (−10) = −60.",
          "zh": "确认无公因式，a = 6, b = 11, c = −10，计算 ac = −60。"
        },
        {
          "en": "Find two integers with product −60 and sum +11: +15 and −4 (15 × (−4) = −60, 15 − 4 = 11).",
          "zh": "找积为 −60、和为 +11 的整数对：+15 与 −4。"
        },
        {
          "en": "Split the middle term and group: 6x² + 15x − 4x − 10 = 3x(2x + 5) − 2(2x + 5) = (3x − 2)(2x + 5).",
          "zh": "拆中项并分组提取：3x(2x + 5) − 2(2x + 5) = (3x − 2)(2x + 5)。"
        },
        {
          "en": "Apply the Null Factor Law: 3x − 2 = 0 ⇒ x = 2/3, or 2x + 5 = 0 ⇒ x = −5/2.",
          "zh": "由零因子律得 3x − 2 = 0 或 2x + 5 = 0，解得 x = 2/3 或 x = −5/2。"
        }
      ],
      "answer": "(3x − 2)(2x + 5);  x = 2/3 or x = −5/2"
    },
    "diagram": {
      "type": "non-monic-cross",
      "captionEn": "Cross-method diagram showing how diagonal products 3x · 5 = 15x and 2x · (−2) = −4x sum to the middle term +11x.",
      "captionZh": "十字相乘示意图：两条对角线乘积 15x 与 −4x 相加恰好等于中间项 +11x。"
    },
    "videos": [
      {
        "title": "Factoring Trinomials With Leading Coefficient not 1 - AC Method & By Grouping - Algebra  - 3 Terms",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=4v-EQIxqpMQ",
        "duration": "11:23",
        "viewsLabel": "1.1M 播放",
        "focusZh": "精讲非首一二次式（a ≠ 1）的 AC 分组分解法（Splitting the Middle Term）"
      },
      {
        "title": "GCSE Maths - Factorising Quadratics - Part 2 - (When the x² Coefficient is More Than 1)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=nfLb8MPO99U",
        "duration": "7:42",
        "viewsLabel": "462K 播放",
        "focusZh": "7 分钟动画演示 Harder Quadratics 因式分解步骤，紧贴澳/英体系"
      },
      {
        "title": "How to Solve Quadratic Equations by Factoring (NancyPi)",
        "author": "NancyPi",
        "url": "https://www.youtube.com/watch?v=Z5MnP9da4EM",
        "duration": "11:11",
        "viewsLabel": "627K 播放",
        "focusZh": "NancyPi 示范因式分解后用零乘积律（Null Factor Law）完整解二次方程"
      }
    ],
    "interactiveLab": {
      "title": "Factorable Quadratics Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/T5QGhqsP",
      "noteZh": "输入任意系数 a, b, c 观察非首一二次式是否能在整数域内分解，并即时核对十字相乘结果。"
    },
    "glossary": [
      {
        "term": "Non-monic quadratic",
        "zh": "非首一二次式",
        "note": "A quadratic ax² + bx + c where a ≠ 1 (e.g. 6x² + 11x − 10)."
      },
      {
        "term": "PSF method (Product-Sum-Factor)",
        "zh": "拆中项法（积和分解法）",
        "note": "Common Victorian textbook name for finding p, q with pq = ac and p + q = b."
      },
      {
        "term": "Factor by grouping",
        "zh": "分组分解法",
        "note": "Pairing four terms into two groups that reveal an identical common binomial bracket."
      },
      {
        "term": "Algebraic fraction",
        "zh": "分式",
        "note": "A quotient of polynomials; factorise numerator and denominator completely before cancelling."
      }
    ],
    "questions": [
      {
        "id": "quad-non-monic-q1",
        "promptEn": "Factorise 2x² + 7x + 3.",
        "promptZh": "因式分解：2x² + 7x + 3。",
        "options": [
          "(2x + 3)(x + 1)",
          "(2x − 1)(x − 3)",
          "(2x + 1)(x + 3)",
          "(x + 6)(2x + 1)"
        ],
        "answerIndex": 2,
        "hintEn": "Compute ac = 2 × 3 = 6 and find two positive numbers summing to 7.",
        "hintZh": "算 ac = 6，找两个正整数和为 7（即 6 和 1），拆开 7x。",
        "explanationEn": "ac = 6 = 6 × 1 and 6 + 1 = 7. Splitting gives 2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3).",
        "explanationZh": "拆中项得 2x² + 6x + x + 3 = 2x(x + 3) + (x + 3) = (2x + 1)(x + 3)。快速心算外项积 6x + 内项积 x = 7x 验证无误。"
      },
      {
        "id": "quad-non-monic-q2",
        "promptEn": "Solve 3x² − 10x − 8 = 0.",
        "promptZh": "解方程：3x² − 10x − 8 = 0。",
        "options": [
          "x = 2/3 or x = −4",
          "x = −2/3 or x = 4",
          "x = −4/3 or x = 2",
          "x = 3/2 or x = −4"
        ],
        "answerIndex": 1,
        "hintEn": "Find two numbers with product 3 × (−8) = −24 and sum −10.",
        "hintZh": "找积为 −24、和为 −10 的数对：−12 和 +2。",
        "explanationEn": "3x² − 12x + 2x − 8 = 3x(x − 4) + 2(x − 4) = (3x + 2)(x − 4) = 0, so x = −2/3 or x = 4.",
        "explanationZh": "分解得 (3x + 2)(x − 4) = 0，因此 x = −2/3 或 x = 4。最容易错的是把 3x + 2 = 0 的符号写反。"
      },
      {
        "id": "quad-non-monic-q3",
        "promptEn": "Simplify the algebraic fraction (4x² − 9) ÷ (2x² + x − 6) for x ≠ 3/2, −2.",
        "promptZh": "化简分式 (4x² − 9) ÷ (2x² + x − 6)（其中 x ≠ 3/2, −2）。",
        "options": [
          "(2x + 3) / (x + 2)",
          "(2x − 3) / (x + 2)",
          "(2x + 3) / (x − 2)",
          "(2x + 3) / (2x + 2)"
        ],
        "answerIndex": 0,
        "hintEn": "Factorise the numerator with DOPS and the denominator with ac = −12.",
        "hintZh": "分子用平方差，分母用 ac = −12、和为 +1（即 +4 与 −3）分解，再约去公因式。",
        "explanationEn": "Numerator = (2x − 3)(2x + 3). Denominator = 2x² + 4x − 3x − 6 = (2x − 3)(x + 2). Cancelling (2x − 3) leaves (2x + 3) / (x + 2).",
        "explanationZh": "分子 = (2x − 3)(2x + 3)，分母 = (2x − 3)(x + 2)，约去 (2x − 3) 后得 (2x + 3) / (x + 2)。"
      },
      {
        "id": "quad-non-monic-q4",
        "promptEn": "A rectangular garden has length (2x + 1) m, width (x − 2) m, and area 12 m². Find the valid value of x.",
        "promptZh": "一个长方形花园长为 (2x + 1) 米，宽为 (x − 2) 米，面积为 12 平方米，求符合实际的 x 值。",
        "options": [
          "x = 2",
          "x = 3",
          "x = 4",
          "x = 3.5"
        ],
        "answerIndex": 3,
        "hintEn": "Expand (2x + 1)(x − 2) = 12, move 12 to the left to make RHS = 0, then factorise.",
        "hintZh": "展开 (2x + 1)(x − 2) = 12，移项令右边为 0 后分解，最后舍去使宽度 ≤ 0 的根。",
        "explanationEn": "2x² − 3x − 2 = 12 ⇒ 2x² − 3x − 14 = 0 ⇒ (2x − 7)(x + 2) = 0 ⇒ x = 3.5 or x = −2. Since width x − 2 > 0, x = 3.5.",
        "explanationZh": "化为 2x² − 3x − 14 = 0，因式分解得 (2x − 7)(x + 2) = 0，得 x = 3.5 或 −2。因为宽 x − 2 > 0，故舍去 −2，取 x = 3.5（长 8 m × 宽 1.5 m = 12 m²）。"
      }
    ]
  },
  {
    "id": "quad-complete-square",
    "chapterId": "ch3-quadratics",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10AA07",
    "durationMin": 18,
    "titleEn": "Completing the Square",
    "titleZh": "配方法与二次式变形",
    "objectiveEn": "Rewrite monic and non-monic quadratics in completed-square form a(x − h)² + k to solve equations with surd roots and identify extrema.",
    "objectiveZh": "熟练对首一与非首一二次式进行配方变形 a(x − h)² + k，用于求无理数根和二次函数的最值。",
    "summaryEn": "Completing the square turns any quadratic into a single squared bracket plus a constant, unlocking irrational solutions when simple factorising fails. It is also the engine behind the quadratic formula, parabola turning points, and circle equations in VCE Methods.",
    "summaryZh": "配方法是整个高中代数的瑞士军刀：不仅能解分解不出来的二次方程，更是推导求根公式、求抛物线顶点和圆心的核心工具。最大高频失误：配方非首一二次式 ax² + bx + c 时，必须先从前两项提出系数 a，并且把括号内多减掉的 −(b/2a)² 乘上外面的 a 后再合并常数项！",
    "keyFormulas": [
      {
        "labelEn": "Monic Completing the Square",
        "labelZh": "首一配方法恒等式",
        "formula": "x² + bx + c = (x + b/2)² − (b/2)² + c"
      },
      {
        "labelEn": "Non-Monic Factor-Out Step",
        "labelZh": "非首一配方第一步",
        "formula": "ax² + bx + c = a[x² + (b/a)x] + c"
      },
      {
        "labelEn": "Solving from a Completed Square",
        "labelZh": "由配方式直接求解",
        "formula": "(x − h)² = k  (k ≥ 0)  ⇒  x = h ± √k"
      },
      {
        "labelEn": "Minimum / Maximum Insight",
        "labelZh": "最值性质",
        "formula": "Since (x − h)² ≥ 0, a(x − h)² + k has extremum k at x = h"
      }
    ],
    "workedExample": {
      "promptEn": "Solve 2x² − 8x + 3 = 0 by completing the square, giving exact answers.",
      "promptZh": "用配方法解方程 2x² − 8x + 3 = 0，写出精确解。",
      "steps": [
        {
          "en": "Divide every term by the leading coefficient 2: x² − 4x + 3/2 = 0, so x² − 4x = −3/2.",
          "zh": "方程两边同除以首项系数 2，并将常数移到右边：x² − 4x = −3/2。"
        },
        {
          "en": "Halve the x-coefficient (−4 ÷ 2 = −2) and square it ((−2)² = 4). Add 4 to both sides: x² − 4x + 4 = −3/2 + 4 = 5/2.",
          "zh": "取一次项系数一半的平方 (−4/2)² = 4，两边同时加上 4：x² − 4x + 4 = 5/2。"
        },
        {
          "en": "Factor the left-hand side as a perfect square: (x − 2)² = 5/2.",
          "zh": "左边写成完全平方：(x − 2)² = 5/2。"
        },
        {
          "en": "Take square roots and rationalise the denominator: x − 2 = ±√(5/2) = ±(√10)/2, hence x = 2 ± (√10)/2.",
          "zh": "两边开平方并分母有理化：x − 2 = ±√(5/2) = ±(√10)/2，得 x = 2 ± (√10)/2。"
        }
      ],
      "answer": "x = 2 ± (√10)/2  (or (4 ± √10)/2)"
    },
    "diagram": {
      "type": "completing-square",
      "captionEn": "Geometric square completion: splitting bx into two (b/2) × x strips leaves a missing corner square of area (b/2)².",
      "captionZh": "几何配方直观图：把 bx 分成两块宽为 b/2 的长条贴在 x² 两侧，右下角缺的正好是一块面积为 (b/2)² 的小正方形。"
    },
    "videos": [
      {
        "title": "How to Solve By Completing the Square (NancyPi)",
        "author": "NancyPi",
        "url": "https://www.youtube.com/watch?v=prx_Bf2hakw",
        "duration": "17:33",
        "viewsLabel": "1.8M 播放",
        "focusZh": "NancyPi 经典名课：从 a = 1 到 a ≠ 1 零跳步讲透配方法（Completing the Square）"
      },
      {
        "title": "GCSE Maths - How to Factorise Quadratics by Completing the Square (Part 1 - Factorise When a=1)",
        "author": "Cognito",
        "url": "https://www.youtube.com/watch?v=ov3r4hXBU98",
        "duration": "5:14",
        "viewsLabel": "631K 播放",
        "focusZh": "5 分钟高清动画快速掌握配方成 (x + p)² + q 的固定口诀"
      },
      {
        "title": "Solving Quadratic Equations By Completing The Square",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=2MKigAgPZMQ",
        "duration": "7:57",
        "viewsLabel": "1.7M 播放",
        "focusZh": "用 8 分钟高密度例题巩固配方解方程及保留精确根式解的技巧"
      }
    ],
    "interactiveLab": {
      "title": "Visual Completing the Square Lab",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/ffXwWhbz",
      "noteZh": "调节滑块改变 b 的数值，动态观察缺失小正方形 (b/2)² 如何补全大正方形。"
    },
    "glossary": [
      {
        "term": "Completing the square",
        "zh": "配方法",
        "note": "Adding and subtracting (b/2)² to rewrite a quadratic into a squared linear term plus a constant."
      },
      {
        "term": "Turning point form",
        "zh": "顶点式",
        "note": "y = a(x − h)² + k, obtained directly by completing the square."
      },
      {
        "term": "Exact surd form",
        "zh": "精确根式形式",
        "note": "Leaving answers like 3 ± √7 rather than rounding to decimals — standard in VCE Exam 1 (tech-free)."
      },
      {
        "term": "Rationalise the denominator",
        "zh": "分母有理化",
        "note": "Rewriting √(5/2) as (√10)/2 so no square root remains in the denominator."
      }
    ],
    "questions": [
      {
        "id": "quad-complete-square-q1",
        "promptEn": "Rewrite x² + 10x + 18 in the form (x + p)² + q.",
        "promptZh": "将 x² + 10x + 18 配方为 (x + p)² + q 的形式。",
        "options": [
          "(x + 5)² + 7",
          "(x + 10)² − 82",
          "(x + 5)² − 43",
          "(x + 5)² − 7"
        ],
        "answerIndex": 3,
        "hintEn": "Half of 10 is 5, and 5² = 25. Add 25 and subtract 25 to keep the expression unchanged.",
        "hintZh": "10 的一半是 5，5² = 25，写成 (x² + 10x + 25) − 25 + 18。",
        "explanationEn": "x² + 10x + 18 = (x² + 10x + 25) − 25 + 18 = (x + 5)² − 7.",
        "explanationZh": "补上 25 再减去 25：(x + 5)² − 25 + 18 = (x + 5)² − 7。"
      },
      {
        "id": "quad-complete-square-q2",
        "promptEn": "Solve x² − 6x + 2 = 0 by completing the square.",
        "promptZh": "用配方法解方程：x² − 6x + 2 = 0。",
        "options": [
          "x = −3 ± √7",
          "x = 3 ± √7",
          "x = 3 ± √11",
          "x = 6 ± √7"
        ],
        "answerIndex": 1,
        "hintEn": "Complete the square to get (x − 3)² − 7 = 0, then isolate the square.",
        "hintZh": "配方成 (x − 3)² − 9 + 2 = 0，移项得 (x − 3)² = 7。",
        "explanationEn": "(x − 3)² − 9 + 2 = 0 ⇒ (x − 3)² = 7 ⇒ x − 3 = ±√7 ⇒ x = 3 ± √7.",
        "explanationZh": "由 (x − 3)² = 7 得 x − 3 = ±√7，移项得 x = 3 ± √7。"
      },
      {
        "id": "quad-complete-square-q3",
        "promptEn": "Express 3x² − 12x + 17 in the form a(x − h)² + k.",
        "promptZh": "将 3x² − 12x + 17 写成 a(x − h)² + k 的形式。",
        "options": [
          "3(x − 2)² + 5",
          "3(x − 2)² + 13",
          "3(x − 4)² + 5",
          "3(x − 2)² + 29"
        ],
        "answerIndex": 0,
        "hintEn": "Factor 3 from the first two terms only: 3(x² − 4x) + 17. Remember to multiply −4 by 3 when bringing it out.",
        "hintZh": "先从前两项提出 3：3(x² − 4x) + 17；括号里减去的 4 移到外面时必须乘以 3！",
        "explanationEn": "3(x² − 4x) + 17 = 3[(x − 2)² − 4] + 17 = 3(x − 2)² − 12 + 17 = 3(x − 2)² + 5.",
        "explanationZh": "3[(x − 2)² − 4] + 17 = 3(x − 2)² − 12 + 17 = 3(x − 2)² + 5。千万别写成 −4 + 17 = +13（忘乘外面的 3）！"
      },
      {
        "id": "quad-complete-square-q4",
        "promptEn": "Find the minimum value of y = x² − 5x + 8 and the x-value where it occurs.",
        "promptZh": "求 y = x² − 5x + 8 的最小值以及取得最小值时的 x 值。",
        "options": [
          "Minimum 8 at x = 0",
          "Minimum −7/4 at x = 5/2",
          "Minimum 7/4 at x = 5/2",
          "Minimum 7/4 at x = −5/2"
        ],
        "answerIndex": 2,
        "hintEn": "Complete the square using (5/2)² = 25/4 and convert 8 to 32/4.",
        "hintZh": "一次项系数 −5 的一半是 −5/2，平方为 25/4，把 8 通分成 32/4。",
        "explanationEn": "y = (x − 5/2)² − 25/4 + 32/4 = (x − 5/2)² + 7/4. Since (x − 5/2)² ≥ 0, the minimum is 7/4 at x = 5/2.",
        "explanationZh": "配方得 y = (x − 5/2)² + 7/4。因为平方项 ≥ 0，当 x = 5/2 时取到最小值 7/4。"
      }
    ]
  },
  {
    "id": "quad-formula-disc",
    "chapterId": "ch3-quadratics",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10AA07",
    "durationMin": 18,
    "titleEn": "The Quadratic Formula & Discriminant",
    "titleZh": "求根公式与判别式 Δ",
    "objectiveEn": "Solve any quadratic equation using the quadratic formula and use the discriminant Δ = b² − 4ac to classify roots and find parameter ranges.",
    "objectiveZh": "运用求根公式解任意二次方程，并借助判别式 Δ = b² − 4ac 判断实根个数及求解含参数 k 的取值范围。",
    "summaryEn": "Derived directly by completing the square on ax² + bx + c = 0, the quadratic formula solves every quadratic in one sweep. Its heart is the discriminant Δ = b² − 4ac, which tells you immediately whether a parabola cuts the x-axis twice (Δ > 0), touches it once (Δ = 0), or misses it completely (Δ < 0).",
    "summaryZh": "求根公式就是对 ax² + bx + c = 0 做一次通用配方的结果，而根号里面的判别式 Δ = b² − 4ac 决定了实根的命运。VCE 含参题最常考的陷阱有两个：一是把 −4ac 中 c 的负号漏掉；二是当首项系数含参数 k（如 kx²）时，务必检查 k ≠ 0 才是二次方程！",
    "keyFormulas": [
      {
        "labelEn": "Quadratic Formula",
        "labelZh": "一元二次方程求根公式",
        "formula": "x = (−b ± √(b² − 4ac)) / (2a)   for ax² + bx + c = 0 (a ≠ 0)"
      },
      {
        "labelEn": "Discriminant",
        "labelZh": "判别式",
        "formula": "Δ = b² − 4ac"
      },
      {
        "labelEn": "Nature of Real Roots",
        "labelZh": "实根个数判别",
        "formula": "Δ > 0: 2 distinct real;  Δ = 0: 1 repeated real;  Δ < 0: 0 real"
      },
      {
        "labelEn": "Rationality Criterion",
        "labelZh": "有理根判断",
        "formula": "For rational a, b, c: Δ is a perfect square ⇔ roots are rational"
      }
    ],
    "workedExample": {
      "promptEn": "Consider kx² − 6x + 3 = 0 where k ≠ 0. Find the value of k for one real solution, and the values of k for two distinct real solutions.",
      "promptZh": "已知方程 kx² − 6x + 3 = 0（k ≠ 0），求方程恰有一个实根以及有两个不同实根时 k 的取值。",
      "steps": [
        {
          "en": "Read the coefficients carefully: a = k, b = −6, c = 3.",
          "zh": "准确提取系数：a = k，b = −6，c = 3。"
        },
        {
          "en": "Write the discriminant: Δ = b² − 4ac = (−6)² − 4(k)(3) = 36 − 12k.",
          "zh": "计算判别式：Δ = (−6)² − 4(k)(3) = 36 − 12k。"
        },
        {
          "en": "For exactly one real solution, set Δ = 0: 36 − 12k = 0 ⇒ k = 3.",
          "zh": "恰有一个实根对应 Δ = 0：36 − 12k = 0 ⇒ k = 3。"
        },
        {
          "en": "For two distinct real solutions, require Δ > 0: 36 − 12k > 0 ⇒ 12k < 36 ⇒ k < 3 (with k ≠ 0).",
          "zh": "有两个不同实根对应 Δ > 0：36 − 12k > 0 ⇒ k < 3，同时保留题设 k ≠ 0。"
        }
      ],
      "answer": "One real root: k = 3;  Two distinct real roots: k < 3 (k ≠ 0)"
    },
    "diagram": {
      "type": "discriminant-cases",
      "captionEn": "Three parabola positions relative to the x-axis: Δ > 0 (two cuts), Δ = 0 (tangent touch), and Δ < 0 (no intersection).",
      "captionZh": "Δ > 0（两交点）、Δ = 0（相切于一点）、Δ < 0（悬空无交点）三种抛物线位置关系。"
    },
    "videos": [
      {
        "title": "How To Solve Quadratic Equations Using The Quadratic Formula",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=IlNAJl36-10",
        "duration": "5:56",
        "viewsLabel": "4.9M 播放",
        "focusZh": "近 500 万播放经典课：二次求根公式代值与根号化简一步到位"
      },
      {
        "title": "How To Determine The Discriminant of a Quadratic Equation",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=6fU9ZgwbU74",
        "duration": "3:05",
        "viewsLabel": "1M 播放",
        "focusZh": "3 分钟专讲判别式 Δ = b² - 4ac 与实根个数（2 / 1 / 0 个）的对应关系"
      },
      {
        "title": "How To Prove The Quadratic Formula By Completing The Square",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=ApzMwQ2yfUE",
        "duration": "5:41",
        "viewsLabel": "422K 播放",
        "focusZh": "用配方法亲手推导出二次求根公式，知其然更知其所以然"
      }
    ],
    "interactiveLab": {
      "title": "Quadratic Formula & Discriminant Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/pmJt5UUD",
      "noteZh": "拖动 a, b, c 滑块，实时观察 Δ 的符号切换与抛物线 x 轴交点数的同步变化。"
    },
    "glossary": [
      {
        "term": "Discriminant (Δ)",
        "zh": "判别式",
        "note": "The expression b² − 4ac under the square root; denoted by capital Greek Delta (Δ)."
      },
      {
        "term": "Repeated root / double root",
        "zh": "重根（二重根）",
        "note": "When Δ = 0, both formula branches collapse to the single root x = −b / (2a)."
      },
      {
        "term": "Parameter",
        "zh": "参数",
        "note": "An unknown constant such as k or m whose value determines the nature of the equation."
      },
      {
        "term": "Tangent to the x-axis",
        "zh": "与 x 轴相切",
        "note": "Geometric meaning of Δ = 0: the vertex sits directly on the x-axis."
      }
    ],
    "questions": [
      {
        "id": "quad-formula-disc-q1",
        "promptEn": "Solve 2x² − 5x − 1 = 0 using the quadratic formula in exact simplest form.",
        "promptZh": "用求根公式求 2x² − 5x − 1 = 0 的精确解。",
        "options": [
          "x = (−5 ± √33) / 4",
          "x = (5 ± √17) / 4",
          "x = (5 ± √33) / 4",
          "x = (5 ± √33) / 2"
        ],
        "answerIndex": 2,
        "hintEn": "Substitute a = 2, b = −5, c = −1; watch −4ac = −4(2)(−1) = +8.",
        "hintZh": "代入 a = 2, b = −5, c = −1，注意 −b = +5，且 −4ac = +8。",
        "explanationEn": "Δ = (−5)² − 4(2)(−1) = 25 + 8 = 33, so x = (5 ± √33) / (2 × 2) = (5 ± √33) / 4.",
        "explanationZh": "Δ = 25 − 4(2)(−1) = 33，分母为 2a = 4，故 x = (5 ± √33) / 4。"
      },
      {
        "id": "quad-formula-disc-q2",
        "promptEn": "How many distinct real solutions does 3x² − 4x + 5 = 0 have?",
        "promptZh": "方程 3x² − 4x + 5 = 0 有多少个不同的实数解？",
        "options": [
          "0 real solutions",
          "1 repeated real solution",
          "2 distinct rational solutions",
          "2 distinct irrational solutions"
        ],
        "answerIndex": 0,
        "hintEn": "Compute Δ = b² − 4ac with a = 3, b = −4, c = 5 and check its sign.",
        "hintZh": "直接计算 Δ = (−4)² − 4(3)(5) 判断正负。",
        "explanationEn": "Δ = (−4)² − 4(3)(5) = 16 − 60 = −44 < 0, so there are 0 real solutions.",
        "explanationZh": "Δ = 16 − 60 = −44 < 0，实数范围内无平方根，因此有 0 个实数解。"
      },
      {
        "id": "quad-formula-disc-q3",
        "promptEn": "Find all values of m for which x² + mx + 9 = 0 has exactly one real solution.",
        "promptZh": "求使方程 x² + mx + 9 = 0 恰有一个实数解的所有 m 值。",
        "options": [
          "m = 6 only",
          "m = 6 or m = −6",
          "m = ±3",
          "m = ±18"
        ],
        "answerIndex": 1,
        "hintEn": "Set Δ = m² − 4(1)(9) = 0 and remember both positive and negative square roots.",
        "hintZh": "令 Δ = m² − 36 = 0，解二次方程千万别漏掉负根！",
        "explanationEn": "Δ = m² − 36 = 0 ⇒ m² = 36 ⇒ m = 6 or m = −6.",
        "explanationZh": "Δ = m² − 36 = 0 解得 m = ±6，对应完全平方式 (x + 3)² = 0 和 (x − 3)² = 0。"
      },
      {
        "id": "quad-formula-disc-q4",
        "promptEn": "For what values of k does the parabola y = x² − 4x + k never touch or cross the x-axis?",
        "promptZh": "当 k 取何值时，抛物线 y = x² − 4x + k 与 x 轴没有任何公共点？",
        "options": [
          "k < 4",
          "k ≤ 4",
          "k ≥ 4",
          "k > 4"
        ],
        "answerIndex": 3,
        "hintEn": "No x-intercepts means x² − 4x + k = 0 has no real solutions, so Δ < 0.",
        "hintZh": "与 x 轴无交点等价于 Δ < 0，注意严格小于（不含等号，因为 Δ = 0 会相切）。",
        "explanationEn": "Δ = (−4)² − 4(1)(k) = 16 − 4k < 0 ⇒ 16 < 4k ⇒ k > 4.",
        "explanationZh": "令 Δ = 16 − 4k < 0，解得 k > 4（也可配方 y = (x − 2)² + (k − 4) > 0 直观看出 k > 4）。"
      }
    ]
  },
  {
    "id": "func-parabolas",
    "chapterId": "ch4-functions",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10AA05",
    "durationMin": 18,
    "titleEn": "Graphing Parabolas & Transformations",
    "titleZh": "抛物线图像与几何变换",
    "objectiveEn": "Sketch parabolas from turning point, intercept, and standard forms, describe transformations from y = x², and determine equations from given features.",
    "objectiveZh": "熟练根据顶点式、交点式与一般式绘制抛物线，用澳洲规范术语描述几何变换，并由图像特征反求解析式。",
    "summaryEn": "Every parabola is a transformed version of y = x²: a controls reflection and vertical dilation, h shifts horizontally, and k shifts vertically. Choosing the right form — turning point, intercept, or standard — makes finding equations and sketching key features effortless.",
    "summaryZh": "所有抛物线都是基本型 y = x² 经过伸缩、翻折和平移得到的。三大易错点：一是水平平移“左加右减”，(x − 4)² 是向右移 4 而不是向左；二是澳洲 VCE 术语把乘以 a 叫做“dilation by factor |a| from the x-axis”；三是从交点式反求方程时，别忘了一定要设系数 a 并代入已知点求出 a！",
    "keyFormulas": [
      {
        "labelEn": "Turning Point Form",
        "labelZh": "顶点式",
        "formula": "y = a(x − h)² + k   →   vertex (h, k), axis x = h"
      },
      {
        "labelEn": "Standard Form Axis of Symmetry",
        "labelZh": "一般式对称轴公式",
        "formula": "y = ax² + bx + c   →   axis of symmetry x = −b / (2a)"
      },
      {
        "labelEn": "Intercept Form",
        "labelZh": "交点式（两根式）",
        "formula": "y = a(x − r₁)(x − r₂)   →   vertex x = (r₁ + r₂) / 2"
      },
      {
        "labelEn": "Dilation & Reflection",
        "labelZh": "伸缩与翻折规律",
        "formula": "a > 0 upright (∪); a < 0 inverted (∩); |a| > 1 narrower, 0 < |a| < 1 wider"
      }
    ],
    "workedExample": {
      "promptEn": "Find the turning point, axis of symmetry, y-intercept, and x-intercepts of y = −2(x − 3)² + 8.",
      "promptZh": "求抛物线 y = −2(x − 3)² + 8 的顶点、对称轴、y 轴截距及 x 轴截距。",
      "steps": [
        {
          "en": "Read turning point from y = a(x − h)² + k: h = 3, k = 8. Since a = −2 < 0, (3, 8) is a maximum turning point with axis x = 3.",
          "zh": "对照顶点式得 h = 3, k = 8；因 a = −2 < 0 开口向下，故 (3, 8) 为最高点（极大值点），对称轴 x = 3。"
        },
        {
          "en": "Find the y-intercept by setting x = 0: y = −2(0 − 3)² + 8 = −2(9) + 8 = −10, giving (0, −10).",
          "zh": "令 x = 0 求 y 轴截距：y = −2(−3)² + 8 = −10，即 (0, −10)。"
        },
        {
          "en": "Find x-intercepts by setting y = 0: −2(x − 3)² + 8 = 0 ⇒ (x − 3)² = 4 ⇒ x − 3 = ±2.",
          "zh": "令 y = 0 求 x 轴截距：移项得 (x − 3)² = 4，开方得 x − 3 = ±2。"
        },
        {
          "en": "Solve to get x = 1 or x = 5, so x-intercepts are (1, 0) and (5, 0) — symmetrically 2 units either side of x = 3.",
          "zh": "解得 x = 1 或 x = 5，截距为 (1, 0) 和 (5, 0)，恰好关于对称轴 x = 3 左右各距 2 个单位。"
        }
      ],
      "answer": "Max vertex (3, 8); axis x = 3; y-int (0, −10); x-ints (1, 0) & (5, 0)"
    },
    "diagram": {
      "type": "parabola-vertex",
      "captionEn": "Key anatomy of y = a(x − h)² + k: turning point (h, k), vertical axis of symmetry x = h, and symmetric x-intercepts.",
      "captionZh": "抛物线核心要素图：顶点 (h, k)、对称轴 x = h 以及对称分布的 x 轴截距。"
    },
    "videos": [
      {
        "title": "Graphing Quadratic Functions In Vertex Form",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=OHH7fX_M8Ns",
        "duration": "7:58",
        "viewsLabel": "362K 播放",
        "focusZh": "手写演示顶点式 y = a(x - h)² + k 快速找顶点、对称轴与开口缩放画抛物线"
      },
      {
        "title": "Transforming Algebraic Functions: Shifting, Stretching, and Reflecting",
        "author": "Professor Dave Explains",
        "url": "https://www.youtube.com/watch?v=MkP1LJR2PyM",
        "duration": "7:52",
        "viewsLabel": "549K 播放",
        "focusZh": "动画讲清函数图像的平移（Shift）、伸缩（Dilation）与翻转（Reflection）规律"
      },
      {
        "title": "Graphing Parabolas in Vertex Form",
        "author": "Mario's Math Tutoring",
        "url": "https://www.youtube.com/watch?v=TxPDQfWeAUg",
        "duration": "2:44",
        "viewsLabel": "305K 播放",
        "focusZh": "不到 3 分钟速记「从顶点出发 1-3-5 法则」精准描点画抛物线"
      }
    ],
    "interactiveLab": {
      "title": "Parabola Vertex Form Interactive Lab",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/y6jM2Ktq",
      "noteZh": "拖动 a、h、k 滑块，直观感受抛物线开口宽窄、倒置以及顶点坐标的实时联动。"
    },
    "glossary": [
      {
        "term": "Turning point (vertex)",
        "zh": "顶点（转折点）",
        "note": "The highest (maximum) or lowest (minimum) point of a parabola."
      },
      {
        "term": "Axis of symmetry",
        "zh": "对称轴",
        "note": "The vertical line x = h (always write an equation, never just a number!)."
      },
      {
        "term": "Dilation from the x-axis",
        "zh": "垂直伸缩变换（离 x 轴方向）",
        "note": "Multiplying y by |a| stretches the graph away from the x-axis (making a parabola look narrower when |a| > 1)."
      },
      {
        "term": "Translation",
        "zh": "平移",
        "note": "Shifting a graph horizontally by h units and vertically by k units without changing its shape."
      }
    ],
    "questions": [
      {
        "id": "func-parabolas-q1",
        "promptEn": "State the turning point and nature of y = −3(x + 2)² − 5.",
        "promptZh": "写出抛物线 y = −3(x + 2)² − 5 的顶点坐标及性质（极大或极小）。",
        "options": [
          "Minimum at (−2, −5)",
          "Maximum at (2, −5)",
          "Maximum at (−2, −5)",
          "Minimum at (2, 5)"
        ],
        "answerIndex": 2,
        "hintEn": "Rewrite (x + 2) as (x − (−2)) to find h, and check the sign of a = −3.",
        "hintZh": "把 (x + 2) 看作 (x − (−2)) 得 h = −2，再看 a = −3 < 0 开口朝下。",
        "explanationEn": "Comparing with y = a(x − h)² + k gives a = −3 < 0 (maximum), h = −2, k = −5, so maximum at (−2, −5).",
        "explanationZh": "h = −2, k = −5，且 a = −3 < 0 开口向下，因此 (−2, −5) 是最高点（Maximum）。"
      },
      {
        "id": "func-parabolas-q2",
        "promptEn": "Which sequence of transformations maps y = x² onto y = 2(x − 4)² + 1?",
        "promptZh": "下列哪组变换能将 y = x² 变为 y = 2(x − 4)² + 1？",
        "options": [
          "Dilation factor 2 from the x-axis, 4 units right, 1 unit up",
          "Dilation factor 2 from the x-axis, 4 units left, 1 unit up",
          "Dilation factor 1/2 from the x-axis, 4 units right, 1 unit up",
          "Reflection in the x-axis, 4 units right, 1 unit up"
        ],
        "answerIndex": 0,
        "hintEn": "a = 2 dilates by factor 2 from the x-axis; replacing x with (x − 4) shifts right.",
        "hintZh": "前面乘 2 是垂直拉伸 2 倍；x 换成 (x − 4) 是向右移 4 单位，最后 +1 是向上移 1 单位。",
        "explanationEn": "a = 2 gives dilation by factor 2 from the x-axis, h = +4 translates 4 units right, and k = +1 translates 1 unit up.",
        "explanationZh": "a = 2 表示沿离 x 轴方向拉伸 2 倍，(x − 4) 向右平移 4 单位，+1 向上平移 1 单位。"
      },
      {
        "id": "func-parabolas-q3",
        "promptEn": "A parabola has x-intercepts at (−1, 0) and (5, 0) and passes through (2, −18). Find its equation.",
        "promptZh": "一条抛物线与 x 轴交于 (−1, 0) 和 (5, 0)，且经过点 (2, −18)，求其解析式。",
        "options": [
          "y = −2(x + 1)(x − 5)",
          "y = 2(x − 1)(x + 5)",
          "y = 3(x + 1)(x − 5)",
          "y = 2(x + 1)(x − 5)"
        ],
        "answerIndex": 3,
        "hintEn": "Start with y = a(x + 1)(x − 5) and substitute x = 2, y = −18 to solve for a.",
        "hintZh": "设交点式 y = a(x + 1)(x − 5)，代入 x = 2, y = −18 解出 a。",
        "explanationEn": "Substituting (2, −18) into y = a(x + 1)(x − 5) gives −18 = a(3)(−3) = −9a ⇒ a = 2, so y = 2(x + 1)(x − 5).",
        "explanationZh": "代入得 −18 = a(2 + 1)(2 − 5) = −9a，解得 a = 2，故 y = 2(x + 1)(x − 5)。"
      },
      {
        "id": "func-parabolas-q4",
        "promptEn": "Find the turning point of y = 2x² − 12x + 11.",
        "promptZh": "求抛物线 y = 2x² − 12x + 11 的顶点坐标。",
        "options": [
          "(−3, 65)",
          "(3, −7)",
          "(6, 11)",
          "(3, 11)"
        ],
        "answerIndex": 1,
        "hintEn": "Use x = −b / (2a) to find the x-coordinate, then substitute back into y.",
        "hintZh": "用对称轴公式 x = −b / (2a) 求出横坐标，再代回原式求 y。",
        "explanationEn": "x = −(−12) / (2 × 2) = 3. Then y = 2(3)² − 12(3) + 11 = 18 − 36 + 11 = −7, so vertex is (3, −7).",
        "explanationZh": "对称轴 x = 12 / 4 = 3，代入得 y = 18 − 36 + 11 = −7，顶点为 (3, −7)。"
      }
    ]
  },
  {
    "id": "func-circles-hyp",
    "chapterId": "ch4-functions",
    "level": "Year 10 / 10A",
    "vcaaCode": "VC2M10AA05",
    "durationMin": 17,
    "titleEn": "Circles, Rectangular Hyperbolas & Proportion",
    "titleZh": "圆、反比例双曲线与比例关系",
    "objectiveEn": "Identify centres and radii of translated circles (including via completing the square), sketch rectangular hyperbolas with asymptotes, and solve direct/inverse proportion problems.",
    "objectiveZh": "掌握平移圆方程（含配方求圆心半径）、反比例双曲线及其渐近线方程，并能熟练求解正反比例应用题。",
    "summaryEn": "Circles come directly from Pythagoras’ theorem: every point (x, y) lies distance r from (h, k), so the right-hand side is r², never r. Rectangular hyperbolas y = a/(x − h) + k model inverse proportion and approach two perpendicular asymptotes x = h and y = k without ever crossing them.",
    "summaryZh": "圆的方程本质就是勾股定理，最容易粗心丢分的点是把右边常数直接当成半径（其实右边是 r²，必须开根号！）。双曲线 y = a/(x − h) + k 有两条互相垂直的渐近线：分母为 0 给出铅直渐近线 x = h，分数部分趋近于 0 给出水平渐近线 y = k，画图时必须用虚线标出并写上方程。",
    "keyFormulas": [
      {
        "labelEn": "Translated Circle Equation",
        "labelZh": "圆的标准方程",
        "formula": "(x − h)² + (y − k)² = r²   →   centre (h, k), radius r"
      },
      {
        "labelEn": "Rectangular Hyperbola",
        "labelZh": "反比例双曲线平移式",
        "formula": "y = a / (x − h) + k   →   asymptotes x = h and y = k"
      },
      {
        "labelEn": "Direct Proportion",
        "labelZh": "正比例关系",
        "formula": "y ∝ x  ⇔  y = kx   (k ≠ 0, constant of proportionality)"
      },
      {
        "labelEn": "Inverse Proportion",
        "labelZh": "反比例关系",
        "formula": "y ∝ 1/x  ⇔  y = k/x  ⇔  xy = k   (k ≠ 0)"
      }
    ],
    "workedExample": {
      "promptEn": "Find the centre and radius of x² + y² − 6x + 4y − 12 = 0, and state the asymptotes of y = 3/(x + 2) − 1.",
      "promptZh": "求圆 x² + y² − 6x + 4y − 12 = 0 的圆心与半径，并写出双曲线 y = 3/(x + 2) − 1 的渐近线方程。",
      "steps": [
        {
          "en": "Group x and y terms and move −12 to the right: (x² − 6x) + (y² + 4y) = 12.",
          "zh": "把 x 项与 y 项分别归类，常数移到右边：(x² − 6x) + (y² + 4y) = 12。"
        },
        {
          "en": "Complete the square for both variables (adding 3² = 9 and 2² = 4 to both sides): (x − 3)² + (y + 2)² = 12 + 9 + 4 = 25.",
          "zh": "对 x、y 各自配方，两边同时加 9 和 4：(x − 3)² + (y + 2)² = 25。"
        },
        {
          "en": "Read centre (3, −2) and radius r = √25 = 5.",
          "zh": "读出圆心 (3, −2)，半径 r = √25 = 5。"
        },
        {
          "en": "For y = 3/(x + 2) − 1: denominator x + 2 = 0 gives vertical asymptote x = −2; as |x| → ∞, 3/(x + 2) → 0, giving horizontal asymptote y = −1.",
          "zh": "对于双曲线：令分母 x + 2 = 0 得铅直渐近线 x = −2；当 |x| → ∞ 时分数趋近 0，得水平渐近线 y = −1。"
        }
      ],
      "answer": "Circle: centre (3, −2), r = 5;  Asymptotes: x = −2 and y = −1"
    },
    "diagram": {
      "type": "circle-hyperbola",
      "captionEn": "Side-by-side non-linear graphs: a translated circle (x − h)² + (y − k)² = r² and a hyperbola bounded by dashed asymptotes x = h, y = k.",
      "captionZh": "非二次常见曲线对比：平移圆（圆心与半径）与带虚线渐近线的反比例双曲线。"
    },
    "videos": [
      {
        "title": "Graphing Circles and Writing Equations of Circles In Standard Form - Conic Sections",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=u_39J-syjB0",
        "duration": "10:04",
        "viewsLabel": "1.8M 播放",
        "focusZh": "讲透圆的标准方程 (x - h)² + (y - k)² = r² 读圆心半径与配方画圆"
      },
      {
        "title": "Equation of a Circle - GCSE Higher Maths",
        "author": "1st Class Maths",
        "url": "https://www.youtube.com/watch?v=12NqSRpfTR4",
        "duration": "8:56",
        "viewsLabel": "186K 播放",
        "focusZh": "澳洲/英国体系风格精讲圆的方程与坐标轴交点、切线联系"
      },
      {
        "title": "Finding Horizontal and Vertical Asymptotes Graphing Rational Functions",
        "author": "Mario's Math Tutoring",
        "url": "https://www.youtube.com/watch?v=6621vFRbO3w",
        "duration": "4:12",
        "viewsLabel": "52K 播放",
        "focusZh": "4 分钟精准掌握直角双曲线/分式函数的垂直与水平渐近线（Asymptotes）"
      }
    ],
    "interactiveLab": {
      "title": "Circle Equation Interactive Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/pgzZKxvA",
      "noteZh": "直接拖动圆心与半径观察方程中 h、k 与 r² 的实时同步变化。"
    },
    "glossary": [
      {
        "term": "Asymptote",
        "zh": "渐近线",
        "note": "A dashed line that a curve approaches arbitrarily closely as x or y tends to ±∞."
      },
      {
        "term": "Rectangular hyperbola",
        "zh": "等轴（反比例）双曲线",
        "note": "A hyperbola of the form y = a/(x − h) + k whose two asymptotes meet at 90°."
      },
      {
        "term": "Constant of proportionality (k)",
        "zh": "比例常数",
        "note": "The fixed non-zero number linking variables in y = kx or y = k/x."
      },
      {
        "term": "General form of a circle",
        "zh": "圆的一般方程",
        "note": "x² + y² + Dx + Ey + F = 0; complete the square on x and y to find centre and radius."
      }
    ],
    "questions": [
      {
        "id": "func-circles-hyp-q1",
        "promptEn": "State the centre and exact radius of the circle (x + 4)² + (y − 1)² = 18.",
        "promptZh": "写出圆 (x + 4)² + (y − 1)² = 18 的圆心坐标和精确半径。",
        "options": [
          "Centre (4, −1), radius 3√2",
          "Centre (−4, 1), radius 3√2",
          "Centre (−4, 1), radius 18",
          "Centre (−4, 1), radius 9"
        ],
        "answerIndex": 1,
        "hintEn": "Flip the signs inside the brackets for the centre, and take √18 = √(9 × 2) for the radius.",
        "hintZh": "括号内反号得圆心，右边 18 是 r²，开根号并化简 √18 = 3√2。",
        "explanationEn": "h = −4, k = 1, and r² = 18 ⇒ r = √18 = 3√2.",
        "explanationZh": "圆心为 (−4, 1)，半径 r = √18 = 3√2。最常见错误是把 18 直接当半径或除以 2 得 9。"
      },
      {
        "id": "func-circles-hyp-q2",
        "promptEn": "What are the equations of the vertical and horizontal asymptotes of y = −4 / (x − 3) + 5?",
        "promptZh": "求双曲线 y = −4 / (x − 3) + 5 的铅直渐近线与水平渐近线方程。",
        "options": [
          "x = −3 and y = 5",
          "x = 3 and y = −5",
          "x = 5 and y = 3",
          "x = 3 and y = 5"
        ],
        "answerIndex": 3,
        "hintEn": "Set the denominator equal to 0 for the vertical asymptote; the trailing constant gives the horizontal asymptote.",
        "hintZh": "分母为 0 得 x = 3，后面的常数项 +5 给出水平渐近线 y = 5。",
        "explanationEn": "x − 3 = 0 gives vertical asymptote x = 3; as |x| → ∞, −4/(x − 3) → 0, so horizontal asymptote is y = 5.",
        "explanationZh": "分母 x − 3 = 0 ⇒ x = 3；常数项 +5 ⇒ y = 5。注意 −4 只影响曲线在第二、四象限分支的位置，不改变渐近线。"
      },
      {
        "id": "func-circles-hyp-q3",
        "promptEn": "Find the centre and radius of the circle x² + y² + 8x − 2y + 8 = 0.",
        "promptZh": "求圆 x² + y² + 8x − 2y + 8 = 0 的圆心与半径。",
        "options": [
          "Centre (−4, 1), radius 3",
          "Centre (4, −1), radius 3",
          "Centre (−4, 1), radius 9",
          "Centre (−8, 2), radius √8"
        ],
        "answerIndex": 0,
        "hintEn": "Complete the square: (x + 4)² − 16 + (y − 1)² − 1 + 8 = 0.",
        "hintZh": "对 x、y 配方：(x + 4)² − 16 + (y − 1)² − 1 + 8 = 0，再把常数移到右边。",
        "explanationEn": "(x + 4)² + (y − 1)² = 16 + 1 − 8 = 9 = 3², giving centre (−4, 1) and radius 3.",
        "explanationZh": "配方整理得 (x + 4)² + (y − 1)² = 9，因此圆心 (−4, 1)，半径 √9 = 3。"
      },
      {
        "id": "func-circles-hyp-q4",
        "promptEn": "The time t (hours) to paint a hall is inversely proportional to the number of painters n. If 4 painters take 9 hours, how long will 6 painters take?",
        "promptZh": "粉刷礼堂所需时间 t（小时）与工人人数 n 成反比例。若 4 名工人需 9 小时，则 6 名工人需要多少小时？",
        "options": [
          "13.5 hours",
          "4.5 hours",
          "6 hours",
          "7.5 hours"
        ],
        "answerIndex": 2,
        "hintEn": "Use t = k / n (so nt = k is constant), find k from n = 4, t = 9, then divide by 6.",
        "hintZh": "反比例意味着乘积 n × t = k 为定值（总工时不变）。",
        "explanationEn": "k = n × t = 4 × 9 = 36 painter-hours. For n = 6, t = 36 ÷ 6 = 6 hours.",
        "explanationZh": "总工作量 k = 4 × 9 = 36，6 名工人时 t = 36 ÷ 6 = 6 小时。"
      }
    ]
  },
  {
    "id": "func-notation",
    "chapterId": "ch4-functions",
    "level": "10A",
    "vcaaCode": "VC2M10AA08",
    "durationMin": 16,
    "titleEn": "Function Notation, Domain & Range",
    "titleZh": "函数记号、定义域与值域",
    "objectiveEn": "Distinguish functions from general relations using the Vertical Line Test, evaluate f(x) for numeric and algebraic inputs, and write maximal domains and ranges in interval notation.",
    "objectiveZh": "能用铅垂线检验区分函数与一般关系，熟练计算函数值与代数代入 f(a + 1)，并用区间记号准确书写最大定义域与值域。",
    "summaryEn": "A function assigns each input x in its domain to exactly one output y = f(x) — visually guaranteed by the Vertical Line Test. In VCE Mathematical Methods, writing domains and ranges cleanly with square brackets [ ] (included) and round brackets ( ) (excluded) is tested on almost every exam.",
    "summaryZh": "函数记号 f(x) 里的括号不是乘法，而是“把 x 喂进机器 f 后吐出的唯一结果”；一个 x 若对应两个 y（比如圆），就只是关系（relation）而非函数。求隐含定义域（implied domain）只需盯紧两大禁区：分母 ≠ 0、偶次根号内 ≥ 0；如果根号刚好在分母里，两个条件叠在一起就变成严格 > 0！",
    "keyFormulas": [
      {
        "labelEn": "Function Notation",
        "labelZh": "函数记号",
        "formula": "y = f(x)   (each input x gives at most one output f(x))"
      },
      {
        "labelEn": "Vertical Line Test (VLT)",
        "labelZh": "铅垂线检验法",
        "formula": "Graph is a function ⇔ every vertical line x = c cuts it ≤ 1 time"
      },
      {
        "labelEn": "Maximal (Implied) Domain Rules",
        "labelZh": "最大定义域两大限制",
        "formula": "1 / g(x) ⇒ g(x) ≠ 0;   √(g(x)) ⇒ g(x) ≥ 0;   1 / √(g(x)) ⇒ g(x) > 0"
      },
      {
        "labelEn": "Interval Notation",
        "labelZh": "区间记号（澳洲 VCE 规范）",
        "formula": "[a, b] means a ≤ x ≤ b;  (a, b) means a < x < b;  ∞ always takes ( or )"
      }
    ],
    "workedExample": {
      "promptEn": "Given f(x) = 2x² − 3x + 1, find f(−2) and f(a + 1). Also state the maximal domain and range of g(x) = √(x − 4) + 3.",
      "promptZh": "已知 f(x) = 2x² − 3x + 1，求 f(−2) 和 f(a + 1)；并写出 g(x) = √(x − 4) + 3 的最大定义域与值域。",
      "steps": [
        {
          "en": "Substitute x = −2 carefully in brackets: f(−2) = 2(−2)² − 3(−2) + 1 = 2(4) + 6 + 1 = 15.",
          "zh": "负数代入务必加括号：f(−2) = 2(−2)² − 3(−2) + 1 = 8 + 6 + 1 = 15。"
        },
        {
          "en": "Replace every x by (a + 1): f(a + 1) = 2(a + 1)² − 3(a + 1) + 1 = 2(a² + 2a + 1) − 3a − 3 + 1 = 2a² + a.",
          "zh": "把每个 x 整体替换成 (a + 1) 并展开化简：2(a² + 2a + 1) − 3a − 3 + 1 = 2a² + a。"
        },
        {
          "en": "For g(x) = √(x − 4) + 3, the expression under √ requires x − 4 ≥ 0 ⇒ x ≥ 4, so Domain = [4, ∞).",
          "zh": "根号内非负要求 x − 4 ≥ 0 ⇒ x ≥ 4，因此定义域为 [4, ∞)。"
        },
        {
          "en": "Since √(x − 4) takes all values ≥ 0, g(x) = √(x − 4) + 3 takes all values ≥ 3, so Range = [3, ∞).",
          "zh": "因为算术平方根 √(x − 4) ≥ 0，加上 3 后最小值为 3，故值域为 [3, ∞)。"
        }
      ],
      "answer": "f(−2) = 15;  f(a + 1) = 2a² + a;  g: Domain [4, ∞), Range [3, ∞)"
    },
    "diagram": {
      "type": "function-vlt",
      "captionEn": "Vertical Line Test: a parabola passes (one hit per vertical line), whereas a circle fails (two hits for −r < x < r).",
      "captionZh": "铅垂线检验对比：抛物线每条竖线至多相交一次（是函数），而圆会出现两个交点（不是函数）。"
    },
    "videos": [
      {
        "title": "How To Find The Domain of a Function - Radicals, Fractions & Square Roots - Interval Notation",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=djT6-YamHaA",
        "duration": "18:45",
        "viewsLabel": "11.1M 播放",
        "focusZh": "1100 万播放封神课：分式与根式函数定义域（Domain）及区间写法彻底打通"
      },
      {
        "title": "Domain and Range of a Function From a Graph",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=KirGQOwjBVI",
        "duration": "13:24",
        "viewsLabel": "2.4M 播放",
        "focusZh": "结合图像直观读出定义域（Domain）与值域（Range），直通 VCE Methods"
      },
      {
        "title": "Graphing Algebraic Functions: Domain and Range, Maxima and Minima",
        "author": "Professor Dave Explains",
        "url": "https://www.youtube.com/watch?v=EjsQWKq-dGQ",
        "duration": "5:54",
        "viewsLabel": "135K 播放",
        "focusZh": "6 分钟动画梳理函数记号 f(x)、定义域、值域与极值概念"
      }
    ],
    "interactiveLab": {
      "title": "Function Transformations & Domain Lab",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/GMGDDxQE#material/HJvZSUna",
      "noteZh": "在坐标平面上投影函数图像到 x 轴和 y 轴，直观读出对应的定义域和值域区间。"
    },
    "glossary": [
      {
        "term": "Relation vs Function",
        "zh": "关系与函数",
        "note": "Every function is a relation, but a function allows only one y-output per x-input."
      },
      {
        "term": "Maximal (implied) domain",
        "zh": "最大定义域（自然定义域）",
        "note": "The largest subset of ℝ for which the rule produces real outputs."
      },
      {
        "term": "Range",
        "zh": "值域",
        "note": "The set of all actual output y-values produced as x varies over the domain."
      },
      {
        "term": "Vertical Line Test",
        "zh": "铅垂线检验法",
        "note": "Visual test: if any vertical line intersects a graph twice or more, it is not a function."
      }
    ],
    "questions": [
      {
        "id": "func-notation-q1",
        "promptEn": "If f(x) = 3x² − 2x, evaluate f(−3).",
        "promptZh": "已知 f(x) = 3x² − 2x，求 f(−3) 的值。",
        "options": [
          "21",
          "−33",
          "−21",
          "33"
        ],
        "answerIndex": 3,
        "hintEn": "Compute (−3)² = +9 first, and remember −2 × (−3) = +6.",
        "hintZh": "先算 (−3)² = +9，且 −2(−3) = +6，两项都为正。",
        "explanationEn": "f(−3) = 3(−3)² − 2(−3) = 3(9) + 6 = 27 + 6 = 33.",
        "explanationZh": "f(−3) = 3 × 9 − 2 × (−3) = 27 + 6 = 33。"
      },
      {
        "id": "func-notation-q2",
        "promptEn": "Which equation defines a relation that is NOT a function of x?",
        "promptZh": "下列哪个方程所表示的关系不是 x 的函数？",
        "options": [
          "x² + y² = 9",
          "y = x² − 4",
          "y = 1 / (x − 2)",
          "y = √(x + 5)"
        ],
        "answerIndex": 0,
        "hintEn": "Test x = 0 in each equation: which one produces two different y-values?",
        "hintZh": "试试代入 x = 0，看哪一个方程能解出两个不同的 y 值。",
        "explanationEn": "For x² + y² = 9, x = 0 gives y = 3 and y = −3, failing the Vertical Line Test.",
        "explanationZh": "圆 x² + y² = 9 在 x = 0 时对应 y = 3 和 y = −3 两个值，不满足铅垂线检验。"
      },
      {
        "id": "func-notation-q3",
        "promptEn": "Find the maximal (implied) domain of h(x) = 5 / √(2x − 6).",
        "promptZh": "求函数 h(x) = 5 / √(2x − 6) 的最大定义域。",
        "options": [
          "[3, ∞)",
          "(3, ∞)",
          "ℝ ∖ {3}",
          "(−∞, 3)"
        ],
        "answerIndex": 1,
        "hintEn": "2x − 6 is inside a square root AND in the denominator, so it must be strictly positive.",
        "hintZh": "2x − 6 既在根号里又在分母中，因此必须严格大于 0（不能取等号）。",
        "explanationEn": "We need 2x − 6 > 0 (not ≥ 0, since division by 0 is undefined), giving x > 3, i.e. (3, ∞).",
        "explanationZh": "要求 2x − 6 > 0，解得 x > 3，用开区间记作 (3, ∞)。注意选 [3, ∞) 会让分母等于 0！"
      },
      {
        "id": "func-notation-q4",
        "promptEn": "State the range of f(x) = −(x − 2)² + 7 for x ∈ ℝ.",
        "promptZh": "求函数 f(x) = −(x − 2)² + 7（x ∈ ℝ）的值域。",
        "options": [
          "[7, ∞)",
          "[2, ∞)",
          "(−∞, 7]",
          "(−∞, 2]"
        ],
        "answerIndex": 2,
        "hintEn": "This is an inverted parabola with maximum turning point (2, 7).",
        "hintZh": "这是开口向下的抛物线，最高点纵坐标为 7，图像向下无限延伸。",
        "explanationEn": "Since −(x − 2)² ≤ 0 for all real x, f(x) ≤ 7 with maximum 7 at x = 2. Hence Range = (−∞, 7].",
        "explanationZh": "因为 −(x − 2)² ≤ 0，所以 f(x) ≤ 7 且在 x = 2 处能取到 7，值域为 (−∞, 7]（注意 −∞ 永远配圆括号）。"
      }
    ]
  },
  {
    "id": "func-poly-theorems",
    "chapterId": "ch4-functions",
    "level": "10A",
    "vcaaCode": "VC2M10AA01",
    "durationMin": 19,
    "titleEn": "Polynomial Division, Remainder & Factor Theorems",
    "titleZh": "多项式除法、余数定理与因式定理",
    "objectiveEn": "Divide polynomials using long division, compute remainders rapidly via the Remainder Theorem, and completely factorise cubics with the Factor Theorem.",
    "objectiveZh": "掌握多项式长除法、利用余数定理秒算余数，并结合因式定理彻底分解三次多项式。",
    "summaryEn": "Polynomial long division works just like numeric long division, producing P(x) = D(x)Q(x) + R(x). Instead of dividing just to find a remainder, the Remainder Theorem lets you plug in x = a directly, and when P(a) = 0 the Factor Theorem guarantees (x − a) is an exact factor.",
    "summaryZh": "余数定理和因式定理是分解三次及以上多项式的核心武器：先试代入常数项的因数找到一个令 P(a) = 0 的根，再用长除法（或待定系数法对比）降次成二次式！长除法头号失误：遇到缺项（比如 x³ − 7x + 6 缺 x² 项）时，一定要补写 + 0x² 占位，否则列对齐必然算错。",
    "keyFormulas": [
      {
        "labelEn": "Division Algorithm",
        "labelZh": "多项式带余除法恒等式",
        "formula": "P(x) = D(x)Q(x) + R(x),   deg(R) < deg(D)"
      },
      {
        "labelEn": "Remainder Theorem",
        "labelZh": "余数定理",
        "formula": "Remainder when P(x) is divided by (x − a) is R = P(a)"
      },
      {
        "labelEn": "General Remainder Theorem",
        "labelZh": "一般一次式余数定理",
        "formula": "Remainder when P(x) is divided by (ax − b) is R = P(b/a)"
      },
      {
        "labelEn": "Factor Theorem",
        "labelZh": "因式定理",
        "formula": "(x − a) is a factor of P(x)  ⇔  P(a) = 0"
      }
    ],
    "workedExample": {
      "promptEn": "Factorise P(x) = x³ − 2x² − 5x + 6 completely using the Factor Theorem and polynomial division.",
      "promptZh": "利用因式定理与多项式除法，将 P(x) = x³ − 2x² − 5x + 6 彻底因式分解。",
      "steps": [
        {
          "en": "Test integer factors of the constant term 6 (±1, ±2, ±3, ±6): P(1) = 1³ − 2(1)² − 5(1) + 6 = 0. By the Factor Theorem, (x − 1) is a factor.",
          "zh": "试代入常数项 6 的整数因数：P(1) = 1 − 2 − 5 + 6 = 0，由因式定理知 (x − 1) 是一个因式。"
        },
        {
          "en": "Divide P(x) by (x − 1) using long division (or equate coefficients): x³ − 2x² − 5x + 6 = (x − 1)(x² − x − 6).",
          "zh": "用长除法将 P(x) 除以 (x − 1)，得商式 x² − x − 6，余数为 0。"
        },
        {
          "en": "Factorise the quadratic quotient: x² − x − 6 = (x − 3)(x + 2).",
          "zh": "继续分解二次商式：x² − x − 6 = (x − 3)(x + 2)。"
        },
        {
          "en": "Combine all linear factors: P(x) = (x − 1)(x − 3)(x + 2).",
          "zh": "合并全部一次因式，得 P(x) = (x − 1)(x − 3)(x + 2)。"
        }
      ],
      "answer": "P(x) = (x − 1)(x − 3)(x + 2)"
    },
    "diagram": {
      "type": "poly-division",
      "captionEn": "Polynomial long division tableau for (x³ − 2x² − 5x + 6) ÷ (x − 1), yielding quotient x² − x − 6 and remainder 0.",
      "captionZh": "多项式长除法竖式示意：逐项对齐相减，得到商式 x² − x − 6 且余数为 0。"
    },
    "videos": [
      {
        "title": "Long Division With Polynomials - The Easy Way!",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=_FSXJmESFmQ",
        "duration": "12:12",
        "viewsLabel": "5.6M 播放",
        "focusZh": "560 万播放经典：多项式长除法（Polynomial Long Division）最稳妥写法"
      },
      {
        "title": "Factor Theorem and Synthetic Division of Polynomial Functions",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=zAGP46nR6-0",
        "duration": "10:56",
        "viewsLabel": "1M 播放",
        "focusZh": "结合因式定理（Factor Theorem）快速试根并分解三次多项式"
      },
      {
        "title": "Remainder Theorem and Synthetic Division of Polynomials",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=p1lSRAeEMR0",
        "duration": "10:34",
        "viewsLabel": "1.4M 播放",
        "focusZh": "精讲余数定理（Remainder Theorem）免除长除直接求余数"
      }
    ],
    "interactiveLab": {
      "title": "Khan Academy Algebra 2 Polynomials & Remainder Theorem",
      "provider": "Khan Academy",
      "url": "https://www.khanacademy.org/math/algebra2",
      "noteZh": "在 Khan Academy 的多项式除法与余数定理互动练习中即时刷题并核对步骤反馈。"
    },
    "glossary": [
      {
        "term": "Degree of a polynomial",
        "zh": "多项式的次数",
        "note": "The highest power of x with a non-zero coefficient (e.g. cubic = degree 3, quartic = degree 4)."
      },
      {
        "term": "Quotient & Remainder",
        "zh": "商式与余式",
        "note": "Q(x) and R(x) in P(x) = D(x)Q(x) + R(x); when dividing by a linear factor, R is a constant."
      },
      {
        "term": "Remainder Theorem",
        "zh": "余数定理",
        "note": "Dividing P(x) by (x − a) leaves remainder P(a) — no long division required."
      },
      {
        "term": "Factor Theorem",
        "zh": "因式定理",
        "note": "Special case of the Remainder Theorem: R = P(a) = 0 if and only if (x − a) divides P(x) cleanly."
      }
    ],
    "questions": [
      {
        "id": "func-poly-theorems-q1",
        "promptEn": "Find the remainder when P(x) = 2x³ − 3x² + x − 5 is divided by (x − 2).",
        "promptZh": "求多项式 P(x) = 2x³ − 3x² + x − 5 除以 (x − 2) 所得的余数。",
        "options": [
          "−1",
          "1",
          "−31",
          "11"
        ],
        "answerIndex": 1,
        "hintEn": "By the Remainder Theorem, simply evaluate P(2) — watch the sign of a = +2!",
        "hintZh": "除以 (x − 2) 对应代入 x = +2，直接算 P(2)。",
        "explanationEn": "P(2) = 2(2)³ − 3(2)² + 2 − 5 = 16 − 12 + 2 − 5 = 1.",
        "explanationZh": "由余数定理，R = P(2) = 16 − 12 + 2 − 5 = 1。"
      },
      {
        "id": "func-poly-theorems-q2",
        "promptEn": "If (x + 2) is a factor of P(x) = x³ + kx² − 5x + 6, find the value of k.",
        "promptZh": "若 (x + 2) 是 P(x) = x³ + kx² − 5x + 6 的一个因式，求 k 的值。",
        "options": [
          "k = −2",
          "k = 2",
          "k = −4",
          "k = 4"
        ],
        "answerIndex": 0,
        "hintEn": "Since (x + 2) = (x − (−2)) is a factor, set P(−2) = 0 and solve for k.",
        "hintZh": "因 (x + 2) 是因式，令 P(−2) = 0，注意 (−2)³ = −8 而 (−2)² = +4。",
        "explanationEn": "P(−2) = (−2)³ + k(−2)² − 5(−2) + 6 = −8 + 4k + 10 + 6 = 4k + 8 = 0 ⇒ k = −2.",
        "explanationZh": "P(−2) = −8 + 4k + 10 + 6 = 4k + 8 = 0，解得 k = −2。"
      },
      {
        "id": "func-poly-theorems-q3",
        "promptEn": "Find the quotient and remainder when x³ + 4x² − x − 10 is divided by (x + 3).",
        "promptZh": "求 (x³ + 4x² − x − 10) ÷ (x + 3) 的商式与余数。",
        "options": [
          "Quotient x² + x − 4, remainder −2",
          "Quotient x² + 7x + 20, remainder 50",
          "Quotient x² − x − 4, remainder 2",
          "Quotient x² + x − 4, remainder 2"
        ],
        "answerIndex": 3,
        "hintEn": "Check remainder first via P(−3), then verify (x + 3)(quotient) + remainder = P(x).",
        "hintZh": "先用 P(−3) 算出余数，再用长除法或乘法反推商式。",
        "explanationEn": "P(−3) = −27 + 36 + 3 − 10 = 2. Also (x + 3)(x² + x − 4) + 2 = (x³ + 4x² − x − 12) + 2 = x³ + 4x² − x − 10.",
        "explanationZh": "余数 P(−3) = −27 + 36 + 3 − 10 = 2；长除得商式 x² + x − 4（回乘验证正好相等）。"
      },
      {
        "id": "func-poly-theorems-q4",
        "promptEn": "Factorise P(x) = x³ − 7x + 6 completely.",
        "promptZh": "将 P(x) = x³ − 7x + 6 彻底因式分解。",
        "options": [
          "(x − 1)(x + 2)(x − 3)",
          "(x + 1)(x − 2)(x + 3)",
          "(x − 1)(x − 2)(x + 3)",
          "(x − 1)(x − 6)(x + 1)"
        ],
        "answerIndex": 2,
        "hintEn": "Note the missing 0x² term! Check P(1) = 0, divide by (x − 1) to get x² + x − 6, then factorise.",
        "hintZh": "注意缺 x² 项，写作 x³ + 0x² − 7x + 6！先验 P(1) = 0，除以 (x − 1) 后再分解二次式。",
        "explanationEn": "P(1) = 1 − 7 + 6 = 0, so (x − 1) is a factor. Dividing gives x³ − 7x + 6 = (x − 1)(x² + x − 6) = (x − 1)(x − 2)(x + 3).",
        "explanationZh": "由 P(1) = 0 得因式 (x − 1)，长除（补 0x²）得商 x² + x − 6 = (x − 2)(x + 3)，最终为 (x − 1)(x − 2)(x + 3)。"
      }
    ]
  },
  {
    "id": "func-poly-graphs",
    "chapterId": "ch4-functions",
    "level": "10A",
    "vcaaCode": "VC2M10AA06",
    "durationMin": 18,
    "titleEn": "Graphing Cubic & Polynomial Functions",
    "titleZh": "三次函数与高次多项式图像",
    "objectiveEn": "Sketch cubic and quartic polynomials from point-of-inflection and factored forms by interpreting root multiplicities and end behaviour.",
    "objectiveZh": "熟练根据拐点式与因式分解式绘制三次、四次多项式图像，掌握重根处的“穿轴/弹回”规律与两端趋势。",
    "summaryEn": "A polynomial’s factored form immediately reveals its graph’s DNA: odd-multiplicity roots cross the x-axis, even-multiplicity roots bounce off it, and the leading term dictates both ends. Point-of-inflection cubics y = a(x − h)³ + k mirror parabola transformations, except the curve flattens momentarily and continues through (h, k).",
    "summaryZh": "画高次多项式图像记住“奇穿偶回”口诀：一次因式干脆穿过 x 轴，二次重根 (x − r)² 在轴上相切弹回，三次重根 (x − r)³ 平缓着陆再穿过。两端走向完全由最高次项 axⁿ 决定：奇数次两端反向，偶数次两端同向；另外一定别忘了标出 y 轴截距（令 x = 0）！",
    "keyFormulas": [
      {
        "labelEn": "Point-of-Inflection Cubic Form",
        "labelZh": "三次函数拐点式",
        "formula": "y = a(x − h)³ + k   →   stationary point of inflection at (h, k)"
      },
      {
        "labelEn": "Root Multiplicity Behaviour",
        "labelZh": "重根穿轴口诀（奇穿偶回）",
        "formula": "(x − r)¹: crosses;  (x − r)²: touches & bounces;  (x − r)³: flattens & crosses"
      },
      {
        "labelEn": "Cubic End Behaviour (Odd Degree)",
        "labelZh": "三次函数两端趋势",
        "formula": "a > 0: ↙ to ↗ (x → ∞ ⇒ y → ∞);   a < 0: ↖ to ↘ (x → ∞ ⇒ y → −∞)"
      },
      {
        "labelEn": "Quartic End Behaviour (Even Degree)",
        "labelZh": "四次函数两端趋势",
        "formula": "a > 0: both ends → +∞;   a < 0: both ends → −∞"
      }
    ],
    "workedExample": {
      "promptEn": "Identify the intercepts, root behaviour, and end behaviour to sketch y = −(x + 2)(x − 1)².",
      "promptZh": "求三次函数 y = −(x + 2)(x − 1)² 的截距、各零点处的穿轴形态与两端趋势。",
      "steps": [
        {
          "en": "Find the y-intercept by setting x = 0: y = −(0 + 2)(0 − 1)² = −2(1) = −2, giving (0, −2).",
          "zh": "令 x = 0 得 y 轴截距：y = −(2)(−1)² = −2，即 (0, −2)。"
        },
        {
          "en": "Find x-intercepts from y = 0: x = −2 (multiplicity 1 → crosses cleanly) and x = 1 (multiplicity 2 → touches and bounces).",
          "zh": "令 y = 0 得 x = −2（单根，直接穿过 x 轴）与 x = 1（二重根，与 x 轴相切并弹回）。"
        },
        {
          "en": "Check the leading term: expanding gives −x³ + …, so degree is 3 (odd) and a = −1 < 0. Thus y → +∞ as x → −∞, and y → −∞ as x → +∞.",
          "zh": "最高次项为 −x³（奇次、负系数），因此左侧趋向 +∞，右侧趋向 −∞（左上进、右下出）。"
        },
        {
          "en": "Trace smoothly: enter from top-left, cross at (−2, 0), dip through (0, −2), rise to touch (1, 0) from below, then fall to −∞.",
          "zh": "光滑连线：从左上方下来穿过 (−2, 0)，下探经过 (0, −2)，再向上轻触 (1, 0) 后折返跌向 −∞。"
        }
      ],
      "answer": "y-int (0, −2); crosses (−2, 0), bounces (1, 0); end behaviour ↖ to ↘"
    },
    "diagram": {
      "type": "cubic-curves",
      "captionEn": "Comparison of cubic shapes: point-of-inflection form y = a(x − h)³ + k, three distinct roots, and a repeated-root bounce.",
      "captionZh": "三种典型三次曲线形态对比：拐点式、三单根波浪形与带二重根相切弹回形。"
    },
    "videos": [
      {
        "title": "How To Graph Polynomial Functions Using End Behavior, Multiplicity & Zeros",
        "author": "The Organic Chemistry Tutor",
        "url": "https://www.youtube.com/watch?v=a5x4lwnvHM0",
        "duration": "20:28",
        "viewsLabel": "2.3M 播放",
        "focusZh": "系统讲透三次及高次多项式图像：首项趋势（End Behavior）、零点与重根（Multiplicity）"
      },
      {
        "title": "Graphing Polynomial Functions Using End Behavior, Zeros, and Multiplicities",
        "author": "Mario's Math Tutoring",
        "url": "https://www.youtube.com/watch?v=189INSXn_gk",
        "duration": "12:08",
        "viewsLabel": "571K 播放",
        "focusZh": "Mario 手写演示单根穿轴、偶重根切轴、三根拐轴的画图速诀"
      },
      {
        "title": "Graphing Higher-Degree Polynomials: The Leading Coefficient Test and Finding Zeros",
        "author": "Professor Dave Explains",
        "url": "https://www.youtube.com/watch?v=CHEtGgTexHI",
        "duration": "9:15",
        "viewsLabel": "450K 播放",
        "focusZh": "Professor Dave 动画版高次多项式画图全流程，重点看符号表分析"
      }
    ],
    "interactiveLab": {
      "title": "Graphing Cubic Functions Explorer",
      "provider": "GeoGebra",
      "url": "https://www.geogebra.org/m/SH328w5h",
      "noteZh": "拖动三个零点使其重合，亲眼见证单根合并成二重根（弹回）和三重根（平缓穿过）的动态演化。"
    },
    "glossary": [
      {
        "term": "Stationary point of inflection",
        "zh": "水平拐点（驻点拐点）",
        "note": "The flat point (h, k) of y = a(x − h)³ + k where the gradient momentarily hits 0 without turning back."
      },
      {
        "term": "Multiplicity (of a root)",
        "zh": "根的重数",
        "note": "The exponent m in (x − r)ᵐ; odd m crosses the axis, even m touches and bounces."
      },
      {
        "term": "End behaviour",
        "zh": "两端趋势（渐近走向）",
        "note": "Whether y → +∞ or −∞ as x → ±∞, determined solely by the leading term axⁿ."
      },
      {
        "term": "Quartic polynomial",
        "zh": "四次多项式",
        "note": "A degree-4 polynomial (e.g. y = ax⁴ + …); both ends point in the same vertical direction."
      }
    ],
    "questions": [
      {
        "id": "func-poly-graphs-q1",
        "promptEn": "State the point of inflection and y-intercept of y = 2(x − 1)³ − 5.",
        "promptZh": "写出三次函数 y = 2(x − 1)³ − 5 的拐点坐标和 y 轴截距。",
        "options": [
          "Point of inflection (1, −5), y-intercept (0, −7)",
          "Point of inflection (−1, −5), y-intercept (0, −3)",
          "Point of inflection (1, −5), y-intercept (0, −5)",
          "Point of inflection (1, 5), y-intercept (0, 3)"
        ],
        "answerIndex": 0,
        "hintEn": "Read (h, k) directly from y = a(x − h)³ + k, and plug x = 0 (not x = 1!) for the y-intercept.",
        "hintZh": "拐点直接读 (1, −5)；求 y 截距要代入 x = 0，注意 (−1)³ = −1。",
        "explanationEn": "h = 1, k = −5 gives point of inflection (1, −5). At x = 0, y = 2(−1)³ − 5 = −2 − 5 = −7, so y-intercept is (0, −7).",
        "explanationZh": "拐点为 (1, −5)；令 x = 0 得 y = 2(−1)³ − 5 = −7，不要误把 k = −5 当成 y 轴截距！"
      },
      {
        "id": "func-poly-graphs-q2",
        "promptEn": "How does the graph of y = (x + 3)²(x − 2) behave at its x-intercepts?",
        "promptZh": "函数 y = (x + 3)²(x − 2) 的图像在其 x 轴截距处分别呈什么形态？",
        "options": [
          "Crosses at x = −3 and bounces at x = 2",
          "Crosses at both x = −3 and x = 2",
          "Bounces at x = −3 and crosses at x = 2",
          "Bounces at x = 3 and crosses at x = −2"
        ],
        "answerIndex": 2,
        "hintEn": "Check the exponent on each factor: (x + 3)² has even multiplicity 2; (x − 2)¹ has odd multiplicity 1.",
        "hintZh": "看各自指数：x = −3 是偶次重根（相切弹回），x = 2 是奇次单根（直接穿过）。",
        "explanationEn": "(x + 3)² = 0 gives double root x = −3 (touches and bounces); (x − 2) = 0 gives single root x = 2 (crosses).",
        "explanationZh": "x = −3 来自平方项（二重根），图像相切弹回；x = 2 来自一次项（单根），图像直接穿过。"
      },
      {
        "id": "func-poly-graphs-q3",
        "promptEn": "A cubic has a double root at x = 2, a single root at x = −1, and passes through (0, 12). Find its equation.",
        "promptZh": "一条三次曲线在 x = 2 处有二重根、在 x = −1 处有单根，且过点 (0, 12)，求其方程。",
        "options": [
          "y = −3(x + 1)(x − 2)²",
          "y = 3(x + 1)(x − 2)²",
          "y = 3(x − 1)(x + 2)²",
          "y = 6(x + 1)(x − 2)²"
        ],
        "answerIndex": 1,
        "hintEn": "Write y = a(x + 1)(x − 2)² and substitute x = 0, y = 12 to find a.",
        "hintZh": "设 y = a(x + 1)(x − 2)²，代入 (0, 12) 解出系数 a。",
        "explanationEn": "At (0, 12): 12 = a(0 + 1)(0 − 2)² = 4a ⇒ a = 3, giving y = 3(x + 1)(x − 2)².",
        "explanationZh": "代入 (0, 12) 得 12 = a(1)(−2)² = 4a，解得 a = 3，故方程为 y = 3(x + 1)(x − 2)²。"
      },
      {
        "id": "func-poly-graphs-q4",
        "promptEn": "Describe the end behaviour of the quartic y = −2(x − 1)⁴ + 3x² + 5 as x → −∞ and x → +∞.",
        "promptZh": "描述四次函数 y = −2(x − 1)⁴ + 3x² + 5 当 x → −∞ 和 x → +∞ 时的两端趋势。",
        "options": [
          "y → +∞ as x → −∞ and y → +∞ as x → +∞",
          "y → −∞ as x → −∞ and y → +∞ as x → +∞",
          "y → +∞ as x → −∞ and y → −∞ as x → +∞",
          "y → −∞ as x → −∞ and y → −∞ as x → +∞"
        ],
        "answerIndex": 3,
        "hintEn": "Focus only on the leading term −2x⁴: even power makes x⁴ > 0 on both sides, then multiply by −2.",
        "hintZh": "只看最高次项 −2x⁴：无论 x 趋向 +∞ 还是 −∞，x⁴ 都是正无穷，再乘 −2 两端都朝下。",
        "explanationEn": "The leading term is −2x⁴ (even degree, negative coefficient), so y → −∞ as x → −∞ and y → −∞ as x → +∞.",
        "explanationZh": "首项为 −2x⁴（偶次幂、负系数），因此图像左右两端同时向下奔向 −∞。"
      }
    ]
  }
];
