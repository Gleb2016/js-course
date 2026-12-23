const checkout = document.getElementById('checkout');

function messageFor(field) {
    const v = field.validity;
    if (v.valueMissing) return field.type === 'checkbox' ? 'Нужно согласие' : 'Заполните поле';
    if (v.typeMismatch) return 'Введите email в формате name@example.ru';
    if (v.patternMismatch) return 'Телефон в формате +7 и 10 цифр';
    if (v.customError) return field.validationMessage;
    return '';
}

function showError(field) {
    const box = checkout.querySelector(`[data-for="${field.name}"]`);
    box.textContent = messageFor(field);
    return field.validity.valid;
}

checkout.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = [...checkout.elements].filter((el) => el.name);
    const results = fields.map(showError);
    console.log('результаты проверки:', results);
    if (results.every(Boolean)) console.log('заказ отправлен');
});

checkout.addEventListener('blur', (e) => {
    if (e.target.name) showError(e.target);
}, true);

const usedPhones = ['+79001112233'];
const phone = checkout.elements.phone;
phone.addEventListener('input', () => {
    phone.setCustomValidity(usedPhones.includes(phone.value) ? 'Этот телефон уже используется' : '');
});
