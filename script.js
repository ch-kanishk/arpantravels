// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile navigation toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const package = this.querySelector('select').value;
        const message = this.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !package || !message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you! Your message has been sent. We will get back to you soon.', 'success');
        
        // Reset form
        this.reset();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.service-card, .destination-card, .activity-card, .package-card').forEach((card, index) => {
    // Set initial state via CSS classes instead of inline styles
    card.classList.add('card-animate');
    
    // Create a new observer for cards with staggered animation
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add delay for staggered effect
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100); // 100ms delay between each card
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -20px 0px'
    });
    
    cardObserver.observe(card);
});

// Parallax effect for hero section (magnetic scrolling effect)
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (hero && scrolled > 0) {
        // Create parallax effect with different speeds for depth
        const rate = scrolled * -0.3; // Slower movement for subtle effect
        const contentRate = scrolled * -0.15; // Even slower for content
        const imageRate = scrolled * -0.4; // Slightly faster for image
        
        // Apply transforms with better performance
        requestAnimationFrame(() => {
            hero.style.transform = `translate3d(0, ${rate}px, 0)`;
            
            if (heroContent) {
                heroContent.style.transform = `translate3d(0, ${contentRate}px, 0)`;
            }
            
            if (heroImage) {
                heroImage.style.transform = `translate3d(0, ${imageRate}px, 0)`;
            }
        });
    } else if (hero && scrolled === 0) {
        // Reset to original position when at top
        requestAnimationFrame(() => {
            hero.style.transform = 'translate3d(0, 0, 0)';
            if (heroContent) {
                heroContent.style.transform = 'translate3d(0, 0, 0)';
            }
            if (heroImage) {
                heroImage.style.transform = 'translate3d(0, 0, 0)';
            }
        });
    }
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
    
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
});

// Smooth reveal animation for sections
const revealSections = document.querySelectorAll('section:not(.hero)');
revealSections.forEach((section, index) => {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a small delay for better visual effect
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
            }
        });
    }, { 
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    sectionObserver.observe(section);
});

// Add CSS for revealed sections
const style = document.createElement('style');
style.textContent = `
    section:not(.hero) {
        opacity: 0;
        transform: translateY(50px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    section.revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .hero-content {
        opacity: 0;
        animation: slideUpFade 1s ease forwards;
        animation-delay: 0.3s;
        will-change: transform; /* Optimize for animations */
    }
    
    @keyframes slideUpFade {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .hero-image {
        opacity: 0;
        animation: slideInRight 1s ease forwards;
        animation-delay: 0.5s;
        will-change: transform; /* Optimize for animations */
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .hero {
        will-change: transform; /* Optimize for parallax scrolling */
    }
    
    .service-card, .destination-card, .activity-card, .package-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .service-card.animate-in, .destination-card.animate-in, 
    .activity-card.animate-in, .package-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(style);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Hero section is always visible, so don't hide it
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.classList.add('revealed');
    }
    
    // Initialize other sections for animation
    const otherSections = document.querySelectorAll('section:not(.hero)');
    otherSections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
    });
});

// Add hover effects for interactive elements
document.querySelectorAll('.service-card, .destination-card, .activity-card, .package-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Smooth scroll to top functionality
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #1e3a8a;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 4px 15px rgba(30, 58, 138, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add hover effect to scroll to top button
scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
    this.style.background = '#2563eb';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.background = '#1e3a8a';
});

// Destinations Carousel Functionality
let currentSlide = 0;
const destinationsGrid = document.getElementById('destinationsGrid');
const prevBtn = document.getElementById('destPrev');
const nextBtn = document.getElementById('destNext');

if (destinationsGrid && prevBtn && nextBtn) {
    const cards = destinationsGrid.children;
    const totalCards = cards.length;
    
    // Determine cards per view based on screen size
    function getCardsPerView() {
        if (window.innerWidth <= 768) {
            return 1; // Mobile: 1 card
        }
        return 3; // Desktop: 3 cards
    }
    
    function updateCarousel() {
        const cardsPerView = getCardsPerView();
        const maxSlide = Math.max(0, totalCards - cardsPerView);
        
        // Ensure currentSlide doesn't exceed bounds
        currentSlide = Math.min(currentSlide, maxSlide);
        
        const translateX = currentSlide * (100 / cardsPerView);
        destinationsGrid.style.transform = `translateX(-${translateX}%)`;
        
        // Update button states
        prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentSlide >= maxSlide ? '0.5' : '1';
        prevBtn.style.cursor = currentSlide === 0 ? 'not-allowed' : 'pointer';
        nextBtn.style.cursor = currentSlide >= maxSlide ? 'not-allowed' : 'pointer';
    }
    
    function nextSlide() {
        const cardsPerView = getCardsPerView();
        const maxSlide = Math.max(0, totalCards - cardsPerView);
        if (currentSlide < maxSlide) {
            currentSlide++;
            updateCarousel();
        }
    }
    
    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        }
    }
    
    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Handle window resize
    window.addEventListener('resize', () => {
        updateCarousel();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
    
    // Initialize carousel
    updateCarousel();
    
    // Auto-advance carousel (optional)
    let autoAdvanceInterval;
    
    function startAutoAdvance() {
        autoAdvanceInterval = setInterval(() => {
            const cardsPerView = getCardsPerView();
            const maxSlide = Math.max(0, totalCards - cardsPerView);
            
            if (currentSlide >= maxSlide) {
                currentSlide = 0; // Loop back to start
            } else {
                currentSlide++;
            }
            updateCarousel();
        }, 5000); // Change slide every 5 seconds
    }
    
    function stopAutoAdvance() {
        clearInterval(autoAdvanceInterval);
    }
    
    // Start auto-advance
    startAutoAdvance();
    
    // Pause auto-advance on hover
    const carousel = document.querySelector('.destinations-carousel');
    carousel.addEventListener('mouseenter', stopAutoAdvance);
    carousel.addEventListener('mouseleave', startAutoAdvance);
}

// Simple Activities Swipe - No infinite loop
class SimpleActivitiesSwipe {
    constructor(container, track) {
        this.container = container;
        this.track = track;
        this.cards = Array.from(track.children);
        this.currentOffset = 0;
        this.isDragging = false;
        this.startX = 0;
        this.startOffset = 0;
        this.maxOffset = 0;
        
        this.init();
    }
    
    init() {
        this.calculateMaxOffset();
        this.addEventListeners();
        this.updatePosition();
        
        // Listen for window resize
        window.addEventListener('resize', () => {
            this.calculateMaxOffset();
        });
        
        console.log('Simple Activities Swipe initialized with', this.cards.length, 'cards');
    }
    
    calculateMaxOffset() {
        // Calculate the maximum scroll distance
        const containerWidth = this.container.offsetWidth;
        const trackWidth = this.track.scrollWidth;
        this.maxOffset = Math.max(0, trackWidth - containerWidth);
    }
    
    updatePosition() {
        this.track.style.transform = `translateX(${-this.currentOffset}px)`;
    }
    
    addEventListeners() {
        // Mouse drag events
        this.track.addEventListener('mousedown', (e) => this.startDrag(e));
        document.addEventListener('mousemove', (e) => this.onDrag(e));
        document.addEventListener('mouseup', () => this.endDrag());
        
        // Touch events for mobile
        this.track.addEventListener('touchstart', (e) => this.startDrag(e.touches[0]), { passive: false });
        this.track.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.onDrag(e.touches[0]);
        }, { passive: false });
        this.track.addEventListener('touchend', () => this.endDrag());
        
        // Prevent default drag behavior
        this.track.addEventListener('dragstart', (e) => e.preventDefault());
    }
    
    startDrag(e) {
        this.isDragging = true;
        this.startX = e.clientX;
        this.startOffset = this.currentOffset;
        this.track.classList.add('dragging');
        this.container.style.cursor = 'grabbing';
    }
    
    onDrag(e) {
        if (!this.isDragging) return;
        
        const currentX = e.clientX;
        const deltaX = this.startX - currentX;
        let newOffset = this.startOffset + deltaX;
        
        // Keep within bounds - no infinite loop
        newOffset = Math.max(0, Math.min(newOffset, this.maxOffset));
        
        this.currentOffset = newOffset;
        this.updatePosition();
    }
    
    endDrag() {
        if (!this.isDragging) return;
        
        this.isDragging = false;
        this.track.classList.remove('dragging');
        this.container.style.cursor = '';
    }
}

// Disable browser scroll restoration
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// Force scroll to top on page load/refresh
window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

// Immediate scroll to top
window.scrollTo(0, 0);

// Also ensure we start at top on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }, 10);
});

// Additional fallback for DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    // Force scroll to top with multiple methods
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Initialize the simple activities swipe
    const marqueeContainer = document.querySelector('.activities-marquee');
    const marqueeTrack = document.querySelector('.activities-track');
    
    if (marqueeContainer && marqueeTrack) {
        new SimpleActivitiesSwipe(marqueeContainer, marqueeTrack);
    }
});
