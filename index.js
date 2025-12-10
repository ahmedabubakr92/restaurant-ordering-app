import {menuArray} from '/data.js'

const menuContainer = document.getElementById("menu-container")
const orderContainer = document.getElementById("order-container")
const paymentModal = document.getElementById('payment-modal')
const paymentForm = document.getElementById("payment-form")


let orderArray = []

function getMenuHtml(){
    let menuHtml = ''

    menuArray.map(function(item){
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

function getOrderHtml(){
    let orderHtml = ''
    let totalPrice = 0

    // If there are no items in the order, don't show the order section
    if (orderArray.length === 0) {
        return ''
    }

    // Build the order items HTML
    orderArray.forEach(function(item, index){
        totalPrice += item.price
        
        orderHtml += `
        <div class="order-item">
            <div class="order-item-details">
                <h3>${item.name}</h3>
                <button class="remove-btn" data-remove="${index}">remove</button>
            </div>
            <p class="order-item-price">$${item.price}</p>
        </div>
        `
    })

    // Return the complete order section
    return `
    <div class="order-container">
        <h2>Your order</h2>
        ${orderHtml}
        <div class="order-total">
            <h3>Total price:</h3>
            <p class="total-price">$${totalPrice}</p>
        </div>
        <button id="complete-order-btn" class="complete-order-btn">Complete order</button>
    </div>
    `
}

document.addEventListener('click', function(e){
    if (e.target.dataset.add){
        handleAddClick(e.target.dataset.add)
    }
    else if (e.target.dataset.remove !== undefined){
        handleRemoveClick(e.target.dataset.remove)
    }
    else if (e.target.id === 'complete-order-btn'){
        paymentModal.classList.add('open')
    }
})

paymentForm.addEventListener('submit', function(e){
    e.preventDefault() // 1. Stop the page refresh
    
    // 2. Grab the data
    const paymentFormData = new FormData(paymentForm)
    const name = paymentFormData.get('fullName')
    
    // 3. Close the modal
    document.getElementById('payment-modal').classList.remove('open')
    
    // 4. Show the success message
    // We replace the entire order container with this message
    document.getElementById('order-container').innerHTML = `
        <div class="success-message">
            <p>Thanks, ${name}! Your order is on its way!</p>
        </div>
    `
})

function handleAddClick(itemId){
    const targetObject = menuArray.filter(function(item){
        return item.id == itemId
    })[0]

    orderArray.push(targetObject)
    render()
}

function handleRemoveClick(index){
    orderArray.splice(index, 1)
    render()
}

function render(){
    menuContainer.innerHTML = getMenuHtml() 
    orderContainer.innerHTML = getOrderHtml()
}

render()