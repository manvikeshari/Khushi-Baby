
/* =========================
   LOVE NOTES
========================= */

const noteCards = document.querySelectorAll(".note-card");

const messagePopup = document.getElementById("messagePopup");
const messageText = document.getElementById("messageText");
const closePopup = document.getElementById("closePopup");

noteCards.forEach((card) => {

    card.addEventListener("click", () => {

        const message = card.dataset.message;

        messageText.textContent = message;

        messagePopup.classList.add("active");

    });

});

closePopup.addEventListener("click", () => {
    messagePopup.classList.remove("active");
});

messagePopup.addEventListener("click", (event) => {

    if (event.target === messagePopup) {
        messagePopup.classList.remove("active");
    }

});


/* =========================
   MORE SURPRISES BUTTON
========================= */

const moreButton = document.getElementById("moreButton");
const complimentSection = document.getElementById("complimentSection");

moreButton.addEventListener("click", function () {

    complimentSection.classList.add("show");

    moreButton.textContent = "Your surprise is here! 💜";

    moreButton.disabled = true;

    complimentSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


/* =========================
   COMPLIMENT MACHINE
========================= */

const compliments = [

    "Your smile is genuinely one of my favourite things in this universe. 💗",

    "You make even the most ordinary days feel magical.",

    "If I could choose one person to annoy forever, I'd choose you. 😂❤️",

    "Your eyes have a way of making me forget what I was saying.",

    "You are beautiful in ways that go far beyond what a mirror can show.",

    "No matter how many people I meet, nobody could ever be you."

];

let complimentIndex = 0;

const complimentButton = document.getElementById("complimentButton");

const complimentText = document.getElementById("complimentText");

const complimentCounter = document.getElementById("complimentCounter");

const finalCompliment = document.getElementById("finalCompliment");


complimentButton.addEventListener("click", function () {

    if (complimentIndex < compliments.length) {

        // Display the next compliment
        complimentText.textContent = compliments[complimentIndex];

        // Update the counter
        complimentIndex++;

        complimentCounter.textContent =
            `${complimentIndex} of ${compliments.length} little surprises discovered 💜`;


        // Last compliment reached
        if (complimentIndex === compliments.length) {

            complimentButton.textContent = "One last surprise... ❤️";

        }

    } else {

        // Reveal the final romantic message
        finalCompliment.classList.add("show");

        complimentButton.textContent = "All my love, Shree 💜";

        complimentButton.disabled = true;

        finalCompliment.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

});


/* =========================
   MEMORY LANE GALLERY
========================= */

// Reveal the polaroid cards gently as Shree scrolls down.

const memoryCards = document.querySelectorAll(".memory-card");

if ("IntersectionObserver" in window) {

    const memoryObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    memoryCards.forEach((card) => memoryObserver.observe(card));

} else {

    memoryCards.forEach((card) => card.classList.add("is-visible"));

}


// If a photo hasn't been added yet, show a helpful placeholder instead.

document.querySelectorAll(".memory-photo img").forEach((photo) => {

    photo.addEventListener("error", () => {

        photo.style.display = "none";

        const fallback = photo.nextElementSibling;

        if (fallback) {
            fallback.style.display = "flex";
        }

    });

});


/* =========================
   NEW YEAR COUNTDOWN
========================= */

// Midnight in India: 1 January 2027, 12:00 AM IST.

const newYearTarget = new Date("2027-01-01T00:00:00+05:30").getTime();

const countdownDays = document.getElementById("countdownDays");
const countdownHours = document.getElementById("countdownHours");
const countdownMinutes = document.getElementById("countdownMinutes");
const countdownSeconds = document.getElementById("countdownSeconds");

const newYearMessage = document.getElementById("newYearMessage");
const countdownGrid = document.querySelector(".countdown-grid");
const countdownDate = document.querySelector(".countdown-date");

let countdownInterval;


if (
    countdownDays &&
    countdownHours &&
    countdownMinutes &&
    countdownSeconds &&
    newYearMessage &&
    countdownGrid &&
    countdownDate
) {

    function updateNewYearCountdown() {

        const remainingTime = newYearTarget - Date.now();


        // When New Year arrives, show the celebration message.

        if (remainingTime <= 0) {

            countdownDays.textContent = "00";
            countdownHours.textContent = "00";
            countdownMinutes.textContent = "00";
            countdownSeconds.textContent = "00";

            countdownGrid.style.display = "none";

            countdownDate.textContent =
                "The new year is finally here. ♡";

            newYearMessage.classList.add("show");

            clearInterval(countdownInterval);

            return;
        }


        // Calculate remaining time.

        const days = Math.floor(
            remainingTime / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (remainingTime / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (remainingTime / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (remainingTime / 1000) % 60
        );


        // Update countdown display.

        countdownDays.textContent =
            String(days).padStart(2, "0");

        countdownHours.textContent =
            String(hours).padStart(2, "0");

        countdownMinutes.textContent =
            String(minutes).padStart(2, "0");

        countdownSeconds.textContent =
            String(seconds).padStart(2, "0");

    }


    // Start the countdown.

    updateNewYearCountdown();

    countdownInterval = setInterval(
        updateNewYearCountdown,
        1000
    );

}
