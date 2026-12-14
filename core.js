export const STORAGE_KEY = 'year10-maths-hub-state-v1';
export const SCHEMA_VERSION = 1;

export function createInitialState() {
  return {
    version: SCHEMA_VERSION,
    langMode: 'bilingual', // 'bilingual' | 'en'
    answers: {},           // { [questionId]: { selectedIndex, correct, attempts } }
    watchedVideos: {},     // { [url]: true }
    glossary: [],          // [{ term, zh, note, lessonId, intervalDays, lapses, nextReviewDate }]
    lastLessonId: null
  };
}

export function parseState(raw) {
  const fallback = createInitialState();
  if (!raw || typeof raw !== 'string') return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== SCHEMA_VERSION) {
      return fallback;
    }
    const langMode = parsed.langMode === 'en' ? 'en' : 'bilingual';
    const answers = {};
    if (parsed.answers && typeof parsed.answers === 'object' && !Array.isArray(parsed.answers)) {
      for (const [qid, rec] of Object.entries(parsed.answers)) {
        if (
          rec &&
          typeof rec === 'object' &&
          Number.isInteger(rec.selectedIndex) &&
          typeof rec.correct === 'boolean'
        ) {
          answers[qid] = {
            selectedIndex: rec.selectedIndex,
            correct: rec.correct,
            attempts: Number.isInteger(rec.attempts) && rec.attempts > 0 ? rec.attempts : 1
          };
        }
      }
    }
    const watchedVideos = {};
    if (parsed.watchedVideos && typeof parsed.watchedVideos === 'object' && !Array.isArray(parsed.watchedVideos)) {
      for (const [url, val] of Object.entries(parsed.watchedVideos)) {
        if (val === true && typeof url === 'string') watchedVideos[url] = true;
      }
    }
    const glossary = [];
    if (Array.isArray(parsed.glossary)) {
      const seen = new Set();
      for (const item of parsed.glossary) {
        if (item && typeof item.term === 'string' && !seen.has(item.term)) {
          seen.add(item.term);
          glossary.push({
            term: item.term,
            zh: String(item.zh || ''),
            note: String(item.note || ''),
            lessonId: String(item.lessonId || ''),
            intervalDays: Number.isFinite(item.intervalDays) && item.intervalDays >= 1 ? Math.round(item.intervalDays) : 1,
            lapses: Number.isInteger(item.lapses) && item.lapses >= 0 ? item.lapses : 0,
            nextReviewDate: typeof item.nextReviewDate === 'string' ? item.nextReviewDate : getLocalDateString()
          });
        }
      }
    }
    return {
      version: SCHEMA_VERSION,
      langMode,
      answers,
      watchedVideos,
      glossary,
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null
    };
  } catch {
    return fallback;
  }
}

export function getLocalDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToDateString(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const utc = Date.UTC(y, m - 1, d) + days * 86_400_000;
  const dt = new Date(utc);
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

export function selectDailyLesson(lessons, localDateStr = getLocalDateString()) {
  if (!Array.isArray(lessons) || lessons.length === 0) return null;
  const [y, m, d] = localDateStr.split('-').map(Number);
  const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
  const index = ((dayNumber % lessons.length) + lessons.length) % lessons.length;
  return lessons[index];
}

export function scoreQuestion(question, selectedIndex) {
  const correct = selectedIndex === question.answerIndex;
  return {
    questionId: question.id,
    selectedIndex,
    correct,
    answerIndex: question.answerIndex,
    explanationEn: question.explanationEn,
    explanationZh: question.explanationZh
  };
}

export function recordAnswer(state, question, selectedIndex) {
  const result = scoreQuestion(question, selectedIndex);
  const prev = state.answers[question.id];
  const nextAnswers = {
    ...state.answers,
    [question.id]: {
      selectedIndex,
      correct: result.correct,
      attempts: (prev?.attempts || 0) + 1
    }
  };
  return {
    state: { ...state, answers: nextAnswers },
    result
  };
}

export function evaluateLessonCompletion(lesson, state) {
  const total = lesson.questions.length;
  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;
  for (const q of lesson.questions) {
    const rec = state.answers[q.id];
    if (rec) {
      answeredCount += 1;
      if (rec.correct) correctCount += 1;
      else wrongCount += 1;
    }
  }
  const watchedCount = (lesson.videos || []).filter((v) => state.watchedVideos[v.url]).length;
  return {
    total,
    answeredCount,
    correctCount,
    wrongCount,
    watchedCount,
    completed: total > 0 && correctCount === total
  };
}

export function toggleWatchedVideo(state, url) {
  const next = { ...state.watchedVideos };
  if (next[url]) {
    delete next[url];
  } else {
    next[url] = true;
  }
  return { ...state, watchedVideos: next };
}

export function saveGlossaryTerm(state, entry, todayStr = getLocalDateString()) {
  if (state.glossary.some((g) => g.term === entry.term)) {
    return state;
  }
  return {
    ...state,
    glossary: [
      ...state.glossary,
      {
        term: entry.term,
        zh: entry.zh,
        note: entry.note,
        lessonId: entry.lessonId || '',
        intervalDays: 1,
        lapses: 0,
        nextReviewDate: todayStr
      }
    ]
  };
}

export function removeGlossaryTerm(state, term) {
  return {
    ...state,
    glossary: state.glossary.filter((g) => g.term !== term)
  };
}

export function reviewGlossaryTerm(state, term, rating, todayStr = getLocalDateString()) {
  const glossary = state.glossary.map((item) => {
    if (item.term !== term) return item;
    if (rating === 'again') {
      return {
        ...item,
        lapses: item.lapses + 1,
        intervalDays: 1,
        nextReviewDate: addDaysToDateString(todayStr, 1)
      };
    }
    const nextInterval = item.intervalDays <= 1 ? 3 : Math.min(30, Math.round(item.intervalDays * 2.2));
    return {
      ...item,
      intervalDays: nextInterval,
      nextReviewDate: addDaysToDateString(todayStr, nextInterval)
    };
  });
  return { ...state, glossary };
}

export function getDueGlossaryTerms(state, todayStr = getLocalDateString()) {
  return state.glossary.filter((item) => item.nextReviewDate <= todayStr);
}

export function getWrongQuestions(lessons, state) {
  const items = [];
  for (const lesson of lessons) {
    for (const q of lesson.questions) {
      const rec = state.answers[q.id];
      if (rec && !rec.correct) {
        items.push({ lesson, question: q, record: rec });
      }
    }
  }
  return items;
}

export function filterLessons(lessons, state, filters = {}) {
  const { level = 'all', status = 'all', query = '' } = filters;
  const q = query.trim().toLowerCase();
  return lessons.filter((lesson) => {
    if (level === 'Year 10' && !lesson.level.includes('Year 10')) return false;
    if (level === '10A' && !lesson.level.includes('10A')) return false;

    const evalRes = evaluateLessonCompletion(lesson, state);
    if (status === 'completed' && !evalRes.completed) return false;
    if (status === 'todo' && evalRes.completed) return false;
    if (status === 'review' && evalRes.wrongCount === 0) return false;

    if (q) {
      const hay = [
        lesson.titleEn,
        lesson.titleZh,
        lesson.objectiveEn,
        lesson.objectiveZh,
        lesson.vcaaCode,
        ...(lesson.glossary || []).map((g) => `${g.term} ${g.zh}`)
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function computeChapterStats(chapters, lessons, state) {
  const stats = {};
  for (const ch of chapters) {
    const chLessons = lessons.filter((l) => l.chapterId === ch.id);
    const completed = chLessons.filter((l) => evaluateLessonCompletion(l, state).completed).length;
    stats[ch.id] = { total: chLessons.length, completed };
  }
  return stats;
}

export function extractYouTubeId(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
