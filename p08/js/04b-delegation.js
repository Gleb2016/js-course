const cart = new Map();
const list = document.getElementById('list');

list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;                       // клик мимо кнопок
    const li = button.closest('li');
    const id = Number(li.dataset.id);
    const qty = cart.get(id) ?? 0;

    if (button.dataset.action === 'plus') cart.set(id, qty + 1);
    if (button.dataset.action === 'minus' && qty > 0) cart.set(id, qty - 1);
    if (button.dataset.action === 'remove') { cart.delete(id); li.remove(); }

    if (li.isConnected) li.querySelector('.qty').textContent = cart.get(id) ?? 0;
    console.log(button.dataset.action, id, cart);
});
