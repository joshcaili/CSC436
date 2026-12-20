const filterButtons = document.querySelectorAll('.filter-button');
const menuSections = document.querySelectorAll('main section[data-category]');
const filterMessage = document.querySelector('#filter-message');

function filterMenu(button) {
  const filter = button.dataset.filter;
  let count = 0;

  filterButtons.forEach((option) => {
    option.setAttribute('aria-pressed', option === button);
  });

  menuSections.forEach((section) => {
    const shouldShow = filter === 'all' || section.dataset.category === filter;
    section.classList.toggle('hidden-section', !shouldShow);
    if (shouldShow) count += section.querySelectorAll('.menu-card').length;
  });

  const category = filter === 'all' ? 'Full menu' : button.textContent;
  filterMessage.textContent = `${category} · ${count} ${count === 1 ? 'item' : 'items'}`;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => filterMenu(button));
});

filterMenu(document.querySelector('[data-filter="all"]'));

const menuCards = document.querySelectorAll('.menu-card');
const order = document.querySelector('#order');

function updateOrder() {
  let count = 0;
  let subtotal = 0;

  menuCards.forEach((card) => {
    const quantity = Number(card.querySelector('.quantity').textContent);
    const price = card.querySelector('.card-action p').textContent;
    const cents = Math.round(Number(price.slice(1)) * 100);
    count += quantity;
    subtotal += quantity * cents;
  });

  const items = count === 1 ? 'item' : 'items';
  order.textContent = `Sample order · ${count} ${items} · $${(subtotal / 100).toFixed(2)}`;
}

menuCards.forEach((card) => {
  const name = card.querySelector('h3').textContent;
  const add = card.querySelector('.add');
  const remove = card.querySelector('.remove');
  const quantity = card.querySelector('.quantity');

  add.setAttribute('aria-label', `Add ${name}`);
  remove.setAttribute('aria-label', `Remove one ${name}`);

  function changeQuantity(change) {
    const count = Number(quantity.textContent) + change;
    quantity.textContent = count;
    if (count === 0) add.focus();
    remove.disabled = count === 0;
    updateOrder();
  }

  add.addEventListener('click', () => changeQuantity(1));
  remove.addEventListener('click', () => changeQuantity(-1));
});

updateOrder();
