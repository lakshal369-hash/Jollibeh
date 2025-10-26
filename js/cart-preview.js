let cart = JSON.parse(localStorage.getItem('cart')) || [];
let userPoints = parseInt(localStorage.getItem('userPoints')) || 0;
let appliedDiscount = parseInt(localStorage.getItem('appliedDiscount')) || 0;

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.querySelector('.cart-count');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotal = document.getElementById('cartTotal');
    const discountRow = document.getElementById('discountRow');
    const appliedDiscountSpan = document.getElementById('appliedDiscount');
    const pointsBadge = document.querySelector('.points-badge');
    
    if (pointsBadge) {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            pointsBadge.textContent = `${currentUser.points || 0} pts`;
        }
    }


    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const deliveryFee = 49;
    const finalTotal = subtotal + deliveryFee - appliedDiscount;
    
    
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center my-4">Your cart is empty</p>';
        cartSubtotal.textContent = '₱0.00';
        cartTotal.textContent = '₱0.00';
        if (discountRow) discountRow.style.display = 'none';
        return;
    }

   
    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-details">
                <h6 class="cart-item-title">${item.name}</h6>
                <div class="cart-item-price">₱${(item.price * item.quantity).toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeItem(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        cartItems.appendChild(itemElement);
    });

   
    if (appliedDiscount > 0 && discountRow) {
        discountRow.style.display = 'flex';
        appliedDiscountSpan.textContent = `-₱${appliedDiscount.toFixed(2)}`;
    } else if (discountRow) {
        discountRow.style.display = 'none';
    }


    cartSubtotal.textContent = `₱${subtotal.toFixed(2)}`;
    cartTotal.textContent = `₱${finalTotal.toFixed(2)}`;
    
    localStorage.setItem('cart', JSON.stringify(cart));
}

function applyDiscount(points) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && currentUser.points >= points) {
        appliedDiscount = points;
        currentUser.points -= points;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        localStorage.setItem('appliedDiscount', points);
        updateCartDisplay();
    }
}

function updateUserPoints(pointsToAdd) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const currentUserIndex = localStorage.getItem('currentUserIndex');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (currentUser && currentUserIndex !== null) {
     
        currentUser.points = (currentUser.points || 0) + pointsToAdd;
  
        users[currentUserIndex] = currentUser;
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        localStorage.setItem('users', JSON.stringify(users));
        
       
        const pointsBadge = document.querySelector('.points-badge');
        if (pointsBadge) {
            pointsBadge.textContent = `${currentUser.points} pts`;
        }
    }
}

function addPointsFromOrder(total) {
    const pointsEarned = Math.floor(total / 5); // 5 pesos = 1 point
    updateUserPoints(pointsEarned);
    return pointsEarned;
}

function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}


function addToCart(button) {
    const menuItem = button.closest('.menu-item');
    const name = menuItem.querySelector('h3').textContent;
    const price = parseFloat(menuItem.querySelector('.price').textContent.replace('₱', ''));
    
   
    const existingItemIndex = cart.findIndex(item => item.name === name);
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    

    button.textContent = 'Added!';
    button.disabled = true;
    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.disabled = false;
    }, 1000);
}


function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity < 1) {
        removeItem(index);
    } else {
        updateCartDisplay();
    }
}


function removeItem(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}


document.addEventListener('DOMContentLoaded', () => {
    updateCartDisplay();
    
  
    document.querySelectorAll('.menu-item button').forEach(button => {
        button.onclick = () => addToCart(button);
    });
});