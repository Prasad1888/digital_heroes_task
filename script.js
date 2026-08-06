// Render Icons
lucide.createIcons();

// Client-side Validation Logic
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMsg = document.getElementById('formSuccess');

    // Reset field error displays
    nameError.style.display = 'none';
    emailError.style.display = 'none';
    messageError.style.display = 'none';
    successMsg.style.display = 'none';

    // Validate Name
    if (!name.value.trim()) {
        nameError.style.display = 'block';
        isValid = false;
    }

    // Validate Email Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        emailError.style.display = 'block';
        isValid = false;
    }

    // Validate Message
    if (!message.value.trim()) {
        messageError.style.display = 'block';
        isValid = false;
    }

    // If Valid, trigger success
    if (isValid) {
        successMsg.style.display = 'block';
        this.reset();
    }
});