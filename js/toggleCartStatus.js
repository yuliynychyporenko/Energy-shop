// Показує «Кошик порожній» або форму замовлення
function toggleCartStatus() {
    const cartWrapper = document.querySelector('.cart-wrapper');
    const cartEmptyBadge = document.querySelector('[data-cart-empty]');
    const orderForm = document.querySelector('[data-order-form]');
    const hasItems = cartWrapper.children.length > 0;

    cartEmptyBadge.classList.toggle('none', hasItems);
    orderForm.classList.toggle('none', !hasItems);
}
