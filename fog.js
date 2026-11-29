/* Illustrated fog belongs between the hill planes. Its solid contours deform in motion. */
(() => {
  const host = document.querySelector('.animated-landscape');
  if (!host) return;
  const scene = host.parentElement;
  const source = new URL('img/marin-graphic-clear.avif', document.currentScript.src).href;
  const pace = .75;
  const ns = 'http://www.w3.org/2000/svg';
  host.innerHTML = `<svg xmlns="${ns}" viewBox="0 0 2172 724" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <pattern id="fog-print" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".64" fill="#647747" opacity=".3"/><circle cx="4.5" cy="4.5" r=".4" fill="#252525" opacity=".2"/></pattern>
      <clipPath id="middle-hills"><path d="M0 724V439C90 410 170 407 240 424C360 442 460 490 600 518C730 545 820 489 980 455C1080 431 1160 439 1240 465C1380 510 1480 513 1600 488C1770 461 1950 489 2172 515V724Z"/></clipPath>
      <clipPath id="front-hills"><path d="M0 724V594C130 580 200 552 300 558C440 566 580 585 720 620C850 653 950 672 1060 681C1200 678 1280 635 1430 618C1590 600 1680 573 1810 555C1930 543 2060 538 2172 534V724Z"/></clipPath>
    </defs>
    <image href="${source}" width="2172" height="724"/>
    <g class="cloud-bank bank-far"></g>
    <image href="${source}" width="2172" height="724" clip-path="url(#middle-hills)"/>
    <g class="cloud-bank bank-near"></g>
    <image href="${source}" width="2172" height="724" clip-path="url(#front-hills)"/>
  </svg>`;
  // An asymmetric ink-drawn cloud contour, including a folding curl near its center.
  const contour = [
    ['M',-480,20],['C',-423,2,-390,11,-351,-4],['C',-326,-27,-291,-32,-264,-15],
    ['C',-240,-1,-231,8,-210,4],['C',-185,0,-179,-10,-190,-22],
    ['C',-202,-37,-177,-49,-158,-38],['C',-137,-24,-151,-7,-119,-9],
    ['C',-80,-11,-69,-27,-42,-18],['C',-18,-9,-13,4,13,-5],
    ['C',36,-31,59,-34,80,-15],['C',109,-15,129,-5,157,-10],
    ['C',188,-16,201,-43,226,-33],['C',254,-23,238,5,271,-1],
    ['C',308,-5,329,11,355,8],['C',405,17,441,2,480,23],
    ['C',398,44,280,38,168,48],['C',28,58,-88,43,-226,49],
    ['C',-351,54,-430,42,-480,20],['Z']
  ];
  const banks = [
    {group:host.querySelector('.bank-far'),y:497,speed:27,sx:1.08,sy:.66,phase:1.4},
    {group:host.querySelector('.bank-near'),y:561,speed:41,sx:1.24,sy:.85,phase:3.5}
  ];
  for (const b of banks) {
    b.tiles = [];
    for (let i = -2; i < 7; i++) {
      const group = document.createElementNS(ns,'g');
      const fill = document.createElementNS(ns,'path');
      fill.setAttribute('fill','#FAF5ED');
      const grain = document.createElementNS(ns,'path');
      grain.setAttribute('fill','url(#fog-print)');
      group.append(fill,grain);b.group.append(group);
      b.tiles.push({group,fill,grain,index:i});
    }
  }
  function shape(t,phase) {
    return contour.map(([command,...points]) => {
      const values = points.map((v,i) => {
        const x = points[i-i%2], y = points[i-i%2+1];
        if (i%2===0) return v + Math.sin(t*.73+x/95+phase)*6;
        return v + Math.sin(t*.85+x/72+phase)*6 + Math.cos(t*.49+x/153+phase)*4 + Math.sin(t*1.1+phase)*Math.max(0,-y)*.12;
      });
      return command+values.map(v=>v.toFixed(2)).join(' ');
    }).join(' ');
  }
  function paint(t) {
    for (const b of banks) {
      // Four repeated tiles form a seamless travel period; outlines keep morphing through it.
      const travel = (t*b.speed) % 2880;
      for (const tile of b.tiles) {
        const phase = ((tile.index%4)+4)%4*.9+b.phase;
        const path = shape(t,phase);
        const x = tile.index*720 + 360 - travel;
        const y = b.y + Math.sin(t*.55+phase)*4;
        tile.group.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${b.sx} ${b.sy})`);
        tile.fill.setAttribute('d',path);tile.grain.setAttribute('d',path);
      }
    }
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true, frame=0, previous=0;
  function tick(now) {
    if (!visible || motion.matches || document.hidden) { frame=0;return; }
    if (now-previous>=1000/30) {paint(now/1000*pace);previous=now;}
    frame=requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(frame);frame=0;
    if(motion.matches) paint(0);
    else if(visible&&!document.hidden) frame=requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume();}).observe(scene);
  motion.addEventListener('change',resume);
  document.addEventListener('visibilitychange',resume);
  paint(motion.matches?0:performance.now()/1000*pace);resume();
})();
