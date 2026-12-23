class Cart extends EventTarget {
    #items = new Map();

    add(id, price) {
        const line = this.#items.get(id) ?? { qty: 0, price };
        this.#items.set(id, { ...line, qty: line.qty + 1 });
        this.#changed();
    }

    remove(id) {
        this.#items.delete(id);
        this.#changed();
    }

    #changed() {
        let count = 0, total = 0;
        for (const { qty, price } of this.#items.values()) { count += qty; total += qty * price; }
        this.dispatchEvent(new CustomEvent('cart:changed', { detail: { count, total } }));
    }
}

const cart = new Cart();

// получатель 1: счётчик в шапке
cart.addEventListener('cart:changed', (event) => {
    document.getElementById('count').textContent = event.detail.count;
});
// получатель 2: заголовок вкладки
cart.addEventListener('cart:changed', (event) => {
    document.title = `(${event.detail.count}) Kreativa Shop`;
});
// получатель 3: журнал
cart.addEventListener('cart:changed', (event) => console.log('cart:changed', event.detail));

const prices = { 1: 1250, 2: 790, 3: 430 };
document.getElementById('list').addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const id = Number(button.closest('li').dataset.id);
    if (button.dataset.action === 'plus') cart.add(id, prices[id]);
    if (button.dataset.action === 'remove') cart.remove(id);
});

const modal = document.getElementById('modal');
let modalController = null;
let escHandlers = 0;

function openModal() {
    modal.classList.remove('hidden');
    modalController = new AbortController();
    const { signal } = modalController;
    document.addEventListener('keydown', (event) => {
        escHandlers++;
        if (event.key === 'Escape') closeModal();
    }, { signal });
    document.getElementById('close').addEventListener('click', closeModal, { signal });
}

function closeModal() {
    modal.classList.add('hidden');
    modalController.abort();
}

document.getElementById('open').addEventListener('click', openModal);
