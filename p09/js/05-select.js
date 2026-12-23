const category = document.getElementById('category');
console.log('вариантов:', category.options.length, 'выбран индекс:', category.selectedIndex);

category.addEventListener('change', () => {
    const option = category.options[category.selectedIndex];
    console.log('value:', category.value, '| текст:', option.text);
});

const colors = document.getElementById('colors');
colors.addEventListener('change', () => {
    const chosen = [...colors.selectedOptions].map((o) => o.value);
    console.log('выбраны цвета:', chosen);
});

const headphones = new Option('Наушники', 'headphones');
category.add(headphones);
category.value = 'headphones';
console.log('теперь вариантов:', category.options.length, 'выбран:', category.value);
