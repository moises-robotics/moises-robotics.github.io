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
