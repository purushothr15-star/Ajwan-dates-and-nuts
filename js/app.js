fetch('data/products.json')
  .then(response => response.json())
  .then(products => {
    const list = document.querySelector('#products');
    products.forEach(p => {
      const file = p.name.toLowerCase().replaceAll(' ', '-');
      list.innerHTML += `
  <div class="card">
    <img src="images/${file}.jpg" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>${p.category}</p>
    <p><strong>₹${p.price} per kg</strong></p>
  </div>`;
    });
  });