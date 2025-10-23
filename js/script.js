// ========================================
// Café Kalwil Berlin - Interactive JavaScript
// ========================================

// ========================================
// Smooth Scrolling & Navigation
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');

    function scrollActive() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', scrollActive);

    // Navbar background on scroll
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        } else {
            navbar.style.background = '#FFFFFF';
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        }
    });
});

// ========================================
// Menu Tabs Functionality
// ========================================
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCategories = document.querySelectorAll('.menu-category');

menuTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        // Remove active class from all tabs and categories
        menuTabs.forEach(t => t.classList.remove('active'));
        menuCategories.forEach(c => c.classList.remove('active'));

        // Add active class to clicked tab
        this.classList.add('active');

        // Show corresponding category
        const category = this.getAttribute('data-category');
        document.getElementById(category).classList.add('active');
    });
});

// ========================================
// Contact Form Handling
// ========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // In a real implementation, you would send this data to a server
        // For now, we'll just show a success message
        alert(`Thank you, ${name}! Your message has been received. We'll get back to you soon at ${email}.`);

        // Reset form
        contactForm.reset();
    });
}

// ========================================
// Google Maps Integration
// ========================================
function initMap() {
    // Café Kalwil coordinates: Motzstraße 30, 10777 Berlin
    const cafeLocation = { lat: 52.4970, lng: 13.3531 };

    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 16,
        center: cafeLocation,
        styles: [
            {
                "featureType": "all",
                "elementType": "geometry",
                "stylers": [{"color": "#f5f5dc"}]
            },
            {
                "featureType": "water",
                "elementType": "geometry",
                "stylers": [{"color": "#c9d4e8"}]
            },
            {
                "featureType": "road",
                "elementType": "geometry",
                "stylers": [{"color": "#ffffff"}]
            },
            {
                "featureType": "poi",
                "elementType": "geometry",
                "stylers": [{"color": "#e8e4d6"}]
            }
        ]
    });

    const marker = new google.maps.Marker({
        position: cafeLocation,
        map: map,
        title: 'Café Kalwil Berlin',
        animation: google.maps.Animation.DROP
    });

    const infoWindow = new google.maps.InfoWindow({
        content: `
            <div style="font-family: 'Lato', sans-serif; padding: 10px;">
                <h3 style="font-family: 'Playfair Display', serif; color: #8B1538; margin: 0 0 10px 0;">Café Kalwil Berlin</h3>
                <p style="margin: 5px 0;"><strong>Address:</strong><br>Motzstraße 30<br>10777 Berlin, Germany</p>
                <p style="margin: 5px 0;"><strong>Phone:</strong> <a href="tel:+493023638818" style="color: #8B1538;">+49 30 23638818</a></p>
                <p style="margin: 5px 0;"><strong>Hours:</strong> 09:00 - 22:00</p>
                <a href="https://www.google.com/maps/dir/?api=1&destination=52.4970,13.3531" target="_blank" style="display: inline-block; margin-top: 10px; padding: 8px 16px; background: #8B1538; color: white; text-decoration: none; border-radius: 5px;">Get Directions</a>
            </div>
        `
    });

    marker.addListener('click', function() {
        infoWindow.open(map, marker);
    });

    // Open info window by default
    infoWindow.open(map, marker);
}

// Load Google Maps when page is ready
window.addEventListener('load', function() {
    // Check if map element exists
    if (document.getElementById('map')) {
        // Create script element for Google Maps API
        const script = document.createElement('script');
        script.src = 'https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap';
        script.async = true;
        script.defer = true;

        // For demonstration, we'll use a fallback if no API key
        // Replace YOUR_API_KEY with actual Google Maps API key
        if (script.src.includes('YOUR_API_KEY')) {
            // Fallback: Display static map message
            const mapElement = document.getElementById('map');
            mapElement.innerHTML = `
                <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f5f5dc; font-family: 'Lato', sans-serif; text-align: center; padding: 20px;">
                    <div>
                        <h3 style="color: #8B1538; margin-bottom: 15px;">Visit Us</h3>
                        <p style="margin-bottom: 15px;">Motzstraße 30, 10777 Berlin, Germany</p>
                        <a href="https://www.google.com/maps/place/Motzstra%C3%9Fe+30,+10777+Berlin,+Germany/@52.4970,13.3531,17z" target="_blank" style="display: inline-block; padding: 12px 24px; background: #8B1538; color: white; text-decoration: none; border-radius: 50px; font-weight: 600;">Open in Google Maps</a>
                    </div>
                </div>
            `;
        } else {
            document.head.appendChild(script);
        }
    }
});

// ========================================
// Scroll Animations
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.menu-item, .gallery-item, .feature, .about-image');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ========================================
// Image Loading Optimization
// ========================================
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ========================================
// Performance: Debounce scroll events
// ========================================
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(function() {
    // Scroll-dependent operations go here
}, 10));

// ========================================
// Back to Top Button (Optional Enhancement)
// ========================================
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'back-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #8B1538;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });

    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseenter', function() {
        this.style.background = '#C41E3A';
        this.style.transform = 'translateY(-3px)';
    });

    button.addEventListener('mouseleave', function() {
        this.style.background = '#8B1538';
        this.style.transform = 'translateY(0)';
    });
}

// Initialize back to top button
createBackToTopButton();

console.log('Café Kalwil Berlin website loaded successfully! ☕');
