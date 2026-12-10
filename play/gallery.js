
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
let language = FrostLanguage.current();
let localizeFrame;
const localizeGallery = FrostLanguage.localize(document);

function translated(values, fallback) {
  return values?.[FrostLanguage.languages.indexOf(language) - 1] || fallback;
}

function entryName(entry) {
  return translated(translatedStudies[entry.id]?.name, entry.title);
}

function entrySummary(entry) {
  return translated(translatedSummaries[entry.id] || translatedStudies[entry.id]?.summary, entry.summary);
}

function readSelection() {
  const value = new URLSearchParams(location.search).get('v')?.toLowerCase() || preferred;
  const id = /^\d+$/.test(value) ? 'v' + value : value;
  return versions.has(id) ? id : preferred;
}

function selectionUrl(id) {
  return '?' + new URLSearchParams({v: id, lang: language});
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
    const groupName = translated(translatedGroups[group.title], group.title);
    const displayed = group.entries.filter(entry => {
      if (number) return entry.id === 'v' + number;
      return [entry.id, entryName(entry), entrySummary(entry), groupName, entry.title, entry.summary, group.title]
        .join(' ').toLowerCase().includes(query);
    });
    if (!displayed.length) continue;

    const section = document.createElement('section');
    section.className = 'version-group';
    const heading = document.createElement('h3');
    heading.textContent = groupName;
    section.append(heading);

    for (const entry of displayed) {
      const link = document.createElement('a');
      link.className = 'version-option';
      link.href = selectionUrl(entry.id);
      link.dataset.version = entry.id;
      const name = document.createElement('strong');
      name.textContent = entryName(entry);
      const description = document.createElement('span');
      description.className = 'option-summary';
      description.textContent = entrySummary(entry);
      link.append(name, description);
      section.append(link);
    }

    matches += displayed.length;
    groups.append(section);
  }

  list.replaceChildren(groups);
  list.hidden = matches === 0;
  noResults.hidden = matches > 0;
  const unit = {ko: '개', en: matches === 1 ? ' result' : ' results', ja: '件', 'zh-Hans': ' 个'};
  count.textContent = matches + unit[language];
  highlightSelection();
}

function renderSelection(entry) {
  const index = entries.indexOf(entry);
  title.textContent = entryName(entry);
  summary.textContent = entrySummary(entry);
  badge.textContent = FrostLanguage.text('채택본', language);
  badge.hidden = entry.id !== preferred;
  previous.disabled = index === 0;
  next.disabled = index === entries.length - 1;
  defaultButton.disabled = entry.id === preferred;
  direct.href = entry.path;
  log.href = logUrl + '#' + entry.log;
  frame.title = entryName(entry) + ' · ' + FrostLanguage.text('열차 창문', language);
  highlightSelection();
}

function showVersion(id, updateHistory = true) {
  const entry = versions.get(id);
  if (!entry || id === active) return;
  active = id;
  if (updateHistory) history.pushState(null, '', selectionUrl(id));

  const replacement = frame.cloneNode(false);
  localizeFrame = undefined;
  replacement.addEventListener('load', () => {
    if (frame !== replacement) return;
    frameStatus.hidden = true;
    if (replacement.contentDocument?.body) {
      localizeFrame = FrostLanguage.localize(replacement.contentDocument);
      localizeFrame(language);
    }
  });
  replacement.src = entry.path;
  frameStatus.hidden = false;
  frame.replaceWith(replacement);
  frame = replacement;
  renderSelection(entry);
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
FrostLanguage.menu(document.getElementById('language-select'), selected => {
  language = selected;
  localizeGallery(language);
  document.querySelector('.home-link').href = '../?lang=' + encodeURIComponent(language);
  renderList();
  const id = readSelection();
  if (id === active) {
    renderSelection(versions.get(id));
    localizeFrame?.(language);
  } else {
    showVersion(id, false);
  }
});
