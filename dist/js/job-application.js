// Job Application Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('job-application-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeModalBtn = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel-btn');
    const applyButtons = document.querySelectorAll('.apply-btn');
    const applicationForm = document.getElementById('application-form');

    // Job position and location inputs
    const jobPositionInput = document.getElementById('job-position');
    const jobLocationInput = document.getElementById('job-location');

    // Form inputs for validation
    const firstName = document.getElementById('first-name');
    const lastName = document.getElementById('last-name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const coverLetter = document.getElementById('cover-letter');
    const resume = document.getElementById('resume');

    // Open modal function
    function openModal(jobTitle, jobLocation) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');

        // Pre-fill job information
        if (jobPositionInput) jobPositionInput.value = jobTitle;
        if (jobLocationInput) jobLocationInput.value = jobLocation;

        // Trigger modal animation
        setTimeout(() => {
            modal.classList.add('modal-open');
        }, 10);
    }

    // Close modal function
    function closeModal() {
        modal.classList.remove('modal-open');
        setTimeout(() => {
            modal.classList.remove('flex');
            modal.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
            // Reset form
            applicationForm.reset();
            clearErrors();
        }, 300);
    }

    // Add event listeners to apply buttons
    applyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const jobCard = this.closest('.job-card');
            const jobTitle = jobCard.querySelector('.job-title').textContent.trim();
            const jobLocation = jobCard.querySelector('.job-location').textContent.trim();

            openModal(jobTitle, jobLocation);
        });
    });

    // Close modal event listeners
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Form validation
    function validateForm() {
        let isValid = true;
        clearErrors();

        // Validate first name
        if (!firstName.value.trim()) {
            showError(firstName, 'First name is required');
            isValid = false;
        }

        // Validate last name
        if (!lastName.value.trim()) {
            showError(lastName, 'Last name is required');
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError(email, 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate phone
        if (!phone.value.trim()) {
            showError(phone, 'Contact number is required');
            isValid = false;
        }

        // Validate cover letter
        if (!coverLetter.value.trim()) {
            showError(coverLetter, 'Cover letter is required');
            isValid = false;
        } else if (coverLetter.value.trim().length < 50) {
            showError(coverLetter, 'Cover letter must be at least 50 characters long');
            isValid = false;
        }

        // Validate resume file
        if (!resume.files.length) {
            showError(resume, 'Please upload your resume/CV');
            isValid = false;
        } else {
            const file = resume.files[0];
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                showError(resume, 'Please upload a PDF or Word document');
                isValid = false;
            } else if (file.size > 5 * 1024 * 1024) { // 5MB limit
                showError(resume, 'File size must be less than 5MB');
                isValid = false;
            }
        }

        return isValid;
    }

    // Show error function
    function showError(input, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message text-red-600 text-sm mt-1';
        errorDiv.textContent = message;

        input.classList.add('border-red-500');
        input.parentNode.appendChild(errorDiv);
    }

    // Clear errors function
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.remove());

        const inputs = document.querySelectorAll('.border-red-500');
        inputs.forEach(input => input.classList.remove('border-red-500'));
    }

    // Form submission
    if (applicationForm) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (validateForm()) {
                // Show success message
                const submitBtn = document.getElementById('submit-btn');
                const originalText = submitBtn.textContent;

                submitBtn.textContent = 'Submitting...';
                submitBtn.disabled = true;

                // Simulate form submission (replace with actual submission logic)
                setTimeout(() => {
                    alert('Your application has been submitted successfully! We will contact you soon.');
                    closeModal();

                    // Reset button
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
    }

    // File input label update
    if (resume) {
        resume.addEventListener('change', function() {
            const label = document.querySelector('label[for="resume"]');
            if (this.files.length > 0) {
                label.textContent = `Selected: ${this.files[0].name}`;
                label.classList.add('text-gerdin-green-600');
            } else {
                label.textContent = 'Choose file';
                label.classList.remove('text-gerdin-green-600');
            }
        });
    }
});