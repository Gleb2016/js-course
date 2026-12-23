console.log('href:', location.href);
console.log('protocol:', location.protocol, '| host:', location.host);
console.log('pathname:', location.pathname);
console.log('search:', location.search, '| hash:', location.hash);

const params = new URLSearchParams(location.search);
console.log('категория:', params.get('category'), '| сортировка:', params.get('sort'));
console.log('нет такого:', params.get('page'));
params.set('page', '2');
console.log('новая строка параметров:', params.toString());

addEventListener('hashchange', () => console.log('hashchange, новый hash:', location.hash));
setTimeout(() => { location.hash = 'specs'; }, 50);
