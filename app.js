import {
  STORAGE_KEY,
  parseState,
  getLocalDateString,
  selectDailyLesson,
  recordAnswer,
  evaluateLessonCompletion,
  toggleWatchedVideo,
  saveGlossaryTerm,
  removeGlossaryTerm,
  reviewGlossaryTerm,
  getDueGlossaryTerms,
  getWrongQuestions,
  filterLessons,
  computeChapterStats,
  extractYouTubeId
} from './core.js';
import { CHAPTERS, LESSONS } from './data/curriculum.js';
import { renderDiagramSvg } from './diagrams.js';

const mainEl = document.getElementById('app-main');
const langToggleBtn = document.getElementById('lang-toggle');
const reviewBadgeEl = document.getElementById('review-badge');
const navBtns = Array.from(document.querySelectorAll('.nav-btn'));

let state = loadState();
let ui = {
  tab: 'today',            // 'today' | 'library' | 'review' | 'lesson'
  activeLessonId: null,
  levelFilter: 'all',      // 'all' | 'Year 10' | '10A'
  statusFilter: 'all',     // 'all' | 'todo' | 'completed' | 'review'
  searchQuery: '',
  openChapters: new Set(['ch1-number', 'ch3-quadratics']),
  revealedHints: new Set(),
  openEmbeds: new Set(),
  revealedFlashcards: new Set()
};

function loadState() {
  try {
    return parseState(localStorage.getItem(STORAGE_KEY));
  } catch {
    return parseState('');
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted modes
  }
}

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function getLessonById(id) {
  return LESSONS.find((l) => l.id === id) || null;
}

function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}

function levelBadgeHtml(level) {
  if (level === 'Year 10') return '<span class="badge badge-y10">Year 10 Core</span>';
  if (level === '10A') return '<span class="badge badge-10a">10A · VCE Bridge</span>';
  return '<span class="badge badge-y10">Year 10</span><span class="badge badge-10a">10A</span>';
}

function updateHeaderAndNav() {
  const isEnOnly = state.langMode === 'en';
  document.body.classList.toggle('en-only', isEnOnly);
  langToggleBtn.textContent = isEnOnly ? 'English Only' : '中英双语';

  const today = getLocalDateString();
  const wrongCount = getWrongQuestions(LESSONS, state).length;
  const dueCount = getDueGlossaryTerms(state, today).length;
  const totalAlert = wrongCount + dueCount;
  if (totalAlert > 0) {
    reviewBadgeEl.hidden = false;
    reviewBadgeEl.textContent = String(totalAlert);
  } else {
    reviewBadgeEl.hidden = true;
  }

  navBtns.forEach((btn) => {
    const activeTab = ui.tab === 'lesson' ? 'library' : ui.tab;
    btn.classList.toggle('active', btn.dataset.tab === activeTab);
  });
}

function openLesson(lessonId) {
  const lesson = getLessonById(lessonId);
  if (!lesson) return;
  ui.tab = 'lesson';
  ui.activeLessonId = lesson.id;
  ui.openEmbeds.clear();
  state = { ...state, lastLessonId: lesson.id };
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderTodayView() {
  const todayStr = getLocalDateString();
  const daily = selectDailyLesson(LESSONS, todayStr);
  const dailyChapter = getChapterById(daily.chapterId);
  const dailyStatus = evaluateLessonCompletion(daily, state);

  const completedLessons = LESSONS.filter((l) => evaluateLessonCompletion(l, state).completed).length;
  const totalVideosWatched = Object.keys(state.watchedVideos).length;
  const totalQuestions = LESSONS.reduce((s, l) => s + l.questions.length, 0);
  const totalCorrect = Object.values(state.answers).filter((a) => a.correct).length;
  const pct = Math.round((completedLessons / LESSONS.length) * 100);

  const wrongList = getWrongQuestions(LESSONS, state);
  const dueGlossary = getDueGlossaryTerms(state, todayStr);
  const resumeLesson = state.lastLessonId && state.lastLessonId !== daily.id ? getLessonById(state.lastLessonId) : null;

  return `
    <section class="stats-grid" aria-label="Study overview">
      <div class="stat-tile">
        <div class="stat-value">${completedLessons} / ${LESSONS.length}</div>
        <div class="stat-label">已掌握课程</div>
      </div>
      <div class="stat-tile">
        <div class="stat-value">${totalCorrect} / ${totalQuestions}</div>
        <div class="stat-label">答对习题</div>
      </div>
      <div class="stat-tile">
        <div class="stat-value">${totalVideosWatched}</div>
        <div class="stat-label">已看名师视频</div>
      </div>
    </section>

    <article class="card hero-card">
      <div class="eyebrow">☀ Today's Recommended Lesson · 今日推荐（${esc(todayStr)}）</div>
      <h1>${esc(daily.titleEn)}</h1>
      <div class="zh-sub zh-text">${esc(daily.titleZh)}</div>
      <div class="badge-row">
        ${levelBadgeHtml(daily.level)}
        <span class="badge badge-vcaa">Ch.${esc(dailyChapter.number)} · ${esc(daily.vcaaCode)}</span>
        <span class="badge badge-vcaa">⏱ ~${daily.durationMin} min</span>
        <span class="badge badge-vcaa">▶ ${daily.videos.length} 精选视频外链</span>
        <span class="badge badge-vcaa">✎ ${daily.questions.length} 道精练习题</span>
        ${dailyStatus.completed ? '<span class="badge badge-done">✓ 已掌握 Mastered</span>' : ''}
      </div>
      <p class="lead-copy">${esc(daily.objectiveEn)}</p>
      <p class="lead-copy-zh zh-text">${esc(daily.objectiveZh)}</p>
      <div class="btn-row">
        <button class="btn btn-primary" data-open-lesson="${esc(daily.id)}" type="button">
          ${dailyStatus.completed ? '复习今日课程 · Review Lesson' : '开始今日学习 · Start Lesson'}
        </button>
        ${resumeLesson ? `<button class="btn btn-secondary" data-open-lesson="${esc(resumeLesson.id)}" type="button">继续上次：${esc(resumeLesson.titleZh)}</button>` : ''}
      </div>
    </article>

    <section class="card">
      <h2>Victorian Year 10 &amp; 10A 完整进度</h2>
      <div class="zh-sub zh-text">覆盖维州数学 V2.0 全部 8 大章节、${LESSONS.length} 节完整课程与 ${totalQuestions} 道双语精练习题</div>
      <div class="progress-bar-track" aria-label="Course completion progress">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-soft" data-go-tab="library" type="button">浏览全部 8 大章节 →</button>
        ${wrongList.length > 0 ? `<button class="btn btn-rose" data-go-tab="review" type="button">去攻克 ${wrongList.length} 道错题</button>` : ''}
        ${dueGlossary.length > 0 ? `<button class="btn btn-emerald" data-go-tab="review" type="button">复习 ${dueGlossary.length} 个到期术语</button>` : ''}
      </div>
    </section>

    <p class="privacy-note">本地优先存储：答题记录、视频打卡与术语本仅保存在本机浏览器中，不上传任何个人数据。本应用为自主练习辅助工具，非官方学校评定。</p>
  `;
}

function renderLibraryView() {
  const stats = computeChapterStats(CHAPTERS, LESSONS, state);
  const filtered = filterLessons(LESSONS, state, {
    level: ui.levelFilter,
    status: ui.statusFilter,
    query: ui.searchQuery
  });
  const isFiltering = ui.levelFilter !== 'all' || ui.statusFilter !== 'all' || ui.searchQuery.trim() !== '';

  let chaptersHtml = '';
  for (const ch of CHAPTERS) {
    const chLessons = filtered.filter((l) => l.chapterId === ch.id);
    if (isFiltering && chLessons.length === 0) continue;
    const isOpen = isFiltering || ui.openChapters.has(ch.id);
    const chStat = stats[ch.id];

    chaptersHtml += `
      <section class="chapter-group">
        <button class="chapter-header" data-toggle-chapter="${esc(ch.id)}" type="button" aria-expanded="${isOpen}">
          <div class="chapter-left">
            <span class="chapter-num" style="background:${ch.accent}">${esc(ch.number)}</span>
            <div class="chapter-titles">
              <div class="chapter-title-en">${esc(ch.titleEn)}</div>
              <div class="chapter-title-zh zh-text">${esc(ch.titleZh)} · ${esc(ch.strand)}</div>
            </div>
          </div>
          <div class="chapter-meta">
            <span>${chStat.completed}/${chStat.total}</span>
            <span aria-hidden="true">${isOpen ? '▾' : '▸'}</span>
          </div>
        </button>
        ${
          isOpen
            ? `<div class="lesson-list">
                ${chLessons
                  .map((lesson) => {
                    const ev = evaluateLessonCompletion(lesson, state);
                    return `
                      <button class="lesson-row" data-open-lesson="${esc(lesson.id)}" type="button">
                        <div class="lesson-row-main">
                          <div class="lesson-row-title">${esc(lesson.titleEn)}</div>
                          <div class="lesson-row-zh zh-text">${esc(lesson.titleZh)}</div>
                          <div class="lesson-row-tags">
                            ${levelBadgeHtml(lesson.level)}
                            <span class="badge badge-vcaa">▶ ${lesson.videos.length} 视频</span>
                            <span class="badge badge-vcaa">✎ ${ev.correctCount}/${ev.total} 题</span>
                            ${ev.completed ? '<span class="badge badge-done">✓ 已掌握</span>' : ''}
                            ${ev.wrongCount > 0 ? `<span class="badge badge-warn">✕ ${ev.wrongCount} 错题</span>` : ''}
                          </div>
                        </div>
                        <span aria-hidden="true" style="color:var(--muted);font-weight:800;">→</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>`
            : ''
        }
      </section>
    `;
  }

  return `
    <div class="filter-bar">
      <input id="library-search" class="search-input" type="search" value="${esc(ui.searchQuery)}" placeholder="搜索知识点、英文术语或 VC2M10 编号（如 Quadratics、对数、Sine Rule）...">
      <div class="chip-row" role="group" aria-label="Level filter">
        <button class="chip ${ui.levelFilter === 'all' ? 'active' : ''}" data-level="all" type="button">全部难度 (${LESSONS.length})</button>
        <button class="chip ${ui.levelFilter === 'Year 10' ? 'active' : ''}" data-level="Year 10" type="button">Year 10 核心</button>
        <button class="chip ${ui.levelFilter === '10A' ? 'active' : ''}" data-level="10A" type="button">10A 进阶 · VCE</button>
      </div>
      <div class="chip-row" role="group" aria-label="Status filter">
        <button class="chip ${ui.statusFilter === 'all' ? 'active' : ''}" data-status="all" type="button">全部状态</button>
        <button class="chip ${ui.statusFilter === 'todo' ? 'active' : ''}" data-status="todo" type="button">待学习</button>
        <button class="chip ${ui.statusFilter === 'completed' ? 'active' : ''}" data-status="completed" type="button">✓ 已掌握</button>
        <button class="chip ${ui.statusFilter === 'review' ? 'active' : ''}" data-status="review" type="button">有错题</button>
      </div>
    </div>

    ${chaptersHtml || '<div class="card empty-state">没有找到匹配的课程，试试清空搜索或切换筛选条件。</div>'}
  `;
}

function renderQuestionCard(q, idx, lessonId) {
  const rec = state.answers[q.id];
  const hintOpen = ui.revealedHints.has(q.id);
  const letters = ['A', 'B', 'C', 'D'];
  const statusClass = rec ? (rec.correct ? 'is-correct' : 'is-wrong') : '';

  return `
    <div class="question-card ${statusClass}" data-question-id="${esc(q.id)}">
      <div class="q-header">
        <span class="q-num">Question ${idx + 1}</span>
        ${
          rec
            ? rec.correct
              ? '<span class="badge badge-done">✓ Correct · 正确</span>'
              : '<span class="badge badge-warn">✕ Needs Retry · 需重做</span>'
            : `<button class="btn btn-secondary" style="min-height:44px;padding:6px 14px;font-size:13px;" data-toggle-hint="${esc(q.id)}" type="button">${hintOpen ? '隐藏提示' : '💡 提示 Hint'}</button>`
        }
      </div>
      <div class="q-prompt-en">${esc(q.promptEn)}</div>
      <div class="q-prompt-zh zh-text">${esc(q.promptZh)}</div>
      ${
        hintOpen && !rec
          ? `<div class="hint-box"><strong>Hint:</strong> ${esc(q.hintEn)}<div class="zh-text" style="margin-top:4px;">${esc(q.hintZh)}</div></div>`
          : ''
      }
      <div class="options-grid">
        ${q.options
          .map((opt, optIdx) => {
            let cls = 'opt-btn';
            if (rec) {
              if (optIdx === q.answerIndex && rec.correct) cls += ' opt-correct';
              else if (optIdx === rec.selectedIndex && !rec.correct) cls += ' opt-wrong';
            }
            return `
              <button class="${cls}" data-answer-q="${esc(q.id)}" data-lesson-id="${esc(lessonId)}" data-opt="${optIdx}" type="button">
                <span class="opt-letter">${letters[optIdx]}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
          })
          .join('')}
      </div>
      ${
        rec
          ? `<div class="feedback-box ${rec.correct ? 'feedback-correct' : 'feedback-wrong'}">
              <div class="feedback-title">${rec.correct ? '✓ Correct! 回答正确' : '✕ Not quite yet — 请看思路再选一次'}</div>
              <div>${esc(q.explanationEn)}</div>
              <div class="zh-text" style="margin-top:6px;">${esc(q.explanationZh)}</div>
            </div>`
          : ''
      }
    </div>
  `;
}

function renderLessonView() {
  const lesson = getLessonById(ui.activeLessonId);
  if (!lesson) {
    ui.tab = 'library';
    return renderLibraryView();
  }
  const chapter = getChapterById(lesson.chapterId);
  const ev = evaluateLessonCompletion(lesson, state);
  const idxInCourse = LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = idxInCourse > 0 ? LESSONS[idxInCourse - 1] : null;
  const nextLesson = idxInCourse < LESSONS.length - 1 ? LESSONS[idxInCourse + 1] : null;

  return `
    <div class="back-bar">
      <button class="btn btn-secondary" data-go-tab="library" type="button">← 返回大纲</button>
      <span class="badge badge-vcaa">Ch.${esc(chapter.number)} · ${esc(lesson.vcaaCode)}</span>
    </div>

    <article class="card">
      <div class="eyebrow">${esc(chapter.titleEn)}</div>
      <h1>${esc(lesson.titleEn)}</h1>
      <div class="zh-sub zh-text">${esc(lesson.titleZh)}</div>
      <div class="badge-row">
        ${levelBadgeHtml(lesson.level)}
        <span class="badge badge-vcaa">⏱ ~${lesson.durationMin} min</span>
        ${ev.completed ? '<span class="badge badge-done">✓ Lesson Mastered · 已掌握</span>' : `<span class="badge badge-vcaa">练习进度 ${ev.correctCount}/${ev.total}</span>`}
      </div>
      <p class="lead-copy">${esc(lesson.summaryEn)}</p>
      <p class="lead-copy-zh zh-text">${esc(lesson.summaryZh)}</p>

      <div class="formula-grid">
        ${lesson.keyFormulas
          .map(
            (f) => `
          <div class="formula-card">
            <div class="formula-label">${esc(f.labelEn)} <span class="zh-text">· ${esc(f.labelZh)}</span></div>
            <div class="formula-expr">${esc(f.formula)}</div>
          </div>`
          )
          .join('')}
      </div>
    </article>

    <section class="card">
      <h2>Visual Concept Diagram <span class="zh-text">· 核心图解</span></h2>
      <div class="diagram-frame">
        ${renderDiagramSvg(lesson.diagram.type)}
      </div>
      <div class="diagram-caption">
        ${esc(lesson.diagram.captionEn)}
        <span class="zh-text"> — ${esc(lesson.diagram.captionZh)}</span>
      </div>
    </section>

    <section class="card">
      <h2>Worked Example <span class="zh-text">· 精讲例题</span></h2>
      <div class="example-box">
        <div class="q-prompt-en">${esc(lesson.workedExample.promptEn)}</div>
        <div class="q-prompt-zh zh-text">${esc(lesson.workedExample.promptZh)}</div>
        <ol class="step-list">
          ${lesson.workedExample.steps
            .map(
              (st, i) => `
            <li class="step-item">
              <span class="step-num">${i + 1}</span>
              <div>
                <div class="step-en">${esc(st.en)}</div>
                <div class="step-zh zh-text">${esc(st.zh)}</div>
              </div>
            </li>`
            )
            .join('')}
        </ol>
        <div class="example-answer">Answer · 答案：${esc(lesson.workedExample.answer)}</div>
      </div>
    </section>

    <section class="card">
      <h2>External Video Lessons &amp; Interactive Lab <span class="zh-text">· 精选高清教学视频与互动实验室</span></h2>
      <div class="zh-sub zh-text">全部严选高制作英文数学名师频道（The Organic Chemistry Tutor、Cognito、NancyPi、3Blue1Brown、StatQuest、Khan Academy 等），每课均配动画直觉课与手写例题精讲。</div>
      <div class="video-grid">
        ${lesson.videos
          .map((v, vi) => {
            const watched = Boolean(state.watchedVideos[v.url]);
            const ytId = extractYouTubeId(v.url);
            const canEmbed = ytId && window.location.protocol !== 'file:';
            const embedKey = `${lesson.id}-v${vi}`;
            const embedOpen = ui.openEmbeds.has(embedKey);
            return `
              <div class="video-card ${watched ? 'watched' : ''}">
                <div class="video-top">
                  <div>
                    <div class="video-meta-row">
                      <span class="video-author">▶ ${esc(v.author)}</span>
                      ${v.duration ? `<span class="video-meta-chip">⏱ ${esc(v.duration)}</span>` : ''}
                      ${v.viewsLabel ? `<span class="video-meta-chip">★ ${esc(v.viewsLabel)}</span>` : ''}
                    </div>
                    <div class="video-title">${esc(v.title)}</div>
                    <div class="video-focus zh-text">${esc(v.focusZh)}</div>
                  </div>
                </div>
                <div class="video-actions">
                  ${
                    canEmbed
                      ? `<button class="btn btn-primary" data-toggle-embed="${esc(embedKey)}" type="button">${embedOpen ? '收起播放' : '▶ 页内播放'}</button>`
                      : ''
                  }
                  <a class="btn ${canEmbed ? 'btn-soft' : 'btn-primary'}" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">在 YouTube 观看 ↗</a>
                  <button class="btn ${watched ? 'btn-emerald' : 'btn-secondary'}" data-toggle-watch="${esc(v.url)}" type="button">
                    ${watched ? '✓ 已看完 Watched' : '标记已看'}
                  </button>
                </div>
                ${
                  embedOpen && canEmbed
                    ? `<div class="embed-box">
                        <iframe src="https://www.youtube-nocookie.com/embed/${esc(ytId)}?rel=0" title="${esc(v.title)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
                      </div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
      ${
        lesson.interactiveLab
          ? `<div class="lab-card">
              <div>
                <div class="video-author" style="background:var(--emerald-soft);color:var(--emerald);">✦ ${esc(lesson.interactiveLab.provider)}</div>
                <div class="video-title">${esc(lesson.interactiveLab.title)}</div>
                <div class="video-focus zh-text">${esc(lesson.interactiveLab.noteZh)}</div>
              </div>
              <a class="btn btn-secondary" href="${esc(lesson.interactiveLab.url)}" target="_blank" rel="noopener noreferrer">打开互动实验 ↗</a>
            </div>`
          : ''
      }
    </section>

    <section class="card" id="practice-section">
      <h2>Practice Exercises <span class="zh-text">· 对应交互习题（全部答对自动达成掌握）</span></h2>
      ${lesson.questions.map((q, idx) => renderQuestionCard(q, idx, lesson.id)).join('')}

      <div class="completion-banner ${ev.completed ? 'completion-done' : 'completion-pending'}">
        <span>
          ${
            ev.completed
              ? '✓ All practice questions mastered! 本节所有习题已全部攻克！'
              : `当前已答对 ${ev.correctCount} / ${ev.total} 题 — 答对全部习题即可点亮「已掌握」`
          }
        </span>
        ${nextLesson ? `<button class="btn btn-primary" data-open-lesson="${esc(nextLesson.id)}" type="button">下一课：${esc(nextLesson.titleZh)} →</button>` : ''}
      </div>
    </section>

    <section class="card">
      <h2>Australian Maths Glossary <span class="zh-text">· 澳洲课堂英文术语（按需收藏进复习本）</span></h2>
      <div class="glossary-list">
        ${lesson.glossary
          .map((g) => {
            const saved = state.glossary.some((item) => item.term === g.term);
            return `
              <div class="glossary-card">
                <div>
                  <div class="term-en">${esc(g.term)}</div>
                  <div class="term-zh zh-text">${esc(g.zh)}</div>
                  <div class="term-note">${esc(g.note)}</div>
                </div>
                <button class="btn ${saved ? 'btn-emerald' : 'btn-secondary'}" data-toggle-term="${esc(g.term)}" data-lesson-id="${esc(lesson.id)}" type="button">
                  ${saved ? '✓ 已加入术语本' : '+ 收藏到术语本'}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    </section>

    <div class="btn-row" style="justify-content:space-between;">
      ${prevLesson ? `<button class="btn btn-secondary" data-open-lesson="${esc(prevLesson.id)}" type="button">← 上一课：${esc(prevLesson.titleZh)}</button>` : '<span></span>'}
      ${nextLesson ? `<button class="btn btn-secondary" data-open-lesson="${esc(nextLesson.id)}" type="button">下一课：${esc(nextLesson.titleZh)} →</button>` : ''}
    </div>
  `;
}

function renderReviewView() {
  const todayStr = getLocalDateString();
  const wrongItems = getWrongQuestions(LESSONS, state);
  const dueTerms = getDueGlossaryTerms(state, todayStr);

  return `
    <section class="card">
      <h2>Wrong-Question Retry Queue <span class="zh-text">· 错题重练（${wrongItems.length}）</span></h2>
      <div class="zh-sub zh-text">做错的题会自动汇集到这里，答对后立即从错题本移除。</div>
      ${
        wrongItems.length === 0
          ? '<div class="empty-state">✓ 目前没有未攻克的错题！继续挑战新章节吧。</div>'
          : wrongItems
              .map(
                ({ lesson, question }, idx) => `
              <div style="margin-top:14px;">
                <div class="badge-row" style="margin-bottom:6px;">
                  <span class="badge badge-vcaa">${esc(lesson.titleEn)} · ${esc(lesson.titleZh)}</span>
                  <button class="btn btn-secondary" style="min-height:44px;padding:6px 14px;font-size:13px;" data-open-lesson="${esc(lesson.id)}" type="button">回原课复习</button>
                </div>
                ${renderQuestionCard(question, idx, lesson.id)}
              </div>`
              )
              .join('')
      }
    </section>

    <section class="card">
      <h2>Spaced Maths Glossary <span class="zh-text">· 收藏术语间隔复习（今日到期 ${dueTerms.length} / 总计 ${state.glossary.length}）</span></h2>
      <div class="zh-sub zh-text">在课程底部点击「+ 收藏到术语本」即可加入；选「不熟」明天再复习，选「记住了」自动拉长间隔。</div>
      ${
        state.glossary.length === 0
          ? '<div class="empty-state">还没有收藏的数学术语。在任意课程页面收藏你不熟悉的英文术语即可开始间隔复习。</div>'
          : dueTerms.length === 0
            ? `<div class="empty-state">✓ 今日到期术语已全部复习完！（已收藏 ${state.glossary.length} 个术语）</div>`
            : `<div class="glossary-list">
                ${dueTerms
                  .map((g) => {
                    const revealed = ui.revealedFlashcards.has(g.term);
                    return `
                      <div class="glossary-card">
                        <div>
                          <div class="term-en">${esc(g.term)}</div>
                          ${
                            revealed
                              ? `<div class="term-zh">${esc(g.zh)}</div>
                                 <div class="term-note">${esc(g.note)}</div>
                                 <div class="term-note">间隔 ${g.intervalDays} 天 · 遗忘 ${g.lapses} 次</div>`
                              : '<div class="term-note">先回忆一下这个澳洲数学术语的含义，再点击查看解析</div>'
                          }
                        </div>
                        ${
                          revealed
                            ? `<div class="btn-row" style="margin-top:4px;">
                                <button class="btn btn-rose" data-review-term="${esc(g.term)}" data-rating="again" type="button">不熟 Again (+1天)</button>
                                <button class="btn btn-emerald" data-review-term="${esc(g.term)}" data-rating="remembered" type="button">记住了 Remembered</button>
                              </div>`
                            : `<button class="btn btn-soft" data-reveal-card="${esc(g.term)}" type="button">查看含义 · Reveal</button>`
                        }
                      </div>
                    `;
                  })
                  .join('')}
              </div>`
      }
    </section>
  `;
}

function render() {
  updateHeaderAndNav();
  if (ui.tab === 'today') mainEl.innerHTML = renderTodayView();
  else if (ui.tab === 'library') mainEl.innerHTML = renderLibraryView();
  else if (ui.tab === 'review') mainEl.innerHTML = renderReviewView();
  else if (ui.tab === 'lesson') mainEl.innerHTML = renderLessonView();
}

// Event listeners
langToggleBtn.addEventListener('click', () => {
  state = { ...state, langMode: state.langMode === 'bilingual' ? 'en' : 'bilingual' };
  saveState();
  updateHeaderAndNav();
});

navBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    ui.tab = btn.dataset.tab;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
});

mainEl.addEventListener('click', (event) => {
  const target = event.target.closest('button');
  if (!target) return;

  if (target.dataset.openLesson) {
    openLesson(target.dataset.openLesson);
    return;
  }

  if (target.dataset.goTab) {
    ui.tab = target.dataset.goTab;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (target.dataset.toggleChapter) {
    const id = target.dataset.toggleChapter;
    if (ui.openChapters.has(id)) ui.openChapters.delete(id);
    else ui.openChapters.add(id);
    render();
    return;
  }

  if (target.dataset.level) {
    ui.levelFilter = target.dataset.level;
    render();
    return;
  }

  if (target.dataset.status) {
    ui.statusFilter = target.dataset.status;
    render();
    return;
  }

  if (target.dataset.toggleHint) {
    const qid = target.dataset.toggleHint;
    if (ui.revealedHints.has(qid)) ui.revealedHints.delete(qid);
    else ui.revealedHints.add(qid);
    render();
    return;
  }

  if (target.dataset.toggleEmbed) {
    const key = target.dataset.toggleEmbed;
    if (ui.openEmbeds.has(key)) ui.openEmbeds.delete(key);
    else ui.openEmbeds.add(key);
    render();
    return;
  }

  if (target.dataset.toggleWatch) {
    state = toggleWatchedVideo(state, target.dataset.toggleWatch);
    saveState();
    render();
    return;
  }

  if (target.dataset.answerQ) {
    const qid = target.dataset.answerQ;
    const lessonId = target.dataset.lessonId;
    const optIdx = Number(target.dataset.opt);
    const lesson = getLessonById(lessonId);
    const question = lesson?.questions.find((q) => q.id === qid);
    if (!question) return;
    const { state: nextState } = recordAnswer(state, question, optIdx);
    state = nextState;
    saveState();
    render();
    return;
  }

  if (target.dataset.toggleTerm) {
    const term = target.dataset.toggleTerm;
    const lesson = getLessonById(target.dataset.lessonId);
    const entry = lesson?.glossary.find((g) => g.term === term);
    if (!entry) return;
    const exists = state.glossary.some((g) => g.term === term);
    state = exists
      ? removeGlossaryTerm(state, term)
      : saveGlossaryTerm(state, { ...entry, lessonId: lesson.id }, getLocalDateString());
    saveState();
    render();
    return;
  }

  if (target.dataset.revealCard) {
    ui.revealedFlashcards.add(target.dataset.revealCard);
    render();
    return;
  }

  if (target.dataset.reviewTerm) {
    const term = target.dataset.reviewTerm;
    const rating = target.dataset.rating;
    state = reviewGlossaryTerm(state, term, rating, getLocalDateString());
    ui.revealedFlashcards.delete(term);
    saveState();
    render();
    return;
  }
});

mainEl.addEventListener('input', (event) => {
  if (event.target.id === 'library-search') {
    const pos = event.target.selectionStart;
    ui.searchQuery = event.target.value;
    render();
    const restored = document.getElementById('library-search');
    if (restored) {
      restored.focus();
      if (typeof pos === 'number') restored.setSelectionRange(pos, pos);
    }
  }
});

render();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
