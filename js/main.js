
// Check login status and update navigation
function updateNavigation() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    const authLinks = document.getElementById('authLinks');
    const registerLink = document.getElementById('registerLink');
    const profileLink = document.getElementById('profileLink');
    
    if (isLoggedIn && currentUser) {
        // User is logged in - hide login/register, show profile
        if (authLinks) authLinks.classList.add('d-none');
        if (registerLink) registerLink.classList.add('d-none');
        if (profileLink) {
            profileLink.classList.remove('d-none');
            const pointsBadge = profileLink.querySelector('.points-badge');
            if (pointsBadge) {
                pointsBadge.textContent = `${currentUser.points || 0} pts`;
            }
        }
    } else {
        // User is not logged in - show login/register, hide profile
        if (authLinks) authLinks.classList.remove('d-none');
        if (registerLink) registerLink.classList.remove('d-none');
        if (profileLink) profileLink.classList.add('d-none');
    }
}

// Call updateNavigation when the page loads
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
});

// Update navigation when login status changes
window.addEventListener('storage', function(e) {
    if (e.key === 'isLoggedIn' || e.key === 'currentUser') {
        updateNavigation();
    }
});

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});


function initMap() {
   
    console.log('Map initialization would go here');
}


document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.trim() === 'Add to Cart') {
            e.preventDefault();
           
            console.log('Item added to cart');
        }
    });
});


document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
       
        console.log('Form submitted');
    });
});


document.querySelectorAll('#promoCarousel .carousel-item img').forEach(img => {
    img.addEventListener('error', function() {
        const carouselItem = this.closest('.carousel-item');
        if (carouselItem) {
            carouselItem.remove();
            
         
            const indicators = document.querySelectorAll('#promoCarousel .carousel-indicators button');
            if (indicators.length > 0) {
                indicators[indicators.length - 1].remove();
            }
            
            
            if (carouselItem.classList.contains('active')) {
                const firstSlide = document.querySelector('#promoCarousel .carousel-item');
                if (firstSlide) {
                    firstSlide.classList.add('active');
                }
            }
        }
    });
});