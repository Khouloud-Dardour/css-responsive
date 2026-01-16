/* ============================================
    CUSTOM JAVASCRIPT FOR INTERACTIVITY
    ============================================ */

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    initSmoothScroll();
    
    // Active navigation link highlighting
    highlightActiveNav();
    
    // Shop Now button click handlers
    initShopButtons();
    
    // Form validation
    initFormValidation();
});

// ============================================
// SMOOTH SCROLLING
// ============================================

/**
 * Initialize smooth scrolling for internal navigation links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's the navbar toggle or similar
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                // Close mobile menu if open
                const navbarToggle = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggle.click();
                }
                
                // Smooth scroll with offset for sticky header
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// HIGHLIGHT ACTIVE NAVIGATION LINK
// ============================================

/**
 * Highlight the active navigation link based on scroll position
 */
function highlightActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// SHOP NOW BUTTON HANDLERS
// ============================================

/**
 * Initialize click handlers for Shop Now buttons
 */
function initShopButtons() {
    const shopButtons = document.querySelectorAll('.shop-btn');
    
    shopButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get product information
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            // Show alert or perform action
            alert(`Added "${productName}" (${productPrice}) to cart!\n\nThis is a demo. Implement your shopping cart functionality here.`);
            
            // Optional: Add visual feedback
            addButtonFeedback(this);
        });
    });
    
    // Quick View buttons
    const quickViewButtons = document.querySelectorAll('.product-overlay .btn');
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productName = this.closest('.product-card').querySelector('.product-name').textContent;
            alert(`Quick view for "${productName}"\n\nImplement your modal here.`);
        });
    });
}

/**
 * Add visual feedback to button clicks
 * @param {Element} button - The button element
 */
function addButtonFeedback(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

// ============================================
// FORM VALIDATION
// ============================================

/**
 * Initialize contact form validation
 */
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const nameInput = this.querySelector('input[placeholder="Your Name"]');
        const emailInput = this.querySelector('input[placeholder="Your Email"]');
        const messageInput = this.querySelector('textarea[placeholder="Your Message"]');
        
        // Basic validation
        if (!nameInput.value.trim()) {
            showFormError('Please enter your name');
            nameInput.focus();
            return;
        }
        
        if (!validateEmail(emailInput.value)) {
            showFormError('Please enter a valid email address');
            emailInput.focus();
            return;
        }
        
        if (!messageInput.value.trim()) {
            showFormError('Please enter your message');
            messageInput.focus();
            return;
        }
        
        // If validation passes, show success message
        showFormSuccess('Message sent successfully! We will get back to you soon.');
        
        // Reset form
        this.reset();
    });
}

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - Whether email is valid
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show form error message
 * @param {string} message - Error message to display
 */
function showFormError(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger alert-dismissible fade show';
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const form = document.querySelector('.contact-form');
    form.insertBefore(alert, form.firstChild);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

/**
 * Show form success message
 * @param {string} message - Success message to display
 */
function showFormSuccess(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success alert-dismissible fade show';
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const form = document.querySelector('.contact-form');
    form.insertBefore(alert, form.firstChild);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance optimization
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Log page performance metrics (Optional - for debugging)
 */
function logPerformanceMetrics() {
    if (window.performance && window.performance.timing) {
        const timing = window.performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`Page load time: ${loadTime}ms`);
    }
}

// Call performance logging when page fully loads
window.addEventListener('load', function() {
    logPerformanceMetrics();
});

// ============================================
// ADD TO CART FUNCTIONALITY (Demo)
// ============================================

/**
 * Demo cart management
 */
const cart = {
    items: [],
    
    /**
     * Add item to cart
     */
    addItem: function(productName, price) {
        this.items.push({ name: productName, price: price });
        this.updateCartCount();
    },
    
    /**
     * Update cart item count display
     */
    updateCartCount: function() {
        console.log(`Cart updated. Total items: ${this.items.length}`);
    },
    
    /**
     * Get cart contents
     */
    getItems: function() {
        return this.items;
    },
    
    /**
     * Clear cart
     */
    clear: function() {
        this.items = [];
        this.updateCartCount();
    }
};

// Export for use in other scripts
window.cart = cart;
