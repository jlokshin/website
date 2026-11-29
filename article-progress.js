(() => {
  const article = document.querySelector('.espresso main');
  const ending = article?.querySelector('.article-footer');
  if (!article || !ending) return;
  const rail = document.createElement('div');
  rail.className = 'reading-progress';
  rail.setAttribute('role', 'progressbar');
  rail.setAttribute('aria-label', 'Article reading progress');
  rail.setAttribute('aria-valuemin', '0');
  rail.setAttribute('aria-valuemax', '100');
  rail.innerHTML = `<svg viewBox="0 0 76 78" aria-hidden="true" fill="none">
    <defs><clipPath id="reading-cup-inside"><path d="M13 14l5 29q16 9 33 0l5-29z"/></clipPath></defs>
    <g class="progress-cup" stroke="#35332e" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
      <path d="M13 14l5 29q16 9 33 0l5-29z" fill="#FAF5ED"/>
      <g clip-path="url(#reading-cup-inside)" stroke="none">
        <rect class="cup-fill" x="12" y="48" width="45" height="0" fill="#71472f"/>
        <ellipse class="cup-surface" cx="34.5" cy="48" rx="23" ry="2.7" fill="#ba8d60"/>
      </g>
      <path d="M56 19q18-2 13 11-4 6-15 4M9 54q26 7 53 0"/>
      <ellipse cx="34.5" cy="14" rx="21.5" ry="4.5"/>
    </g>
    <text class="coffee-percent" x="35" y="75" text-anchor="middle">0%</text>
  </svg>`;
  document.body.append(rail);
  const fill = rail.querySelector('.cup-fill');
  const surface = rail.querySelector('.cup-surface');
  const label = rail.querySelector('.coffee-percent');
  let queued = false;
  function paint() {
    queued = false;
    const start = article.getBoundingClientRect().top + scrollY;
    const end = ending.getBoundingClientRect().top + scrollY - innerHeight;
    const p = Math.max(0, Math.min(1, (scrollY - start) / Math.max(1, end - start)));
    const percent = Math.round(p * 100);
    rail.setAttribute('aria-valuenow', String(percent));
    const level = 48 - p * 33;
    fill.setAttribute('y', String(level));
    fill.setAttribute('height', String(p * 33));
    surface.setAttribute('cy', String(level));
    surface.style.opacity = p > 0 ? '1' : '0';
    label.textContent = `${percent}%`;
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(paint); } }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  document.fonts.ready.then(schedule);
  addEventListener('load', schedule, {once:true});
  paint();
})();
