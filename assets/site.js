function setLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('main img[data-shot]').forEach(img => {
    img.src = 'assets/shots/' + lang.slice(0, 2) + '-' + img.dataset.shot + '.jpg';
    if (img.dataset.en) img.alt = lang === 'en' ? img.dataset.en : img.dataset.zh;
  });
  document.querySelector('button').textContent = lang === 'en' ? '简体中文' : 'English';
  document.querySelectorAll('a[href$=".html"],nav a,.brand,main a').forEach(a => {
    if (a.getAttribute('href').split('?')[0].endsWith('.html')) a.search = '?lang=' + lang;
  });
}
function toggle() { setLang(document.documentElement.lang === 'en' ? 'zh-Hans' : 'en'); }
const lang = new URLSearchParams(location.search).get('lang');
setLang(lang === 'en' || (!lang && !navigator.language.startsWith('zh')) ? 'en' : 'zh-Hans');
