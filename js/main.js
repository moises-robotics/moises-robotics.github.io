// Progressive enhancement flag: gates the reveal-on-scroll styles in CSS.
document.documentElement.classList.add('js');

// Arrow buttons scroll their card row by ~80% of the visible width.
document.querySelectorAll('.row-wrap').forEach((wrap) => {
  const row = wrap.querySelector('.card-row');
  wrap.querySelectorAll('.arrow').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = btn.classList.contains('left') ? -1 : 1;
      row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: 'smooth' });
    });
  });
});

// Mouse drag-to-scroll on card rows. The click that ends a drag is
// suppressed so dragging across a card never accidentally opens it.
document.querySelectorAll('.card-row').forEach((row) => {
  let startX = 0;
  let startScroll = 0;
  let dragging = false;
  let moved = false;

  row.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    startScroll = row.scrollLeft;
  });

  row.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 6) {
      moved = true;
      row.classList.add('dragging');
      row.setPointerCapture(e.pointerId);
    }
    if (moved) row.scrollLeft = startScroll - dx;
  });

  const endDrag = () => {
    dragging = false;
    row.classList.remove('dragging');
  };
  row.addEventListener('pointerup', endDrag);
  row.addEventListener('pointercancel', endDrag);

  // Native image/link dragging would hijack the gesture.
  row.addEventListener('dragstart', (e) => e.preventDefault());

  // Capture-phase click handler swallows the click that ends a drag.
  row.addEventListener('click', (e) => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  }, true);
});

// Fade sections in as they enter the viewport.
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}
// Safety net: if observer callbacks are suppressed (throttled/odd renderers),
// make sure nothing stays invisible.
setTimeout(() => {
  revealEls.forEach((el) => el.classList.add('visible'));
}, 2500);
