(() => {
  'use strict';

  const app = document.getElementById('app');
  const DEBUG = new URLSearchParams(location.search).has('debug');
  const TAUGHT_KEY = 'wcf-family:taught';

  let data = null;

  // ---------- helpers ----------
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const loadTaught = () => {
    try { return JSON.parse(localStorage.getItem(TAUGHT_KEY)) || {}; }
    catch { return {}; }
  };
  const saveTaught = (t) => localStorage.setItem(TAUGHT_KEY, JSON.stringify(t));

  const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined,
    { year: 'numeric', month: 'short', day: 'numeric' });

  // Source links, built from the citations so new lessons get them for free.
  const WCF_URL = 'https://www.opc.org/wcf.html';
  const wcfUrl = (q) => {
    const m = String(q.citeShort || q.cite || '').match(/(\d+)(?:\.\d+)?\s*$/);
    return q.url || (m ? `${WCF_URL}#Chapter_${m[1].padStart(2, '0')}` : WCF_URL);
  };
  const kjvUrl = (ref) =>
    `https://www.biblegateway.com/passage/?search=${encodeURIComponent(ref)}&version=KJV`;
  const extLink = (href, text) =>
    `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;

  const debugNote = (text) => (DEBUG && text)
    ? `<p class="debug-note"><strong>Citation check:</strong> ${esc(text)}</p>` : '';

  // ---------- views ----------
  function renderIndex() {
    const taught = loadTaught();
    const { series, lessons, upcoming = [] } = data;

    const completed = (series.completed || []).map((c) => `
      <li class="lesson-card is-archived">
        <div class="lesson-num">${c.lesson}</div>
        <div class="lesson-meta">
          <h3>${esc(c.title)}</h3>
          <p>Chapter${c.chapters.length > 1 ? 's' : ''} ${c.chapters.join(' & ')}</p>
        </div>
        <span class="badge">Taught earlier</span>
      </li>`).join('');

    const current = lessons.map((l) => {
      const t = taught[l.id];
      return `
      <li class="lesson-card ${t ? 'is-taught' : ''}">
        <div class="lesson-num">${l.order}</div>
        <a class="lesson-meta" href="#/lesson/${esc(l.id)}">
          <h3>${esc(l.title)}</h3>
          <p>${esc(l.subtitle)}</p>
          <p class="memory-preview">“${esc(l.memoryLine.short)}”</p>
        </a>
        ${t ? `<span class="badge badge-done">Taught ${fmtDate(t)}</span>` : ''}
      </li>`;
    }).join('');

    const next = upcoming.map((u) => `
      <li class="lesson-card is-upcoming">
        <div class="lesson-num">${u.lesson}</div>
        <div class="lesson-meta">
          <h3>${esc(u.title)}</h3>
          <p>Chapter ${u.chapter}</p>
        </div>
        <span class="badge">Coming soon</span>
      </li>`).join('');

    const nextUp = lessons.find((l) => !taught[l.id]);

    app.innerHTML = `
      <section class="intro">
        <h1>${esc(series.title)}</h1>
        <p class="lead">${esc(series.subtitle)}, for ${esc(series.audience.toLowerCase())}.</p>
        ${nextUp ? `<a class="btn btn-primary" href="#/lesson/${esc(nextUp.id)}">Start next lesson: ${esc(nextUp.title)}</a>` : ''}
      </section>
      <section>
        <h2 class="section-label">Each lesson</h2>
        <ol class="structure">${series.structure.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </section>
      <section>
        <h2 class="section-label">Lessons</h2>
        <ul class="lesson-list">${completed}${current}${next}</ul>
      </section>`;
  }

  function qaList(items) {
    return `<ol class="qa">${items.map((q) => `
      <li>
        <p class="q">${esc(q.ask)}</p>
        <details><summary>Answer</summary><p class="a">${esc(q.answer)}</p></details>
      </li>`).join('')}</ol>`;
  }

  function renderLesson(id) {
    const idx = data.lessons.findIndex((l) => l.id === id);
    const l = data.lessons[idx];
    if (!l) { renderNotFound(); return; }
    const prev = data.lessons[idx - 1];
    const next = data.lessons[idx + 1];
    const taught = loadTaught();

    const quote = (q, cls) => q ? `
      <blockquote class="${cls}">
        <p>${esc(q.text)}</p>
        <cite>${extLink(wcfUrl(q), q.cite)}</cite>
        ${DEBUG && q.warning ? `<p class="debug-note"><strong>Warning:</strong> ${esc(q.warning)}</p>` : ''}
      </blockquote>` : '';

    app.innerHTML = `
      <article class="lesson">
        <div class="lesson-toolbar no-print">
          <a href="#/" class="back">← All lessons</a>
          <div class="toolbar-actions">
            <button type="button" class="btn" id="timer-btn" aria-live="polite">Start 10:00 timer</button>
            <button type="button" class="btn" id="print-btn">Print</button>
          </div>
        </div>

        <header class="lesson-header">
          <p class="eyebrow">Lesson ${l.order} · ${esc(l.subtitle)}</p>
          <h1>${esc(l.title)}</h1>
          ${debugNote(l.citationCheck)}
        </header>

        <section class="step">
          <h2><span class="step-n">1</span> Opening prayer</h2>
          <p class="prayer">${esc(l.prayer.opening)}</p>
        </section>

        <section class="step">
          <h2><span class="step-n">2</span> Opening question</h2>
          <p class="big-question">${esc(l.openingQuestion)}</p>
          <details><summary>Answer</summary><p class="a">${esc(l.openingAnswer)}</p></details>
        </section>

        <section class="step">
          <h2><span class="step-n">3</span> The Confession</h2>
          ${quote(l.confessionQuote, 'confession')}
          ${quote(l.secondaryQuote, 'confession secondary')}
          ${quote(l.tertiaryQuote, 'confession secondary')}
        </section>

        <section class="step">
          <h2><span class="step-n">4</span> Unpack the words</h2>
          <dl class="unpack">${l.unpack.map((u) => `
            <div><dt>${esc(u.term)}</dt><dd>${esc(u.meaning)}</dd></div>`).join('')}
          </dl>
        </section>

        <section class="step">
          <h2><span class="step-n">5</span> Read the Word</h2>
          ${l.responsiveReading ? `
            <div class="responsive">
              <p class="responsive-label">Read together: parent reads a line, boys repeat it.</p>
              ${l.responsiveReading.map((r) => `
                <p>${esc(r.leader)} <cite>${extLink(kjvUrl(r.cite), r.cite)}</cite></p>`).join('')}
            </div>` : ''}
          ${l.scripture.map((s) => `
            <blockquote class="scripture">
              <p>${esc(s.text)}</p>
              <cite>${extLink(kjvUrl(s.ref), s.ref)} (KJV)</cite>
            </blockquote>`).join('')}
          ${qaList(l.scriptureQuestions)}
        </section>

        <section class="step">
          <h2><span class="step-n">6</span> Object lesson: ${esc(l.objectLesson.title)}</h2>
          <ol class="instructions">${l.objectLesson.instructions.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>
          <p class="point"><strong>The point:</strong> ${esc(l.objectLesson.point)}</p>
        </section>

        <section class="step memory">
          <h2><span class="step-n">7</span> Memory line</h2>
          <p class="memory-full">${esc(l.memoryLine.full)}</p>
          <p class="memory-short">Little ones: <strong>${esc(l.memoryLine.short)}</strong></p>
        </section>

        <section class="step">
          <h2><span class="step-n">8</span> Three questions</h2>
          ${qaList(l.questions)}
        </section>

        <section class="step">
          <h2><span class="step-n">9</span> Family application</h2>
          <p><strong>This week:</strong> ${esc(l.application.assignment)}</p>
          <p><strong>Talk about it:</strong> ${esc(l.application.discussion)}</p>
        </section>

        <section class="step">
          <h2><span class="step-n">10</span> Closing prayer</h2>
          <p class="prayer">${esc(l.prayer.body)}</p>
          <p class="prayer">${esc(l.prayer.closing)}</p>
        </section>

        <aside class="older-review">
          <h2>For the older boy</h2>
          <p>${esc(l.olderBoyReview)}</p>
        </aside>

        <div class="taught-row no-print">
          <label class="taught-toggle">
            <input type="checkbox" id="taught-cb" ${taught[l.id] ? 'checked' : ''}>
            <span>We taught this lesson${taught[l.id] ? ` on ${fmtDate(taught[l.id])}` : ''}</span>
          </label>
        </div>

        <nav class="pager no-print">
          ${prev ? `<a href="#/lesson/${esc(prev.id)}">← ${esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a href="#/lesson/${esc(next.id)}">${esc(next.title)} →</a>` : '<span></span>'}
        </nav>
      </article>`;

    document.getElementById('taught-cb').addEventListener('change', (e) => {
      const t = loadTaught();
      if (e.target.checked) t[l.id] = new Date().toISOString();
      else delete t[l.id];
      saveTaught(t);
      renderLesson(id);
    });

    document.getElementById('print-btn').addEventListener('click', () => window.print());
    setupTimer();
  }

  function renderReview() {
    const taught = loadTaught();
    const done = data.lessons.filter((l) => taught[l.id]);
    const pool = done.length ? done : data.lessons;
    app.innerHTML = `
      <section class="review">
        <h1>Memory review</h1>
        <p class="lead">${done.length
          ? `Memory lines from the ${done.length} lesson${done.length > 1 ? 's' : ''} you have taught.`
          : 'No lessons marked as taught yet, so here are all of them.'}</p>
        <div class="review-actions no-print">
          <button type="button" class="btn btn-primary" id="shuffle-btn">Quiz me (random line)</button>
        </div>
        <div id="quiz"></div>
        <ul class="review-list">${pool.map((l) => `
          <li>
            <p class="eyebrow"><a href="#/lesson/${esc(l.id)}">Lesson ${l.order}: ${esc(l.title)}</a></p>
            <p class="memory-full">${esc(l.memoryLine.full)}</p>
            <p class="memory-short">${esc(l.memoryLine.short)}</p>
          </li>`).join('')}
        </ul>
      </section>`;

    document.getElementById('shuffle-btn').addEventListener('click', () => {
      const l = pool[Math.floor(Math.random() * pool.length)];
      document.getElementById('quiz').innerHTML = `
        <div class="quiz-card">
          <p>Which lesson? <strong>${esc(l.title)}</strong></p>
          <p>Can you say the memory line?</p>
          <details><summary>Show it</summary>
            <p class="memory-full">${esc(l.memoryLine.full)}</p>
            <p class="memory-short">${esc(l.memoryLine.short)}</p>
          </details>
        </div>`;
    });
  }

  function renderNotFound() {
    app.innerHTML = `<section><h1>Not found</h1><p><a href="#/">Back to all lessons</a></p></section>`;
  }

  // ---------- timer ----------
  let timerHandle = null;
  function setupTimer() {
    clearInterval(timerHandle);
    timerHandle = null;
    const btn = document.getElementById('timer-btn');
    if (!btn) return;
    const total = (data.series.lessonLengthMinutes || 10) * 60;
    const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    btn.textContent = `Start ${fmt(total)} timer`;
    btn.addEventListener('click', () => {
      if (timerHandle) {
        clearInterval(timerHandle);
        timerHandle = null;
        btn.classList.remove('is-running', 'is-over');
        btn.textContent = `Start ${fmt(total)} timer`;
        return;
      }
      const end = Date.now() + total * 1000;
      btn.classList.add('is-running');
      const tick = () => {
        const left = Math.round((end - Date.now()) / 1000);
        if (left <= 0) {
          btn.textContent = 'Time! (tap to reset)';
          btn.classList.add('is-over');
          clearInterval(timerHandle);
          timerHandle = -1; // non-null so next click resets
          return;
        }
        btn.textContent = `${fmt(left)} left (tap to stop)`;
      };
      tick();
      timerHandle = setInterval(tick, 1000);
    });
  }

  // ---------- router ----------
  function route() {
    clearInterval(timerHandle);
    timerHandle = null;
    const hash = location.hash.replace(/^#/, '') || '/';
    const m = hash.match(/^\/lesson\/([\w-]+)$/);
    if (m) renderLesson(m[1]);
    else if (hash === '/review') renderReview();
    else if (hash === '/') renderIndex();
    else renderNotFound();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  // Printed handouts should include the answers.
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('details:not([open])').forEach((d) => {
      d.dataset.printOpened = '1';
      d.open = true;
    });
  });
  window.addEventListener('afterprint', () => {
    document.querySelectorAll('details[data-print-opened]').forEach((d) => {
      d.open = false;
      delete d.dataset.printOpened;
    });
  });

  fetch('data/lessons.json', { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((d) => {
      data = d;
      document.getElementById('series-subtitle').textContent = d.series.subtitle;
      document.getElementById('source-note').textContent = d.series.sourceNote;
      window.addEventListener('hashchange', route);
      route();
    })
    .catch((e) => {
      app.innerHTML = `<p class="error">Could not load lessons (${esc(e.message)}).</p>`;
    });
})();
