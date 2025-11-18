const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("toggle-btn");
const strengthText = document.getElementById("strength-text");
const segments = document.querySelectorAll(".strength-segment");

togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePassword.textContent = isPassword ? "Hide" : "Show";    
});

passwordInput.addEventListener("focus", () => {
    strengthText.style.visibility = "visible";
});

passwordInput.addEventListener("blur", () => {
    if (!passwordInput.value.length) {
        strengthText.style.visibility = "hidden";
    }
});

passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;

    segments.forEach(seg => {
        seg.classList.remove("active");
        seg.style.color = "#333";
    });

    if (password.length < 6) {
        strengthText.textContent = "Too Short";
        strengthText.style.color = "#e4bc87";
        return;
    }

    const rules = [
        /[a-z]/.test(password), 
        /[A-Z]/.test(password), 
        /\d/.test(password),    
        /[^a-zA-Z0-9]/.test(password),
    ]; 

    const strength = rules.filter(rule => rule).length;

    const colors = ["red", "orange", "lightgreen", "green"];
    const label = ["Weak", "Medium", "Strong", "Very Strong"];

    for (let i = 0; i < strength; i++) {
        segments[i].classList.add("active");
        segments[i].style.color = colors[strength - 1];
    }

    strengthText.textContent = label[strength - 1];
    strengthText.style.color = colors[strength - 1];
});