// Оформлення замовлення (демонстрація без сервера)
document.querySelector('[data-order-form]').addEventListener('submit', function (event) {
    event.preventDefault();

    document.querySelector('.cart-wrapper').innerHTML = '';
    event.target.reset();
    toggleCartStatus();
    calcCartPrice();
    document.querySelector('[data-success]').classList.remove('none');
});
