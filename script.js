// Typing animation configuration (using Typed.js)
let typed;

// Theme toggle
const themeToggle = document.getElementById('themeToggle');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initTyped();
    initSmoothScroll();
    initScrollAnimations();
    initContactForm();
    initClocks();
});

// Typed.js typing animation
function initTyped() {
    typed = new Typed('#typing-text', {
        strings: [
            'Frontend Developer^300',
            'Web Developer^300', 
            'AI/ML Enthusiast^300'
        ],
        stringsElement: null,
        typeSpeed: 80,
        backSpeed: 50,
        loop: true,
        loopCount: Infinity,
        showCursor: true,
        cursorChar: '|',
        attr: null,
        contentType: 'html',
        callback: function() {},
        preStringTyped: function() {},
        onStringTyped: function() {},
        resetCallback: function() {},
        onBegin: function() {},
        onComplete: function() {},
        onLastStringBackspaced: function() {},
        onTypingPaused: function() {},
        onTypingResumed: function() {},
        onDestroy: function() {}
    });
}

// Theme toggle functionality
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateToggleIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    if (typed) typed.stop();
    setTimeout(() => {
        updateToggleIcon(newTheme);
        if (typed) typed.start();
    }, 300);
}

function updateToggleIcon(theme) {
    const darkIconEl = themeToggle.querySelector('.dark-icon');
    const lightIconEl = themeToggle.querySelector('.light-icon');
    if (theme === 'dark') {
        darkIconEl.style.opacity = '0';
        lightIconEl.style.opacity = '1';
    } else {
        darkIconEl.style.opacity = '1';
        lightIconEl.style.opacity = '0';
    }
}

themeToggle.addEventListener('click', toggleTheme);

// Smooth scrolling for navigation links
function initSmoothScroll() {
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
}

// Scroll animations with Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('fade-hidden');
        observer.observe(section);
    });
}

// Contact form handling
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for your message! I\'ll get back to you soon.');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Digital clocks functionality - User's local time and Nepal time dynamically
function initClocks() {
    function updateClock() {
        const now = new Date();

        const timeOptions = {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };

        const dateOptions = {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        };

        // User's local time
        const localTimeEl = document.getElementById('local-time');
        const localDateEl = document.getElementById('local-date');
        if (localTimeEl) localTimeEl.textContent = now.toLocaleTimeString('en-US', timeOptions);
        if (localDateEl) localDateEl.textContent = now.toLocaleDateString('en-US', dateOptions);

        // Nepal Time using timezone property (Robust and accurate for +5:45 regardless of user's timezone)
        const nepalTimeEl = document.getElementById('nepal-time');
        const nepalDateEl = document.getElementById('nepal-date');
        
        if (nepalTimeEl) {
            try {
                nepalTimeEl.textContent = now.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'Asia/Kathmandu' });
            } catch (e) {
                // Fallback if formatting with timezone is completely unsupported (very rare)
                const nepalOffsetMs = 5.75 * 60 * 60 * 1000; 
                const globalUTC = now.getTime() + (now.getTimezoneOffset() * 60000);
                const nepalFallback = new Date(globalUTC + nepalOffsetMs);
                nepalTimeEl.textContent = nepalFallback.toLocaleTimeString('en-US', timeOptions);
            }
        }

        if (nepalDateEl) {
            try {
                nepalDateEl.textContent = now.toLocaleDateString('en-US', { ...dateOptions, timeZone: 'Asia/Kathmandu' });
            } catch (e) {
                // Fallback for date
                const nepalOffsetMs = 5.75 * 60 * 60 * 1000; 
                const globalUTC = now.getTime() + (now.getTimezoneOffset() * 60000);
                const nepalFallback = new Date(globalUTC + nepalOffsetMs);
                nepalDateEl.textContent = nepalFallback.toLocaleDateString('en-US', dateOptions);
            }
        }
    }

    updateClock();
    setInterval(updateClock, 1000);
}

// Add hover effects to project cards
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
