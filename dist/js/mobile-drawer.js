/**
 * Mobile Drawer Navigation
 * Handles the mobile drawer menu functionality
 */

class MobileDrawer {
    constructor() {
        this.mobileMenuButton = document.getElementById('mobile-menu-button');
        this.mobileDrawer = document.getElementById('mobile-drawer');
        this.mobileDrawerOverlay = document.getElementById('mobile-drawer-overlay');
        this.closeDrawerButton = document.getElementById('close-drawer');

        this.init();
    }

    openDrawer() {
        this.mobileDrawerOverlay.classList.remove('hidden');
        this.mobileDrawer.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    closeDrawer() {
        this.mobileDrawer.classList.add('translate-x-full');
        this.mobileDrawerOverlay.classList.add('hidden');
        document.body.style.overflow = ''; // Restore background scrolling
    }

    init() {
        if (!this.mobileMenuButton || !this.mobileDrawer) return;

        // Event listeners for drawer
        this.mobileMenuButton.addEventListener('click', () => this.openDrawer());
        this.closeDrawerButton.addEventListener('click', () => this.closeDrawer());
        this.mobileDrawerOverlay.addEventListener('click', () => this.closeDrawer());

        // Close drawer when clicking on a navigation link
        const drawerLinks = this.mobileDrawer.querySelectorAll('a');
        drawerLinks.forEach(link => {
            link.addEventListener('click', () => this.closeDrawer());
        });

        // Close drawer on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.mobileDrawer.classList.contains('translate-x-full')) {
                this.closeDrawer();
            }
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MobileDrawer();
});