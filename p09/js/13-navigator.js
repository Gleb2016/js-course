console.log('userAgent:', navigator.userAgent);
console.log('язык:', navigator.language, '| все языки:', navigator.languages);
console.log('онлайн:', navigator.onLine, '| cookie разрешены:', navigator.cookieEnabled);
console.log('ядер процессора:', navigator.hardwareConcurrency);

const banner = document.getElementById('banner');
function updateBanner() {
    banner.textContent = navigator.onLine ? '' : 'Нет соединения. Корзина сохранится, когда сеть появится.';
    banner.style.cssText = navigator.onLine ? '' : 'background:#fdecea;color:#c5221f;padding:8px';
    console.log(navigator.onLine ? 'online' : 'offline');
}
addEventListener('online', updateBanner);
addEventListener('offline', updateBanner);
