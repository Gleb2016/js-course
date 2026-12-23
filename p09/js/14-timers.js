console.log('1. начало');
setTimeout(() => console.log('4. таймер 100 мс'), 100);
setTimeout(() => console.log('3. таймер 0 мс'), 0);
console.log('2. конец скрипта');

let ticks = 0;
const id = setInterval(() => {
    ticks++;
    console.log('тик', ticks);
    if (ticks === 3) {
        clearInterval(id);
        console.log('интервал остановлен, id =', typeof id);
    }
}, 50);

const cancelled = setTimeout(() => console.log('этого не будет'), 80);
clearTimeout(cancelled);

let searches = 0;
function runSearch(query) {
    searches++;
    console.log(`поиск №${searches}: «${query}»`);
}

const search = document.getElementById('search');
function debounce(fn, ms) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), ms);
    };
}

const debouncedSearch = debounce(runSearch, 300);
search.addEventListener('input', () => debouncedSearch(search.value));
