// Navbar Scroll Effect
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Countdown is now handled by countdown.js
    // No need to initialize here

    // Initialize Testimonial Carousel
    const testimonialCarousel = document.querySelector('#testimonial-carousel');
    if (testimonialCarousel) {
        new bootstrap.Carousel(testimonialCarousel, {
            interval: 5000
        });
    }

    // Initialize Gallery Lightbox
    initGalleryLightbox();

    // Initialize Scroll Animations
    initScrollAnimations();

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Scroll Animations Function
function initScrollAnimations() {
    // Select elements to animate
    const animatedElements = document.querySelectorAll(
        '.section-title, .speaker-card, .ticket-card, .testimonial-card, .venue-details'
    );
    
    // Set up Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Add animation classes when element is in viewport
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
                // Remove from observation once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,  // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -100px 0px'  // Negative margin to trigger before fully in viewport
    });
    
    // Observe each element
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Gallery Lightbox Function
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const body = document.body;
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').getAttribute('src');
            
            // Create lightbox elements
            const lightbox = document.createElement('div');
            lightbox.classList.add('lightbox');
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img src="${imgSrc}" alt="Gallery Image">
                </div>
            `;
            
            // Add lightbox to body
            body.appendChild(lightbox);
            body.classList.add('lightbox-open');
            
            // Close lightbox on click
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                    body.removeChild(lightbox);
                    body.classList.remove('lightbox-open');
                }
            });
        });
    });
}

// Form validation for newsletter and registration forms
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('.needs-validation');
    
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                // For demo purposes, prevent actual submission
                event.preventDefault();
                
                // Show success message
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Processing...';
                
                setTimeout(() => {
                    const formWrapper = form.closest('.form-wrapper');
                    const successMessage = document.createElement('div');
                    successMessage.classList.add('alert', 'alert-success', 'mt-3', 'animate-fadeInUp');
                    successMessage.innerHTML = 'Success! Thank you for your submission.';
                    
                    formWrapper.appendChild(successMessage);
                    
                    form.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    setTimeout(() => {
                        formWrapper.removeChild(successMessage);
                    }, 5000);
                }, 1500);
            }
            
            form.classList.add('was-validated');
        }, false);
    });
}); 