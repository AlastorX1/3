// cart.js - local cart and buy/download JSON for static site
(function(){
  function getCart(){ return JSON.parse(localStorage.getItem('static_cart')||'[]'); }
  function saveCart(c){ localStorage.setItem('static_cart', JSON.stringify(c)); }
  function addItem(item){ const c = getCart(); const existing = c.find(i=>i.id===item.id); if(existing) existing.qty += item.qty; else c.push(item); saveCart(c); }

  // product page hooks
  const addBtn = document.getElementById('add-cart');
  const buyBtn = document.getElementById('buy-now');
  const qtyInput = document.getElementById('qty');
  const mainImg = document.getElementById('main-img');
  const gallery = document.getElementById('gallery');

  if(gallery){
    gallery.addEventListener('click', e=>{
      const img = e.target.closest('img'); if(!img) return;
      document.querySelectorAll('.gallery img').forEach(i=>i.classList.remove('selected'));
      img.classList.add('selected');
      mainImg.src = img.dataset.full;
    });
  }

  if(addBtn){
    addBtn.addEventListener('click', ()=>{
      const qty = parseInt(qtyInput.value||1,10);
      addItem({ id: 'p8', name: 'Produit 8', price: 8.75, qty: qty });
      alert('Ajouté au panier');
    });
  }

  if(buyBtn){
    buyBtn.addEventListener('click', ()=>{
      const qty = parseInt(qtyInput.value||1,10);
      const order = { id: 'order-' + Date.now(), items: [{ id:'p8', qty, price:8.75 }], buyer:{ name:'', email:'' }, createdAt: new Date().toISOString() };
      const blob = new Blob([JSON.stringify(order,null,2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = order.id + '.json'; document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(a.href);
    });
  }

  // share buttons
  const wa = document.getElementById('share-wa');
  const fb = document.getElementById('share-fb');
  if(wa){ wa.href = 'https://wa.me/?text=' + encodeURIComponent(location.href + ' - Produit 8 (€8.75)'); }
  if(fb){ fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(location.href); }
})();
