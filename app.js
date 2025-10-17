// app.js

const products = [
  { id: 1, name: 'Classic White Sneakers', price: 2499, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLfrH_iobTp_Yf5SNasWdFhyo4KpwVZ6iL5Q&s' },
  { id: 2, name: 'Slim Fit Jeans', price: 1999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx3AAJsUom-QcwPhwM1lNDK4IWRBrlsNUWxA&s' },
  { id: 3, name: 'Leather Wallet', price: 899, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWZWvJpZ7BWelthOTMQNUplFe463YUH8LtVw&s' },
  { id: 4, name: 'Noise Cancelling Headphones', price: 5799, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaf-bKw8HIsHzRUAa5nWUaJ78TjfqYGPFdrw&s' },
  { id: 5, name: 'Sport Watch', price: 3299, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1aNsuPcXA3SuYVqv3APshP-m_0VMaKB-0hA&s' },
  { id: 6, name: 'Sunglasses', price: 1199, img: 'https://m.media-amazon.com/images/I/41Dr9I4x1EL._UY1100_.jpg' },
  { id: 7, name: 'T-Shirt', price: 599, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAlXyarDHZ6rSnGfoWLv9GwPJw8dh2w0eRHw&s' },
  { id: 8, name: 'Smartphones', price: 40999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbF52dxLZYbVz7kEGyTs-ssZ42XwzUuwGoGA&s' },
  { id: 9, name: 'Ear-Rings', price: 499, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9w4SEKKI_arX7lse2Cy2ec_bdGlx09pzaOA&s' },
  { id: 10, name: 'Mirrors', price: 1999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuEFODmf992snkgWehyHaZfp4Oy3Cx4SIDxA&s' }
];

// DOM elements
const grid = document.getElementById('grid');
const cartContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalDisplay = document.getElementById('total');

// Cart array
let cart = [];

// Render products
function renderProducts() {
  grid.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <h3>${p.name}</h3>
      <p class="price">₹${p.price.toLocaleString('en-IN')}</p>
      <button class="btn add-to-cart" data-id="${p.id}">Add to Cart</button>
    </div>
  `).join('');
}

// Add item to cart
function addToCart(id) {
  const item = products.find(p => p.id === id);
  if (!item) return;

  cart.push(item);
  updateCart();
}

// Remove item from cart
function removeFromCart(index) {
  cart.splice(index, 1); // remove by index
  updateCart();
}

// Update cart display
function updateCart() {
  if (cart.length === 0) {
    cartContainer.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    cartContainer.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <span>${item.name} — ₹${item.price.toLocaleString('en-IN')}</span>
        <button class="remove-btn" data-index="${index}">Remove</button>
      </div>
    `).join('');
  }

  // Update total items and total price
  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalDisplay.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Event delegation
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-to-cart')) {
    const id = parseInt(e.target.dataset.id);
    addToCart(id);
  }
  if (e.target.classList.contains('remove-btn')) {
    const index = parseInt(e.target.dataset.index);
    removeFromCart(index);
  }
});

// Initial render
renderProducts();
updateCart();
