const commonPasswords = [
    "123456", "password", "123456789", "qwerty", "abc123",
    "111111", "123123", "admin", "letmein"
];

// Show / hide password
function togglePassword() {
    const input = document.getElementById("password");
    input.type = input.type === "password" ? "text" : "password";
}

// Estimate cracking time (simulation model)
function estimateCrackTime(password) {
    let charset = 0;

    if (/[a-z]/.test(password)) charset += 26;
    if (/[A-Z]/.test(password)) charset += 26;
    if (/[0-9]/.test(password)) charset += 10;
    if (/[^A-Za-z0-9]/.test(password)) charset += 32;

    let combinations = Math.pow(charset || 1, password.length);

    let guessesPerSecond = 1e9; // simulated attacker speed
    let seconds = combinations / guessesPerSecond;

    if (seconds < 1) return "Instantly";
    if (seconds < 60) return "Less than a minute";
    if (seconds < 3600) return "Minutes";
    if (seconds < 86400) return "Hours";
    if (seconds < 31536000) return "Days to months";
    return "Years or more";
}

// Main function
function checkPassword() {
    const password = document.getElementById("password").value;
    const strengthFill = document.getElementById("strengthFill");
    const strengthText = document.getElementById("strengthText");
    const feedback = document.getElementById("feedback");
    const crackTime = document.getElementById("crackTime");

    let score = 0;
    let tips = [];

    if (password.length >= 8) score++;
    else tips.push("Use at least 8 characters");

    if (/[A-Z]/.test(password)) score++;
    else tips.push("Add uppercase letters");

    if (/[a-z]/.test(password)) score++;
    else tips.push("Add lowercase letters");

    if (/[0-9]/.test(password)) score++;
    else tips.push("Include numbers");

    if (/[!@#$%^&*]/.test(password)) score++;
    else tips.push("Use special characters");

    // common password check
    if (commonPasswords.includes(password.toLowerCase())) {
        score = 0;
        tips = ["This password is very common and unsafe"];
    }

    // strength level
    let strength = "";
    let width = "";
    let color = "";

    if (score <= 2) {
        strength = "Weak";
        width = "30%";
        color = "#ef4444";
        strengthText.className = "weak";
    } else if (score <= 4) {
        strength = "Medium";
        width = "65%";
        color = "#facc15";
        strengthText.className = "medium";
    } else {
        strength = "Strong";
        width = "100%";
        color = "#22c55e";
        strengthText.className = "strong";
    }

    strengthFill.style.width = width;
    strengthFill.style.background = color;
    strengthText.textContent = "Strength: " + strength;

    // feedback
    feedback.innerHTML = tips.length
        ? tips.map(t => "• " + t).join("<br>")
        : "✔ Strong password structure";

    // crack time simulation
    if (password.length > 0) {
        crackTime.innerHTML = "Estimated time to crack: <b>" + estimateCrackTime(password) + "</b>";
    } else {
        crackTime.innerHTML = "";
    }
}