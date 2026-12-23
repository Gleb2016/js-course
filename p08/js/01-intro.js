const buy = document.getElementById('buy');

buy.addEventListener('click', () => {
    console.log('клик по кнопке «Купить»');
});

console.log('скрипт закончился');

// способ 2: свойство on<событие>
buy.onclick = () => console.log('onclick 1');
buy.onclick = () => console.log('onclick 2');   // перезапишет первый

// способ 3 (устаревший): атрибут в HTML <button onclick="…">
buy.setAttribute('onclick', "console.log('атрибут onclick')");
