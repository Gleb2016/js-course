const search = document.getElementById('search');
search.addEventListener('keydown', (event) => {
    console.log(`keydown key="${event.key}" code="${event.code}" shift=${event.shiftKey}`);
});
search.addEventListener('input', () => console.log('input, значение:', search.value));

document.addEventListener('keydown', (event) => {
    if (event.key === '/' && document.activeElement !== search) {
        event.preventDefault();          // иначе «/» напечатается в поле
        search.focus();
        console.log('фокус в поиске');
    }
    if (event.key === 'Escape' && document.activeElement === search) {
        search.value = '';
        search.blur();
        console.log('поиск очищен');
    }
});

const items = [...document.querySelectorAll('.product')];
let active = -1;
document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key === 'Enter') console.log('Ctrl+Enter: оформить заказ');
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        items[active]?.classList.remove('active');
        active = (active + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
        items[active].classList.add('active');
        console.log('выбран товар', items[active].dataset.id);
    }
});
