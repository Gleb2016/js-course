const products = [
    { id: 1, name: 'Клавиатура K-120', category: 'keyboards', price: 1250, rating: 4.8, inStock: true, sale: false },
    { id: 2, name: 'Мышь беспроводная', category: 'mice', price: 790, rating: 4.5, inStock: true, sale: true },
    { id: 3, name: 'Коврик для мыши', category: 'accessories', price: 430, rating: 4.2, inStock: false, sale: true },
    { id: 4, name: 'Наушники', category: 'accessories', price: 2490, rating: 4.9, inStock: true, sale: false },
];
const state = {
    filters: { category: '', inStock: true, sale: false, sort: 'price', minPrice: 0, maxPrice: 5000 },
    search: '',
    cart: new Map(),
    form: {},
};
let renderCount = 0;
const filterForm = document.getElementById('filters');
const productList = document.getElementById('products');

function readFilters() {
    const data = new FormData(filterForm);
    state.filters = {
        category: data.get('category'),
        inStock: data.has('inStock'),
        sale: data.has('sale'),
        sort: data.get('sort'),
        minPrice: Number(data.get('minPrice')),
        maxPrice: Number(data.get('maxPrice')),
    };
}

function renderCatalog() {
    renderCount++;
    const visible = products.filter((product) => {
        const f = state.filters;
        return (!f.category || product.category === f.category)
            && (!f.inStock || product.inStock)
            && (!f.sale || product.sale)
            && product.price >= f.minPrice && product.price <= f.maxPrice
            && product.name.toLowerCase().includes(state.search.toLowerCase());
    });
    if (state.filters.sort === 'price') visible.sort((a, b) => a.price - b.price);
    if (state.filters.sort === 'name') visible.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    if (state.filters.sort === 'rating') visible.sort((a, b) => b.rating - a.rating);
    productList.replaceChildren();
    for (const product of visible) {
        const item = document.createElement('li');
        item.dataset.id = product.id;
        item.innerHTML = `${product.name} — ${product.price} ₽ <button data-action="minus">−</button> <b class="qty">${state.cart.get(product.id) ?? 0}</b> <button data-action="plus">+</button>`;
        productList.append(item);
    }
    let count = 0;
    let total = 0;
    for (const [id, qty] of state.cart) {
        count += qty;
        total += qty * products.find((product) => product.id === id).price;
    }
    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-total').textContent = total;
    const cartItems = document.getElementById('cart-items');
    cartItems.replaceChildren();
    for (const [id, qty] of state.cart) {
        const product = products.find((item) => item.id === id);
        const item = document.createElement('li');
        item.textContent = `${product.name}: ${qty} шт. — ${qty * product.price} ₽`;
        cartItems.append(item);
    }
    console.log('render:', renderCount);
}

filterForm.addEventListener('change', () => {
    readFilters();
    renderCatalog();
});
productList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const id = Number(button.closest('li').dataset.id);
    const qty = state.cart.get(id) ?? 0;
    state.cart.set(id, button.dataset.action === 'plus' ? qty + 1 : Math.max(0, qty - 1));
    renderCatalog();
});
renderCatalog();

let searches = 0;
function runSearch(query) {
    searches++;
    state.search = query;
    renderCatalog();
    console.log(`поиск №${searches}: «${query}»`);
}
function debounce(fn, ms) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), ms);
    };
}
const debouncedSearch = debounce(runSearch, 300);
document.getElementById('search').addEventListener('input', (event) => debouncedSearch(event.target.value));

const order = document.getElementById('order');
order.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log('заказ:', Object.fromEntries(new FormData(order)));
});

function messageFor(field) {
    const validity = field.validity;
    if (validity.valueMissing) return field.type === 'checkbox' ? 'Нужно согласие' : 'Заполните поле';
    if (validity.typeMismatch) return 'Введите корректный email';
    if (validity.patternMismatch) return 'Телефон в формате +7 и 10 цифр';
    if (validity.tooShort) return `Введите не меньше ${field.minLength} символов`;
    if (validity.customError) return field.validationMessage;
    return '';
}
function showError(field) {
    const box = order.querySelector(`[data-for="${field.name}"]`);
    if (box) box.textContent = messageFor(field);
    return field.validity.valid;
}
const usedPhones = ['+79001112233'];
const phone = order.elements.phone;
function validatePhone() {
    phone.setCustomValidity(usedPhones.includes(phone.value) ? 'Этот телефон уже используется' : '');
}
order.addEventListener('submit', (event) => {
    event.preventDefault();
    validatePhone();
    const fields = [...order.querySelectorAll('input')].filter((field, index, all) =>
        field.name && all.findIndex((other) => other.name === field.name) === index);
    const results = fields.map(showError);
    console.log('результаты проверки:', results);
    if (results.every(Boolean)) {
        orderFinished = true;
        console.log('заказ отправлен');
    }
});
order.addEventListener('blur', (event) => {
    if (event.target.name) {
        if (event.target.name === 'phone') validatePhone();
        showError(event.target);
    }
}, true);
order.addEventListener('input', (event) => {
    if (event.target.name === 'phone') validatePhone();
    if (event.target.name) showError(event.target);
});

function renderForm() {
    for (const field of order.elements) {
        if (!field.name || !(field.name in state.form)) continue;
        if (field.type === 'checkbox') field.checked = state.form[field.name];
        else if (field.type === 'radio') field.checked = field.value === state.form[field.name];
        else if (field.value !== state.form[field.name]) field.value = state.form[field.name];
    }
}
function saveFormValue(field) {
    if (!field.name) return;
    if (field.type === 'checkbox') state.form[field.name] = field.checked;
    else if (field.type === 'radio') state.form[field.name] = field.value;
    else state.form[field.name] = field.value;
    renderForm();
}
order.addEventListener('input', (event) => {
    saveFormValue(event.target);
    if (event.target.name === 'phone') validatePhone();
    if (event.target.name) showError(event.target);
});
order.addEventListener('change', (event) => saveFormValue(event.target));


const banner = document.getElementById('banner');
function updateBanner() {
    banner.textContent = navigator.onLine ? '' : 'Нет соединения. Корзина сохранится, когда сеть появится.';
    banner.style.cssText = navigator.onLine ? '' : 'background:#fdecea;color:#c5221f;padding:8px';
    console.log(navigator.onLine ? 'online' : 'offline');
}
addEventListener('online', updateBanner);
addEventListener('offline', updateBanner);
updateBanner();

document.documentElement.lang = navigator.language;
document.getElementById('locale').textContent = `Язык браузера: ${navigator.language}`;

let orderFinished = false;
window.addEventListener('beforeunload', (event) => {
    if (Object.keys(state.form).length > 0 && !orderFinished) {
        event.preventDefault();
        event.returnValue = '';
    }
});

