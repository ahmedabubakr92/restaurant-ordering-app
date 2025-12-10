import {menuArray} from '/data.js'

const menuContainer = document.getElementById("menu-container")

function getMenuHtml(){
    let menuHtml = ''

    menuArray.map(function(item){

        // name: "Pizza",
        // ingredients: ["pepperoni", "mushrom", "mozarella"],
        // id: 0,
        // price: 14,
        // emoji: "🍕"

        menuHtml += `
        <div class="menu-item">
            <div class="item-emoji">${item.emoji}</div>
            <div class="item-text">
                <h3>${item.name}</h3>
                <p class="item-ingredients">${item.ingredients.join(', ')}</p>
                <p class="item-price">$${item.price}</p>
            </div>
            <button class="add-btn" data-add="${item.id}">+</button>

        </div>
        `
    })

    return menuHtml
}

function render(){
    menuContainer.innerHTML = getMenuHtml()
}

render()

