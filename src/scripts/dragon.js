// Wakes the dragon. The still picture is already on the page. This redraws the same picture on the graphics chip, so
// nothing extra is downloaded, except on the home page, which flies into the heart of the dragon and back and needs a
// closer picture for that. It only grows and turns, and never bends. Sale Manager, Review Sharer and the 404 fall into
// their spiral forever, because a fractal repeats itself.
// It never starts for people who prefer less motion or save data, it stops in a hidden tab, and the button puts it to
// rest. If anything fails, the still picture stays. The drawing itself is in dragon-worker.js

function dragon(scene, button) {
  const root = document.documentElement, still = scene.firstElementChild;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 600px)'), night = matchMedia('(prefers-color-scheme: dark)');
  // shown is the picture the page asked for, drawn is the one the worker has ready
  let canvas, worker, shown = '', drawn = '', off = false, resting = false, reading = false;
  try { resting = localStorage.getItem('jh-rest') === '1'; } catch { /* private window */ }

  const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : night.matches;

  function label() {
    button.hidden = !drawn || off || calm.matches;
    button.setAttribute('aria-pressed', resting);
    button.querySelector('span').textContent = resting ? 'Wake the dragon' : 'Let the dragon rest';
  }

  function giveUp() { off = true; canvas.classList.remove('on'); worker.terminate(); label(); }

  function start() {
    canvas = document.createElement('canvas');
    still.append(canvas);
    worker = new Worker(new URL('./dragon-worker.js', import.meta.url), { type: 'module' });
    worker.onerror = giveUp;
    worker.onmessage = ({ data }) => { if (data.off) giveUp(); else { drawn = data.drawn; update(); } };
    const width = () => canvas.clientWidth * Math.min(devicePixelRatio, 2), paper = canvas.transferControlToOffscreen();
    worker.postMessage({ canvas: paper, width: width() }, [paper]);
    new ResizeObserver(() => worker.postMessage({ width: width() })).observe(canvas);
  }

  // called whenever anything changes: the theme, the screen, the button, the tab
  function update() {
    if (off) return;
    const kind = (wide.matches ? 'wide' : 'tall') + (dark() ? '-dark' : '-light'), key = `${scene.dataset.spot}-${kind}`, view = key.replace(/-\w+$/, '');
    if (!calm.matches && key !== shown) {
      shown = key;
      if (!worker) start();
      canvas.classList.remove('on');
      const urls = [...getComputedStyle(still).backgroundImage.matchAll(/url\("?(.*?)"?\)/g)].map(m => m[1]);
      worker.postMessage({ key, view, dark: dark(), urls, near: JSON.parse(scene.dataset.near)[kind] ?? [] });
    }
    if (calm.matches) canvas?.classList.remove('on');
    else if (drawn === shown && !resting) canvas.classList.add('on');
    worker?.postMessage({ awake: !resting && !reading && !calm.matches && !document.hidden });
    label();
  }

  button.addEventListener('click', () => {
    resting = !resting;
    try { localStorage.setItem('jh-rest', resting ? '1' : '0'); } catch { /* the choice lasts for this page */ }
    update();
  });
  for (const media of [calm, wide, night]) media.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  new MutationObserver(update).observe(root, { attributeFilter: ['data-theme'] });
  // on a blog post it holds still once the first screen is gone, so nothing moves beside the words
  if ('read' in scene.dataset) new IntersectionObserver(([first]) => { reading = !first.isIntersecting; if (shown) update(); }, { rootMargin: '20% 0px 0px' }).observe(button.parentElement);
  // it leans a little toward the mouse
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') worker?.postMessage({ aim: [(e.clientX / innerWidth - .5) * .045, (e.clientY / innerHeight - .5) * .045] }); }, { passive: true });
  // wait until the page is done, so the first view is never slower
  const soon = () => (window.requestIdleCallback ?? setTimeout)(update, { timeout: 1500 });
  if (document.readyState === 'complete') soon(); else addEventListener('load', soon);
}

// browsers from before 2023 can't draw in another thread, so they keep the still picture
const scene = document.querySelector('.scene'), button = document.querySelector('.rest');
if (scene && button && 'transferControlToOffscreen' in HTMLCanvasElement.prototype && !navigator.connection?.saveData) dragon(scene, button);
