'use strict';

const localizeWindow = FrostLanguage.localize(document);
FrostLanguage.menu(document.getElementById('language-select'), language => {
  localizeWindow(language);
  document.querySelector('.btn-versions').href = 'play/?lang=' + encodeURIComponent(language);
});
