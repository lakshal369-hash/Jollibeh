
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}


function saveOrderDetails(formData) {
    localStorage.setItem('orderDetails', JSON.stringify({
        customerInfo: formData,
        orderItems: cart,
        orderDate: new Date().toLocaleString(),
        orderId: 'JB' + Date.now().toString().slice(-6),
        subtotal: calculateSubtotal(),
        deliveryFee: formData.deliveryMethod === 'pickup' ? 0 : 49,
        tax: calculateSubtotal() * 0.12
    }));
}

function calculateSubtotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}


function initConfirmationPage() {
    const orderDetails = JSON.parse(localStorage.getItem('orderDetails'));
    if (!orderDetails) return;


    document.getElementById('orderNumber').textContent = `Order #: ${orderDetails.orderId}`;
    document.getElementById('orderDate').textContent = orderDetails.orderDate;

  
    const orderItems = document.getElementById('orderItems');
    orderDetails.orderItems.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        itemElement.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-0">${item.name}</h6>
                    <small class="text-muted">Quantity: ${item.quantity}</small>
                </div>
                <span>₱${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
        orderItems.appendChild(itemElement);
    });

   
    document.getElementById('subtotal').textContent = `₱${orderDetails.subtotal.toFixed(2)}`;
    document.getElementById('deliveryFee').textContent = `₱${orderDetails.deliveryFee.toFixed(2)}`;
    document.getElementById('tax').textContent = `₱${orderDetails.tax.toFixed(2)}`;
    document.getElementById('total').textContent = `₱${(orderDetails.subtotal + orderDetails.deliveryFee + orderDetails.tax).toFixed(2)}`;

 
    const deliveryDetails = document.getElementById('deliveryDetails');
    const info = orderDetails.customerInfo;
    
    if (info.deliveryMethod === 'pickup') {
        deliveryDetails.innerHTML = `
            <div class="mb-3">
                <strong class="d-block mb-2">Pickup Details</strong>
                <p class="mb-1">Name: ${info.firstName} ${info.lastName}</p>
                <p class="mb-1">Phone: ${info.phone}</p>
                ${info.email ? `<p class="mb-1">Email: ${info.email}</p>` : ''}
            </div>
        `;
    } else {
        deliveryDetails.innerHTML = `
            <div class="mb-3">
                <strong class="d-block mb-2">Delivery Address</strong>
                <p class="mb-1">Name: ${info.firstName} ${info.lastName}</p>
                <p class="mb-1">Address: ${info.address}</p>
                <p class="mb-1">${info.barangay}, ${info.city}</p>
                <p class="mb-1">Phone: ${info.phone}</p>
                ${info.email ? `<p class="mb-1">Email: ${info.email}</p>` : ''}
                ${info.notes ? `
                <div class="mt-2">
                    <strong class="d-block mb-1">Delivery Notes:</strong>
                    <p class="mb-0">${info.notes}</p>
                </div>` : ''}
            </div>
        `;
    }
}