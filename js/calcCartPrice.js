// Підрахунок вартості замовлення
function calcCartPrice() {
    const cartItems = document.querySelectorAll('.cart-item');
    let priceTotal = 0;

    cartItems.forEach(function (item) {
        const amount = parseInt(item.querySelector('[data-counter]').innerText);
        const price = parseInt(item.querySelector('.price__currency').innerText);
        priceTotal += amount * price;
    });

    document.querySelector('.total-price').innerText = priceTotal;
}
