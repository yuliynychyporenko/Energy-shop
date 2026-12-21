// Лічильники «+» та «-» у карточках товарів і в кошику
window.addEventListener('click', function (event) {
    const action = event.target.dataset.action;

    // реагуємо тільки на кнопки лічильника
    if (action !== 'plus' && action !== 'minus') return;

    const counterWrapper = event.target.closest('.counter-wrapper');
    const counter = counterWrapper.querySelector('[data-counter]');
    const cartItem = event.target.closest('.cart-item');

    if (action === 'plus') {
        counter.innerText = parseInt(counter.innerText) + 1;
    } else if (parseInt(counter.innerText) > 1) {
        counter.innerText = parseInt(counter.innerText) - 1;
    } else if (cartItem) {
        // у кошику при значенні 1 кнопка «-» видаляє товар
        cartItem.remove();
        toggleCartStatus();
    }

    if (cartItem) calcCartPrice();
});
