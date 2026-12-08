(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menu && nav) {
    const setMenu = open => {
      nav.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', window.portfolioI18n?.menuLabel(open) || window.PORTFOLIO_I18N?.source[open ? 'ui.navigation.close' : 'ui.navigation.open'] || menu.getAttribute('aria-label'));
      menu.textContent = open ? '×' : '☰';
    };
    menu.addEventListener('click', () => {
      setMenu(!nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menu.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
    });
  }
  const reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {entry.target.classList.add('visible');observer.unobserve(entry.target)}
    }), { threshold: .08 });
    reveal.forEach(item => observer.observe(item));
  } else reveal.forEach(item => item.classList.add('visible'));

  const form = document.getElementById('sibyl-form');
  if (!form) return;
  let lastInputs;
  const renderPlan = inputs => {
    const t = window.portfolioI18n?.t || ((key,values={}) => (window.PORTFOLIO_I18N?.source[key] || key).replace(/\{([A-Za-z]\w*)\}/g,(match,name)=>values[name]===undefined?match:String(values[name])));
    const genre = `sibyl.plan.genres.${inputs.genre}`;
    const goal = `sibyl.plan.goals.${inputs.goal}`;
    document.getElementById('sibyl-result-title').textContent = t('sibyl.plan.title',{name:inputs.name,goal:t(`${goal}.intro`)});
    const bodies = [
      t('sibyl.plan.video',{platform:inputs.platform,angle:t(`${genre}.angle`)}),
      t('sibyl.plan.community',{community:t(`${genre}.community`)}),
      `${t(`${goal}.action`)} ${t(`${goal}.measure`)} ${t('sibyl.plan.record')}`
    ];
    const container = document.getElementById('sibyl-ideas');
    container.replaceChildren();
    const addCard = (title,body,extra) => {
      const card = document.createElement('div');card.className = extra ? `sample-idea ${extra}` : 'sample-idea';
      const strong = document.createElement('strong');strong.textContent = title;
      const p = document.createElement('span');p.textContent = body;
      card.append(strong,p);container.append(card);
    };
    const diagnosis = diagnose(inputs.numbers);
    if (diagnosis) {
      const pct = value => value === null ? '—' : `${(value*100).toFixed(1)}%`;
      const rates = t('sibyl.diag.rates',{visit:pct(diagnosis.rates.visit),follow:pct(diagnosis.rates.follow),save:pct(diagnosis.rates.save)});
      addCard(t('sibyl.diag.title'),`${rates} ${t(`sibyl.diag.${diagnosis.weakest}`)} ${t('sibyl.diag.note')}`,'diagnosis');
    }
    bodies.forEach((body,index) => addCard(t(`sibyl.plan.steps.${index+1}`),body));
    const cta = document.getElementById('sibyl-cta');
    if (cta) {
      const n = inputs.numbers || {};
      const show = value => value === null || value === undefined ? '—' : String(value);
      const lines = [`Artist: ${inputs.name}`,`Genre: ${inputs.genre}`,`Goal: ${inputs.goal}`,`Platform: ${inputs.platform}`,`Views: ${show(n.views)}`,`Profile visits: ${show(n.visits)}`,`Follows: ${show(n.follows)}`,`Saves: ${show(n.saves)}`,'','Link to the post:',''];
      cta.setAttribute('href',`mailto:seongjaegim572@gmail.com?subject=${encodeURIComponent(t('sibyl.cta.subject'))}&body=${encodeURIComponent(lines.join('\n'))}`);
    }
  };
  // Funnel check: views -> profile visits -> follows, plus saves per view.
  // The lines below are rough demo assumptions, not industry benchmarks.
  const LINES = {visit:0.01, follow:0.10, save:0.01};
  const diagnose = numbers => {
    if (!numbers || !(numbers.views > 0)) return null;
    const {views,visits,follows,saves} = numbers;
    const rates = {
      visit: visits === null ? null : visits / views,
      follow: follows === null || !(visits > 0) ? null : follows / visits,
      save: saves === null ? null : saves / views
    };
    const scored = Object.entries(rates).filter(([,rate]) => rate !== null).map(([step,rate]) => [step, rate / LINES[step]]);
    if (!scored.length) return null;
    scored.sort((a,b) => a[1] - b[1]);
    const [step,score] = scored[0];
    const names = {visit:'hook',follow:'profile',save:'save'};
    return {rates, weakest: score < 1 ? names[step] : 'scale'};
  };
  const readNumber = id => {
    const raw = document.getElementById(id)?.value;
    if (raw === undefined || raw === null || String(raw).trim() === '') return null;
    const value = Math.floor(Number(raw));
    return Number.isFinite(value) && value >= 0 ? value : null;
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    lastInputs = {
      name:document.getElementById('artist').value.trim() || window.portfolioI18n?.t('sibyl.form.default_artist_name') || window.PORTFOLIO_I18N?.source['sibyl.form.default_artist_name'],
      genre:document.getElementById('genre').value,
      goal:document.getElementById('goal').value,
      platform:document.getElementById('platform').value,
      numbers:{views:readNumber('views'),visits:readNumber('visits'),follows:readNumber('follows'),saves:readNumber('saves')}
    };
    renderPlan(lastInputs);
    const result = document.getElementById('sibyl-result');result.hidden = false;
    result.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'nearest'});
  });
  document.addEventListener('portfolio:languagechange', () => {if (lastInputs) renderPlan(lastInputs)});
})();
