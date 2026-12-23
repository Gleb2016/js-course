const app = document.getElementById('app');

const routes = {
    '/catalog': () => '<h2>Каталог</h2><p>Клавиатура, мышь, наушники</p>',
    '/cart': () => '<h2>Корзина</h2><p>В корзине 2 товара</p>',
    '/checkout': () => '<h2>Оформление заказа</h2><p>Заполните форму</p>',
};

function render(path) {
    const view = routes[path] || (() => '<h2>Страница не найдена</h2>');
    app.innerHTML = view();
    for (const a of document.querySelectorAll('[data-link]')) {
        a.style.fontWeight = a.getAttribute('href') === path ? 'bold' : 'normal';
    }
    console.log('экран:', path, '| записей в истории:', history.length);
}

function navigate(path) {
    history.pushState({}, '', path);
    render(path);
}

document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-link]');
    if (!link) return;
    e.preventDefault();
    navigate(link.getAttribute('href'));
});

window.addEventListener('popstate', () => {
    console.log('popstate');
    render(location.pathname);
});

const start = routes[location.pathname] ? location.pathname : '/catalog';
history.replaceState({}, '', start);
render(start);
