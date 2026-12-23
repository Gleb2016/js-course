const reg = document.getElementById('reg');
const { name, email, phone, age } = reg.elements;
name.value = 'А';
email.value = 'anna.mail.ru';
phone.value = '89001234567';
age.value = '7';

console.log('форма валидна?', reg.checkValidity());
for (const field of [name, email, phone, age]) {
    console.log(field.name, field.validity.valid, '|', field.validationMessage);
}

const flags = [];
for (const key in phone.validity) {
    if (phone.validity[key]) flags.push(key);
}
console.log('phone:', flags);
console.log('age:', age.validity.rangeUnderflow, 'email:', email.validity.typeMismatch);

reg.addEventListener('submit', (e) => {
    e.preventDefault();
    reg.classList.add('was-validated');
    console.log('отправка отменена');
});
reg.addEventListener('invalid', (e) => {
    console.log('invalid:', e.target.name);
    reg.classList.add('was-validated');
}, true);
