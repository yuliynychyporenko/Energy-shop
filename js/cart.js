// Додавання товарів у кошик
const cartWrapper = document.querySelector('.cart-wrapper');

window.addEventListener('click', function (event) {
    if (!event.target.hasAttribute('data-cart')) return;

    const card = event.target.closest('.card');
    const counter = card.querySelector('[data-counter]');

    // збираємо дані з карточки
    const productInfo = {
        id: card.dataset.id,
        imgSrc: card.querySelector('.product-img').getAttribute('src'),
        title: card.querySelector('.item-title').innerText,
        itemsInBox: card.querySelector('[data-items-in-box]').innerText,
        weight: card.querySelector('.price__weight').innerText,
        price: card.querySelector('.price__currency').innerText,
        counter: counter.innerText,
    };

    const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);

    if (itemInCart) {
        // товар вже є в кошику: збільшуємо кількість
        const cartCounter = itemInCart.querySelector('[data-counter]');
        cartCounter.innerText = parseInt(cartCounter.innerText) + parseInt(productInfo.counter);
    } else {
        const cartItemHTML = `
            <div class="cart-item" data-id="${productInfo.id}">
                <div class="cart-item__top">
                    <div class="cart-item__img">
                        <img src="${productInfo.imgSrc}" alt="${productInfo.title}">
                    </div>
                    <div class="cart-item__desc">
                        <div class="cart-item__title">${productInfo.title}</div>
                        <div class="cart-item__weight">${productInfo.itemsInBox} / ${productInfo.weight}</div>
                    </div>
                </div>
                <div class="cart-item__details">
                    <div class="items items--small counter-wrapper">
                        <div class="items__control" data-action="minus">-</div>
                        <div class="items__current" data-counter>${productInfo.counter}</div>
                        <div class="items__control" data-action="plus">+</div>
                    </div>
                    <div class="price">
                        <div class="price__currency">${productInfo.price}</div>
                    </div>
                </div>
            </div>`;
        cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
    }

    counter.innerText = '1'; // скидаємо лічильник на карточці
    document.querySelector('[data-success]').classList.add('none');
    toggleCartStatus();
    calcCartPrice();
});
