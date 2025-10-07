/**
 * Navbar Scroll Effects
 * Handles navbar appearance changes on scroll
 */

class NavbarScroll {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.companyName = document.getElementById('company-name');
        this.companyTagline = document.getElementById('company-tagline');
        this.mobileMenuButton = document.getElementById('mobile-menu-button');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.navActiveLinks = document.querySelectorAll('.nav-link-active');

        this.init();
    }

    updateNavbarOnScroll() {
        if (window.scrollY > 50) { // When scrolled down 50px
            // Add white background and shadow
            this.navbar.classList.remove('bg-transparent');
            this.navbar.classList.add('bg-white', 'shadow-lg');

            // Change text colors to dark (black/gray)
            this.companyName.classList.remove('text-white');
            this.companyName.classList.add('text-black');
            this.companyTagline.classList.remove('text-white');
            this.companyTagline.classList.add('text-gray-600');

            // Change mobile button color to dark
            this.mobileMenuButton.classList.remove('text-white', 'hover:text-gerdin-green-200');
            this.mobileMenuButton.classList.add('text-gray-700', 'hover:text-gerdin-dark-green');

            // Change nav link colors to dark with hover effects
            this.navLinks.forEach(link => {
                link.style.color = '#374151'; // gray-700
                link.onmouseenter = () => link.style.color = 'rgb(10, 124, 11)'; // dark green hover
                link.onmouseleave = () => link.style.color = '#374151'; // back to gray
            });

            this.navActiveLinks.forEach(link => {
                link.style.color = 'rgb(10, 124, 11)'; // gerdin-dark-green
                link.onmouseenter = () => link.style.color = 'rgb(8, 100, 9)'; // darker green hover
                link.onmouseleave = () => link.style.color = 'rgb(10, 124, 11)'; // back to dark green
            });
        } else {
            // Remove white background and shadow
            this.navbar.classList.remove('bg-white', 'shadow-lg');
            this.navbar.classList.add('bg-transparent');

            // Change text colors back to white
            this.companyName.classList.remove('text-black');
            this.companyName.classList.add('text-white');
            this.companyTagline.classList.remove('text-gray-600');
            this.companyTagline.classList.add('text-white');

            // Change mobile button color back to white
            this.mobileMenuButton.classList.remove('text-gray-700', 'hover:text-gerdin-dark-green');
            this.mobileMenuButton.classList.add('text-white', 'hover:text-gerdin-green-200');

            // Change nav link colors back to white with hover effects
            this.navLinks.forEach(link => {
                link.style.color = 'white';
                link.onmouseenter = () => link.style.color = '#c5ffbc'; // light green hover
                link.onmouseleave = () => link.style.color = 'white'; // back to white
            });

            this.navActiveLinks.forEach(link => {
                link.style.color = 'white';
                link.onmouseenter = () => link.style.color = '#c5ffbc'; // light green hover
                link.onmouseleave = () => link.style.color = 'white'; // back to white
            });
        }
    }

    init() {
        if (!this.navbar) return;

        // Initial call to set correct state
        this.updateNavbarOnScroll();

        // Add scroll listener
        window.addEventListener('scroll', () => this.updateNavbarOnScroll());
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new NavbarScroll();
});