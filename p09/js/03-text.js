const search = document.getElementById('search');
search.addEventListener('input', () => console.log('input:', search.value));
search.addEventListener('change', () => console.log('change:', search.value));
search.addEventListener('focus', () => console.log('focus'));
search.addEventListener('blur', () => console.log('blur'));

const qty = document.getElementById('qty');
qty.addEventListener('input', () => {
    console.log('value:', qty.value, typeof qty.value);
    console.log('valueAsNumber:', qty.valueAsNumber, typeof qty.valueAsNumber);
});

const review = document.getElementById('review');
const counter = document.getElementById('counter');
review.addEventListener('input', () => {
    counter.textContent = `${review.value.length} / ${review.maxLength}`;
});
