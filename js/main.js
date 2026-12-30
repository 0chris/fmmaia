const sections = document.querySelectorAll('footer details');
function revealSection() {
  const section = [...sections].find(item => '#' + item.id === location.hash);
  if (!section) return;
  section.open = true;
  section.querySelector('summary').focus({preventScroll: true});
  section.scrollIntoView();
}
window.addEventListener('hashchange', revealSection);
revealSection();
document.documentElement.classList.add("enhanced");
document.querySelectorAll(".links a").forEach(link => {
  link.addEventListener("click", () => {
    if (location.hash === link.hash) revealSection();
  });
});

const key = 'fmmaia-statistics';
const id = 'G-HTSTZ2RSX0';
const production = ['fmmaia.pt', 'www.fmmaia.pt'].includes(location.hostname);
const statusText = document.querySelector('#cookies [role=status]');
let loaded = false;
function applyChoice(choice) {
  const allowed = choice === 'yes';
  window['ga-disable-' + id] = !allowed;
  statusText.textContent = allowed
    ? (production ? 'Estatísticas autorizadas.' : 'Preferência guardada. Estatísticas inativas na pré-visualização.')
    : 'Estatísticas desativadas.';
  if (!production) return;
  if (!allowed) {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.trim().split('=')[0];
      if (name === '_ga' || name.startsWith('_ga_')) {
        for (const domain of ['', '; Domain=fmmaia.pt', '; Domain=www.fmmaia.pt']) {
          document.cookie = name + '=; Max-Age=0; Path=/' + domain;
        }
      }
    }
    return;
  }
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id, {allow_google_signals: false, allow_ad_personalization_signals: false});
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);
}
let saved;
try { saved = localStorage.getItem(key); } catch { /* Optional storage */ }
applyChoice(saved);
document.querySelector('.choices').hidden = false;
for (const button of document.querySelectorAll('[data-choice]')) {
  button.addEventListener('click', () => {
    const choice = button.dataset.choice;
    applyChoice(choice);
    try { localStorage.setItem(key, choice); }
    catch { statusText.textContent += ' Escolha válida apenas nesta página.'; }
  });
}
