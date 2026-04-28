const strengthText = document.getElementById("strength");
const progressBar = document.getElementById("progressBar");

// Button click function
function handleCheck() {
    const password = document.getElementById("password").value;
    analyzePassword(password);
}

// 🔐 Entropy
function calculateEntropy(password) {
    let charset = 0;

    if (/[a-z]/.test(password)) charset += 26;
    if (/[A-Z]/.test(password)) charset += 26;
    if (/[0-9]/.test(password)) charset += 10;
    if (/[^a-zA-Z0-9]/.test(password)) charset += 32;

    return password.length * Math.log2(charset || 1);
}

// 📊 Strength
function getStrength(entropy) {
    if (entropy < 28) return "Weak";
    if (entropy < 50) return "Medium";
    return "Strong";
}

// 🔍 Patterns
function detectPatterns(password) {
    let issues = [];

    if (password.length < 8)
        issues.push("Password too short");

    if (/123|abc|password/i.test(password))
        issues.push("Common pattern detected");

    return issues;
}

// 💡 Suggestions
function getSuggestions(password) {
    let suggestions = [];

    if (!/[A-Z]/.test(password))
        suggestions.push("Add uppercase letters");

    if (!/[0-9]/.test(password))
        suggestions.push("Add numbers");

    if (!/[^a-zA-Z0-9]/.test(password))
        suggestions.push("Add special characters");

    return suggestions;
}

// 🧠 Main
function analyzePassword(password) {
    const entropy = calculateEntropy(password);
    const strength = getStrength(entropy);
    const issues = detectPatterns(password);
    const suggestions = getSuggestions(password);

    strengthText.innerText = strength;

    // ✅ color + progress
    strengthText.className = strength.toLowerCase();
    progressBar.className = "progress-bar " + strength.toLowerCase();

    const suggestionList = document.getElementById("suggestions");
    suggestionList.innerHTML = "";

    [...issues, ...suggestions].forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        suggestionList.appendChild(li);
    });
}