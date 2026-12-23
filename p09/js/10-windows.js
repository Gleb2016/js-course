let receipt = null;

document.getElementById('open').addEventListener('click', () => {
    receipt = window.open('', 'receipt', 'width=320,height=240,left=100,top=100');
    if (!receipt) {
        console.log('окно заблокировано браузером');
        return;
    }
    receipt.document.write('<h3>Чек</h3><p>Клавиатура: 1250 ₽</p>');
    console.log('окно открыто, opener совпадает:', receipt.opener === window);
});

document.getElementById('close').addEventListener('click', () => {
    if (receipt && !receipt.closed) receipt.close();
    setTimeout(() => console.log('окно закрыто:', receipt.closed), 100);
});
