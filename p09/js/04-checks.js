const f = document.getElementById('filters');
console.log('inStock.checked:', f.elements.inStock.checked);
console.log('sale.checked:', f.elements.sale.checked);
console.log('inStock.value:', f.elements.inStock.value);
console.log('sort:', f.elements.sort.constructor.name, f.elements.sort.length);
console.log('выбрана сортировка:', f.elements.sort.value);

f.addEventListener('change', (e) => {
    const state = {
        inStock: f.elements.inStock.checked,
        sale: f.elements.sale.checked,
        sort: f.elements.sort.value,
    };
    console.log('изменилось', e.target.name, '->', state);
});
