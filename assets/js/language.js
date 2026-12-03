const languageToggle = document.querySelector('#language-toggle');
const languageKey = 'homepage-language';

function setLanguage(language) {
  document.documentElement.dataset.language = language;
  document.documentElement.lang = language;
}

if (languageToggle) {
  try {
    if (localStorage.getItem(languageKey) === 'en') setLanguage('en');
  } catch {
    // The switch remains usable when browser storage is unavailable.
  }

  languageToggle.hidden = false;
  languageToggle.addEventListener('click', () => {
    const language = document.documentElement.lang === 'en' ? 'zh-CN' : 'en';
    setLanguage(language);
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // The preference still applies to this page.
    }
  });
}
