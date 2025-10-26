
document.addEventListener('DOMContentLoaded', function() {
    const orderData = JSON.parse(localStorage.getItem('lastOrder'));
    
   
    if (!orderData || !orderData.items || orderData.items.length === 0) {
        window.location.replace('menu.html');
        return;
    }

    history.pushState(null, '', document.URL);
    window.addEventListener('popstate', function () {
        history.pushState(null, '', document.URL);
    });

    document.getElementById('orderNumberDisplay').textContent = orderData.orderNumber;
    
 
    const orderItems = document.getElementById('orderItems');
    let subtotal = 0;
    
    orderItems.innerHTML = orderData.items.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="order-item mb-3">
                <div class="d-flex justify-content-between">
                    <div>
                        <h6 class="mb-1">${item.name}</h6>
                        <small class="text-muted">Quantity: ${item.quantity}</small>
                    </div>
                    <span>₱${itemTotal.toFixed(2)}</span>
                </div>
            </div>
        `;
    }).join('');


    document.getElementById('deliveryDetails').innerHTML = `
        <p class="mb-1">${orderData.customerInfo.firstName} ${orderData.customerInfo.lastName}</p>
        <p class="mb-1">${orderData.customerInfo.phone}</p>
        <p class="mb-1">${orderData.customerInfo.address.street}</p>
        <p class="mb-1">${orderData.customerInfo.address.barangay}</p>
        <p class="mb-0">${orderData.customerInfo.address.city}</p>
    `;

    
    const deliveryFee = 49;
    const tax = subtotal * 0.12;
    const total = subtotal + deliveryFee + tax;

    document.getElementById('paymentDetails').innerHTML = `
        <p class="mb-1">Subtotal: ₱${subtotal.toFixed(2)}</p>
        <p class="mb-1">Delivery Fee: ₱${deliveryFee.toFixed(2)}</p>
        <p class="mb-1">Tax (12%): ₱${tax.toFixed(2)}</p>
        <p class="mb-0"><strong>Total: ₱${total.toFixed(2)}</strong></p>
    `;


    document.getElementById('gamejoyPoints').textContent = Math.floor(total / 10);


    const orderTime = new Date(orderData.orderDate);
    document.getElementById('orderTime').textContent = orderTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });


    window.addEventListener('beforeunload', function() {
        const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
        orderHistory.push(orderData);
        localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
        localStorage.removeItem('lastOrder');
    });
});


function downloadReceipt() {
    const orderData = JSON.parse(localStorage.getItem('lastOrder'));
    if (!orderData) return;

    const subtotal = orderData.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const deliveryFee = 49;
    const tax = subtotal * 0.12;
    const total = subtotal + deliveryFee + tax;

    const receiptContent = `
===========================================
           JOLLIBEE ORDER RECEIPT         
===========================================
Order #: ${orderData.orderNumber}
Date: ${new Date(orderData.orderDate).toLocaleString()}
-------------------------------------------

ITEMS:
${orderData.items.map(item => 
    `${item.name} x${item.quantity}
     ₱${(item.price * item.quantity).toFixed(2)}`
).join('\n\n')}

-------------------------------------------
Subtotal:     ₱${subtotal.toFixed(2)}
Delivery Fee: ₱${deliveryFee.toFixed(2)}
Tax (12%):    ₱${tax.toFixed(2)}
-------------------------------------------
TOTAL:        ₱${total.toFixed(2)}

===========================================
Customer Information:
${orderData.customerInfo.firstName} ${orderData.customerInfo.lastName}
${orderData.customerInfo.phone}

Delivery Address:
${orderData.customerInfo.address.street}
${orderData.customerInfo.address.barangay}
${orderData.customerInfo.address.city}

Payment Method: ${orderData.paymentMethod.toUpperCase()}
GameJoy Credits Earned: ${Math.floor(total / 10)}
===========================================

      Thank you for choosing Jollibee!
        Please visit us again soon!
`;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jollibee-receipt-${orderData.orderNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}