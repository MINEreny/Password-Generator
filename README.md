# 🔐 Password Generator

A **secure, customizable, and responsive password generator** built with **HTML, CSS, and JavaScript**.  
This project allows users to generate strong passwords with dynamic options, copy functionality, and a live strength indicator.

---

## 📝 Features

- **Dynamic Password Generation**
  - Supports lowercase, uppercase, numbers, symbols, and spaces.
  - Option to **exclude duplicate characters**.
  - Adjustable password length (4–50 characters).
  
- **Password Strength Indicator**
  - Visual indicator updates in real-time.
  - Calculates strength based on length, character variety, and complexity.
  
- **Secure Randomness**
  - Uses `crypto.getRandomValues()` for **cryptographically secure randomness**.
  
- **Copy to Clipboard**
  - One-click copy feature.
  - Provides visual feedback on success.

- **Responsive & Modern UI**
  - Glassmorphism design with gradients.
  - Mobile-friendly layout.
  - Accessible with keyboard support and focus states.

---

## ⚙️ How to Use

1. Open `index.html` in a modern browser.
2. Adjust the **password length** using the slider.
3. Select the desired **character types**:
   - Lowercase (a–z)
   - Uppercase (A–Z)
   - Numbers (0–9)
   - Symbols (!@#$)
   - Spaces
   - Exclude Duplicates
4. Click **Generate Password**.
5. Copy the password using the **copy icon** or `Ctrl + C`.

---

## 🚀 Technical Details

- **Randomness**
  - Uses `crypto.getRandomValues()` instead of `Math.random()` for stronger randomness.
  
- **Strength Calculation**
  - Password length contributes to 40% of score.
  - Character diversity (lowercase, uppercase, numbers, symbols) adds up to 60%.
  - Strength levels:
    - Weak: < 40%
    - Medium: 40–70%
    - Strong: 70–100%
    
- **Duplicate Handling**
  - If "Exclude Duplicates" is selected, repeated characters are avoided except for spaces.

- **Accessibility**
  - Keyboard-friendly interactions:
    - `Enter` or `Space` triggers password generation when the button is focused.
    - `Ctrl + C` copies the password.
  - Focus states for all interactive elements.
  
- **Responsive Design**
  - Works on mobile and desktop screens.
  - Adjusts layout dynamically for smaller viewports.

---

## 🔧 Future Improvements

- Add **themes** (dark/light mode).
- Save **password history** locally.
- Add **password pattern options** (e.g., pronounceable, custom rules).

---

## ⚖️ License

This project is **free to use and modify** for educational purposes.

---