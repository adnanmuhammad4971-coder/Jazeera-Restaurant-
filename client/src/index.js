document.addEventListener('DOMContentLoaded', () => {
  const menuList = document.getElementById('menu-list');
  const menuForm = document.getElementById('menu-form');
  const itemName = document.getElementById('item-name');
  const itemPrice = document.getElementById('item-price');

  const fetchMenu = async () => {
    const response = await fetch('http://localhost:5000/menu');
    const items = await response.json();
    menuList.innerHTML = '';
    items.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - $${item.price} - ${item.inStock ? 'In Stock' : 'Out of Stock'}`;
      menuList.appendChild(li);
    });
  };

  menuForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/menu', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: itemName.value, price: Number(itemPrice.value), inStock: true })
    });
    itemName.value = '';
    itemPrice.value = '';
    fetchMenu();
  });

  fetchMenu();
});