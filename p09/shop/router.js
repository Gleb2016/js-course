const routes = {
    '/catalog': 'catalog',
    '/cart': 'cart',
    '/checkout': 'checkout',
};

function render(path) {
    const screen = routes[path] || 'catalog';
    for (const section of document.querySelectorAll('[data-screen]')) {
        section.hidden = section.dataset.screen !== screen;
    }
    for (const link of document.querySelectorAll('[data-link]')) {
        link.style.fontWeight = link.getAttribute('href') === path ? 'bold' : 'normal';
    }
    console.log('экран:', path, '| записей в истории:', history.length);
}

function navigate(path) {
    history.pushState({}, '', path);
    render(path);
}

document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-link]');
    if (!link) return;
    event.preventDefault();
    navigate(link.getAttribute('href'));
});

window.addEventListener('popstate', () => {
    console.log('popstate');
    render(location.pathname);
});

const start = routes[location.pathname] ? location.pathname : '/catalog';
history.replaceState({}, '', start);
render(start);
