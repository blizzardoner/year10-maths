import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState,
  parseState,
  selectDailyLesson,
  scoreQuestion,
  evaluateLessonCompletion,
  toggleWatchedVideo,
  saveGlossaryTerm,
  reviewGlossaryTerm,
  getDueGlossaryTerms,
  getWrongQuestions,
  filterLessons,
  computeChapterStats
} from '../core.js';

const SAMPLE_LESSONS = [
  {
    id: 'l1',
    chapterId: 'ch1',
    level: 'Year 10',
    titleEn: 'Index Laws',
    titleZh: '指数法则',
    objectiveEn: 'Apply index laws',
    objectiveZh: '运用指数法则',
    videos: [{ url: 'https://www.youtube.com/watch?v=abc', title: 'Vid 1', author: 'Eddie Woo' }],
    glossary: [{ term: 'Index', zh: '指数', note: 'Power' }],
    questions: [
      { id: 'l1-q1', promptEn: '2^3 * 2^2', options: ['2^5', '2^6', '4^5', '2^1'], answerIndex: 0, explanationEn: 'Add powers', explanationZh: '指数相加' },
      { id: 'l1-q2', promptEn: 'x^0', options: ['0', '1', 'x', '-1'], answerIndex: 1, explanationEn: 'Zero law', explanationZh: '零指数为1' }
    ]
  },
  {
    id: 'l2',
    chapterId: 'ch1',
    level: '10A',
    titleEn: 'Surds',
    titleZh: '根式',
    objectiveEn: 'Simplify surds',
    objectiveZh: '化简根式',
    videos: [{ url: 'https://www.youtube.com/watch?v=def', title: 'Vid 2', author: 'Eddie Woo' }],
    glossary: [{ term: 'Surd', zh: '根式', note: 'Irrational root' }],
    questions: [
      { id: 'l2-q1', promptEn: 'sqrt(12)', options: ['2sqrt(3)', '3sqrt(2)', '4sqrt(3)', '6'], answerIndex: 0, explanationEn: '4*3', explanationZh: '拆出平方因子4' }
    ]
  },
  {
    id: 'l3',
    chapterId: 'ch2',
    level: 'Year 10 / 10A',
    titleEn: 'Quadratics',
    titleZh: '二次方程',
    objectiveEn: 'Solve quadratics',
    objectiveZh: '解二次方程',
    videos: [{ url: 'https://www.youtube.com/watch?v=ghi', title: 'Vid 3', author: 'Khan Academy' }],
    glossary: [{ term: 'Discriminant', zh: '判别式', note: 'b^2 - 4ac' }],
    questions: [
      { id: 'l3-q1', promptEn: 'x^2 = 9', options: ['3', '-3', '±3', '9'], answerIndex: 2, explanationEn: 'Two roots', explanationZh: '正负两根' }
    ]
  }
];

test('daily lesson rotation selects the same lesson for the same local date and cycles without repeats', () => {
  const first = selectDailyLesson(SAMPLE_LESSONS, '2026-12-15');
  const repeat = selectDailyLesson(SAMPLE_LESSONS, '2026-12-15');
  assert.equal(first.id, repeat.id);

  const seen = new Set();
  for (let d = 1; d <= SAMPLE_LESSONS.length; d++) {
    const dayStr = `2026-12-${String(d).padStart(2, '0')}`;
    seen.add(selectDailyLesson(SAMPLE_LESSONS, dayStr).id);
  }
  assert.equal(seen.size, SAMPLE_LESSONS.length);
});

test('parseState safely falls back when saved JSON is malformed or wrong schema', () => {
  const fallback1 = parseState('{bad json');
  assert.equal(fallback1.version, 1);
  assert.deepEqual(fallback1.answers, {});

  const fallback2 = parseState(JSON.stringify({ version: 999, answers: 'broken' }));
  assert.equal(fallback2.version, 1);
  assert.deepEqual(fallback2.answers, {});
});

test('scoring and lesson completion enforce answering all questions correctly before completion', () => {
  const lesson = SAMPLE_LESSONS[0];
  let state = createInitialState();

  // Unanswered lesson cannot be complete
  let status = evaluateLessonCompletion(lesson, state);
  assert.equal(status.completed, false);
  assert.equal(status.answeredCount, 0);
  assert.equal(status.correctCount, 0);

  // Answer q1 wrong, q2 right -> still not mastered/completed
  const r1 = scoreQuestion(lesson.questions[0], 1);
  assert.equal(r1.correct, false);
  state.answers['l1-q1'] = { selectedIndex: 1, correct: false, attempts: 1 };
  state.answers['l1-q2'] = { selectedIndex: 1, correct: true, attempts: 1 };

  status = evaluateLessonCompletion(lesson, state);
  assert.equal(status.completed, false);
  assert.equal(status.answeredCount, 2);
  assert.equal(status.correctCount, 1);

  // Wrong question appears in review queue
  const wrong = getWrongQuestions(SAMPLE_LESSONS, state);
  assert.equal(wrong.length, 1);
  assert.equal(wrong[0].question.id, 'l1-q1');

  // Fix q1 -> lesson now completed and wrong queue cleared
  state.answers['l1-q1'] = { selectedIndex: 0, correct: true, attempts: 2 };
  status = evaluateLessonCompletion(lesson, state);
  assert.equal(status.completed, true);
  assert.equal(getWrongQuestions(SAMPLE_LESSONS, state).length, 0);
});

test('watched videos toggle cleanly and persist per URL', () => {
  let state = createInitialState();
  state = toggleWatchedVideo(state, 'https://www.youtube.com/watch?v=abc');
  assert.equal(state.watchedVideos['https://www.youtube.com/watch?v=abc'], true);
  state = toggleWatchedVideo(state, 'https://www.youtube.com/watch?v=abc');
  assert.equal(Boolean(state.watchedVideos['https://www.youtube.com/watch?v=abc']), false);
});

test('learner-selected glossary persists and schedules Again sooner than Remembered', () => {
  let state = createInitialState();
  state = saveGlossaryTerm(state, { term: 'Surd', zh: '根式', note: 'Irrational root', lessonId: 'l2' }, '2026-12-15');
  assert.equal(state.glossary.length, 1);
  assert.equal(getDueGlossaryTerms(state, '2026-12-15').length, 1);

  // Duplicate save does not duplicate entry
  state = saveGlossaryTerm(state, { term: 'Surd', zh: '根式', note: 'Irrational root', lessonId: 'l2' }, '2026-12-15');
  assert.equal(state.glossary.length, 1);

  // Again schedules next day (+1) and increments lapses
  const afterAgain = reviewGlossaryTerm(state, 'Surd', 'again', '2026-12-15');
  const itemAgain = afterAgain.glossary.find((g) => g.term === 'Surd');
  assert.equal(itemAgain.lapses, 1);
  assert.equal(itemAgain.intervalDays, 1);
  assert.equal(itemAgain.nextReviewDate, '2026-12-16');

  // Remembered schedules farther out (+3 first time, then expands)
  const afterGood1 = reviewGlossaryTerm(state, 'Surd', 'remembered', '2026-12-15');
  const itemGood1 = afterGood1.glossary.find((g) => g.term === 'Surd');
  assert.ok(itemGood1.intervalDays >= 3);
  assert.ok(itemGood1.nextReviewDate > itemAgain.nextReviewDate);

  const afterGood2 = reviewGlossaryTerm(afterGood1, 'Surd', 'remembered', itemGood1.nextReviewDate);
  const itemGood2 = afterGood2.glossary.find((g) => g.term === 'Surd');
  assert.ok(itemGood2.intervalDays > itemGood1.intervalDays);
});

test('filterLessons and computeChapterStats filter by level, status, and search query', () => {
  const state = createInitialState();
  state.answers['l2-q1'] = { selectedIndex: 0, correct: true, attempts: 1 };

  assert.equal(filterLessons(SAMPLE_LESSONS, state, { level: '10A' }).length, 2); // '10A' and 'Year 10 / 10A'
  assert.equal(filterLessons(SAMPLE_LESSONS, state, { status: 'completed' }).length, 1);
  assert.equal(filterLessons(SAMPLE_LESSONS, state, { query: '根式' }).length, 1);
  assert.equal(filterLessons(SAMPLE_LESSONS, state, { query: 'quadratics' }).length, 1);

  const stats = computeChapterStats([{ id: 'ch1' }, { id: 'ch2' }], SAMPLE_LESSONS, state);
  assert.deepEqual(stats.ch1, { total: 2, completed: 1 });
  assert.deepEqual(stats.ch2, { total: 1, completed: 0 });
});
