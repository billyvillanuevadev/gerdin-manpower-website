/**
 * Gerdin Manpower Inc. - Main JavaScript Bundle
 * Compiled from multiple modules for better performance
 */

// ============================================================================
// MOBILE DRAWER NAVIGATION
// ============================================================================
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

// ============================================================================
// NAVBAR SCROLL EFFECTS
// ============================================================================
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

// ============================================================================
// SCROLL ANIMATIONS
// ============================================================================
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

// ============================================================================
// ROTATING TEXT ANIMATION
// ============================================================================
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

// ============================================================================
// JOB APPLICATION MODAL
// ============================================================================
/**
 * Job Application Modal Functionality
 * Handles job application form modal and validation
 */
class JobApplicationModal {
    constructor() {
        this.modal = document.getElementById('job-application-modal');
        this.modalOverlay = document.getElementById('modal-overlay');
        this.closeModalBtn = document.getElementById('close-modal');
        this.cancelBtn = document.getElementById('cancel-btn');
        this.applyButtons = document.querySelectorAll('.apply-btn');
        this.applicationForm = document.getElementById('application-form');

        // Job position and location inputs
        this.jobPositionInput = document.getElementById('job-position');
        this.jobLocationInput = document.getElementById('job-location');

        // Form inputs for validation
        this.firstName = document.getElementById('first-name');
        this.lastName = document.getElementById('last-name');
        this.email = document.getElementById('email');
        this.phone = document.getElementById('phone');
        this.coverLetter = document.getElementById('cover-letter');
        this.resume = document.getElementById('resume');

        this.init();
    }

    openModal(jobTitle, jobLocation) {
        this.modal.classList.remove('hidden');
        this.modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');

        // Pre-fill job information
        if (this.jobPositionInput) this.jobPositionInput.value = jobTitle;
        if (this.jobLocationInput) this.jobLocationInput.value = jobLocation;

        // Trigger modal animation
        setTimeout(() => {
            this.modal.classList.add('modal-open');
        }, 10);
    }

    closeModal() {
        this.modal.classList.remove('modal-open');
        setTimeout(() => {
            this.modal.classList.remove('flex');
            this.modal.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
            // Reset form
            this.applicationForm.reset();
            this.clearErrors();
        }, 300);
    }

    validateForm() {
        let isValid = true;
        this.clearErrors();

        // Validate first name
        if (!this.firstName.value.trim()) {
            this.showError(this.firstName, 'First name is required');
            isValid = false;
        }

        // Validate last name
        if (!this.lastName.value.trim()) {
            this.showError(this.lastName, 'Last name is required');
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!this.email.value.trim()) {
            this.showError(this.email, 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(this.email.value.trim())) {
            this.showError(this.email, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate phone
        if (!this.phone.value.trim()) {
            this.showError(this.phone, 'Contact number is required');
            isValid = false;
        }

        // Validate cover letter
        if (!this.coverLetter.value.trim()) {
            this.showError(this.coverLetter, 'Cover letter is required');
            isValid = false;
        } else if (this.coverLetter.value.trim().length < 50) {
            this.showError(this.coverLetter, 'Cover letter must be at least 50 characters long');
            isValid = false;
        }

        // Validate resume file
        if (!this.resume.files.length) {
            this.showError(this.resume, 'Please upload your resume/CV');
            isValid = false;
        } else {
            const file = this.resume.files[0];
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                this.showError(this.resume, 'Please upload a PDF or Word document');
                isValid = false;
            } else if (file.size > 5 * 1024 * 1024) { // 5MB limit
                this.showError(this.resume, 'File size must be less than 5MB');
                isValid = false;
            }
        }

        return isValid;
    }

    showError(input, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message text-red-600 text-sm mt-1';
        errorDiv.textContent = message;

        input.classList.add('border-red-500');
        input.parentNode.appendChild(errorDiv);
    }

    clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.remove());

        const inputs = document.querySelectorAll('.border-red-500');
        inputs.forEach(input => input.classList.remove('border-red-500'));
    }

    init() {
        if (!this.modal) return;

        // Add event listeners to apply buttons
        this.applyButtons.forEach(button => {
            button.addEventListener('click', () => {
                const jobCard = button.closest('.job-card');
                const jobTitle = jobCard.querySelector('.job-title').textContent.trim();
                const jobLocation = jobCard.querySelector('.job-location').textContent.trim();

                this.openModal(jobTitle, jobLocation);
            });
        });

        // Close modal event listeners
        if (this.closeModalBtn) {
            this.closeModalBtn.addEventListener('click', () => this.closeModal());
        }

        if (this.cancelBtn) {
            this.cancelBtn.addEventListener('click', () => this.closeModal());
        }

        if (this.modalOverlay) {
            this.modalOverlay.addEventListener('click', () => this.closeModal());
        }

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.modal.classList.contains('hidden')) {
                this.closeModal();
            }
        });

        // Form submission
        if (this.applicationForm) {
            this.applicationForm.addEventListener('submit', (e) => {
                e.preventDefault();

                if (this.validateForm()) {
                    // Show success message
                    const submitBtn = document.getElementById('submit-btn');
                    const originalText = submitBtn.textContent;

                    submitBtn.textContent = 'Submitting...';
                    submitBtn.disabled = true;

                    // Simulate form submission (replace with actual submission logic)
                    setTimeout(() => {
                        alert('Your application has been submitted successfully! We will contact you soon.');
                        this.closeModal();

                        // Reset button
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 2000);
                }
            });
        }

        // File input label update
        if (this.resume) {
            this.resume.addEventListener('change', () => {
                const label = document.querySelector('label[for="resume"]');
                if (this.resume.files.length > 0) {
                    label.textContent = `Selected: ${this.resume.files[0].name}`;
                    label.classList.add('text-gerdin-green-600');
                } else {
                    label.textContent = 'Choose file';
                    label.classList.remove('text-gerdin-green-600');
                }
            });
        }
    }
}

// ============================================================================
// INITIALIZATION
// ============================================================================
/**
 * Initialize all modules when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    new MobileDrawer();
    new NavbarScroll();
    new ScrollAnimations();
    new RotatingText();
    new JobApplicationModal();
});

// Also initialize scroll animations if the page is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ScrollAnimations();
    });
} else {
    new ScrollAnimations();
}