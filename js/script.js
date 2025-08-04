// ===== LOADING ANIMATION =====
window.addEventListener('load', function () {
    const loading = document.querySelector('.loading');
    if (loading) {
        loading.classList.add('fade-out');
        setTimeout(() => {
            loading.remove();
        }, 500);
    }
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 200;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString();
            }
        }, 10);
    });
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');

            // Animate counters when hero section is visible
            if (entry.target.classList.contains('hero-stats')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// ===== SCROLL ANIMATIONS =====
document.addEventListener('DOMContentLoaded', function () {
    // Add animation classes to elements
    const animateElements = document.querySelectorAll(
        '.feature-card, .testimonial-card, .hero-stats'
    );

    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // Animate hero stats on load
    setTimeout(() => {
        animateCounters();
    }, 1000);
});

// ===== SMOOTH SCROLLING =====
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

// ===== MOBILE MENU CLOSE ON LINK CLICK =====
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            bootstrap.Collapse.getInstance(navbarCollapse).hide();
        }
    });
});

// ===== FORM VALIDATION & ENHANCEMENT =====
function enhanceForms() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            // Add your form validation logic here
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                    input.classList.add('is-valid');
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields.');
            }
        });
    });
}

// ===== LAZY LOADING IMAGES =====
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===== INITIALIZE ALL FUNCTIONS =====
document.addEventListener('DOMContentLoaded', function () {
    enhanceForms();
    lazyLoadImages();

    // Add loading animation HTML if not present
    if (!document.querySelector('.loading')) {
        const loading = document.createElement('div');
        loading.className = 'loading';
        loading.innerHTML = '<div class="spinner"></div>';
        document.body.prepend(loading);
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
let ticking = false;

function updateOnScroll() {
    // Throttle scroll events
    if (!ticking) {
        requestAnimationFrame(() => {
            // Add scroll-based animations here
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', updateOnScroll);

// ===== ERROR HANDLING =====
window.addEventListener('error', function (e) {
    console.error('An error occurred:', e.error);
    // You can add error reporting here
});

// ===== ACCESSIBILITY ENHANCEMENTS =====
document.addEventListener('keydown', function (e) {
    // Skip to main content with Tab key
    if (e.key === 'Tab' && !e.shiftKey && document.activeElement === document.body) {
        const mainContent = document.querySelector('main') || document.querySelector('.hero-section');
        if (mainContent) {
            mainContent.focus();
        }
    }
});

// ===== UTILITY FUNCTIONS =====
const utils = {
    // Debounce function
    debounce: function (func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function
    throttle: function (func, limit) {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Format number with commas
    formatNumber: function (num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    // Check if element is in viewport
    isInViewport: function (element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};

// ===== ADVANCED ANIMATIONS =====
class AnimationController {
    constructor() {
        this.animatedElements = new Set();
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
    }

    setupScrollAnimations() {
        const elements = document.querySelectorAll('[data-animate]');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                    const animationType = entry.target.dataset.animate;
                    this.animateElement(entry.target, animationType);
                    this.animatedElements.add(entry.target);
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => observer.observe(el));
    }

    animateElement(element, type) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    setupHoverEffects() {
        document.querySelectorAll('.feature-card, .testimonial-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
}

// ===== INITIALIZE ANIMATION CONTROLLER =====
document.addEventListener('DOMContentLoaded', () => {
    new AnimationController();
});

// ===== DONATION TRACKING =====
class DonationTracker {
    constructor() {
        this.goalAmount = 100000; // $100,000 goal
        this.currentAmount = 67450; // Current donations
        this.init();
    }

    init() {
        this.updateProgressBar();
        this.animateProgress();
    }

    updateProgressBar() {
        const progressBar = document.querySelector('.donation-progress');
        if (progressBar) {
            const percentage = (this.currentAmount / this.goalAmount) * 100;
            progressBar.style.width = `${percentage}%`;
        }
    }

    animateProgress() {
        // Animate donation amount counter
        const donationCounter = document.querySelector('.donation-amount');
        if (donationCounter) {
            this.animateValue(donationCounter, 0, this.currentAmount, 2000);
        }
    }

    animateValue(element, start, end, duration) {
        const range = end - start;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = start + (range * this.easeOut(progress));

            element.textContent = `$${Math.floor(current).toLocaleString()}`;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    easeOut(t) {
        return 1 - Math.pow(1 - t, 3);
    }
}

// ===== NEWSLETTER SUBSCRIPTION =====
class NewsletterManager {
    constructor() {
        this.init();
    }

    init() {
        const forms = document.querySelectorAll('.newsletter-form');
        forms.forEach(form => {
            form.addEventListener('submit', this.handleSubmit.bind(this));
        });
    }

    async handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const email = form.querySelector('input[type="email"]').value;

        if (this.validateEmail(email)) {
            try {
                await this.subscribeUser(email);
                this.showSuccess(form);
            } catch (error) {
                this.showError(form, 'Subscription failed. Please try again.');
            }
        } else {
            this.showError(form, 'Please enter a valid email address.');
        }
    }

    validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    async subscribeUser(email) {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() > 0.1) { // 90% success rate
                    resolve({ success: true });
                } else {
                    reject(new Error('Network error'));
                }
            }, 1000);
        });
    }

    showSuccess(form) {
        const message = form.querySelector('.form-message') || this.createMessage(form);
        message.textContent = 'Thank you for subscribing!';
        message.className = 'form-message alert alert-success';
        form.reset();
    }

    showError(form, text) {
        const message = form.querySelector('.form-message') || this.createMessage(form);
        message.textContent = text;
        message.className = 'form-message alert alert-danger';
    }

    createMessage(form) {
        const message = document.createElement('div');
        form.appendChild(message);
        return message;
    }
}

// ===== SOCIAL SHARING =====
class SocialShare {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('[data-share]').forEach(button => {
            button.addEventListener('click', this.handleShare.bind(this));
        });
    }

    handleShare(e) {
        e.preventDefault();
        const platform = e.target.dataset.share;
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(document.title);
        const text = encodeURIComponent('Check out Basti Ki Pathshala Foundation - Making education accessible to all!');

        let shareUrl = '';

        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                break;
            case 'whatsapp':
                shareUrl = `https://wa.me/?text=${text}%20${url}`;
                break;
        }

        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    }
}

// ===== SEARCH FUNCTIONALITY =====
class SearchManager {
    constructor() {
        this.searchInput = document.querySelector('.search-input');
        this.searchResults = document.querySelector('.search-results');
        this.init();
    }

    init() {
        if (this.searchInput) {
            this.searchInput.addEventListener('input',
                utils.debounce(this.handleSearch.bind(this), 300)
            );
        }
    }

    handleSearch(e) {
        const query = e.target.value.trim().toLowerCase();

        if (query.length < 2) {
            this.hideResults();
            return;
        }

        // Simulate search results
        const results = this.searchContent(query);
        this.displayResults(results);
    }

    searchContent(query) {
        const content = [
            { title: 'About Our Mission', url: '/about.html', excerpt: 'Learn about our educational mission...' },
            { title: 'Donation Information', url: '/donate.html', excerpt: 'Help us make a difference...' },
            { title: 'Our Certificates', url: '/certificates.html', excerpt: 'View our official certifications...' }
        ];

        return content.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.excerpt.toLowerCase().includes(query)
        );
    }

    displayResults(results) {
        if (!this.searchResults) return;

        if (results.length === 0) {
            this.searchResults.innerHTML = '<div class="no-results">No results found</div>';
        } else {
            this.searchResults.innerHTML = results.map(result => `
                <div class="search-result">
                    <h6><a href="${result.url}">${result.title}</a></h6>
                    <p>${result.excerpt}</p>
                </div>
            `).join('');
        }

        this.searchResults.style.display = 'block';
    }

    hideResults() {
        if (this.searchResults) {
            this.searchResults.style.display = 'none';
        }
    }
}

// ===== COOKIE CONSENT =====
class CookieConsent {
    constructor() {
        this.cookieName = 'bkp_cookie_consent';
        this.init();
    }

    init() {
        if (!this.hasConsent()) {
            this.showBanner();
        }
    }

    hasConsent() {
        return localStorage.getItem(this.cookieName) === 'true';
    }

    showBanner() {
        const banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.innerHTML = `
            <div class="cookie-content">
                <p>We use cookies to enhance your experience on our website. By continuing to use this site, you agree to our use of cookies.</p>
                <div class="cookie-actions">
                    <button class="btn btn-primary btn-sm accept-cookies">Accept</button>
                    <button class="btn btn-outline-secondary btn-sm decline-cookies">Decline</button>
                </div>
            </div>
        `;

        document.body.appendChild(banner);

        banner.querySelector('.accept-cookies').addEventListener('click', () => {
            this.setConsent(true);
            banner.remove();
        });

        banner.querySelector('.decline-cookies').addEventListener('click', () => {
            this.setConsent(false);
            banner.remove();
        });
    }

    setConsent(accepted) {
        localStorage.setItem(this.cookieName, accepted.toString());
    }
}

// ===== INITIALIZE ALL MANAGERS =====
document.addEventListener('DOMContentLoaded', function () {
    new DonationTracker();
    new NewsletterManager();
    new SocialShare();
    new SearchManager();
    new CookieConsent();
});

// ===== PROGRESSIVE WEB APP SUPPORT =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// ===== ANALYTICS TRACKING =====
class Analytics {
    constructor() {
        this.init();
    }

    init() {
        this.trackPageView();
        this.trackClicks();
        this.trackScroll();
    }

    trackPageView() {
        // Track page views
        this.track('page_view', {
            page_title: document.title,
            page_location: window.location.href
        });
    }

    trackClicks() {
        document.addEventListener('click', (e) => {
            if (e.target.matches('.btn-primary, .btn-warning')) {
                this.track('button_click', {
                    button_text: e.target.textContent.trim(),
                    button_class: e.target.className
                });
            }
        });
    }

    trackScroll() {
        let maxScroll = 0;

        window.addEventListener('scroll', utils.throttle(() => {
            const scrollPercent = Math.round(
                (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
            );

            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;

                if (scrollPercent >= 25 && scrollPercent < 50) {
                    this.track('scroll_depth', { depth: '25%' });
                } else if (scrollPercent >= 50 && scrollPercent < 75) {
                    this.track('scroll_depth', { depth: '50%' });
                } else if (scrollPercent >= 75 && scrollPercent < 90) {
                    this.track('scroll_depth', { depth: '75%' });
                } else if (scrollPercent >= 90) {
                    this.track('scroll_depth', { depth: '90%' });
                }
            }
        }, 500));
    }

    track(eventName, parameters) {
        // Send to your analytics service
        console.log(`Analytics: ${eventName}`, parameters);

        // Example: Google Analytics 4
        // gtag('event', eventName, parameters);
    }
}

// Initialize Analytics
document.addEventListener('DOMContentLoaded', () => {
    new Analytics();
});

// ===== EXPORT UTILITIES =====
window.BKPFoundation = {
    utils,
    AnimationController,
    DonationTracker,
    NewsletterManager,
    SocialShare,
    SearchManager,
    CookieConsent,
    Analytics
};