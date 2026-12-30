let bagItems;
onLoad();
function onLoad(){
    let bagItemsStr = localStorage.getItem('bagItems');
    bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
    displayItemsOnHomePage();
    displayBagIcon();
}


function addToBag(itemId){
    bagItems.push(itemId);
    localStorage.setItem('bagItems',JSON.stringify(bagItems))
    displayBagIcon();
}

function displayBagIcon(){
    let bagItemCountElement = document.querySelector('.bag-items-count');
    if (bagItems.length > 0){
        bagItemCountElement.style.visibility = 'visible';
        bagItemCountElement.innerText = bagItems.length;

    } else {
        bagItemCountElement.style.visibility = 'hidden';
    }
}

function displayItemsOnHomePage(){
    let itemsContainerElement = document.querySelector('.items-container');
    let innerHTML = '';
    items.forEach(item => {
    innerHTML += `<div class="item-container">
                <img class="item-image" src="${item.image}" alt="item image">
                <div class="rating">
                    ${item.rating.stars}⭐ | ${item.rating.count}
                </div>
                <div class="company-name">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price">
                    <span class="current-price">₹${item.current_price.toLocaleString('en-IN')}</span>
                    <span class="original-price">₹${item.original_price.toLocaleString('en-IN')}</span>
                    <span class="discount">(${item.discount_percentage}% off)</span>
                </div>
                <button class="add-to-bag" onclick="addToBag('${item.id}')">Add to Bag</button>
            </div>`
        });
itemsContainerElement.innerHTML = innerHTML;
}
