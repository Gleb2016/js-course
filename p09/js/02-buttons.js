const calc = document.getElementById('calc');

calc.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('submit, кнопка:', e.submitter.id);
});
calc.addEventListener('reset', () => console.log('reset: значения сброшены'));
document.getElementById('count').addEventListener('click', () => {
    console.log('click по кнопке type=button, отправки нет');
});

const save = document.getElementById('save');
save.disabled = true;
console.log('кнопка заблокирована:', save.disabled);
setTimeout(() => {
    save.disabled = false;
    console.log('кнопка снова доступна');
}, 300);
