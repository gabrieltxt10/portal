const games = [
    { title: "Elden Ring", category: "rpg", price: 299.90, img: "imagens/elder_ring.jpg" },
    { title: "FIFA 22", category: "esporte", price: 249.90, img: "imagens/fifa22.jpg" },
    { title: "Zelda: Tears of the Kingdom", category: "aventura", price: 349.90, img: "imagens/zelda.jpg" },
    { title: "Call of Duty MW3", category: "RPG", price: 219.90, img: "imagens/call_of_duty.jpg" },
    { title: "The Witcher IV", category: "RPG", price: 149.90, img: "imagens/the_witcher.jpg" },
    { title: "GTA  V", category: "acao", price: 300.00, img: "imagens/gta_v.png" },
    { title: "Minecraft", category: "aventura", price: 100.00, img: "imagens/minecraft.png" }
];

const grid = document.getElementById('gamesGrid');
const categoryButtons = document.querySelectorAll('#categoryButtons button');
const ordenar = document.getElementById('ordenar');
const searchBox = document.getElementById('searchBox');
const cartCount = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');

let cart = [];
let currentCategory = 'todas';

function renderGames(list) {
    grid.innerHTML = list.map(g => `
    <div class="game-card">
      <img src="${g.img}" alt="Capa do jogo ${g.title}">
      <div class="card-body">
        <h5 class="card-title">${g.title}</h5>
        <p class="price">R$ ${g.price.toFixed(2)}</p>
        <button class="btn btn-primary w-100 add-cart" data-title="${g.title}">Adicionar ao Carrinho</button>
      </div>
    </div>
  `).join('');

    document.querySelectorAll('.add-cart').forEach(btn => {
        btn.addEventListener('click', e => {
            const gameTitle = e.target.dataset.title;
            addToCart(gameTitle);
        });
    });
}

function addToCart(title) {
    const game = games.find(g => g.title === title);
    const item = cart.find(i => i.title === title);
    if (item) {
        item.qty++;
    } else {
        cart.push({ ...game, qty: 1 });
    }
    updateCart();
}

function removeFromCart(title) {
    cart = cart.filter(i => i.title !== title);
    updateCart();
}

function changeQty(title, delta) {
    const item = cart.find(i => i.title === title);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(title);
    updateCart();
}

function updateCart() {
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    cartCount.textContent = totalItems;

    // Atualiza lista no modal
    cartItemsContainer.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="d-flex align-items-center">
        <img src="${i.img}" alt="${i.title}">
        <div>
          <strong>${i.title}</strong><br>
          R$ ${i.price.toFixed(2)} x ${i.qty}
        </div>
      </div>
      <div class="cart-actions">
        <button class="btn btn-sm btn-outline-secondary" onclick="changeQty('${i.title}', -1)">-</button>
        <button class="btn btn-sm btn-outline-secondary" onclick="changeQty('${i.title}', 1)">+</button>
        <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart('${i.title}')">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    </div>
  `).join('');

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    cartTotalEl.textContent = total.toFixed(2);
}

function filterAndRender() {
    let filtered = games.filter(g =>
        (currentCategory === 'todas' || g.category === currentCategory) &&
        g.title.toLowerCase().includes(searchBox.value.toLowerCase())
    );
    if (ordenar.value === 'preco') filtered.sort((a, b) => a.price - b.price);
    if (ordenar.value === 'nome') filtered.sort((a, b) => a.title.localeCompare(b.title));
    renderGames(filtered);
}

// Eventos de filtro
categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('#categoryButtons .active').classList.remove('active');
        btn.classList.add('active');
        currentCategory = btn.dataset.cat;
        filterAndRender();
    });
});
ordenar.addEventListener('change', filterAndRender);
searchBox.addEventListener('input', filterAndRender);

// Inicial
renderGames(games);