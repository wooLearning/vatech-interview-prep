(() => {
  'use strict';

  const data = window.INTERVIEW_CONTENT;
  if (!data?.sections?.length) {
    document.body.innerHTML = '<main><h1>콘텐츠를 불러오지 못했습니다.</h1></main>';
    return;
  }

  const STORAGE_KEY = 'vatech-interview-progress-v1';
  const contentRoot = document.querySelector('#content-root');
  const desktopNav = document.querySelector('#section-nav');
  const mobileNav = document.querySelector('#mobile-nav');
  const searchInput = document.querySelector('#global-search');
  const searchStatus = document.querySelector('#search-status');
  const emptyState = document.querySelector('#empty-state');
  const progressCount = document.querySelector('#progress-count');
  const progressBar = document.querySelector('#progress-bar');
  const resetButton = document.querySelector('#reset-progress');
  const expandPriorityButton = document.querySelector('#expand-priority');

  const allItems = data.sections.flatMap((section) => section.items);
  const itemMap = new Map();
  let completed = loadCompleted();
  let priorityExpanded = false;

  document.querySelector('#hero-subtitle').textContent = data.meta.subtitle;
  document.querySelector('#strategy-text').textContent = data.meta.strategy;
  document.querySelector('#strategy-metrics').innerHTML = [
    [data.meta.counts.total, '기술·프로젝트'],
    [data.sections.length, '핵심 영역'],
    [allItems.filter((item) => item.priority === 'A').length, '최우선 A'],
  ].map(([value, label]) => `
    <div class="metric"><strong>${value}</strong><small>${label}</small></div>
  `).join('');

  renderNavigation();
  renderContent();
  updateProgress();
  bindGlobalEvents();
  observeSections();

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function renderInline(value) {
    let text = escapeHtml(value);
    text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
    return text;
  }

  function markdownToHtml(markdown) {
    const lines = String(markdown).split(/\r?\n/);
    const html = [];
    let listType = null;
    let paragraph = [];

    function flushParagraph() {
      if (!paragraph.length) return;
      html.push(`<p>${renderInline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }

    function closeList() {
      if (!listType) return;
      html.push(`</${listType}>`);
      listType = null;
    }

    for (const line of lines) {
      const trimmed = line.trim();
      const heading = trimmed.match(/^####\s+(.+)$/);
      const bullet = trimmed.match(/^-\s+(.+)$/);
      const ordered = trimmed.match(/^\d+\.\s+(.+)$/);
      const quote = trimmed.match(/^>\s?(.*)$/);

      if (!trimmed) {
        flushParagraph();
        closeList();
      } else if (heading) {
        flushParagraph();
        closeList();
        html.push(`<h4>${renderInline(heading[1])}</h4>`);
      } else if (bullet || ordered) {
        flushParagraph();
        const desired = bullet ? 'ul' : 'ol';
        if (listType !== desired) {
          closeList();
          listType = desired;
          html.push(`<${listType}>`);
        }
        html.push(`<li>${renderInline((bullet || ordered)[1])}</li>`);
      } else if (quote) {
        flushParagraph();
        closeList();
        html.push(`<blockquote>${renderInline(quote[1])}</blockquote>`);
      } else {
        closeList();
        paragraph.push(trimmed);
      }
    }

    flushParagraph();
    closeList();
    return html.join('');
  }

  function renderNavigation() {
    const markup = data.sections.map((section, index) => `
      <a class="nav-link${index === 0 ? ' active' : ''}" href="#${escapeHtml(section.id)}" data-nav="${escapeHtml(section.id)}">
        <span>${escapeHtml(section.title)}</span>
        <span class="nav-count">${section.items.length}</span>
      </a>
    `).join('');
    desktopNav.innerHTML = markup;
    mobileNav.innerHTML = markup;
  }

  function renderContent() {
    contentRoot.innerHTML = data.sections.map((section) => {
      const groups = groupItems(section.items);
      const groupMarkup = [...groups.entries()].map(([group, items]) => `
        <div class="question-group" data-group>
          <h3 class="group-title">${escapeHtml(group)}</h3>
          <div class="question-list">
            ${items.map((item, index) => renderCard(item, index === 0)).join('')}
          </div>
        </div>
      `).join('');

      return `
        <section class="content-section" id="${escapeHtml(section.id)}" data-section>
          <header class="section-header">
            <div>
              <p class="eyebrow">${escapeHtml(section.eyebrow)}</p>
              <h2>${escapeHtml(section.title)}</h2>
              <p class="section-description">${escapeHtml(section.description)}</p>
            </div>
            <span class="section-badge">${section.items.length}개 답변</span>
          </header>
          ${groupMarkup}
        </section>
      `;
    }).join('');

    document.querySelectorAll('[data-card]').forEach((card) => {
      itemMap.set(card.dataset.itemId, card);
    });
  }

  function groupItems(items) {
    const groups = new Map();
    for (const item of items) {
      const group = item.group || '핵심 질문';
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    }
    return groups;
  }

  function renderCard(item, open) {
    const isComplete = completed.has(item.id);
    const searchable = [item.question, item.answer, item.group, ...(item.keywords || [])]
      .join(' ')
      .toLocaleLowerCase('ko');
    const qNumber = item.number ? `Q${item.number}` : item.group;

    return `
      <article class="question-card priority-${item.priority.toLowerCase()}${open ? ' open' : ''}${isComplete ? ' is-complete' : ''}"
        data-card data-item-id="${escapeHtml(item.id)}" data-search="${escapeHtml(searchable)}">
        <div class="question-top">
          <button class="complete-toggle" type="button" data-complete aria-label="${isComplete ? '확인 취소' : '확인 완료'}">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3 3 7-7"/></svg>
          </button>
          <button class="question-button" type="button" data-accordion aria-expanded="${open}" aria-controls="answer-${escapeHtml(item.id)}">
            <span class="question-meta">
              <span class="priority-pill">${escapeHtml(item.priority)}</span>
              <span class="question-number">${escapeHtml(qNumber)}</span>
            </span>
            <span class="question-title">${escapeHtml(item.question)}</span>
          </button>
          <span class="chevron" aria-hidden="true">
            <svg viewBox="0 0 16 16"><path d="m3.5 6 4.5 4 4.5-4"/></svg>
          </span>
        </div>
        <div class="answer" id="answer-${escapeHtml(item.id)}">
          <div class="answer-inner">
            <div class="answer-content">
              ${markdownToHtml(item.answer)}
              <div class="keyword-row">${(item.keywords || []).map((keyword) => `<span class="keyword">${escapeHtml(keyword)}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindGlobalEvents() {
    contentRoot.addEventListener('click', (event) => {
      const accordion = event.target.closest('[data-accordion]');
      const complete = event.target.closest('[data-complete]');

      if (accordion) {
        const card = accordion.closest('[data-card]');
        const next = !card.classList.contains('open');
        card.classList.toggle('open', next);
        accordion.setAttribute('aria-expanded', String(next));
      }

      if (complete) {
        const card = complete.closest('[data-card]');
        const id = card.dataset.itemId;
        if (completed.has(id)) completed.delete(id);
        else completed.add(id);
        card.classList.toggle('is-complete', completed.has(id));
        complete.setAttribute('aria-label', completed.has(id) ? '확인 취소' : '확인 완료');
        saveCompleted();
        updateProgress();
      }
    });

    searchInput.addEventListener('input', () => filterContent(searchInput.value));

    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput.focus();
      }
      if (event.key === 'Escape' && document.activeElement === searchInput) {
        searchInput.value = '';
        filterContent('');
        searchInput.blur();
      }
    });

    resetButton.addEventListener('click', () => {
      if (!completed.size || window.confirm('확인한 답변 표시를 모두 초기화할까요?')) {
        completed.clear();
        saveCompleted();
        document.querySelectorAll('[data-card]').forEach((card) => card.classList.remove('is-complete'));
        document.querySelectorAll('[data-complete]').forEach((button) => button.setAttribute('aria-label', '확인 완료'));
        updateProgress();
      }
    });

    expandPriorityButton.addEventListener('click', () => {
      priorityExpanded = !priorityExpanded;
      document.querySelectorAll('.priority-a').forEach((card) => {
        card.classList.toggle('open', priorityExpanded);
        card.querySelector('[data-accordion]')?.setAttribute('aria-expanded', String(priorityExpanded));
      });
      expandPriorityButton.textContent = priorityExpanded ? 'A 답변 모두 닫기' : 'A 답변 모두 열기';
    });
  }

  function filterContent(rawQuery) {
    const query = rawQuery.trim().toLocaleLowerCase('ko');
    let visible = 0;

    document.querySelectorAll('[data-card]').forEach((card) => {
      const match = !query || card.dataset.search.includes(query);
      card.hidden = !match;
      if (match) {
        visible += 1;
        if (query) {
          card.classList.add('open');
          card.querySelector('[data-accordion]')?.setAttribute('aria-expanded', 'true');
        }
      }
    });

    document.querySelectorAll('[data-group]').forEach((group) => {
      group.hidden = !group.querySelector('[data-card]:not([hidden])');
    });

    document.querySelectorAll('[data-section]').forEach((section) => {
      section.hidden = !section.querySelector('[data-card]:not([hidden])');
    });

    emptyState.hidden = visible !== 0;
    searchStatus.classList.toggle('has-query', Boolean(query));
    searchStatus.textContent = query ? `“${rawQuery.trim()}” 검색 결과 ${visible}개` : '';
  }

  function loadCompleted() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return new Set(Array.isArray(stored) ? stored : []);
    } catch {
      return new Set();
    }
  }

  function saveCompleted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
    } catch {
      // Storage can be disabled; the in-memory state still works.
    }
  }

  function updateProgress() {
    const valid = [...completed].filter((id) => itemMap.has(id));
    const ratio = allItems.length ? Math.round((valid.length / allItems.length) * 100) : 0;
    progressCount.textContent = `${valid.length} / ${allItems.length}`;
    progressBar.style.width = `${ratio}%`;
  }

  function observeSections() {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      document.querySelectorAll('[data-nav]').forEach((link) => {
        link.classList.toggle('active', link.dataset.nav === visible.target.id);
      });
    }, { rootMargin: '-22% 0px -62% 0px', threshold: [0, 0.1, 0.35] });

    document.querySelectorAll('[data-section]').forEach((section) => observer.observe(section));
  }
})();
