var shopName = 'Мини-магазин';
let city = 'Казань';
function hello() { return 'привет'; }

console.log(window.shopName, window.city, typeof window.hello);
console.log(window.document === document, window.console === console);
console.log(window === globalThis, window.window === window);

console.log('окно:', innerWidth, 'x', innerHeight);
console.log('экран:', screen.width, 'x', screen.height);
console.log('прокрутка:', scrollY);
addEventListener('resize', () => console.log('новый размер:', innerWidth, 'x', innerHeight));
