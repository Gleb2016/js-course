const form = document.forms.order;
console.log(document.forms.length, form === document.getElementById('order'));
console.log('элементов в форме:', form.elements.length);

for (const el of form.elements) {
    console.log(el.tagName, el.name || '(без имени)', el.type);
}
console.log(form.elements.customer.form === form);

form.addEventListener('submit', (event) => {
    event.preventDefault();             // не уходить со страницы
    const data = new FormData(form);
    for (const [name, value] of data) {
        console.log(name, '=', value);
    }
    console.log(Object.fromEntries(data));
});
