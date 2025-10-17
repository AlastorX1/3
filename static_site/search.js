// search.js - simple client-side filtering for product cards
document.addEventListener('DOMContentLoaded', ()=>{
  const searchInputs = document.querySelectorAll('.search input');
  if(!searchInputs.length) return;
  searchInputs.forEach(input=>{
    input.addEventListener('input', ()=>{
      const q = input.value.trim().toLowerCase();
      // find the nearest grid (page may have only one)
      const grid = document.querySelector('.grid');
      if(!grid) return;
      const cards = grid.querySelectorAll('.card');
      cards.forEach(card=>{
        const title = (card.querySelector('h3')?.textContent || '').toLowerCase();
        const desc = (card.querySelector('p')?.textContent || '').toLowerCase();
        const combined = title + ' ' + desc + ' ' + (card.dataset.vendor||'');
        if(!q || combined.indexOf(q) !== -1) card.style.display = '';
        else card.style.display = 'none';
      });
    });
  });
});