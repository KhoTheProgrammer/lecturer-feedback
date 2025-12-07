// Smooth scrolling for anchor links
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

// Intersection Observer for fade-in animations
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

// Observe all feature cards, FAQ items, and steps
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.feature-card, .faq-item, .step, .usage-step'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Download button click tracking
const downloadButton = document.querySelector('.btn-download');
if (downloadButton) {
    downloadButton.addEventListener('click', () => {
        // Show a thank you message
        setTimeout(() => {
            alert('Thank you for downloading! 🎉\n\nNext steps:\n1. Extract the ZIP file\n2. Follow the installation guide below\n3. Enjoy easier lecturer evaluations!');
        }, 100);
    });
}

// Add active state to navigation on scroll
let lastScroll = 0;
const header = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow to header when scrolling
    if (currentScroll > 100) {
        if (header) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    } else {
        if (header) {
            header.style.boxShadow = 'none';
        }
    }
    
    lastScroll = currentScroll;
});

// FAQ accordion functionality (optional enhancement)
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    item.addEventListener('click', () => {
        item.style.background = '#e6f2ff';
        setTimeout(() => {
            item.style.background = '';
        }, 300);
    });
});

// Copy code snippets on click
const codeElements = document.querySelectorAll('code');
codeElements.forEach(code => {
    code.style.cursor = 'pointer';
    code.title = 'Click to copy';
    
    code.addEventListener('click', () => {
        const text = code.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = code.textContent;
            code.textContent = '✓ Copied!';
            code.style.color = '#48bb78';
            
            setTimeout(() => {
                code.textContent = originalText;
                code.style.color = '';
            }, 2000);
        });
    });
});

// Parallax effect for hero image
const heroImage = document.querySelector('.hero-image img');
if (heroImage) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroImage.style.transform = `translateY(${rate}px)`;
    });
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Stats counter animation
const stats = document.querySelectorAll('.stat-number');
const animateStats = () => {
    stats.forEach(stat => {
        const target = stat.textContent;
        const isNumber = !isNaN(target);
        
        if (isNumber) {
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 30);
        }
    });
};

// Trigger stats animation when in view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Mobile menu toggle (if needed in future)
const createMobileMenu = () => {
    // Placeholder for future mobile menu functionality
    console.log('Mobile menu ready');
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createMobileMenu();
    console.log('UNIMA Feedback Extension Website Loaded ✓');
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});
