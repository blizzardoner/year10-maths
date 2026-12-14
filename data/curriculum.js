import { LESSONS_CH1_2 } from './lessons-ch1-2.js';
import { LESSONS_CH3_4 } from './lessons-ch3-4.js';
import { LESSONS_CH5_6 } from './lessons-ch5-6.js';
import { LESSONS_CH7_8 } from './lessons-ch7-8.js';

export const CHAPTERS = [
  {
    id: 'ch1-number',
    number: '01',
    titleEn: 'Number, Surds & Indices',
    titleZh: '数系、根式与指数',
    strand: 'Number',
    accent: '#2563eb'
  },
  {
    id: 'ch2-linear',
    number: '02',
    titleEn: 'Linear Algebra & Simultaneous Equations',
    titleZh: '线性代数、不等式与联立方程',
    strand: 'Algebra',
    accent: '#0284c7'
  },
  {
    id: 'ch3-quadratics',
    number: '03',
    titleEn: 'Quadratics Mastery',
    titleZh: '二次式与二次方程精讲',
    strand: 'Algebra',
    accent: '#4f46e5'
  },
  {
    id: 'ch4-functions',
    number: '04',
    titleEn: 'Functions, Non-Linear Graphs & Polynomials',
    titleZh: '函数、非线性图像与多项式',
    strand: 'Algebra · 10A',
    accent: '#7c3aed'
  },
  {
    id: 'ch5-exp-log',
    number: '05',
    titleEn: 'Exponentials & Logarithms',
    titleZh: '指数函数与对数体系',
    strand: 'Number & Algebra · 10A',
    accent: '#059669'
  },
  {
    id: 'ch6-geometry',
    number: '06',
    titleEn: 'Geometry, Solids & Circle Theorems',
    titleZh: '几何证明、立体度量与圆定理',
    strand: 'Measurement & Space',
    accent: '#d97706'
  },
  {
    id: 'ch7-trig',
    number: '07',
    titleEn: 'Trigonometry & Circular Functions',
    titleZh: '三角学、非直角三角形与单位圆',
    strand: 'Space · 10A',
    accent: '#e11d48'
  },
  {
    id: 'ch8-stats-prob',
    number: '08',
    titleEn: 'Statistics, Probability & Counting',
    titleZh: '统计分析、条件概率与计数原理',
    strand: 'Statistics & Probability',
    accent: '#0f766e'
  }
];

export const LESSONS = [
  ...LESSONS_CH1_2,
  ...LESSONS_CH3_4,
  ...LESSONS_CH5_6,
  ...LESSONS_CH7_8
];
