
'use strict';

const entries = archiveGroups.flatMap(group => group.entries);
const versions = new Map(entries.map(entry => [entry.id, entry]));
const preferred = 'v45';
const logUrl = 'https://github.com/wow2658/winter-train-frost/blob/main/DEVLOG.md';
const title = document.getElementById('version-title');
const badge = document.getElementById('version-badge');
const summary = document.getElementById('version-summary');
let frame = document.getElementById('experience');
const frameStatus = document.getElementById('frame-status');
const direct = document.getElementById('direct-link');
const log = document.getElementById('log-link');
const previous = document.getElementById('previous');
const next = document.getElementById('next');
const defaultButton = document.getElementById('preferred');
const list = document.getElementById('version-list');
const search = document.getElementById('version-search');
const count = document.getElementById('version-count');
const noResults = document.getElementById('no-results');
let active = '';

function readSelection() {
  const value = new URLSearchParams(location.search).get('v')?.toLowerCase() || preferred;
  const id = /^\d+$/.test(value) ? 'v' + value : value;
  return versions.has(id) ? id : preferred;
}

function selectionUrl(id) {
  return '?v=' + encodeURIComponent(id);
}

function highlightSelection() {
  for (const link of list.querySelectorAll('[data-version]')) {
    if (link.dataset.version === active) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function renderList() {
  const query = search.value.trim().toLowerCase();
  const number = query.match(/^v?(\d+)$/)?.[1];
  const groups = document.createDocumentFragment();
  let matches = 0;

  for (const group of archiveGroups) {
    const displayed = group.entries.filter(entry => {
      if (number) return entry.id === 'v' + number;
      return (entry.title + ' ' + entry.summary + ' ' + group.title).toLowerCase().includes(query);
    });
    if (!displayed.length) continue;

    const section = document.createElement('section');
    section.className = 'version-group';
    const heading = document.createElement('h3');
    heading.textContent = group.title;
    section.append(heading);

    for (const entry of displayed) {
      const link = document.createElement('a');
      link.className = 'version-option';
      link.href = selectionUrl(entry.id);
      link.dataset.version = entry.id;
      const name = document.createElement('strong');
      name.textContent = entry.title;
      const description = document.createElement('span');
      description.className = 'option-summary';
      description.textContent = entry.summary;
      link.append(name, description);
      section.append(link);
    }

    matches += displayed.length;
    groups.append(section);
  }

  list.replaceChildren(groups);
  list.hidden = matches === 0;
  noResults.hidden = matches > 0;
  count.textContent = matches + '개';
  highlightSelection();
}

function showVersion(id, updateHistory = true) {
  const entry = versions.get(id);
  if (!entry || id === active) return;
  active = id;
  const index = entries.indexOf(entry);
  if (updateHistory) history.pushState(null, '', selectionUrl(id));

  title.textContent = entry.title;
  summary.textContent = entry.summary;
  badge.textContent = id === preferred ? '채택본' : '';
  badge.hidden = id !== preferred;
  previous.disabled = index === 0;
  next.disabled = index === entries.length - 1;
  defaultButton.disabled = id === preferred;
  direct.href = entry.path;
  log.href = logUrl + '#' + entry.log;
  const replacement = frame.cloneNode(false);
  replacement.title = entry.title + ' 겨울 열차 창문 체험';
  replacement.addEventListener('load', () => {
    if (frame === replacement) frameStatus.hidden = true;
  }, {once: true});
  replacement.src = entry.path;
  frameStatus.hidden = false;
  frame.replaceWith(replacement);
  frame = replacement;
  highlightSelection();
}

previous.addEventListener('click', () => {
  const entry = entries[entries.indexOf(versions.get(active)) - 1];
  if (entry) showVersion(entry.id);
});
next.addEventListener('click', () => {
  const entry = entries[entries.indexOf(versions.get(active)) + 1];
  if (entry) showVersion(entry.id);
});
defaultButton.addEventListener('click', () => showVersion(preferred));
list.addEventListener('click', event => {
  const link = event.target.closest('[data-version]');
  if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  showVersion(link.dataset.version);
  if (matchMedia('(max-width: 860px)').matches) {
    document.querySelector('.viewer').scrollIntoView({block: 'start'});
  }
});
search.addEventListener('input', renderList);
window.addEventListener('popstate', () => showVersion(readSelection(), false));
renderList();
showVersion(readSelection(), false);
