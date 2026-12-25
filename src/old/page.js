(function() {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cursor spotlight on cards
  document.querySelectorAll('.spot').forEach(function(card) {
    card.addEventListener('pointermove', function(e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    root.classList.add('no-motion');
    return;
  }

  // Park the looping animations while their section is off screen (easier on phone batteries)
  var parker = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) { entry.target.classList.toggle('is-parked', !entry.isIntersecting); });
  }, { rootMargin: '80px 0px' });
  document.querySelectorAll('.hero-photo, .marquee, .now, .stats, .featured-post, .project-visual, .about-photo, .flyby-lane, .story-head, .cta-block, .lost-droid').forEach(function(el) { parker.observe(el); });

  // Count up numbers marked with data-count
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1400, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Reveal elements as they scroll into view, staggered within each group
  var targets = document.querySelectorAll('.section-head, .stat, .skill-card, .work-item, .post-card, .cta-block, .project-card, .blog-row, .year-label, .story-head, .story-body > *, .career-path li, .step, .featured-post, .post-content > *, .fact, .now-item, .project-index, .climb');
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.classList.add('is-visible');
      io.unobserve(el);
      var steps = el.closest('.steps');
      if (steps) steps.classList.add('is-drawn');
      // hand-drawn bits draw themselves once their section shows up
      el.querySelectorAll('.scribble-circle, .lets-talk, .doodle, .climb-line').forEach(function(d) { d.classList.add('is-drawn'); });
      el.querySelectorAll('[data-count]').forEach(countUp);
      // Hand the element back to its own hover transitions once it has landed
      setTimeout(function() {
        el.classList.remove('reveal', 'is-visible');
        el.style.transitionDelay = '';
      }, 1700 + parseInt(el.style.transitionDelay || 0, 10));
    });
  }, { rootMargin: '0px 0px -60px 0px' });
  targets.forEach(function(el) {
    var index = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = Math.min(index, 5) * 80 + 'ms';
    el.style.setProperty('--i', Math.min(index, 5)); // doodles inside draw in the same order
    el.classList.add('reveal');
    io.observe(el);
  });
})();
