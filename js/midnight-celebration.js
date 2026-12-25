
/* =================================
   MIDNIGHT CELEBRATION
   New Year 2027 - India Time
================================= */

const midnightTarget = new Date(
    "2027-01-01T00:00:00+05:30"
).getTime();

const midnightOverlay = document.getElementById("midnightOverlay");
const fireworksCanvas = document.getElementById("fireworksCanvas");
const closeMidnightButton = document.getElementById("closeMidnight");

let fireworksContext;
let particles = [];
let animationFrame;
let celebrationStarted = false;
let heartInterval;


/* =================================
   BACKGROUND MUSIC
================================= */

const backgroundMusic = new Audio("assets/music/dreamy-piano.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;
backgroundMusic.preload = "none";

let musicIsPlaying = false;


/* CREATE MUSIC CONTROLS */

function createMusicControls() {

    const musicContainer = document.createElement("div");

    musicContainer.id = "musicControls";

    musicContainer.innerHTML = `
        <button
            id="musicToggle"
            type="button"
            aria-label="Play background music"
            aria-pressed="false">

            ♫ <span>Play Music</span>

        </button>

        <div class="music-volume-container">

            <label for="musicVolume">Volume</label>

            <input
                type="range"
                id="musicVolume"
                min="0"
                max="1"
                step="0.05"
                value="0.35"
                aria-label="Music volume">

        </div>
    `;

    document.body.appendChild(musicContainer);

    const musicToggle = document.getElementById("musicToggle");
    const musicVolume = document.getElementById("musicVolume");

    musicToggle.addEventListener("click", async () => {

        if (!musicIsPlaying) {

            try {

                await backgroundMusic.play();

                musicIsPlaying = true;

                musicToggle.innerHTML = "♫ <span>Pause Music</span>";

                musicToggle.setAttribute("aria-label", "Pause background music");
                musicToggle.setAttribute("aria-pressed", "true");

            } catch (error) {

                musicToggle.innerHTML = "♫ <span>Music unavailable</span>";

                musicToggle.setAttribute("aria-label", "Music unavailable");

                console.error(
                    "Unable to play the background music:",
                    error
                );

            }

        } else {

            backgroundMusic.pause();

            musicIsPlaying = false;

            musicToggle.innerHTML = "♫ <span>Play Music</span>";

            musicToggle.setAttribute("aria-label", "Play background music");
            musicToggle.setAttribute("aria-pressed", "false");

        }

    });


    musicVolume.addEventListener("input", () => {

        backgroundMusic.volume = Number(musicVolume.value);

    });


    backgroundMusic.addEventListener("ended", () => {

        musicIsPlaying = false;

        musicToggle.innerHTML = "♫ <span>Play Music</span>";

        musicToggle.setAttribute("aria-pressed", "false");

    });

}


/* MUSIC CONTROL STYLES */

function addMusicStyles() {

    const musicStyles = document.createElement("style");

    musicStyles.textContent = `

        #musicControls {
            position: fixed;
            bottom: 22px;
            right: 22px;
            z-index: 100000;

            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;

            padding: 12px 15px;

            background: rgba(30, 17, 48, 0.88);
            border: 1px solid rgba(221, 190, 255, 0.35);
            border-radius: 18px;

            backdrop-filter: blur(15px);
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);

            color: #fff8ff;
            font-family: "DM Sans", sans-serif;
        }

        #musicToggle {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 9px;

            padding: 9px 14px;

            border: none;
            border-radius: 30px;

            background: rgba(205, 164, 245, 0.18);

            color: #fff8ff;
            font-family: "DM Sans", sans-serif;
            font-size: 13px;

            cursor: pointer;
            transition: 0.3s ease;
        }

        #musicToggle:hover {
            background: rgba(205, 164, 245, 0.35);
            transform: translateY(-2px);
        }

        #musicToggle:focus-visible {
            outline: 2px solid #e5c5ff;
            outline-offset: 3px;
        }

        .music-volume-container {
            display: flex;
            align-items: center;
            gap: 10px;

            width: 100%;

            color: #e6d5f5;
            font-size: 11px;
        }

        #musicVolume {
            width: 100px;
            accent-color: #c9a7f5;
            cursor: pointer;
        }

        @media (max-width: 600px) {

            #musicControls {
                right: 12px;
                bottom: 12px;
                padding: 9px 11px;
            }

            #musicToggle {
                font-size: 12px;
                padding: 8px 11px;
            }

            #musicVolume {
                width: 85px;
            }

        }

    `;

    document.head.appendChild(musicStyles);

}


/* INITIALIZE MUSIC */

addMusicStyles();
createMusicControls();


/* =================================
   START MIDNIGHT CELEBRATION
================================= */

function startMidnightCelebration() {

    if (celebrationStarted || !midnightOverlay) {
        return;
    }

    celebrationStarted = true;

    midnightOverlay.hidden = false;

    document.body.style.overflow = "hidden";

    if (fireworksCanvas) {

        fireworksContext = fireworksCanvas.getContext("2d");

        resizeFireworksCanvas();

        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

            animateFireworks();

            launchFireworks();

            heartInterval = setInterval(createFloatingHeart, 650);

        }

    }

}


/* CLOSE CELEBRATION */

function closeMidnightCelebration() {

    midnightOverlay.hidden = true;

    document.body.style.overflow = "";

    cancelAnimationFrame(animationFrame);

    clearInterval(heartInterval);

}


/* CLOSE BUTTON */

if (closeMidnightButton) {

    closeMidnightButton.addEventListener(
        "click",
        closeMidnightCelebration
    );

}


/* =================================
   FIREWORKS CANVAS
================================= */

function resizeFireworksCanvas() {

    if (!fireworksCanvas || !fireworksContext) {
        return;
    }

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    fireworksCanvas.width = window.innerWidth * pixelRatio;
    fireworksCanvas.height = window.innerHeight * pixelRatio;

    fireworksCanvas.style.width = window.innerWidth + "px";
    fireworksCanvas.style.height = window.innerHeight + "px";

    fireworksContext.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );

}

window.addEventListener("resize", resizeFireworksCanvas);


/* FIREWORK COLORS */

const fireworkColors = [
    "#d9b5ff",
    "#f6c9e2",
    "#ffe5a3",
    "#c8a4ff",
    "#ffffff",
    "#f2a7cf"
];


/* CREATE FIREWORK */

function createFirework() {

    const x = Math.random() * window.innerWidth;

    const y = Math.random() * (window.innerHeight * 0.65);

    const color =
        fireworkColors[
            Math.floor(Math.random() * fireworkColors.length)
        ];

    const particleCount = 45 + Math.floor(Math.random() * 35);

    for (let i = 0; i < particleCount; i++) {

        const angle = (Math.PI * 2 * i) / particleCount;

        const speed = 1.5 + Math.random() * 3.5;

        particles.push({

            x: x,
            y: y,

            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed,

            alpha: 1,

            radius: 1 + Math.random() * 2,

            color: color,

            gravity: 0.035 + Math.random() * 0.025

        });

    }

}


/* LAUNCH FIREWORKS */

function launchFireworks() {

    if (!celebrationStarted || midnightOverlay.hidden) {
        return;
    }

    createFirework();

    setTimeout(
        launchFireworks,
        550 + Math.random() * 650
    );

}


/* ANIMATE FIREWORKS */

function animateFireworks() {

    if (!celebrationStarted || midnightOverlay.hidden) {
        return;
    }

    fireworksContext.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach((particle, index) => {

        particle.x += particle.velocityX;

        particle.y += particle.velocityY;

        particle.velocityY += particle.gravity;

        particle.alpha -= 0.009;

        fireworksContext.beginPath();

        fireworksContext.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        fireworksContext.fillStyle = particle.color;

        fireworksContext.globalAlpha = Math.max(
            particle.alpha,
            0
        );

        fireworksContext.shadowBlur = 12;

        fireworksContext.shadowColor = particle.color;

        fireworksContext.fill();

        fireworksContext.globalAlpha = 1;

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    fireworksContext.shadowBlur = 0;

    animationFrame = requestAnimationFrame(animateFireworks);

}


/* =================================
   FLOATING HEARTS
================================= */

function createFloatingHeart() {

    if (!midnightOverlay || midnightOverlay.hidden) {
        return;
    }

    const heart = document.createElement("div");

    heart.className = "floating-midnight-heart";

    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (14 + Math.random() * 22) + "px";

    heart.style.animationDuration =
        (7 + Math.random() * 6) + "s";

    midnightOverlay.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 14000);

}


/* =================================
   CHECK NEW YEAR TIME
================================= */

const previewMode =
    new URLSearchParams(window.location.search).get("preview") === "midnight";


function checkMidnightTime() {

    if (previewMode) {

        startMidnightCelebration();

        return;

    }

    if (Date.now() >= midnightTarget) {

        startMidnightCelebration();

    }

}


/* CHECK EVERY SECOND */

checkMidnightTime();

const midnightTimer = setInterval(() => {

    if (!celebrationStarted) {

        checkMidnightTime();

    } else {

        clearInterval(midnightTimer);

    }

}, 1000);
