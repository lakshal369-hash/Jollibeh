document.addEventListener('DOMContentLoaded', function() {
  
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const appliedDiscount = parseInt(localStorage.getItem('appliedDiscount')) || 0;
    
 
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const deliveryFee = document.getElementById('delivery').checked ? 49 : 0;
    const total = subtotal + deliveryFee - appliedDiscount;

   
    const orderItems = document.getElementById('orderItems');
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'd-flex justify-content-between align-items-center mb-2';
        itemDiv.innerHTML = `
            <div>
                <h6 class="mb-0">${item.name}</h6>
                <small class="text-muted">Quantity: ${item.quantity}</small>
            </div>
            <span>₱${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderItems.appendChild(itemDiv);
    });


    const discountRow = document.getElementById('discountRow');
    const appliedDiscountSpan = document.getElementById('appliedDiscount');
    if (appliedDiscount > 0) {
        discountRow.style.display = 'flex';
        appliedDiscountSpan.textContent = `-₱${appliedDiscount.toFixed(2)}`;
    }

   
    document.getElementById('subtotal').textContent = `₱${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `₱${total.toFixed(2)}`;

   
    document.querySelectorAll('[name="deliveryMethod"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const deliveryFee = this.id === 'delivery' ? 49 : 0;
            document.getElementById('deliveryFee').textContent = `₱${deliveryFee.toFixed(2)}`;
            const newTotal = subtotal + deliveryFee - appliedDiscount;
            document.getElementById('total').textContent = `₱${newTotal.toFixed(2)}`;
        });
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        window.location.href = 'menu.html';
        return;
    }

    displayCartItems(cart);
    setupCheckoutForm();
});


function displayCartItems(cart) {
    const orderItems = document.getElementById('orderItems');
    let subtotal = 0;

    orderItems.innerHTML = cart.map(item => {
        subtotal += item.price * item.quantity;
        return `
            <div class="order-item d-flex justify-content-between mb-2">
                <span>${item.name} x${item.quantity}</span>
                <span>₱${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    }).join('');

    updateTotals(subtotal);
}


function updateTotals(subtotal) {
    const tax = subtotal * 0.12;
    const total = subtotal + 49 + tax;
    
    document.getElementById('subtotal').textContent = `₱${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `₱${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `₱${total.toFixed(2)}`;
    document.getElementById('gamejoyPoints').textContent = Math.floor(total / 10);
}


function setupCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (this.checkValidity()) {
            const formData = {
                orderNumber: 'JB' + Date.now(),
                orderDate: new Date().toISOString(),
                items: JSON.parse(localStorage.getItem('cart')),
                customerInfo: {
                    firstName: form.querySelector('input[placeholder="First Name"]').value,
                    lastName: form.querySelector('input[placeholder="Last Name"]').value,
                    phone: form.querySelector('input[name="phone"]').value,
                    email: form.querySelector('input[type="email"]').value,
                    address: {
                        street: form.querySelector('input[placeholder="House/Unit Number, Street Name"]').value,
                        barangay: form.querySelector('input[placeholder="Barangay"]').value,
                        city: form.querySelector('input[placeholder="City"]').value
                    }
                },
                deliveryMethod: document.querySelector('input[name="deliveryType"]:checked').id,
                paymentMethod: document.querySelector('input[name="payment"]:checked').id
            };

          
            localStorage.setItem('lastOrder', JSON.stringify(formData));
            localStorage.removeItem('cart');
            
          
            window.location.href = 'confirmation.html';
            
        } else {
            this.classList.add('was-validated');
        }
    });
}


document.addEventListener('DOMContentLoaded', function() {
    const deliveryRadio = document.getElementById('delivery');
    const pickupRadio = document.getElementById('pickup');
    const deliveryFields = document.getElementById('deliveryFields');
    const pickupFields = document.getElementById('pickupFields');
    const deliveryFeeElement = document.getElementById('deliveryFee');
    const addressFields = document.querySelector('.delivery-address');

    function updateDeliveryMethod() {
        if (pickupRadio.checked) {
            deliveryFields.style.display = 'none';
            pickupFields.style.display = 'block';
            deliveryFeeElement.textContent = '₱0.00';
            if (addressFields) {
                addressFields.style.display = 'none';
            }
        } else {
            deliveryFields.style.display = 'block';
            pickupFields.style.display = 'none';
            deliveryFeeElement.textContent = '₱49.00';
            if (addressFields) {
                addressFields.style.display = 'block';
            }
        }
        updateTotal();
    }

    function updateTotal() {
        const subtotal = parseFloat(document.getElementById('subtotal').textContent.replace('₱', '')) || 0;
        const deliveryFee = parseFloat(deliveryFeeElement.textContent.replace('₱', '')) || 0;
        const tax = subtotal * 0.12;
        const total = subtotal + deliveryFee + tax;

        document.getElementById('tax').textContent = '₱' + tax.toFixed(2);
        document.getElementById('total').textContent = '₱' + total.toFixed(2);
    }


    deliveryRadio.addEventListener('change', updateDeliveryMethod);
    pickupRadio.addEventListener('change', updateDeliveryMethod);

    
    updateDeliveryMethod();
});

document.addEventListener('DOMContentLoaded', function() {
    const checkoutForm = document.getElementById('checkoutForm');
    
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();

   
        const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked').value;
        
      
        const deliveryInfo = {
            firstName: document.querySelector('input[placeholder="First Name"]').value,
            lastName: document.querySelector('input[placeholder="Last Name"]').value,
            phone: document.querySelector('input[name="phone"]').value,
            email: document.querySelector('input[type="email"]').value,
            address: document.querySelector('input[placeholder="House/Unit Number, Street Name"]').value,
            barangay: document.querySelector('input[placeholder="Barangay"]').value,
            city: document.querySelector('input[placeholder="City"]').value,
            notes: document.querySelector('textarea').value,
            deliveryMethod: deliveryMethod
        };

      
        localStorage.setItem('deliveryInfo', JSON.stringify(deliveryInfo));
        
       
        window.location.href = 'confirmation.html';
    });
});