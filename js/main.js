
// ======================================
// A UNIVERSE CALLED KHUSHI
// MAIN JAVASCRIPT
// ======================================


// ======================================
// 1. GENERATE TWINKLING STARS
// ======================================

const starContainer = document.getElementById("stars");

if (starContainer) {

    starContainer.innerHTML = "";

    for (let i = 0; i < 120; i++) {

        const star = document.createElement("div");

        star.classList.add("star");

        const size = Math.random() * 3 + 1;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.animationDelay = `${Math.random() * 4}s`;

        star.style.animationDuration =
            `${2 + Math.random() * 3}s`;

        starContainer.appendChild(star);

    }

}


// ======================================
// 2. GET WEBSITE ELEMENTS
// ======================================

const envelope = document.getElementById("envelope");

const openButton = document.getElementById("openButton");

const welcomeScreen = document.getElementById("welcomeScreen");

const nextScreen = document.getElementById("nextScreen");


// ======================================
// 3. OPEN THE SURPRISE
// ======================================

let opened = false;

function openSurprise() {

    // Prevent multiple clicks
    if (opened) return;

    // Check if required elements exist
    if (!welcomeScreen || !nextScreen) {
        console.error("Welcome screen or next screen not found!");
        return;
    }

    opened = true;

    // Animate envelope
    if (envelope) {
        envelope.classList.add("open");
    }

    // Update button
    if (openButton) {
        openButton.innerHTML =
            "Opening your little universe... ♡";

        openButton.disabled = true;
    }

    // Move to next screen
    setTimeout(() => {

        welcomeScreen.style.display = "none";

        nextScreen.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1200);

}


// ======================================
// 4. BUTTON CLICK EVENT
// ======================================

if (openButton) {

    openButton.addEventListener("click", openSurprise);

} else {

    console.error("Open surprise button not found!");

}


// ======================================
// 5. ENVELOPE CLICK EVENT
// ======================================

if (envelope) {

    envelope.addEventListener("click", openSurprise);

} else {

    console.error("Envelope element not found!");

}


// ======================================
// 6. DEBUG MESSAGE
// ======================================

console.log("💜 A Universe Called Khushi loaded successfully!");

console.log("✨ Stars generated successfully!");

console.log("💌 Surprise button is ready!");
