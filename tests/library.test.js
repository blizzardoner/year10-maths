import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS, LESSONS } from '../data/curriculum.js';
import { DIAGRAM_TYPES } from '../diagrams.js';

const EXPECTED_LESSON_COUNT = 32;
const EXPECTED_CHAPTER_COUNT = 8;

test('curriculum exposes all 8 chapters and all 32 unique lessons', () => {
  assert.equal(CHAPTERS.length, EXPECTED_CHAPTER_COUNT);
  assert.equal(LESSONS.length, EXPECTED_LESSON_COUNT);

  const chapterIds = new Set(CHAPTERS.map((c) => c.id));
  assert.equal(chapterIds.size, EXPECTED_CHAPTER_COUNT);

  const lessonIds = new Set();
  const titleSet = new Set();
  for (const lesson of LESSONS) {
    assert.ok(lesson.id && !lessonIds.has(lesson.id), `Duplicate or empty lesson id: ${lesson.id}`);
    lessonIds.add(lesson.id);

    assert.ok(chapterIds.has(lesson.chapterId), `Unknown chapterId on ${lesson.id}: ${lesson.chapterId}`);
    assert.ok(lesson.titleEn && !titleSet.has(lesson.titleEn), `Duplicate titleEn: ${lesson.titleEn}`);
    titleSet.add(lesson.titleEn);
    assert.ok(lesson.titleZh && lesson.titleZh.length >= 2, `Missing titleZh on ${lesson.id}`);
    assert.ok(['Year 10', '10A', 'Year 10 / 10A'].includes(lesson.level), `Invalid level on ${lesson.id}: ${lesson.level}`);
    assert.ok(lesson.vcaaCode && lesson.vcaaCode.startsWith('VC2M10'), `Invalid VC2M10 code on ${lesson.id}: ${lesson.vcaaCode}`);
  }

  // Every chapter has at least 3 lessons
  for (const ch of CHAPTERS) {
    const count = LESSONS.filter((l) => l.chapterId === ch.id).length;
    assert.ok(count >= 3, `Chapter ${ch.id} has too few lessons: ${count}`);
  }
});

test('every lesson has substantive explanations, worked example, valid SVG diagram, verified videos, glossary, and >=3 questions', () => {
  const qIds = new Set();
  let totalQuestions = 0;
  let totalVideos = 0;

  for (const lesson of LESSONS) {
    assert.ok(lesson.objectiveEn?.length >= 20, `Short objectiveEn in ${lesson.id}`);
    assert.ok(lesson.objectiveZh?.length >= 10, `Short objectiveZh in ${lesson.id}`);
    assert.ok(lesson.summaryEn?.length >= 40, `Short summaryEn in ${lesson.id}`);
    assert.ok(lesson.summaryZh?.length >= 20, `Short summaryZh in ${lesson.id}`);

    assert.ok(Array.isArray(lesson.keyFormulas) && lesson.keyFormulas.length >= 2, `Need >=2 keyFormulas in ${lesson.id}`);
    for (const f of lesson.keyFormulas) {
      assert.ok(f.labelEn && f.labelZh && f.formula, `Incomplete formula in ${lesson.id}`);
    }

    assert.ok(lesson.workedExample?.promptEn && lesson.workedExample?.answer, `Missing workedExample in ${lesson.id}`);
    assert.ok(Array.isArray(lesson.workedExample.steps) && lesson.workedExample.steps.length >= 2, `Need >=2 steps in ${lesson.id}`);

    assert.ok(lesson.diagram?.type && DIAGRAM_TYPES.includes(lesson.diagram.type), `Unknown diagram type in ${lesson.id}: ${lesson.diagram?.type}`);

    assert.ok(Array.isArray(lesson.videos) && lesson.videos.length >= 2, `Need >=2 verified videos in ${lesson.id}`);
    for (const v of lesson.videos) {
      assert.match(v.url, /^https:\/\/(www\.youtube\.com\/watch\?v=|youtu\.be\/)[A-Za-z0-9_-]{11}/, `Invalid YouTube URL in ${lesson.id}: ${v.url}`);
      assert.ok(v.title && v.author && v.focusZh, `Incomplete video metadata in ${lesson.id}`);
      totalVideos += 1;
    }

    if (lesson.interactiveLab) {
      assert.match(lesson.interactiveLab.url, /^https:\/\//, `Invalid interactiveLab URL in ${lesson.id}`);
      assert.ok(lesson.interactiveLab.title && lesson.interactiveLab.provider && lesson.interactiveLab.noteZh);
    }

    assert.ok(Array.isArray(lesson.glossary) && lesson.glossary.length >= 3, `Need >=3 glossary terms in ${lesson.id}`);
    for (const g of lesson.glossary) {
      assert.ok(g.term && g.zh && g.note, `Incomplete glossary term in ${lesson.id}`);
    }

    assert.ok(Array.isArray(lesson.questions) && lesson.questions.length >= 3, `Need >=3 questions in ${lesson.id}`);
    for (const q of lesson.questions) {
      assert.ok(q.id && !qIds.has(q.id), `Duplicate question id: ${q.id}`);
      qIds.add(q.id);
      assert.ok(q.promptEn && q.promptZh, `Missing bilingual prompt in ${q.id}`);
      assert.ok(Array.isArray(q.options) && q.options.length === 4, `Need 4 options in ${q.id}`);
      assert.equal(new Set(q.options).size, 4, `Duplicate option text in ${q.id}`);
      assert.ok(Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < 4, `Invalid answerIndex in ${q.id}`);
      assert.ok(q.hintEn && q.hintZh, `Missing hints in ${q.id}`);
      assert.ok(q.explanationEn && q.explanationZh, `Missing explanations in ${q.id}`);
      totalQuestions += 1;
    }
  }

  assert.ok(totalQuestions >= 96, `Expected >=96 questions, got ${totalQuestions}`);
  assert.ok(totalVideos >= 64, `Expected >=64 videos, got ${totalVideos}`);
});
