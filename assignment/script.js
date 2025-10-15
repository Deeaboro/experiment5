document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const successMessage = document.getElementById('successMessage');

    // Function to display an error message
    const setError = (element, message) => {
        const inputGroup = element.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');

        errorDisplay.textContent = message;
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
    };

    // Function to clear an error message
    const clearError = (element) => {
        const inputGroup = element.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');

        errorDisplay.textContent = '';
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
    };

    // Main validation function
    const validateInputs = () => {
        let isValid = true;

        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value;
        const confirmPasswordValue = confirmPasswordInput.value;

        successMessage.textContent = '';

        // Name validation
        if (nameValue === '') {
            setError(nameInput, 'Full Name is required.');
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Email validation
        if (emailValue === '') {
            setError(emailInput, 'Email is required.');
            isValid = false;
        } else if (!isValidEmail(emailValue)) {
            setError(emailInput, 'Provide a valid email address.');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Password validation
        if (passwordValue === '') {
            setError(passwordInput, 'Password is required.');
            isValid = false;
        } else {
            clearError(passwordInput);
        }

        // Confirm password validation
        if (confirmPasswordValue === '') {
            setError(confirmPasswordInput, 'Confirm your password.');
            isValid = false;
        } else if (confirmPasswordValue !== passwordValue) {
            setError(confirmPasswordInput, 'Passwords do not match.');
            isValid = false;
        } else {
            clearError(confirmPasswordInput);
        }

        return isValid;
    };

    // Email format check
    const isValidEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    // Handle form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateInputs()) {
            successMessage.textContent = 'Registration successful! Form will not submit (demo).';
            form.reset();

            // Remove success classes after 3 seconds
            setTimeout(() => {
                document.querySelectorAll('.form-group').forEach(group => group.classList.remove('success'));
                successMessage.textContent = '';
            }, 3000);
        }
    });

    // Optional: real-time validation on blur
    [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach(input => {
        input.addEventListener('blur', () => {
            validateInputs();
        });
    });
});
