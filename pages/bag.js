const bagItems = JSON.parse(localStorage.getItem('bagItems') || '[]');

function formatPrice(price) {
    return `₹${price.toLocaleString('en-IN')}`;
}

function renderBag() {
    const bagItemsContainer = document.querySelector('.bag-items-container');
    const bagItemCountElement = document.querySelector('.bag-items-count');
    const totalItemCountElement = document.querySelector('#bag-item-count');
    const itemsInBag = bagItems
        .map((itemId, index) => ({ item: items.find(item => item.id === itemId), index }))
        .filter(entry => entry.item);

    bagItemCountElement.innerText = itemsInBag.length;
    totalItemCountElement.innerText = itemsInBag.length;

    if (itemsInBag.length === 0) {
        bagItemsContainer.innerHTML = '<p>Your bag is empty.</p>';
        updateBagSummary([]);
        return;
    }

    bagItemsContainer.innerHTML = itemsInBag.map(({ item, index }) => `
        <div class="bag-item-container">
            <div class="item-left-part">
                <img class="bag-item-img" src="../${item.image}" alt="${item.item_name}">
            </div>
            <div class="item-right-part">
                <div class="company">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price-container">
                    <span class="current-price">${formatPrice(item.current_price)}</span>
                    <span class="original-price">${formatPrice(item.original_price)}</span>
                    <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
                </div>
                <div class="return-period">
                    <span class="return-period-days">${item.return_period || 14} days</span> return available
                </div>
                <div class="delivery-details">
                    Delivery by <span class="delivery-details-days">${item.delivery_date || '10 Oct 2023'}</span>
                </div>
            </div>
            <button class="remove-from-cart" aria-label="Remove ${item.item_name} from bag"
                onclick="removeFromBag(${index})">x</button>
        </div>
    `).join('');

    updateBagSummary(itemsInBag.map(entry => entry.item));
}

function updateBagSummary(bagItemsToPrice) {
    const totalMrp = bagItemsToPrice.reduce((total, item) => total + item.original_price, 0);
    const totalCurrentPrice = bagItemsToPrice.reduce((total, item) => total + item.current_price, 0);
    const discount = totalMrp - totalCurrentPrice;
    const convenienceFee = bagItemsToPrice.length ? 99 : 0;

    document.querySelector('#total-mrp').innerText = formatPrice(totalMrp);
    document.querySelector('#total-discount').innerText = `-${formatPrice(discount)}`;
    document.querySelector('#convenience-fee').innerText = formatPrice(convenienceFee);
    document.querySelector('#total-amount').innerText = formatPrice(totalCurrentPrice + convenienceFee);
}

function removeFromBag(index) {
    bagItems.splice(index, 1);
    localStorage.setItem('bagItems', JSON.stringify(bagItems));
    renderBag();
}

renderBag();
