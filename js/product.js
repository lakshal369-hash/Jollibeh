
const basePrice = 449;


function decreaseQuantity() {
    const input = document.querySelector('.quantity-input');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
        updateTotalPrice();
    }
}

function increaseQuantity() {
    const input = document.querySelector('.quantity-input');
    if (parseInt(input.value) < 10) {
        input.value = parseInt(input.value) + 1;
        updateTotalPrice();
    }
}


function updateTotalPrice() {
    const quantity = parseInt(document.querySelector('.quantity-input').value);
    const riceOption = document.getElementById('riceOption').value;
    const hasGravy = document.getElementById('gravy').checked;
    const hasFries = document.getElementById('fries').checked;
    
    let total = basePrice * quantity;
    
   
    total += parseInt(riceOption) * quantity;
    
    
    if (hasGravy) total += 30 * quantity;
    if (hasFries) total += 45 * quantity;
    
    
    document.getElementById('totalPrice').textContent = `₱${total}`;
}

function addToCart() {
    const product = {
        name: '6-pc Chickenjoy Bucket',
        price: document.getElementById('totalPrice').textContent,
        quantity: document.querySelector('.quantity-input').value,
        options: {
            rice: document.getElementById('riceOption').options[document.getElementById('riceOption').selectedIndex].text,
            hasGravy: document.getElementById('gravy').checked,
            hasFries: document.getElementById('fries').checked
        }
    };
    
  
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));

    const badge = document.querySelector('.badge');
    badge.textContent = cart.length;
    
    
    alert('Item added to cart!');
}


function buyNow() {
    addToCart();
    window.location.href = 'checkout.html';
}


let currentImageIndex = 0;
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('mainImage');


document.addEventListener('DOMContentLoaded', function() {

    const mainImageContainer = document.querySelector('.main-image-container');
    
    mainImageContainer.addEventListener('mousemove', function(e) {
        const image = this.querySelector('img');
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const magnification = 2;
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;
        
        image.style.transform = `scale(${magnification})`;
        image.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    });
    
    mainImageContainer.addEventListener('mouseleave', function() {
        const image = this.querySelector('img');
        image.style.transform = 'scale(1)';
    });

    
    const prevBtn = document.querySelector('.gallery-nav.prev');
    const nextBtn = document.querySelector('.gallery-nav.next');
    
    prevBtn.addEventListener('click', () => navigateGallery(-1));
    nextBtn.addEventListener('click', () => navigateGallery(1));
    
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            currentImageIndex = index;
            updateGallery();
        });
    });
});

function navigateGallery(direction) {
    currentImageIndex += direction;
    if (currentImageIndex >= thumbnails.length) currentImageIndex = 0;
    if (currentImageIndex < 0) currentImageIndex = thumbnails.length - 1;
    updateGallery();
}

function updateGallery() {
    
    const targetThumb = thumbnails[currentImageIndex];
    mainImage.src = targetThumb.getAttribute('data-full');
    
 
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    targetThumb.classList.add('active');
    
   
    targetThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}


function updatePrice() {
    const basePrice = 449;
    const quantity = parseInt(document.querySelector('.quantity-input').value);
    const riceOption = parseInt(document.getElementById('riceOption').value);
    const hasGravy = document.getElementById('gravy').checked;
    const hasFries = document.getElementById('fries').checked;
    
    let total = basePrice;
    
   
    total += riceOption;
    
   
    if (hasGravy) total += 30;
    if (hasFries) total += 45;
    
    
    total *= quantity;
    
   
    document.getElementById('totalPrice').textContent = `₱${total}`;
    
    
    const credits = Math.floor(total / 10);
    document.querySelector('.gamejoy-credits span').textContent = 
        `Earn ${credits} GameJoy Credits with this purchase!`;
}


document.addEventListener('DOMContentLoaded', function() {
  
    document.getElementById('riceOption').addEventListener('change', updatePrice);
    document.getElementById('gravy').addEventListener('change', updatePrice);
    document.getElementById('fries').addEventListener('change', updatePrice);
    document.querySelector('.quantity-input').addEventListener('change', updatePrice);
    

    document.getElementById('delivery').addEventListener('change', function() {
        document.querySelector('.delivery-info').style.display = 'block';
    });
    
    document.getElementById('pickup').addEventListener('change', function() {
        document.querySelector('.delivery-info').style.display = 'none';
    });
});