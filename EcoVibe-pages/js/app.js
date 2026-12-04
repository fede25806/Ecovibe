const CART_KEY = 'ecovibeCart';
const USER_KEY = 'ecovibeUser';
const ORDERS_KEY = 'ecovibeOrders';

const PRODUCTS = [
  {
    id: 'ecobottle',
    name: 'EcoBottle Solar',
    category: 'benessere',
    categoryLabel: 'Benessere e ricarica solare',
    price: 24.90,
    visual: 'wellness',
    summary: "Borraccia con pannello solare sul tappo e display centrale che mostra i ml e la percentuale d'acqua residua.",
    description: 'Borraccia dal design minimal con pannello solare sul tappo e un piccolo display centrale: il display mostra la quantità d’acqua residua in millilitri e la percentuale ancora disponibile.',
    gallery: ['images/ecobottle-studio.jpg']
  },
  {
    id: 'greentote',
    name: 'Green Tote Solar',
    category: 'viaggio',
    categoryLabel: 'Viaggio e ricarica solare',
    price: 29.90,
    visual: 'travel',
    summary: 'Tote bag con pannello solare esterno e cavo USB per ricaricare piccoli dispositivi durante gli spostamenti.',
    description: 'Tote bag con pannello solare esterno separato e cavo USB collegato al pannello: esponila alla luce e ricarica piccoli dispositivi mentre sei in viaggio.',
    gallery: ['images/borsa-solar-reale.jpg', 'images/borsa-solar-reale-2.jpg', 'images/borsa-solar-reale-3.jpg']
  },
  {
    id: 'rechargepower',
    name: 'Evergreen Mag Solar',
    category: 'tecnologia',
    categoryLabel: 'Tecnologia sostenibile',
    price: 49.90,
    visual: 'home',
    summary: 'Power bank magnetico MagSafe con pannello solare posteriore per ricaricarsi alla luce del sole.',
    description: 'Power bank magnetico compatibile con MagSafe, con pannello solare sul retro per ricaricare autonomamente la batteria alla luce del sole e offrire energia di emergenza ai dispositivi compatibili.',
    gallery: ['images/powerbank-solar-1.gif', 'images/powerbank-solar-2.png', 'images/powerbank-solar-3.png']
  },
  {
    id: 'plantpencil',
    name: 'Plant Pencil Solar',
    category: 'ufficio',
    categoryLabel: 'Ufficio e ricarica solare',
    price: 4.90,
    visual: 'office',
    summary: "Matita con semi da piantare nella parte finale e mini display solare che mostra l'orario.",
    description: 'Matita in legno con semi nella parte finale e un mini display che indica l’orario, alimentato da un piccolo pannello solare. Quando diventa troppo corta, piantala: dai semi nascerà una nuova pianta.',
    gallery: ['images/matita-reale-1.jpg']
  },
  {
    id: 'solarglow',
    name: 'Solar Glow',
    category: 'casa',
    categoryLabel: 'Casa e energia solare',
    price: 34.90,
    visual: 'home',
    summary: 'Lampada solare con pannello fotovoltaico visibile, ricaricabile durante il giorno.',
    description: 'Lampada solare con pannello fotovoltaico visibile: durante il giorno accumula energia e di sera offre luce calda senza collegamento continuo alla rete.',
    gallery: ['images/solarglow-reale-1.jpg', 'images/solarglow-reale-2.jpg', 'images/solarglow-reale-3.jpg']
  },
  {
    id: 'recycledpack',
    name: 'Recycled Pack Solar',
    category: 'viaggio',
    categoryLabel: 'Viaggio e ricarica solare',
    price: 59.90,
    visual: 'travel',
    summary: 'Zaino con pannello solare frontale, porta USB e batteria interna per ricaricare piccoli dispositivi in viaggio.',
    description: 'Zaino solare con pannello fotovoltaico frontale, porta USB e batteria interna: raccoglie energia durante il giorno per ricaricare piccoli dispositivi mentre viaggi.',
    gallery: ['images/zaino-solar-reale-1.webp', 'images/zaino-solar-reale-2.jpg', 'images/zaino-solar-reale-3.jpg']
  }
];

function findProduct(id) {
  return PRODUCTS.find(product => product.id === id);
}

function formatPrice(value) {
  return `€ ${value.toFixed(2).replace('.', ',')}`;
}

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch (error) {
    return fallback;
  }
}

function getCart() {
  return readStorage(CART_KEY, []);
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function getUser() {
  return readStorage(USER_KEY, null);
}

function setUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(USER_KEY);
}

function getOrders() {
  return readStorage(ORDERS_KEY, []);
}

function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function showMessage(element, text, type = 'success') {
  element.textContent = text;
  element.classList.toggle('is-error', type === 'error');
  element.classList.toggle('is-success', type === 'success');
}

function showToast(text, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('role', 'status');
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  const toast = document.createElement('p');
  toast.className = `toast toast-${type}`;
  toast.textContent = text;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-leave');
    toast.addEventListener('animationend', () => toast.remove());
  }, 2400);
}

function addToCart(product, quantity = 1) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === product.id);
  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.gallery[0],
      quantity
    });
  }
  saveCart(cart);
  console.log('Prodotto aggiunto al carrello:', { id: product.id, name: product.name, quantity });
}

function changeQuantity(id, amount) {
  const cart = getCart()
    .map(item => (item.id === id ? { ...item, quantity: item.quantity + amount } : item))
    .filter(item => item.quantity > 0);
  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  saveCart(getCart().filter(item => item.id !== id));
  renderCart();
}

function createCartItem(item) {
  const article = document.createElement('article');
  article.className = 'cart-item';

  const image = document.createElement('img');
  image.src = item.image;
  image.alt = item.name;

  const info = document.createElement('div');
  info.className = 'cart-item-info';

  const title = document.createElement('h2');
  title.textContent = item.name;

  const price = document.createElement('p');
  price.textContent = `${formatPrice(item.price)} · Subtotale ${formatPrice(item.price * item.quantity)}`;

  const controls = document.createElement('div');
  controls.className = 'cart-controls';
  controls.innerHTML = `
    <button type="button" data-action="minus" data-id="${item.id}" aria-label="Diminuisci quantità di ${item.name}">−</button>
    <span aria-label="Quantità">${item.quantity}</span>
    <button type="button" data-action="plus" data-id="${item.id}" aria-label="Aumenta quantità di ${item.name}">+</button>
    <button type="button" data-action="remove" data-id="${item.id}" aria-label="Rimuovi ${item.name} dal carrello">Rimuovi</button>
  `;

  info.append(title, price, controls);
  article.append(image, info);
  return article;
}

function handleCartClick(event) {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.id === 'checkout') {
    handleCheckout();
    return;
  }

  const { action, id } = button.dataset;
  if (action === 'minus') changeQuantity(id, -1);
  if (action === 'plus') changeQuantity(id, 1);
  if (action === 'remove') {
    removeFromCart(id);
    showToast('Prodotto rimosso dal carrello.');
  }
}

function handleCheckout() {
  const message = document.querySelector('#checkout-message');
  const user = getUser();

  if (!user) {
    message.innerHTML = '';
    showMessage(message, 'Devi accedere per completare l’ordine. ', 'error');
    const loginLink = document.createElement('a');
    loginLink.href = 'login.html';
    loginLink.className = 'text-link';
    loginLink.textContent = 'Vai al login';
    message.appendChild(loginLink);
    return;
  }

  const cart = getCart();
  const order = {
    id: `EV-${Date.now()}`,
    date: new Date().toLocaleDateString('it-IT'),
    customer: user.email,
    items: cart.map(({ id, name, quantity, price }) => ({ id, name, quantity, price })),
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  };

  console.log('Ordine inviato:', order);
  saveOrder(order);
  saveCart([]);
  showMessage(message, 'Ordine simulato completato. Grazie per aver scelto EcoVibe!');
  document.querySelector('#checkout').disabled = true;
  setTimeout(renderCart, 1600);
}

function renderCart() {
  const target = document.querySelector('#cart-content');
  if (!target) return;

  if (!target.dataset.listenerAttached) {
    target.addEventListener('click', handleCartClick);
    target.dataset.listenerAttached = 'true';
  }

  const cart = getCart();
  target.innerHTML = '';

  if (!cart.length) {
    target.innerHTML = `
      <section class="empty-state fade-in">
        <h2>Il carrello è vuoto</h2>
        <p>Aggiungi un prodotto per iniziare.</p>
        <a class="button" href="prodotti.html">Vai al catalogo</a>
      </section>
    `;
    return;
  }

  const list = document.createElement('section');
  list.className = 'cart-list';
  list.setAttribute('aria-label', 'Prodotti nel carrello');
  cart.forEach(item => list.appendChild(createCartItem(item)));

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const summary = document.createElement('section');
  summary.className = 'cart-summary';
  summary.innerHTML = `
    <div>
      <h2>Totale: ${formatPrice(total)}</h2>
      <p class="cart-summary-note">${getCartCount()} articoli nel carrello</p>
    </div>
    <button class="button" id="checkout" type="button">Concludi ordine</button>
    <p id="checkout-message" role="status" aria-live="polite"></p>
  `;

  target.append(list, summary);
}

function updateCartBadge() {
  const cartLink = document.querySelector('.main-nav a[href="carrello.html"]');
  if (!cartLink) return;

  let badge = cartLink.querySelector('.cart-badge');
  const count = getCartCount();

  if (!count) {
    if (badge) badge.remove();
    cartLink.setAttribute('aria-label', 'Carrello vuoto');
    return;
  }

  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'cart-badge';
    cartLink.appendChild(badge);
  }
  badge.textContent = count;
  badge.classList.remove('pop');
  void badge.offsetWidth;
  badge.classList.add('pop');
  cartLink.setAttribute('aria-label', `Carrello, ${count} articoli`);
}

function updateAuthNav() {
  const authLink = document.querySelector('.nav-auth');
  const profileLink = document.querySelector('.main-nav a[href="profilo.html"]');
  const user = getUser();
  if (!authLink) return;

  if (user) {
    authLink.textContent = 'Esci';
    authLink.href = '#';
    authLink.classList.remove('active');
    authLink.addEventListener('click', event => {
      event.preventDefault();
      logout();
      showToast('Logout effettuato.');
      setTimeout(() => location.reload(), 700);
    });
    if (profileLink) profileLink.textContent = `Ciao, ${user.name.split(' ')[0]}`;
  } else {
    authLink.textContent = 'Accedi';
    authLink.href = 'login.html';
  }
}

updateAuthNav();
updateCartBadge();
