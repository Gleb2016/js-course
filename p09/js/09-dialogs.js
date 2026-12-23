document.getElementById('remove').addEventListener('click', () => {
    console.log('до alert');
    alert('Товар будет удалён из корзины');
    console.log('после alert');
    const ok = confirm('Удалить «Клавиатура»?');
    console.log('confirm вернул:', ok);
    const reason = prompt('Почему удаляете?', 'передумал');
    console.log('prompt вернул:', reason);
});

console.log('нашлось «мышь»:', window.find('мышь'));
console.log('выделено:', String(getSelection()));
console.log('нашлось «монитор»:', window.find('монитор'));
