/**
 * Scroll Animations
 * Handles fade-in animations when elements come into view
 */

class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll('.fade-in-section, .fade-in-up, .fade-in-left, .fade-in-right');
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.init();
    }

    createObserver() {
        return new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add a small delay for staggered animations
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);

                    this.observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);
    }

    init() {
        if (this.animatedElements.length === 0) return;

        this.observer = this.createObserver();

        this.animatedElements.forEach(element => {
            this.observer.observe(element);
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimations();
});

// Also initialize if the page is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ScrollAnimations();
    });
} else {
    new ScrollAnimations();
}