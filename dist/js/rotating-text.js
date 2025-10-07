/**
 * Rotating Text Animation for Hero Section
 * Handles the rotating content in the hero section of the homepage
 * Content is now defined in HTML for better CMS compatibility
 */

class RotatingText {
    constructor() {
        this.heroContents = document.querySelectorAll('.hero-content');
        this.currentIndex = 0;

        this.init();
    }

    rotateContent() {
        // Remove active class from current content
        this.heroContents[this.currentIndex].classList.remove('active');

        // Move to next content
        this.currentIndex = (this.currentIndex + 1) % this.heroContents.length;

        // Add active class to next content
        this.heroContents[this.currentIndex].classList.add('active');
    }

    init() {
        if (!this.heroContents.length) return;

        // Ensure first content is active
        this.heroContents[0].classList.add('active');

        // Start rotation after page load
        setTimeout(() => {
            setInterval(() => this.rotateContent(), 5000); // Change every 5 seconds
        }, 3000); // Wait 3 seconds before starting rotation
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new RotatingText();
});