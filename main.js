/**
 * Password Generator Application
 * Features: Secure generation, smart strength analysis, toast notifications
 * Author: Password Generator Team
 */

// DOM Elements Selection
const lengthSlider = document.querySelector(".pass-length input"),
    options = document.querySelectorAll(".option input"),
    copyIcon = document.querySelector(".input-box span"),
    passwordInput = document.querySelector(".input-box input"),
    passIndicator = document.querySelector(".pass-indicator"),
    generateBtn = document.querySelector(".generate-btn");

// Character sets for password generation
const characters = {
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

/**
 * Create and show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Toast type: 'success', 'error', 'warning', 'info'
 * @param {number} duration - Duration in milliseconds (default: 3000)
 */
const showToast = (message, type = 'info', duration = 3000) => {
    const existingToasts = document.querySelectorAll('.toast');
    existingToasts.forEach(toast => toast.remove());

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('aria-live', 'polite'); // accessibility
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${getToastIcon(type)}</span>
            <span class="toast-message">${message}</span>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('toast-show'), 100);
    setTimeout(() => {
        if (toast.parentElement) {
            toast.classList.remove('toast-show');
            setTimeout(() => toast.remove(), 300);
        }
    }, duration);
}

/**
 * Get icon for toast type
 */
const getToastIcon = (type) => {
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    return icons[type] || icons.info;
}

/**
 * Secure random number generator
 */
const getSecureRandom = (max) => {
    try {
        const array = new Uint32Array(1);
        crypto.getRandomValues(array);
        return array[0] % max;
    } catch {
        return Math.floor(Math.random() * max);
    }
}

/**
 * Generate password
 */
const generatePassword = () => {
    try {
        let staticPassword = "", randomPassword = "", excludeDuplicate = false;
        let passLength = parseInt(lengthSlider.value);

        if (passLength < 4 || passLength > 50) {
            showToast("Password length must be between 4 and 50 characters", 'error');
            return;
        }

        let selectedOptionsCount = 0;
        options.forEach(option => {
            if (option.checked) {
                if (option.id !== "exc-duplicate" && option.id !== "spaces") {
                    staticPassword += characters[option.id];
                    selectedOptionsCount++;
                } else if (option.id === "spaces") {
                    staticPassword += " ";
                } else if (option.id === "exc-duplicate") {
                    excludeDuplicate = true;
                }
            }
        });

        if (selectedOptionsCount === 0) {
            showToast("Please select at least one character type", 'warning');
            return;
        }

        if (excludeDuplicate && staticPassword.length < passLength) {
            showToast(`Not enough unique characters (${staticPassword.length}) for length (${passLength})`, 'warning');
            return;
        }

        const maxAttempts = passLength * 10;
        let attempts = 0;

        for (let i = 0; i < passLength && attempts < maxAttempts; i++) {
            attempts++;
            let randomChar = staticPassword[getSecureRandom(staticPassword.length)];
            if (excludeDuplicate) {
                if (!randomPassword.includes(randomChar) || randomChar === " ") {
                    randomPassword += randomChar;
                } else {
                    i--;
                }
            } else {
                randomPassword += randomChar;
            }
        }

        if (randomPassword.length < passLength) {
            showToast("Failed to generate password with current settings", 'error');
            return;
        }

        passwordInput.value = randomPassword;
        setTimeout(() => passwordInput.scrollLeft = passwordInput.scrollWidth, 100);
        updatePassIndicator();

    } catch (error) {
        showToast("An error occurred while generating password", 'error');
        console.error(error);
    }
}

/**
 * Calculate password strength
 */
const calculatePasswordStrength = (password) => {
    if (!password) return { score: 0, level: "weak" };
    
    let score = 0;
    const length = password.length;
    
    if (length >= 8) score += 10;
    if (length >= 12) score += 10;
    if (length >= 16) score += 5;
    if (length >= 20) score += 5;

    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSymbols = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);
    const hasSpaces = /\s/.test(password);

    if (hasLower) score += 8;
    if (hasUpper) score += 8;
    if (hasNumbers) score += 8;
    if (hasSymbols) score += 12;
    if (hasSpaces) score += 4;

    const uniqueChars = new Set(password).size;
    const uniqueRatio = uniqueChars / length;
    if (uniqueRatio > 0.8) score += 15;
    else if (uniqueRatio > 0.6) score += 10;
    else if (uniqueRatio > 0.4) score += 5;

    if (/(.)\1{2,}/.test(password)) score -= 5;
    if (/012|123|234|345|456|567|678|789|890/.test(password)) score -= 3;
    if (/abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz/i.test(password)) score -= 3;

    const entropy = Math.log2(Math.pow(uniqueChars, length));
    if (entropy > 60) score += 10;
    else if (entropy > 40) score += 5;

    let level = score >= 75 ? "strong" : score >= 50 ? "medium" : "weak";
    return { score: Math.max(0, Math.min(100, score)), level };
}

/**
 * Update password strength indicator
 */
const updatePassIndicator = () => {
    const password = passwordInput.value;
    const strength = calculatePasswordStrength(password);
    passIndicator.className = "pass-indicator " + strength.level;
    passIndicator.style.setProperty('--strength-width', `${strength.score}%`);
    passIndicator.title = `Password Strength: ${strength.level.toUpperCase()} (${strength.score}/100)`;
}

/**
 * Update slider display
 */
const updateSlider = () => {
    try {
        const lengthValue = parseInt(lengthSlider.value);
        if (isNaN(lengthValue) || lengthValue < 4 || lengthValue > 50) {
            throw new Error("Invalid password length");
        }
        document.querySelector(".pass-length span").innerText = lengthValue;
        generatePassword();
    } catch (error) {
        showToast("Error updating password length", 'error');
        console.error(error);
    }
}

/**
 * Copy password to clipboard
 */
const copyPassword = async () => {
    try {
        if (!passwordInput.value) {
            showToast("No password to copy. Generate a password first!", 'warning');
            return;
        }

        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(passwordInput.value);
        } else {
            const tempInput = document.createElement("textarea");
            tempInput.value = passwordInput.value;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand("copy");
            tempInput.remove();
        }

        copyIcon.innerText = "check";
        copyIcon.style.color = "#48bb78";
        copyIcon.style.transform = "scale(1.1)";
        showToast("Password copied to clipboard! 🎉", 'success');

        setTimeout(() => {
            copyIcon.innerText = "copy_all";
            copyIcon.style.color = "#667eea";
            copyIcon.style.transform = "scale(1)";
        }, 1500);

    } catch (error) {
        showToast("Failed to copy password", 'error');
        console.error(error);
    }
}

/**
 * Handle option changes
 */
const handleOptionChange = () => {
    const characterOptions = Array.from(options).filter(o => !['exc-duplicate', 'spaces'].includes(o.id));
    const selected = characterOptions.filter(o => o.checked);
    if (selected.length === 0) {
        document.getElementById('lowercase').checked = true;
        showToast("At least one character type must be selected. Lowercase enabled.", 'info');
    }
    generatePassword();
}

/**
 * Keyboard shortcuts
 */
const setupKeyboardShortcuts = () => {
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'c' && document.activeElement === passwordInput) {
            e.preventDefault(); copyPassword();
        }
        if ((e.key === 'Enter' || e.key === ' ') && e.target === generateBtn) {
            e.preventDefault(); generatePassword();
        }
        if (e.key === 'g' && !['INPUT','TEXTAREA'].includes(e.target.tagName)) {
            e.preventDefault(); generatePassword();
            showToast("Password generated! (Press 'g' anytime to generate)", 'info', 2000);
        }
    });
}

/**
 * Initialize application
 */
const initializeApp = () => {
    try {
        if (!lengthSlider || !passwordInput || !generateBtn || !copyIcon || !passIndicator) {
            throw new Error("Required DOM elements not found");
        }

        updateSlider();

        copyIcon.addEventListener("click", copyPassword);
        lengthSlider.addEventListener("input", updateSlider);
        generateBtn.addEventListener("click", generatePassword);
        options.forEach(option => option.addEventListener('change', handleOptionChange));

        setupKeyboardShortcuts();

        setTimeout(() => showToast("Password Generator ready!", 'success', 4000), 500);
        console.log("Password Generator initialized successfully");

    } catch (error) {
        console.error("Initialization error:", error);
        showToast("Failed to initialize password generator", 'error');
    }
}

document.addEventListener('DOMContentLoaded', initializeApp);
