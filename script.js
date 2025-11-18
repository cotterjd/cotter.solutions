// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Contact form handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Simple validation
            if (!data.name || !data.email || !data.package) {
                showMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(data.email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission (replace with actual form handling)
            showMessage('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
            this.reset();
        });
    }
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show message function
function showMessage(message, type) {
    // Remove any existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        padding: 15px;
        margin: 15px 0;
        border-radius: 10px;
        font-weight: 500;
        ${type === 'success' 
            ? 'background: #d1fae5; color: #065f46; border: 1px solid #10b981;' 
            : 'background: #fee2e2; color: #991b1b; border: 1px solid #ef4444;'
        }
    `;
    
    // Insert message before submit button
    const submitBtn = document.querySelector('.btn-submit');
    if (submitBtn) {
        submitBtn.parentNode.insertBefore(messageDiv, submitBtn);
        
        // Remove message after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for fade-in animations
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections for animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Observe service cards and package cards
    document.querySelectorAll('.service-card, .package-card, .value-item').forEach(card => {
        observer.observe(card);
    });
});

// Package selection tracking (for analytics or enhanced UX)
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.btn-package').forEach(button => {
        button.addEventListener('click', function(e) {
            const packageCard = this.closest('.package-card');
            const packageName = packageCard.querySelector('h3').textContent;
            
            // You can send this data to analytics
            console.log(`Package selected: ${packageName}`);
            
            // Store selection in session storage for pre-filling contact form
            sessionStorage.setItem('selectedPackage', packageName.toLowerCase());
        });
    });
    
    // Pre-fill package selection in contact form if user clicked a package button
    const savedPackage = sessionStorage.getItem('selectedPackage');
    if (savedPackage) {
        const packageSelect = document.querySelector('#package');
        if (packageSelect) {
            packageSelect.value = savedPackage;
        }
    }
});

// Add loading animation to form submission
document.addEventListener('DOMContentLoaded', function() {
    const submitBtn = document.querySelector('.btn-submit');
    
    if (submitBtn) {
        const originalText = submitBtn.textContent;
        
        document.querySelector('.contact-form').addEventListener('submit', function() {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Reset button after 2 seconds (simulated submission time)
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 2000);
        });
    }
});

// Add smooth reveal animation for stats
document.addEventListener('DOMContentLoaded', function() {
    const stats = document.querySelectorAll('.stat h3');
    
    const animateStats = () => {
        stats.forEach((stat, index) => {
            const finalValue = stat.textContent;
            const isNumber = !isNaN(finalValue.replace(/[^0-9]/g, ''));
            
            if (isNumber) {
                const num = parseInt(finalValue.replace(/[^0-9]/g, ''));
                const suffix = finalValue.replace(/[0-9]/g, '');
                let current = 0;
                const increment = num / 50;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= num) {
                        current = num;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current) + suffix;
                }, 30);
            }
        });
    };

    // Trigger animation when stats section is visible
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }
});