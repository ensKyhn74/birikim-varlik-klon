// Carousel Functionality
class HeroCarousel {
    constructor() {
        this.slides = document.querySelectorAll('.hero-slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 seconds

        this.init();
    }

    init() {
        // Event listeners for buttons
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // Event listeners for indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });

        // Auto-play carousel
        this.startAutoPlay();

        // Pause on hover
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => this.stopAutoPlay());
            heroSection.addEventListener('mouseleave', () => this.startAutoPlay());
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });
    }

    goToSlide(index) {
        // Remove active class from all slides and indicators
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.indicators.forEach(indicator => indicator.classList.remove('active'));

        // Add active class to current slide and indicator
        this.slides[index].classList.add('active');
        this.indicators[index].classList.add('active');

        this.currentSlide = index;
    }

    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }

    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Mobile Menu Toggle
class MobileMenu {
    constructor() {
        this.toggleBtn = document.querySelector('.mobile-menu-toggle');
        this.navMenu = document.querySelector('.nav-menu');

        if (this.toggleBtn && this.navMenu) {
            this.toggleBtn.addEventListener('click', () => this.toggleMenu());
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!this.navMenu.contains(e.target) && 
                    !this.toggleBtn.contains(e.target) && 
                    this.navMenu.classList.contains('active')) {
                    this.closeMenu();
                }
            });

            // Close menu when clicking on a link (but not dropdown toggles)
            const navLinks = this.navMenu.querySelectorAll('a');
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    // Don't close if clicking on a dropdown parent link
                    const parentItem = link.closest('.has-dropdown');
                    if (!parentItem || window.innerWidth <= 768) {
                        // On mobile, allow dropdown toggle
                        if (parentItem && window.innerWidth <= 768) {
                            e.preventDefault();
                            parentItem.classList.toggle('active');
                        } else {
                            this.closeMenu();
                        }
                    }
                });
            });
        }
    }

    toggleMenu() {
        this.navMenu.classList.toggle('active');
        this.toggleBtn.classList.toggle('active');
    }

    closeMenu() {
        this.navMenu.classList.remove('active');
        this.toggleBtn.classList.remove('active');
        // Close all dropdowns
        const dropdowns = this.navMenu.querySelectorAll('.has-dropdown');
        dropdowns.forEach(item => item.classList.remove('active'));
    }
}

// Language Selector
class LanguageSelector {
    constructor() {
        this.selector = document.querySelector('.language-selector');
        
        if (this.selector) {
            const langOptions = this.selector.querySelectorAll('.lang-option');
            langOptions.forEach(option => {
                option.addEventListener('click', (e) => {
                    e.preventDefault();
                    // Toggle active language
                    const active = this.selector.querySelector('.lang-active');
                    if (active) {
                        active.classList.remove('lang-active');
                        active.classList.add('lang-option');
                    }
                    option.classList.remove('lang-option');
                    option.classList.add('lang-active');
                });
            });
        }
    }
}

// Smooth Scroll for Navigation Links
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Mesajınız gönderildi!');
        contactForm.reset();
    });
}

// Debt Inquiry Form Handler
const debtInquiryForm = document.getElementById('debtInquiryForm');
if (debtInquiryForm) {
    debtInquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Borç sorgulama talebiniz gönderildi!');
        debtInquiryForm.reset();
    });
}

// Asset Sales Form Handler
const assetSalesForm = document.getElementById('assetSalesForm');
if (assetSalesForm) {
    assetSalesForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Mesajınız gönderildi!');
        assetSalesForm.reset();
    });
}

// Legal Application Form Handler
const legalApplicationForm = document.getElementById('legalApplicationForm');
if (legalApplicationForm) {
    legalApplicationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Başvurunuz gönderildi!');
        legalApplicationForm.reset();
        // Reset file upload label
        const fileUploadText = document.getElementById('fileUploadText');
        if (fileUploadText) {
            fileUploadText.textContent = 'Dosya seçilmedi';
        }
    });

    // File upload label update
    const fileInput = document.getElementById('resume');
    const fileUploadText = document.getElementById('fileUploadText');
    if (fileInput && fileUploadText) {
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                fileUploadText.textContent = e.target.files[0].name;
            } else {
                fileUploadText.textContent = 'Dosya seçilmedi';
            }
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HeroCarousel();
    new MobileMenu();
    new LanguageSelector();
    initSmoothScroll();
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            const navMenu = document.querySelector('.nav-menu');
            const toggleBtn = document.querySelector('.mobile-menu-toggle');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (toggleBtn) {
                    toggleBtn.classList.remove('active');
                }
            }
        }
    }, 250);
});
