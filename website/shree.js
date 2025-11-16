/* Mobile menu toggle, slider, and small helpers */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu: show/hide center nav
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuToggle && menuToggle.addEventListener('click', () => {
    if (!nav) return;
    nav.style.display = (nav.style.display === 'flex' ? 'none' : 'flex');
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '72px';
    nav.style.right = '20px';
    nav.style.background = '#fff';
    nav.style.padding = '12px';
    nav.style.borderRadius = '10px';
    nav.style.boxShadow = '0 8px 30px rgba(15,23,36,0.12)';
  });

  // Slider
  const slidesEl = document.getElementById('slides');
  if (slidesEl) {
    const slides = [...slidesEl.children];
    let idx = 0;
    const nextBtn = document.getElementById('next');
    const prevBtn = document.getElementById('prev');

    function show(i) {
      idx = (i + slides.length) % slides.length;
      slidesEl.style.transform = `translateX(-${idx * 100}%)`;
    }
    nextBtn && nextBtn.addEventListener('click', () => show(idx + 1));
    prevBtn && prevBtn.addEventListener('click', () => show(idx - 1));
    let auto = setInterval(() => show(idx + 1), 5500);
    [nextBtn, prevBtn].forEach(b => b && b.addEventListener('click', () => {
      clearInterval(auto);
      auto = setInterval(() => show(idx + 1), 5500);
    }));
  }

  // Simple search filter (client-side)
  const searchBtn = document.getElementById('searchBtn');
  const searchInput = document.getElementById('searchInput');
  const productGrid = document.getElementById('productGrid');
  if (searchBtn && searchInput && productGrid) {
    searchBtn.addEventListener('click', () => {
      const q = searchInput.value.trim().toLowerCase();
      const cards = [...productGrid.children];
      cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        card.style.display = (title.includes(q) || q === '') ? '' : 'none';
      });
    });
  }
});
