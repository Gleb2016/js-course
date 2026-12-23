const list = document.getElementById('list');

document.addEventListener('product:selected', (event) => {
    console.log('document получил:', event.type, event.detail);
});

list.addEventListener('click', (event) => {
    const li = event.target.closest('li');
    if (!li) return;
    li.dispatchEvent(new CustomEvent('product:selected', {
        bubbles: true,
        detail: { id: Number(li.dataset.id), name: li.firstChild.textContent.trim() },
    }));
});
