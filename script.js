
const container = document.querySelector(".birthday-container");



const CONFIG = {
    name: "Ko Ko",

    password: "KOKOTHAE",

    birthdayDate: "2026-11-30T00:00:00",

    message: `Happy Birthday pr, Ko Ko Yay! 💙

You are my favorite person,
my happiness, and my safe place.

Every moment with you means
more than words can ever explain.

I hope this new chapter of your life
brings you success, happiness,
good health, and endless smiles.

I'll always be cheering for you,
my love. 💙✨`,

    letter: `To My Favorite Boy 💌

Happy Birthday, my love! 💙

I don't know how to explain
how much you mean to me.

You are the reason behind
so many of my happiest smiles.

I love the little moments we share,
our silly conversations,
our laughter, and our memories.

I am so proud of the person you are
and the person you're becoming.

Whatever challenges life brings,
I hope you never forget how
strong and amazing you are.

I'll always wish the very best
for you, my handsome boy.

Thank you for being part of my life.

Happy Birthday, My King! 👑💙

Forever your biggest supporter. ✨`
};



let audioContext = null;
let musicInterval = null;
let musicEnabled = false;
let animationVersion = 0;

// 1. Start Surprise


function startSurprise() {
    animationVersion++;
    navigateTo(createGiftBox);
    playBirthdaySound();
}


// 2. Create Gift Box

function createGiftBox() {
    container.innerHTML = `
        <div class="gift-screen">
            <h1>A Special Gift For You 💝</h1>
            <p>Tap the gift to open it!</p>

            <button class="gift-box" id="giftBox"
                aria-label="Open birthday gift">
                <span class="gift-lid"></span>
                <span class="gift-body"></span>
                <span class="gift-ribbon"></span>
            </button>
        </div>
    `;

    document.getElementById("giftBox")
        .addEventListener("click", openGift);
}

// 3. Open Gift

function openGift() {
    const gift = document.getElementById("giftBox");

    if (!gift || gift.disabled) return;

    gift.disabled = true;
    gift.classList.add("opened");

    playBirthdaySound();

    if (birthdayAudio.paused) {
        // Start audio inside the user's click interaction
        birthdayAudio.volume = MUSIC_VOLUME;
        birthdayAudio.play().catch(error => {
            console.error("Music start failed:", error);
        });
    }

    createConfetti(100);
    createHearts(20);
    createFireworks();

    setTimeout(showBirthdayMessage, 1200);
}

// 4. Show Birthday Message

async function showBirthdayMessage() {
    const version = ++animationVersion;

    container.innerHTML = `
        <div class="birthday-message">
            <h1>🎉 Happy Birthday! 🎂</h1>
            <h2 id="birthdayName"></h2>

            <p id="typingText"></p>

            <div class="birthday-cake">🎂</div>

            <button class="action-btn" id="finalBtn" hidden>
                One More Surprise 💌
            </button>
        </div>
    `;

    document.getElementById("birthdayName").textContent =
        `Dear ${CONFIG.name} 💖`;

    const text = document.getElementById("typingText");

    await typeWriter(text, CONFIG.message, 45, version);

    if (version !== animationVersion) return;

    document.getElementById("finalBtn").hidden = false;

    document.getElementById("finalBtn")
        .addEventListener("click", showFinalSurprise);
}

// 5. Typewriter Effect


async function typeWriter(element, message, speed, version) {
    element.textContent = "";

    const translatedMessage = translateContent(message);

    for (const character of Array.from(translatedMessage)) {
        if (version !== animationVersion) return;

        element.textContent += character;

        await new Promise(resolve =>
            setTimeout(resolve, speed)
        );
    }
}


// 6. Confetti Effect

function createConfetti(count = 100) {

    const colors = [
        "#3b82f6",
        "#60a5fa",
        "#8b5cf6",
        "#22d3ee",
        "#ffffff",
        "#a5b4fc"
    ];


    for (let i = 0; i < count; i++) {
        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        confetti.style.animationDuration =
            3 + Math.random() * 3 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 8500);
    }
}

// 7. Floating Hearts


function createHearts(count = 20) {
    const hearts = ["💙", "🩵", "💜", "🤍", "💎"];

    for (let i = 0; i < count; i++) {
        const heart = document.createElement("div");

        heart.className = "floating-heart";

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            18 + Math.random() * 20 + "px";

        heart.style.animationDelay =
            Math.random() * 2 + "s";

        heart.style.animationDuration =
            4 + Math.random() * 3 + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 10000);
    }
}


// 8. Fireworks Effect

function createFireworks() {
    const colors = [
        "#60a5fa",
        "#22d3ee",
        "#a78bfa",
        "#ffffff"
    ];

    for (let burst = 0; burst < 5; burst++) {
        const x = 15 + Math.random() * 70;
        const y = 10 + Math.random() * 50;

        setTimeout(() => {
            for (let i = 0; i < 24; i++) {
                const particle = document.createElement("span");

                const angle = (Math.PI * 2 * i) / 24;
                const distance = 50 + Math.random() * 80;

                particle.className = "firework-particle";

                particle.style.left = x + "vw";
                particle.style.top = y + "vh";

                particle.style.backgroundColor =
                    colors[Math.floor(Math.random() * colors.length)];

                particle.style.setProperty(
                    "--move-x",
                    Math.cos(angle) * distance + "px"
                );

                particle.style.setProperty(
                    "--move-y",
                    Math.sin(angle) * distance + "px"
                );

                document.body.appendChild(particle);

                setTimeout(() => particle.remove(), 1400);
            }
        }, burst * 350);
    }
}

// Audio Helper

function playNote(frequency, duration = 0.25) {
    const AudioCtx =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioCtx) return;

    if (!audioContext) audioContext = new AudioCtx();

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.08,
        audioContext.currentTime + 0.02
    );
    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

// 9. Birthday Chime

function playBirthdaySound() {
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((note, index) => {
        setTimeout(() => playNote(note, 0.35), index * 160);
    });
}

// 10. Toggle Music

function toggleMusic() {
    const button = document.getElementById("musicBtn");

    if (musicEnabled) {
        clearInterval(musicInterval);
        musicInterval = null;
        musicEnabled = false;

        button.textContent = "🔇 Music Off";
        return;
    }

    musicEnabled = true;
    button.textContent = "🎵 Music On";

    const melody = [
        523.25, 659.25, 783.99, 659.25,
        698.46, 783.99, 880, 1046.5
    ];

    let index = 0;

    playNote(melody[index++], 0.2);

    musicInterval = setInterval(() => {
        playNote(melody[index % melody.length], 0.2);
        index++;
    }, 350);
}

// 11. Final Surprise


function showFinalSurprise() {
    animationVersion++;

    container.innerHTML = `
        <div class="final-surprise">
            <div class="final-icon">💌</div>

            <h1>You Are Truly Special 💖</h1>

            <p>
                But wait... there's something
                even more special for you! ✨
            </p>

            <button class="action-btn" id="secretBtn">
                Unlock Secret Surprise 🔐
            </button>

            <button class="action-btn" id="restartBtn">
                Replay 🔄
            </button>
        </div>
    `;

    createConfetti(100);
    createHearts(20);

    document.getElementById("secretBtn")
        .addEventListener("click", showPasswordScreen);

    document.getElementById("restartBtn")
        .addEventListener("click", () => {
            navigateTo(restartSurprise);
        });
}


// 12. Restart Surprise

function restartSurprise() {
    stopMicDetection();
    stopSlideshow();
    animationVersion++;

    container.innerHTML = `
        <div class="welcome">
            <h1>Hey, Someone Special! 💗</h1>
            <p>I made something special just for you.</p>
        </div>

        <button id="surpriseBtn">
            "Open My Surprise For You 💙"
        </button>
    `;

    document.getElementById("surpriseBtn")
        .addEventListener("click", startSurprise);
}

// Initialize Website

function initializeWebsite() {
    const surpriseBtn = document.getElementById("surpriseBtn");

    surpriseBtn.addEventListener("click", startSurprise);

}

initializeWebsite();

// 13. Password Screen

function showPasswordScreen() {
    container.innerHTML = `
        <div class="secret-screen">
            <div class="secret-icon">🔐</div>

            <h1>Secret Surprise</h1>
            <p>Enter the secret password to continue 💗</p>

            <input
                type="password"
                id="secretPassword"
                placeholder="Enter password"
                autocomplete="off"
            >

            <p id="passwordError" role="status"></p>

            <button class="action-btn" id="unlockBtn">
                Unlock 💖
            </button>
        </div>
    `;

    const input = document.getElementById("secretPassword");

    document.getElementById("unlockBtn")
        .addEventListener("click", checkPassword);

    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") checkPassword();
    });
}

// 14. Check Password

function checkPassword() {
    const input = document.getElementById("secretPassword");
    const error = document.getElementById("passwordError");

    if (input.value.trim() === CONFIG.password) {
        playBirthdaySound();
        createConfetti(70);
        showCountdownScreen();
    } else {
        error.textContent = "Oops! Wrong password 💔";

        input.classList.remove("shake");
        void input.offsetWidth;
        input.classList.add("shake");
    }
}

function refreshCountdownLabels() {
    document.querySelectorAll(
        "[data-countdown-key]"
    ).forEach(element => {
        element.textContent = getText(
            element.dataset.countdownKey
        );
    });
}

// 15. Countdown Timer

let countdownInterval = null;

function startCountdown() {
    clearInterval(countdownInterval);

    const targetDate = new Date(CONFIG.birthdayDate).getTime();
    const display = document.getElementById("countdown");

    if (!display) return;

    function updateCountdown() {
        const distance = targetDate - Date.now();

        if (Number.isNaN(targetDate)) {
            display.textContent = "Invalid birthday date";
            clearInterval(countdownInterval);
            return;
        }

        if (distance <= 0) {
            display.innerHTML = `
        <h2>${getText("countdown.completed")}</h2>
    `;

            clearInterval(countdownInterval);
            return;
        }

        const days = Math.floor(distance / 86400000);
        const hours = Math.floor((distance / 3600000) % 24);
        const minutes = Math.floor((distance / 60000) % 60);
        const seconds = Math.floor((distance / 1000) % 60);


        display.innerHTML = `
    <div class="time-box">
        <strong>${days}</strong>
        <span data-countdown-key="countdown.days">${getText("countdown.days")}</span>
    </div>

    <div class="time-box">
        <strong>${hours}</strong>
        <span data-countdown-key="countdown.hours">${getText("countdown.hours")}</span>
    </div>

    <div class="time-box">
        <strong>${minutes}</strong>
        <span data-countdown-key="countdown.minutes">${getText("countdown.minutes")}</span>
    </div>

    <div class="time-box">
        <strong>${seconds}</strong>
        <span data-countdown-key="countdown.seconds">${getText("countdown.seconds")}</span>
    </div> 
    `;

    }

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);
}

// Countdown Screen

function showCountdownScreen() {
    container.innerHTML = `
        <div class="countdown-screen">
            <h1>Countdown To Your Birthday 🎂</h1>
            <p>Every second brings us closer to your special day!</p>

            <div id="countdown" class="countdown-grid"></div>

            <button class="action-btn" id="memoriesBtn">
                See Our Memories 📸
            </button>
        </div>
    `;

    startCountdown();


    document.getElementById("memoriesBtn").textContent =
        "Make a Birthday Wish 🎂";

    document.getElementById("memoriesBtn")
        .addEventListener("click", () => {
            clearInterval(countdownInterval);
            showBirthdayCake();
        });

}

// 16. Photo Gallery


// 21. Photo Slideshow Data


const photos = [
    {
        src: "images/photo1.jpeg",
        caption: "Our First Beautiful Memory 💗"
    },
    {
        src: "images/photo2.jpeg",
        caption: "A Moment To Remember 🌷"
    },
    {
        src: "images/photo3.png",
        caption: "Every Smile Is Special ✨"
    },
    {
        src: "images/photo4.jpeg",
        caption: "Forever Beautiful Memories 💕"
    },
    {
        src: "images/photo5.jpeg",
        caption: "One More Beautiful Memory With You 💖"
    }
];


let currentSlide = 0;
let slideshowInterval = null;

// 22. Show Photo Gallery

function showPhotoGallery() {
    stopSlideshow();

    playMemoriesMusic();

    container.innerHTML = `
        <section class="gallery-screen">
            <h1>Our Beautiful Memories 📸</h1>
            <p>Every picture tells a story 💖</p>

            <div class="slideshow">
                <div class="slide-image-wrapper">
                    <img
                        id="slideImage"
                        src=""
                        alt="Birthday memory"
                    >
                </div>

                <p id="slideCaption"></p>

                <div class="slide-controls">
                    <button id="prevSlide" aria-label="Previous photo">
                        ❮
                    </button>

                    <span id="slideCounter"></span>

                    <button id="nextSlide" aria-label="Next photo">
                        ❯
                    </button>
                </div>
            </div>

            <button class="action-btn" id="pauseSlideBtn">
                ⏸ Pause Slideshow
            </button>

            <button class="action-btn" id="letterBtn">
                A Special Letter 💌
            </button>
        </section>
    `;

    currentSlide = 0;
    updateSlide();
    startSlideshow();

    document.getElementById("prevSlide")
        .addEventListener("click", () => changeSlide(-1));

    document.getElementById("nextSlide")
        .addEventListener("click", () => changeSlide(1));

    document.getElementById("pauseSlideBtn")
        .addEventListener("click", toggleSlideshow);


    document.getElementById("letterBtn").textContent =
        "Unlock Secret Messages 💌";

    document.getElementById("letterBtn")
        .addEventListener("click", () => {
            stopSlideshow();
            showSecretCards();
        });

}

// ========================================
// PHASE 2 - STEP 4A
// DYNAMIC GALLERY CAPTION TRANSLATION
// ========================================

function syncGalleryCaption() {
    const caption =
        document.getElementById("slideCaption");

    const image =
        document.getElementById("slideImage");

    if (!caption || !image || !photos.length) {
        return;
    }

    const captionKey =
        `gallery.photo${currentSlide + 1}Caption`;

    const translatedCaption =
        Object.hasOwn(stableTranslations.en, captionKey)
            ? getText(captionKey)
            : photos[currentSlide].caption;

    caption.textContent = translatedCaption;
    image.alt = translatedCaption;
}



// 23. Update Slide


function updateSlide() {
    const image = document.getElementById("slideImage");
    const counter = document.getElementById("slideCounter");

    if (!image || photos.length === 0) return;

    image.classList.remove("slide-animate");
    void image.offsetWidth;

    image.src = photos[currentSlide].src;

    syncGalleryCaption();


    counter.textContent =
        `${currentSlide + 1} / ${photos.length}`;

    image.classList.add("slide-animate");
}


// 24. Change Slide

function changeSlide(direction) {
    currentSlide =
        (currentSlide + direction + photos.length) %
        photos.length;

    updateSlide();
}

// 25. Start Slideshow

function startSlideshow() {
    stopSlideshow();

    slideshowInterval = setInterval(() => {
        changeSlide(1);
    }, 3500);
}

// 26. Stop Slideshow

function stopSlideshow() {
    if (slideshowInterval !== null) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
    }
}

// 27. Toggle Slideshow

function toggleSlideshow() {
    const button = document.getElementById("pauseSlideBtn");

    if (slideshowInterval !== null) {
        stopSlideshow();
        button.textContent = "▶ Play Slideshow";
    } else {
        startSlideshow();
        button.textContent = "⏸ Pause Slideshow";
    }
}


// 17. Love Letter Screen

function showLoveLetter() {
    container.innerHTML = `
        <div class="letter-screen">
            <h1>A Special Letter 💌</h1>
            <p>There's something I want to tell you...</p>

            <button class="envelope" id="envelope"
                aria-label="Open love letter">
                <span class="envelope-heart">💖</span>
                <span class="envelope-label">Open Me</span>
            </button>

            <div id="letterContent" class="letter-content" hidden>
                <h2>For You 💗</h2>
                <p id="letterText"></p>

                <button class="action-btn" id="playAgain">
                    Experience Again 🔄
                </button>
            </div>
        </div>
    `;

    document.getElementById("envelope")
        .addEventListener("click", revealLetter);
}

// 18. Reveal Letter

async function revealLetter() {
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letterContent");

    envelope.disabled = true;
    envelope.classList.add("envelope-open");

    playBirthdaySound();
    createHearts(35);
    createConfetti(60);

    await new Promise(resolve => setTimeout(resolve, 700));

    envelope.hidden = true;
    letter.hidden = false;

    const version = ++animationVersion;

    await typeWriter(
        document.getElementById("letterText"),
        CONFIG.letter,
        30,
        version
    );

    document.getElementById("playAgain")
        .addEventListener("click", restartSurprise);


    const cinematicBtn = document.createElement("button");

    cinematicBtn.className = "action-btn";
    cinematicBtn.textContent = "The Final Surprise ✨";

    document.getElementById("letterContent")
        .appendChild(cinematicBtn);

    cinematicBtn.addEventListener("click", showCinematicFinale);

}

// 19. Show Birthday Cake

// ========================================
// PHASE 2 - STEP 4C
// CAKE MICROPHONE DYNAMIC TEXT
// ========================================

function getCakeText(key) {
    // New message not in original 74 entries
    if (key === "cake.micUnavailable") {
        return currentLanguage === "my"
            ? "Microphone သုံးမရပါ။ ကိတ်မုန့်လေးကို နှိပ်ပြီး ဖယောင်းတိုင်မှုတ်ပါ 💗"
            : "Microphone unavailable. Tap the cake instead 💗";
    }

    return getText(key);
}

function setCakeDynamicText(elementId, key) {
    const element = document.getElementById(elementId);

    if (!element) return;

    // Remember which text belongs to this element
    element.dataset.cakeTextKey = key;

    // Display text in the current language
    element.textContent = getCakeText(key);
}

function refreshCakeDynamicText() {
    document.querySelectorAll(
        "[data-cake-text-key]"
    ).forEach(element => {
        const key = element.dataset.cakeTextKey;

        element.textContent = getCakeText(key);
    });
}


// 30. Birthday Cake with Microphone

function showBirthdayCake() {
    candlesBlown = false;
    container.innerHTML = `
        <section class="cake-screen">
            <h1>Make A Wish! 🎂</h1>
            <p>Close your eyes and make a wish 💗</p>

            <button
                class="cake-scene"
                id="cakeButton"
                aria-label="Blow out the candles"
            >
                <div class="cake">
                    <div class="candles">
                        ${Array.from({ length: 3 }, () => `
                            <div class="candle">
                                <span class="flame"></span>
                            </div>
                        `).join("")}
                    </div>

                    <div class="cake-top"></div>
                    <div class="cake-layer cake-layer-1">
                        <span class="cake-drip"></span>
                    </div>
                    <div class="cake-layer cake-layer-2">
                        <span class="cake-drip"></span>
                    </div>
                    <div class="cake-layer cake-layer-3">
                        <span class="cake-drip"></span>
                    </div>
                    <div class="cake-plate"></div>
                </div>
            </button>

            <h2 id="wishMessage">
                Tap the cake or use your microphone 🕯️
            </h2>

            <button class="action-btn" id="micBtn">
                🎤 Enable Microphone
            </button>

            <button class="action-btn" id="cakeNextBtn" hidden>
                See Our Memories 📸
            </button>
        </section>
    `;

    setCakeDynamicText(
        "wishMessage",
        "cake.microphoneInstruction"
    );

    setCakeDynamicText(
        "micBtn",
        "cake.enableMic"
    );


    document.getElementById("cakeButton")
        .addEventListener("click", blowCandles);

    document.getElementById("micBtn")
        .addEventListener("click", startMicDetection);
}

// 31. Blow Candles

let candlesBlown = false;
let micStream = null;
let micContext = null;
let micFrame = null;

function blowCandles() {
    if (candlesBlown) return;

    candlesBlown = true;
    stopMicDetection();

    const cakeButton = document.getElementById("cakeButton");
    if (cakeButton) cakeButton.disabled = true;

    document.querySelectorAll(".flame")
        .forEach((flame, index) => {
            setTimeout(() => {
                flame.classList.add("flame-out");
            }, index * 200);
        });

    setTimeout(() => {
        const message = document.getElementById("wishMessage");
        const nextButton = document.getElementById("cakeNextBtn");
        const micButton = document.getElementById("micBtn");

        if (!message || !nextButton) return;

        setCakeDynamicText(
            "wishMessage",
            "cake.wishComplete"
        );
        nextButton.hidden = false;

        if (micButton) micButton.hidden = true;

        createConfetti(150);
        createHearts(30);
        createFireworks();
        playBirthdaySound();
    }, 900);

    document.getElementById("cakeNextBtn")
        .addEventListener("click", showPhotoGallery);
}

// 32. Start Microphone Detection

async function startMicDetection() {
    const micButton = document.getElementById("micBtn");
    const message = document.getElementById("wishMessage");

    if (candlesBlown || !micButton || !message) return;


    if (!navigator.mediaDevices?.getUserMedia) {
        setCakeDynamicText(
            "wishMessage",
            "cake.micUnavailable"
        );
        return;
    }


    micButton.disabled = true;

    try {
        micStream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        if (candlesBlown || !document.getElementById("cakeButton")) {
            stopMicDetection();
            return;
        }

        const AudioCtx =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioCtx) {
            throw new Error("Web Audio unavailable");
        }

        micContext = new AudioCtx();
        await micContext.resume();

        const source =
            micContext.createMediaStreamSource(micStream);

        const analyser = micContext.createAnalyser();
        analyser.fftSize = 2048;

        source.connect(analyser);

        const data = new Uint8Array(analyser.fftSize);
        let loudFrames = 0;


        setCakeDynamicText(
            "micBtn",
            "cake.listening"
        );

        setCakeDynamicText(
            "wishMessage",
            "cake.blowInstruction"
        );


        function detectBlow() {
            if (candlesBlown) return;

            analyser.getByteTimeDomainData(data);

            let sum = 0;

            for (let i = 0; i < data.length; i++) {
                const sample = (data[i] - 128) / 128;
                sum += sample * sample;
            }

            const volume = Math.sqrt(sum / data.length);

            // Adjust sensitivity if needed.
            if (volume > 0.12) {
                loudFrames++;
            } else {
                loudFrames = Math.max(0, loudFrames - 1);
            }

            if (loudFrames >= 8) {
                blowCandles();
                return;
            }

            micFrame = requestAnimationFrame(detectBlow);
        }

        detectBlow();

    } catch (error) {
        stopMicDetection();


        micButton.disabled = false;

        setCakeDynamicText(
            "micBtn",
            "cake.retryMic"
        );

        setCakeDynamicText(
            "wishMessage",
            "cake.micUnavailable"
        );


        console.error("Microphone error:", error);
    }
}

// 33. Stop Microphone

function stopMicDetection() {
    if (micFrame !== null) {
        cancelAnimationFrame(micFrame);
        micFrame = null;
    }

    if (micStream) {
        micStream.getTracks().forEach(track => track.stop());
        micStream = null;
    }

    if (micContext) {
        micContext.close().catch(() => { });
        micContext = null;
    }
}

// 28. Create Romantic Particles

function createRomanticParticles() {
    if (document.querySelector(".particle-container")) {
        return;
    }

    const particleContainer = document.createElement("div");

    particleContainer.className = "particle-container";
    particleContainer.setAttribute("aria-hidden", "true");

    document.body.appendChild(particleContainer);

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("span");

        particle.className = "romantic-particle";

        const size = 3 + Math.random() * 7;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDuration =
            6 + Math.random() * 9 + "s";

        particle.style.animationDelay =
            -Math.random() * 15 + "s";

        particleContainer.appendChild(particle);
    }
}

// 29. Initialize Particles

function initializeParticles() {
    createRomanticParticles();
}
initializeParticles();

// 34. Floating 3D-Style Hearts


function create3DHearts() {
    if (document.querySelector(".heart-world")) return;

    const heartWorld = document.createElement("div");

    heartWorld.className = "heart-world";
    heartWorld.setAttribute("aria-hidden", "true");

    document.body.appendChild(heartWorld);

    const hearts = ["💙", "🩵", "💜", "🤍"];

    for (let i = 0; i < 16; i++) {
        const heart = document.createElement("span");

        heart.className = "heart-3d";
        heart.textContent = hearts[i % hearts.length];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.top = Math.random() * 100 + "%";

        heart.style.fontSize =
            15 + Math.random() * 25 + "px";

        heart.style.animationDelay =
            -Math.random() * 12 + "s";

        heart.style.animationDuration =
            8 + Math.random() * 8 + "s";

        heartWorld.appendChild(heart);
    }
}

create3DHearts();

// 35. Secret Message Data

const secretMessages = [
    {
        emoji: "🌷",
        title: "Your Smile",
        message: "Your smile makes every moment brighter."
    },
    {
        emoji: "✨",
        title: "Your Magic",
        message: "You make ordinary days feel extraordinary."
    },
    {
        emoji: "💗",
        title: "Your Heart",
        message: "You deserve kindness, love and happiness."
    },
    {
        emoji: "🌙",
        title: "Your Dreams",
        message: "I hope every beautiful dream comes true."
    }
];

// 36. Show Secret Cards

function showSecretCards() {
    container.innerHTML = `
        <section class="secret-cards-screen">
            <h1>Little Secrets For You 💌</h1>
            <p>Tap each card to discover a message!</p>

            <div class="secret-cards-grid">
                ${secretMessages.map((card, index) => `
                    <button
                        class="secret-card"
                        data-index="${index}"
                        aria-label="Reveal ${card.title}"
                    >
                        <span class="card-front">
                            <span class="card-emoji">${card.emoji}</span>
                            <strong>${card.title}</strong>
                            <small>Tap to reveal 💗</small>
                        </span>

                        <span class="card-back">
                            <strong>${card.title}</strong>
                            <span>${card.message}</span>
                        </span>
                    </button>
                `).join("")}
            </div>

            <button class="action-btn" id="openLetterBtn">
                Open Your Special Letter 💌
            </button>
        </section>
    `;

    document.querySelectorAll(".secret-card")
        .forEach(card => {
            card.addEventListener("click", () => {
                revealSecretCard(card);
            });
        });

    document.getElementById("openLetterBtn")
        .addEventListener("click", () => {
            navigateTo(showLoveLetter);
        });
}

// 37. Reveal Secret Card

function revealSecretCard(card) {
    const isRevealed = card.classList.toggle("revealed");

    card.setAttribute(
        "aria-label",
        isRevealed ? "Hide message" : "Reveal message"
    );

    if (isRevealed) {
        createHearts(5);
        playNote(783.99, 0.2);
    }
}

// 38. Cinematic Final Scene

function showCinematicFinale() {
    animationVersion++;

    playCinematicMusic();

    container.innerHTML = `
        <section class="cinematic-screen">
            <div class="cinematic-glow"></div>

            <div class="cinematic-content">
                <div class="cinematic-heart">💖</div>

                <h1 class="cinematic-title">
                    Happy Birthday!
                </h1>

                <h2 id="cinematicName"></h2>

                <p class="cinematic-subtitle">
                    You are one of a kind ✨
                </p>

                <div class="cinematic-stars">
                    ✨ 💗 🌸 💕 ✨
                </div>

                <button
                    class="action-btn cinematic-replay"
                    id="finalReplayBtn"
                >
                    Relive The Magic 🔄
                </button>
            </div>
        </section>
    `;

    document.getElementById("cinematicName").textContent =
        CONFIG.name + " 💗";

    createConfetti(200);
    createHearts(50);
    createFireworks();
    playBirthdaySound();

    document.getElementById("finalReplayBtn")
        .addEventListener("click", restartSurprise);
}

// 39. Initialize Loading Screen

function initializeLoadingScreen() {
    const loadingScreen =
        document.getElementById("loadingScreen");

    if (!loadingScreen) return;

    const loadingText =
        loadingScreen.querySelector(".loading-text");

    let progress = 0;

    const progressInterval = setInterval(() => {
        progress = Math.min(progress + 10, 100);

        loadingText.textContent = `Loading... ${progress}%`;

        if (progress >= 100) {
            clearInterval(progressInterval);
        }
    }, 300);

    setTimeout(() => {
        clearInterval(progressInterval);

        loadingText.textContent = "Loading... 100%";

        loadingScreen.classList.add("hide");

        setTimeout(() => {
            loadingScreen.remove();
        }, 800);
    }, 3000);
}

// Start Loading Screen
initializeLoadingScreen();

// 40. Smooth Page Transition

let transitionInProgress = false;

function transitionTo(nextScreen, duration = 450) {
    return new Promise(resolve => {
        if (transitionInProgress) {
            resolve(false);
            return;
        }

        transitionInProgress = true;

        container.classList.remove("page-enter");
        container.classList.add("page-exit");

        setTimeout(() => {
            // Stop active screen-specific effects
            stopSlideshow();
            clearInterval(countdownInterval);
            stopMicDetection();

            // Render next screen
            nextScreen();

            container.classList.remove("page-exit");

            // Restart CSS animation
            void container.offsetWidth;

            container.classList.add("page-enter");

            setTimeout(() => {
                container.classList.remove("page-enter");
                transitionInProgress = false;
                resolve(true);
            }, duration);

        }, duration);
    });
}

// 41. Navigate To Screen

function navigateTo(screenFunction) {
    if (typeof screenFunction !== "function") return;

    transitionTo(screenFunction);
}

// =====================================
// CUSTOM MUSIC PLAYER
// =====================================



const playlist = [
    {
        title: "Birthday Song 🎂",
        artist: "Made With Love",
        src: "./music/birthday.mp3"
    },
    {
        title: "Romantic Melody 💙",
        artist: "For My King",
        src: "./music/romantic.mp3"
    },
    {
        title: "Our Memories ✨",
        artist: "Forever Together",
        src: "./music/memories.mp3"
    }
];



const birthdayAudio = document.getElementById("birthdayAudio");

let currentSongIndex = 0;
let repeatSong = false;


let shuffleEnabled = false;
let previousVolume = 0.5;

const savedVolume = Number(
    localStorage.getItem("birthdayMusicVolume")
);

let preferredVolume =
    Number.isFinite(savedVolume) && savedVolume >= 0 &&
        savedVolume <= 1
        ? savedVolume
        : 0.5;


// 42. Initialize Music Player

function initializeMusicPlayer() {

    loadSong(currentSongIndex);

    document.getElementById("musicPlayBtn")
        .addEventListener("click", toggleAudio);

    document.getElementById("mainPlayBtn")
        .addEventListener("click", toggleAudio);

    document.getElementById("nextSongBtn")
        .addEventListener("click", nextSong);

    document.getElementById("prevSongBtn")
        .addEventListener("click", previousSong);

    document.getElementById("musicVolume")
        .addEventListener("input", changeVolume);

    document.getElementById("musicProgress")
        .addEventListener("input", seekMusic);

    document.getElementById("repeatBtn")
        .addEventListener("click", toggleRepeat);

    document.getElementById("expandMusicBtn")
        .addEventListener("click", toggleMusicPlayer);

    document.getElementById("musicCover")
        .addEventListener("click", toggleMusicPlayer);

    birthdayAudio.addEventListener(
        "timeupdate",
        updateMusicProgress
    );

    birthdayAudio.addEventListener("loadedmetadata", () => {
        document.getElementById("totalTime").textContent =
            formatMusicTime(birthdayAudio.duration);
    });

    birthdayAudio.addEventListener("play", updatePlayButtons);
    birthdayAudio.addEventListener("pause", updatePlayButtons);

    birthdayAudio.addEventListener("ended", () => {
        if (repeatSong) {
            birthdayAudio.currentTime = 0;
            playMusic();
        } else {
            nextSong();
        }
    });

    birthdayAudio.addEventListener("error", () => {
        if (birthdayAudio.error) {
            console.error("Unable to load audio:", birthdayAudio.src);
        }
    });


    // Song Selector
    document.getElementById("songSelect")
        .addEventListener("change", (event) => {
            changeSongWithFade(Number(event.target.value));
        });

    // Mute Button
    document.getElementById("muteBtn")
        .addEventListener("click", toggleMute);

    // Shuffle Button
    document.getElementById("shuffleBtn")
        .addEventListener("click", toggleShuffle);

    // Restore saved volume
    birthdayAudio.volume = preferredVolume;

    document.getElementById("musicVolume").value =
        preferredVolume;

    updateVolumeUI();

}

// 43. Load Song



function loadSong(index) {
    index = Number(index);

    if (!Number.isInteger(index) ||
        index < 0 ||
        index >= playlist.length) {
        console.error("Invalid song index:", index);
        return;
    }

    currentSongIndex = index;

    const song = playlist[index];

    birthdayAudio.pause();
    birthdayAudio.src = song.src;
    birthdayAudio.load();

    document.getElementById("songTitle").textContent =
        song.title;

    document.getElementById("songArtist").textContent =
        song.artist;

    document.getElementById("songSelect").value =
        String(index);

    document.getElementById("musicProgress").value = 0;

    document.getElementById("currentTime").textContent =
        "0:00";

    document.getElementById("totalTime").textContent =
        "0:00";

    console.log("🎵 Selected song:", song.title);
    console.log("🎵 Source:", birthdayAudio.src);
}



// 44. Play Music


async function playMusic() {
    try {
        birthdayAudio.muted = false;
        birthdayAudio.volume = preferredVolume;

        await birthdayAudio.play();

        console.log(
            "✅ Now playing:",
            playlist[currentSongIndex].title
        );

    } catch (error) {
        console.error("❌ Playback failed:", error);

        alert(
            "Song could not play. Check the MP3 file or Console."
        );
    }
}


// 45. Pause Music

function pauseMusic() {
    birthdayAudio.pause();
}

// 46. Toggle Audio

function toggleAudio() {
    if (birthdayAudio.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
}

// 47. Update Play Buttons

function updatePlayButtons() {
    const isPlaying = !birthdayAudio.paused;

    document.getElementById("musicPlayBtn").textContent =
        isPlaying ? "⏸" : "▶";

    document.getElementById("mainPlayBtn").textContent =
        isPlaying ? "⏸" : "▶";
}


// 67. Next Song

function nextSong() {
    const nextIndex = shuffleEnabled
        ? getRandomSongIndex()
        : (currentSongIndex + 1) % playlist.length;

    changeSongWithFade(nextIndex);
}

// 68. Previous Song

function previousSong() {
    const previousIndex = shuffleEnabled
        ? getRandomSongIndex()
        : (currentSongIndex - 1 + playlist.length) %
        playlist.length;

    changeSongWithFade(previousIndex);
}


// 50. Format Music Time

function formatMusicTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

// 51. Update Music Progress

function updateMusicProgress() {
    if (!Number.isFinite(birthdayAudio.duration) ||
        birthdayAudio.duration <= 0) return;

    const progress =
        (birthdayAudio.currentTime / birthdayAudio.duration) * 100;

    document.getElementById("musicProgress").value = progress;

    document.getElementById("currentTime").textContent =
        formatMusicTime(birthdayAudio.currentTime);
}

// 52. Seek Music

function seekMusic(event) {
    if (!Number.isFinite(birthdayAudio.duration)) return;

    birthdayAudio.currentTime =
        (Number(event.target.value) / 100) *
        birthdayAudio.duration;
}

// 53. Change Volume



// 62. Change Volume

function changeVolume(event) {
    preferredVolume = Number(event.target.value);

    cancelMusicFade();
    birthdayAudio.volume = preferredVolume;

    localStorage.setItem(
        "birthdayMusicVolume",
        String(preferredVolume)
    );

    updateVolumeUI();
}

// 63. Toggle Mute

function toggleMute() {
    if (preferredVolume === 0) {
        preferredVolume = previousVolume || 0.5;
    } else {
        previousVolume = preferredVolume;
        preferredVolume = 0;
    }

    cancelMusicFade();
    birthdayAudio.volume = preferredVolume;

    localStorage.setItem(
        "birthdayMusicVolume",
        String(preferredVolume)
    );

    document.getElementById("musicVolume").value =
        preferredVolume;

    updateVolumeUI();
}

// 64. Update Volume UI

function updateVolumeUI() {
    const muteBtn = document.getElementById("muteBtn");
    const volumeValue = document.getElementById("volumeValue");

    const percentage = Math.round(preferredVolume * 100);

    volumeValue.textContent = percentage + "%";

    muteBtn.textContent =
        preferredVolume === 0 ? "🔇" :
            preferredVolume < 0.5 ? "🔉" : "🔊";

    muteBtn.setAttribute(
        "aria-label",
        preferredVolume === 0 ? "Unmute music" : "Mute music"
    );
}



// 54. Toggle Repeat

function toggleRepeat() {
    repeatSong = !repeatSong;

    const button = document.getElementById("repeatBtn");

    button.classList.toggle("repeat-active", repeatSong);

    button.setAttribute("aria-pressed", String(repeatSong));
}

// 55. Expand / Collapse Music Player

function toggleMusicPlayer() {
    const player = document.getElementById("musicPlayer");

    player.classList.toggle("expanded");

    const expanded = player.classList.contains("expanded");

    document.getElementById("expandMusicBtn").textContent =
        expanded ? "⌄" : "⌃";

    document.getElementById("expandMusicBtn")
        .setAttribute("aria-expanded", String(expanded));
}

// Initialize
initializeMusicPlayer();

// ======================================
// AUTOMATIC ROMANTIC MUSIC SYSTEM
// ======================================

let musicFadeInterval = null;
let musicChangeVersion = 0;

const MUSIC_VOLUME = 0.5;

// 56. Fade Out Music


let activeFade = null;

let fadeResolver = null;

// Tracks and cancels outdated music fade animations
let fadeRequestId = 0;

// 69. Cancel Fade Safely

function cancelMusicFade() {
    fadeRequestId++;

    if (activeFade !== null) {
        cancelAnimationFrame(activeFade);
        activeFade = null;
    }

    if (fadeResolver) {
        fadeResolver(false);
        fadeResolver = null;
    }
}

// 70. Animate Music Volume

function animateMusicVolume(target, duration = 1000) {
    cancelMusicFade();

    const requestId = fadeRequestId;
    const startVolume = birthdayAudio.volume;
    const startTime = performance.now();

    return new Promise(resolve => {
        fadeResolver = resolve;

        function animate(now) {
            if (requestId !== fadeRequestId) return;

            const progress = Math.min(
                (now - startTime) / duration,
                1
            );

            birthdayAudio.volume = Math.max(
                0,
                Math.min(
                    1,
                    startVolume +
                    (target - startVolume) * progress
                )
            );

            if (progress < 1) {
                activeFade = requestAnimationFrame(animate);
            } else {
                activeFade = null;
                fadeResolver = null;
                resolve(true);
            }
        }

        activeFade = requestAnimationFrame(animate);
    });
}

// 71. Fade Out

async function fadeOutMusic(duration = 800) {
    if (birthdayAudio.paused) return true;

    const completed = await animateMusicVolume(0, duration);

    if (completed) {
        birthdayAudio.pause();
    }

    return completed;
}

// 72. Fade In

async function fadeInMusic(duration = 1200) {
    cancelMusicFade();

    birthdayAudio.volume = 0;

    try {
        await birthdayAudio.play();
    } catch (error) {
        birthdayAudio.volume = preferredVolume;
        console.error("Music playback failed:", error);
        return false;
    }

    return animateMusicVolume(preferredVolume, duration);
}

// 73. Change Song With Fade


async function changeSongWithFade(index) {
    index = Number(index);

    if (!Number.isInteger(index) ||
        index < 0 ||
        index >= playlist.length) return;

    // Cancel any previous fade
    musicChangeVersion++;
    cancelMusicFade();

    const wasPlaying = !birthdayAudio.paused;

    // Immediately pause the old song
    birthdayAudio.pause();

    // Load selected song
    loadSong(index);

    // Restore user's preferred volume
    birthdayAudio.volume = preferredVolume;

    // Resume only if music was already playing
    if (wasPlaying) {
        try {
            await birthdayAudio.play();
        } catch (error) {
            console.error("Song playback failed:", error);
        }
    }

    updatePlayButtons();
}




// 59. Play Romantic Birthday Music

function playRomanticMusic() {
    changeSongWithFade(0);
}

// 60. Play Memories Music

function playMemoriesMusic() {
    changeSongWithFade(1);
}

// 61. Play Cinematic Music

function playCinematicMusic() {
    changeSongWithFade(2);
}

// 65. Toggle Shuffle

function toggleShuffle() {
    shuffleEnabled = !shuffleEnabled;

    const button = document.getElementById("shuffleBtn");

    button.classList.toggle(
        "shuffle-active",
        shuffleEnabled
    );

    button.setAttribute(
        "aria-pressed",
        String(shuffleEnabled)
    );
}

// 66. Get Random Song

function getRandomSongIndex() {
    if (playlist.length <= 1) {
        return currentSongIndex;
    }

    let randomIndex;

    do {
        randomIndex = Math.floor(
            Math.random() * playlist.length
        );
    } while (randomIndex === currentSongIndex);

    return randomIndex;
}

// ========================================
// ENGLISH / MYANMAR LANGUAGE SYSTEM
// ========================================


const translations = {
    "Something Special For My King...":
        "ကိုယ့်ရဲ့ချစ်ရတဲ့ကောင်လေးအတွက် အထူးလက်ဆောင်... 💙",

    "Preparing a little magic just for you 👑✨":
        "ကိုကို့အတွက် အံ့ဖွယ်လက်ဆောင်လေး ပြင်ဆင်နေတယ် 👑✨",

    // WELCOME SCREEN

    "Hey My Handsome Boy 💙":
        "ဟေး... သဲရဲ့ချစ်ရတဲ့ကောင်လေးရေ 💙",

    "I made this special surprise just for you.":
        "ကိုကို့အတွက် သီးသန့် အံ့အားသင့်စရာလေးတစ်ခု ဖန်တီးထားတယ်။",

    "Open Your Surprise 🎁":
        "ကိုကို့အတွက် လက်ဆောင်လေးကို ဖွင့်ကြည့်ပါ 🎁",

    "Open My Surprise For You 💙":
        "သဲပြင်ဆင်ထားတဲ့ လက်ဆောင်လေးကို ဖွင့်ကြည့်ပါ 💙",

    // GIFT BOX

    "A Special Gift For You 💝":
        "သဲရဲ့အချစ်ဆုံးကောင်လေးအတွက် လက်ဆောင် 💝",

    "Tap the gift to open it!":
        "လက်ဆောင်လေးကို နှိပ်ပြီး ဖွင့်ကြည့်ပါနော်!",

    // BIRTHDAY MESSAGE

    "🎉 Happy Birthday! 🎂":
        "🎉 မွေးနေ့မှာ ပျော်ရွှင်ပါစေ ကိုကိုရေ! 🎂",

    "Dear My Handsome Boy 💖":
        "ချစ်ရတဲ့ သဲရဲ့ကောင်လေးရေ 💙",

    "One More Surprise 💌":
        "ကိုကို့အတွက် နောက်ထပ်လက်ဆောင်တစ်ခု 💌",

    // FINAL SURPRISE

    "You Are Truly Special 💖":
        "ကိုကိုက သဲအတွက် အထူးခြားဆုံးသူပါ 💙",

    "But wait... there's something even more special for you! ✨":
        "ခဏလေးနော်... ကိုကို့အတွက် နောက်ထပ်အထူးအရာလေး ရှိသေးတယ် ✨",

    "Unlock Secret Surprise 🔐":
        "လျှို့ဝှက်လက်ဆောင်ကို ဖွင့်ကြည့်မယ် 🔐",

    "Unlock My Love Message 🔐":
        "သဲရဲ့အချစ်စာလေးကို ဖွင့်ကြည့်မယ် 🔐",

    "Replay 🔄":
        "ပြန်ကြည့်မယ် 🔄",

    "Replay Surprise 🔄":
        "အစကနေ ပြန်ကြည့်မယ် 🔄",

    // PASSWORD

    "Secret Surprise":
        "ကိုကို့အတွက် လျှို့ဝှက်လက်ဆောင် 💙",

    "Enter the secret password to continue 💗":
        "ဆက်သွားဖို့ လျှို့ဝှက်စကားဝှက်လေး ထည့်ပါနော် 💙",

    "Unlock 💖":
        "ဖွင့်ကြည့်မယ် 💙",

    "Oops! Wrong password 💔":
        "အိုး... Password မှားနေတယ်နော် 🥺",

    // COUNTDOWN

    "Countdown To Your Birthday 🎂":
        "ကိုယ့်ကောင်လေးရဲ့ မွေးနေ့ Countdown 🎂",

    "Every second brings us closer to your special day!":
        "စက္ကန့်တိုင်းက ကိုကို့ရဲ့အထူးနေ့လေးဆီ ပိုနီးလာစေတယ် 💙",

    "Days": "ရက်",
    "Hours": "နာရီ",
    "Min": "မိနစ်",
    "Sec": "စက္ကန့်",

    "🎉 It's Birthday Time! 🎂":
        "🎉 Happy Birthday ပါ ကိုကိုရေ! 🎂",

    // BIRTHDAY CAKE

    "Make A Wish! 🎂":
        "ဆုတောင်းလေးတစ်ခု တောင်းပါ ကိုကိုရေ 🎂",

    "Make a Birthday Wish 🎂":
        "မွေးနေ့ဆုတောင်းလေး တောင်းမယ် 🎂",

    "Close your eyes and make a wish 💗":
        "မျက်လုံးလေးမှိတ်ပြီး ဆုတောင်းလိုက်ပါ 💙",

    "Tap the cake or use your microphone 🕯️":
        "ကိတ်မုန့်ကို နှိပ်ပါ၊ ဒါမှမဟုတ် Microphone နဲ့ မှုတ်ပါ 🕯️",

    "🎤 Enable Microphone":
        "🎤 Microphone ဖွင့်မယ်",

    "🎤 Listening...":
        "🎤 နားထောင်နေပါတယ်...",

    "🎤 Try Again":
        "🎤 ပြန်ကြိုးစားမယ်",

    "Blow towards your microphone! 💨":
        "Microphone လေးဘက်ကို မှုတ်လိုက်ပါနော် 💨",

    "✨ Your Wish Has Been Made! 💖":
        "✨ ကိုကို့ရဲ့ဆုတောင်းတိုင်း ပြည့်ဝပါစေ 💙",

    // PHOTO GALLERY

    "See Our Memories 📸":
        "သဲတို့နှစ်ယောက်ရဲ့ အမှတ်တရလေးတွေ 📸",

    "Our Beautiful Memories 📸":
        "သဲတို့နှစ်ယောက်ရဲ့ လှပတဲ့အမှတ်တရလေးတွေ 📸",

    "Every picture tells a story 💖":
        "ပုံလေးတိုင်းမှာ သဲတို့နှစ်ယောက်ရဲ့ အမှတ်တရတွေရှိတယ် 💙",

    "⏸ Pause Slideshow":
        "⏸ ခဏရပ်မယ်",

    "▶ Play Slideshow":
        "▶ ပြန်ဖွင့်မယ်",

    "Our First Beautiful Memory 💗":
        "သဲတို့ရဲ့ပထမဆုံး လှပတဲ့အမှတ်တရလေး 💙",

    "A Moment To Remember 🌷":
        "မမေ့နိုင်တဲ့ အချိန်လေးတစ်ခု 🌷",

    "Every Smile Is Special ✨":
        "ကိုကို့ရဲ့အပြုံးတိုင်းက သဲအတွက် အထူးခြားဆုံးပဲ ✨",

    "Forever Beautiful Memories 💕":
        "ထာဝရလှပနေမယ့် အမှတ်တရလေးတွေ 💙",

    // SECRET CARDS

    "Unlock Secret Messages 💌":
        "ကိုကို့အတွက် လျှို့ဝှက်စာလေးတွေ 💌",

    "Little Secrets For You 💌":
        "ကိုယ့်ကောင်လေးအတွက် လျှို့ဝှက်စကားလေးတွေ 💌",

    "Tap each card to discover a message!":
        "ကတ်လေးတွေကို နှိပ်ပြီး သဲပြောချင်တဲ့စကားတွေ ဖတ်ကြည့်ပါနော်!",

    "Your Smile":
        "ကိုကို့ရဲ့အပြုံးလေး",

    "Your Magic":
        "ကိုကို့ရဲ့ထူးခြားမှု",

    "Your Heart":
        "ကိုကို့ရဲ့နှလုံးသားလေး",

    "Your Dreams":
        "ကိုကို့ရဲ့အိပ်မက်တွေ",

    "Tap to reveal 💗":
        "ဖွင့်ကြည့်ပါ 💙",

    "Your smile makes every moment brighter.":
        "ကိုကို့အပြုံးလေးက သဲရဲ့နေ့ရက်တိုင်းကို လင်းလက်စေတယ်။",

    "You make ordinary days feel extraordinary.":
        "ကိုကိုရှိနေလို့ သာမန်နေ့လေးတွေတောင် အထူးခြားဆုံး ဖြစ်လာတယ်။",

    "You deserve kindness, love and happiness.":
        "ကိုကိုက ချစ်ခြင်းမေတ္တာနဲ့ ပျော်ရွှင်မှုအားလုံးကို ရထိုက်တဲ့သူပါ။",

    "I hope every beautiful dream comes true.":
        "ကိုကို့ရဲ့အိပ်မက်လေးတွေအားလုံး အကောင်အထည်ဖော်နိုင်ပါစေ။",

    // LOVE LETTER

    "Open Your Special Letter 💌":
        "ကိုယ်ရေးထားတဲ့ အချစ်စာလေးကို ဖွင့်ကြည့်မယ် 💌",

    "A Special Letter 💌":
        "ကိုယ့်ရဲ့အချစ်ဆုံးကောင်လေးအတွက် စာတစ်စောင် 💌",

    "There's something I want to tell you...":
        "ကိုကို့ကို ပြောပြချင်တဲ့ စကားလေးတွေရှိတယ်...",

    "Open Me":
        "ဖွင့်ကြည့်ပါနော်",

    "For You 💗":
        "ကိုကို့အတွက် 💙",

    "Experience Again 🔄":
        "အစကနေ ပြန်ကြည့်မယ် 🔄",

    // CINEMATIC FINALE

    "The Final Surprise ✨":
        "နောက်ဆုံး အံ့အားသင့်စရာလေး ✨",

    "Happy Birthday!":
        "မွေးနေ့မှာ ပျော်ရွှင်ပါစေ!",

    "You are one of a kind ✨":
        "ကိုကိုက သဲအတွက် တစ်ဦးတည်းသောသူပါ ✨",

    "Relive The Magic 🔄":
        "အမှတ်တရလေးတွေ ပြန်ကြည့်မယ် 🔄",

    // LOADING SCREEN

    "Something Special Is Coming...":
        "ကိုကို့အတွက် အထူးလက်ဆောင်လေး ရောက်လာတော့မယ်... 💙",

    "Preparing a little magic just for you ✨":
        "ကိုကို့အတွက် အံ့ဖွယ်အမှတ်တရလေး ပြင်ဆင်နေတယ် ✨",

    "Loading...":
        "ပြင်ဆင်နေပါတယ်...",

    // MUSIC

    "Choose Your Song 💗":
        "ကိုကိုကြိုက်တဲ့ သီချင်းလေး ရွေးပါ 💙"
};


// Original text ကို မှတ်ထားမယ်
const originalTextNodes = new WeakMap();

let currentLanguage =
    localStorage.getItem("birthdayLanguage") === "my"
        ? "my"
        : "en";

// Translate individual text
function translateContent(englishText) {
    if (translations[englishText]) {
        return currentLanguage === "my"
            ? translations[englishText]
            : englishText;
    }

    if (englishText === `Dear ${CONFIG.name} 💖`) {
        return currentLanguage === "my"
            ? `ချစ်ရတဲ့ ${CONFIG.name} ရေ 💖`
            : englishText;
    }

    return englishText;
}

// Translate Website Elements



// ========================================
// PHASE 2 - STEP 3A
// STABLE KEY LANGUAGE INTEGRATION
// ========================================

function applyLanguage() {
    document.documentElement.lang = currentLanguage;

    // Update language button
    const languageBtn =
        document.getElementById("languageBtn");

    if (languageBtn) {
        languageBtn.textContent =
            currentLanguage === "en"
                ? "🇬🇧 EN"
                : "🇲🇲 MM";
    }

    // Keep original element selection for compatibility
    const elements = document.querySelectorAll(
        ".birthday-container h1, " +
        ".birthday-container h2, " +
        ".birthday-container p, " +
        ".welcome button:not(:has(*)), " +
        ".action-btn:not(:has(*)), " +
        ".gift-screen > p, " +
        ".secret-screen > p"
    );

    elements.forEach(element => {
        // Do not overwrite elements containing child tags
        if (element.children.length > 0) return;


        // Dynamic cake statuses are handled separately
        if (
            element.id === "wishMessage" ||
            element.id === "micBtn"
        ) {
            return;
        }


        // Typewriters will be handled separately
        if (
            element.id === "typingText" ||
            element.id === "letterText"
        ) {
            return;
        }

        // Preserve original English text
        if (!element.dataset.originalText) {
            const original = element.textContent.trim();

            if (!original) return;

            element.dataset.originalText = original;
        }

        const english = element.dataset.originalText;

        // Look up a stable translation key
        const stableKey = Object.keys(
            translationKeyMap
        ).find(key =>
            translationKeyMap[key] === english
        );

        // Prefer stable translations
        if (stableKey) {
            element.textContent = getText(stableKey);
            return;
        }

        // Dynamic birthday greeting
        if (
            english === `Dear ${CONFIG.name} 💖`
        ) {
            element.textContent = getText(
                "birthday.personalGreeting",
                { name: CONFIG.name }
            );
            return;
        }

        // Legacy fallback for unmigrated content
        if (
            Object.prototype.hasOwnProperty.call(
                originalTranslations,
                english
            )
        ) {
            element.textContent =
                currentLanguage === "my"
                    ? originalTranslations[english]
                    : english;
        }
    });
    syncGalleryCaption();
    refreshCountdownLabels();
    refreshCakeDynamicText();
}


// ========================================
// PHASE 2 - STEP 2
// CENTRAL LANGUAGE CONTROLLER
// ========================================

function changeLanguage(language) {
    // Only English and Myanmar are supported
    if (language !== "en" && language !== "my") {
        console.warn(
            "Unsupported language:",
            language
        );
        return false;
    }

    // Avoid unnecessary updates
    if (currentLanguage === language) {
        return true;
    }

    // Update current language
    currentLanguage = language;

    // Save user preference
    localStorage.setItem(
        "birthdayLanguage",
        currentLanguage
    );

    // Update current UI
    applyLanguage();

    console.log(
        "🌐 Language changed to:",
        currentLanguage
    );

    return true;
}

// ========================================
// LANGUAGE TOGGLE
// ========================================

function toggleLanguage() {
    const nextLanguage =
        currentLanguage === "en" ? "my" : "en";

    return changeLanguage(nextLanguage);
}

// Create Language Button

function initializeLanguageSwitcher() {
    if (document.getElementById("languageBtn")) return;

    const button = document.createElement("button");

    button.id = "languageBtn";
    button.type = "button";
    button.textContent = "🇬🇧 EN";

    document.body.appendChild(button);

    button.addEventListener("click", toggleLanguage);

    applyLanguage();
}


// Birthday Wish Translation


// Boyfriend Birthday Wish — Myanmar

translations[CONFIG.message] = `
Happy Birthday ပါ ကိုကိုရေ! 🎂💙

ကိုကိုက သဲရဲ့အချစ်ဆုံးသူ၊
ပျော်ရွှင်မှုလေးတွေရဲ့ အကြောင်းရင်း
ပြီးတော့ ကိုယ့်အတွက် အနွေးထွေးဆုံးနေရာလေးပါ။

ကိုကိုနဲ့အတူရှိခဲ့တဲ့ အချိန်တိုင်းက
စကားလုံးတွေနဲ့တောင် ဖော်ပြလို့မရတဲ့
တန်ဖိုးရှိတဲ့ အမှတ်တရလေးတွေပါပဲ။

ကိုကို့ရဲ့ ဘဝအခန်းသစ်လေးမှာ
အောင်မြင်မှုတွေ၊ ကျန်းမာပျော်ရွှင်မှုတွေနဲ့
လှပတဲ့အရာတွေပဲ ပြည့်နှက်နေပါစေ။

ဘာပဲဖြစ်ဖြစ် ကိုကို့ဘေးမှာ
အားပေးနေမယ့် သဲအမြဲရှိနေမယ်နော်။

ချစ်တယ် ကိုကိုရေ 💙✨
`.trim();


// Boyfriend Love Letter — Myanmar

translations[CONFIG.letter] = `
ကိုယ့်ရဲ့အချစ်ဆုံးကောင်လေးအတွက် 💌

Happy Birthday ပါ ကိုကိုရေ! 🎂💙

ကိုကိုက သဲအတွက်
ဘယ်လောက်အရေးပါလဲဆိုတာ
စကားလုံးတွေနဲ့ ဖော်ပြဖို့တောင် ခက်တယ်။

ကိုကိုနဲ့အတူ ရယ်မောခဲ့တဲ့အချိန်တွေ၊
စကားပြောခဲ့တဲ့ ညလေးတွေ၊
အတူဖန်တီးခဲ့တဲ့ အမှတ်တရလေးတွေက
သဲအတွက် အရမ်းတန်ဖိုးရှိတယ်။

ကိုကို့ရဲ့အပြုံးလေးကို မြင်ရတိုင်း
သဲရဲ့တနေ့တာလေးက ပိုလှပလာတယ်။

ကိုကိုက အခုလိုလူကောင်းလေးဖြစ်နေတာကိုလည်း
သဲအရမ်းဂုဏ်ယူတယ်။

ဘဝမှာ အခက်အခဲတွေနဲ့ ကြုံလာရင်လည်း
ကိုကိုက ဘယ်လောက်သန်မာပြီး
ထူးခြားတဲ့သူလဲဆိုတာ မမေ့ပါနဲ့နော်။

ကိုကို့ရဲ့အိပ်မက်လေးတွေ အားလုံး
အကောင်အထည်ဖော်နိုင်ပါစေလို့
သဲအမြဲဆုတောင်းပေးနေမယ်။

သဲဘဝထဲကို ဝင်လာပေးခဲ့လို့
ကျေးဇူးတင်ပါတယ် ကိုကိုရေ။

Happy Birthday ပါ My King! 👑💙

ကိုကို့ကို အမြဲအားပေးနေမယ့်
သဲဆီကနေ... 💙✨
`.trim();


// ========================================
// PHASE 1 - STEP 1
// ORIGINAL TRANSLATION SNAPSHOT
// ========================================

// Keep a snapshot of all original translations
const originalTranslations = Object.freeze({
    ...translations
});

// Expected original translation count
const EXPECTED_TRANSLATION_COUNT = 74;

// Validate the original dictionary
function validateOriginalTranslations() {
    const keys = Object.keys(originalTranslations);
    const total = keys.length;

    const hasBirthdayMessage =
        Object.prototype.hasOwnProperty.call(
            originalTranslations,
            CONFIG.message
        );

    const hasLoveLetter =
        Object.prototype.hasOwnProperty.call(
            originalTranslations,
            CONFIG.letter
        );

    const isValid =
        total === EXPECTED_TRANSLATION_COUNT &&
        hasBirthdayMessage &&
        hasLoveLetter;

    console.log(
        "Original translations:", total
    );

    if (!isValid) {
        console.warn(
            "Translation baseline validation failed!",
            {
                expected: EXPECTED_TRANSLATION_COUNT,
                actual: total,
                hasBirthdayMessage,
                hasLoveLetter
            }
        );

        return false;
    }

    console.log(
        "✅ Original translation snapshot validated!"
    );

    return true;
}

// Run baseline validation
validateOriginalTranslations();


// ========================================
// PHASE 1 - STEP 2 - PART 1
// STABLE TRANSLATION KEYS
// ========================================

const translationKeyMap = {
    // LOADING
    "loading.kingTitle":
        "Something Special For My King...",

    "loading.kingSubtitle":
        "Preparing a little magic just for you 👑✨",

    // WELCOME
    "welcome.title":
        "Hey My Handsome Boy 💙",

    "welcome.description":
        "I made this special surprise just for you.",

    "welcome.openButton":
        "Open Your Surprise 🎁",

    "welcome.openAlternative":
        "Open My Surprise For You 💙",

    // GIFT

    // GIFT
    "gift.title":
        "A Special Gift For You 💝",

    "gift.instruction":
        "Tap the gift to open it!",

    // ========================================
    // PART 2 — BIRTHDAY MESSAGE
    // ========================================

    "birthday.title":
        "🎉 Happy Birthday! 🎂",

    "birthday.dearTitle":
        "Dear My Handsome Boy 💖",

    "birthday.nextButton":
        "One More Surprise 💌",

    // ========================================
    // PART 2 — FINAL SURPRISE
    // ========================================

    "finalIntro.title":
        "You Are Truly Special 💖",

    "finalIntro.descriptionAlternative":
        "But wait... there's something even more special for you! ✨",

    "finalIntro.unlockButton":
        "Unlock Secret Surprise 🔐",

    "finalIntro.unlockAlternative":
        "Unlock My Love Message 🔐",

    "finalIntro.replayButton":
        "Replay 🔄",

    "finalIntro.replayAlternative":
        "Replay Surprise 🔄",

    // ========================================
    // PART 2 — PASSWORD SCREEN
    // ========================================

    "password.title":
        "Secret Surprise",

    "password.instruction":
        "Enter the secret password to continue 💗",

    "password.unlockButton":
        "Unlock 💖",


    "password.wrongError":
        "Oops! Wrong password 💔",

    // ========================================
    // PART 3 — COUNTDOWN
    // ========================================

    "countdown.title":
        "Countdown To Your Birthday 🎂",

    "countdown.description":
        "Every second brings us closer to your special day!",

    "countdown.days":
        "Days",

    "countdown.hours":
        "Hours",

    "countdown.minutes":
        "Min",

    "countdown.seconds":
        "Sec",

    "countdown.completed":
        "🎉 It's Birthday Time! 🎂",

    // ========================================
    // PART 3 — BIRTHDAY CAKE
    // ========================================

    "cake.title":
        "Make A Wish! 🎂",

    "cake.titleAlternative":
        "Make a Birthday Wish 🎂",

    "cake.instruction":
        "Close your eyes and make a wish 💗",

    "cake.microphoneInstruction":
        "Tap the cake or use your microphone 🕯️",

    "cake.enableMic":
        "🎤 Enable Microphone",

    "cake.listening":
        "🎤 Listening...",

    "cake.retryMic":
        "🎤 Try Again",

    "cake.blowInstruction":
        "Blow towards your microphone! 💨",


    "cake.wishComplete":
        "✨ Your Wish Has Been Made! 💖",

    // ========================================
    // PART 4 — PHOTO GALLERY
    // ========================================

    "gallery.openButton":
        "See Our Memories 📸",

    "gallery.title":
        "Our Beautiful Memories 📸",

    "gallery.description":
        "Every picture tells a story 💖",

    "gallery.pauseButton":
        "⏸ Pause Slideshow",

    "gallery.playButton":
        "▶ Play Slideshow",

    "gallery.photo1Caption":
        "Our First Beautiful Memory 💗",

    "gallery.photo2Caption":
        "A Moment To Remember 🌷",

    "gallery.photo3Caption":
        "Every Smile Is Special ✨",

    "gallery.photo4Caption":
        "Forever Beautiful Memories 💕",

    // NEW PHOTO 5
    "gallery.photo5Caption":
        "One More Beautiful Memory With You 💖",

    // ========================================
    // PART 4 — SECRET CARDS
    // ========================================

    "secret.openButton":
        "Unlock Secret Messages 💌",

    "secret.title":
        "Little Secrets For You 💌",

    "secret.instruction":
        "Tap each card to discover a message!",

    "secret.card1Title":
        "Your Smile",

    "secret.card2Title":
        "Your Magic",

    "secret.card3Title":
        "Your Heart",

    "secret.card4Title":
        "Your Dreams",

    "secret.revealHint":
        "Tap to reveal 💗",

    "secret.card1Message":
        "Your smile makes every moment brighter.",

    "secret.card2Message":
        "You make ordinary days feel extraordinary.",

    "secret.card3Message":
        "You deserve kindness, love and happiness.",


    "secret.card4Message":
        "I hope every beautiful dream comes true.",

    // ========================================
    // PART 5 — LOVE LETTER
    // ========================================

    "letter.openButton":
        "Open Your Special Letter 💌",

    "letter.title":
        "A Special Letter 💌",

    "letter.instruction":
        "There's something I want to tell you...",

    "letter.envelopeLabel":
        "Open Me",

    "letter.contentTitle":
        "For You 💗",

    "letter.restartButton":
        "Experience Again 🔄",

    // ========================================
    // PART 5 — CINEMATIC FINALE
    // ========================================

    "finale.openButton":
        "The Final Surprise ✨",

    "finale.title":
        "Happy Birthday!",

    "finale.description":
        "You are one of a kind ✨",

    "finale.restartButton":
        "Relive The Magic 🔄",

    // ========================================
    // PART 5 — LOADING SCREEN
    // ========================================

    "loading.titleAlternative":
        "Something Special Is Coming...",

    "loading.subtitleAlternative":
        "Preparing a little magic just for you ✨",

    "loading.status":
        "Loading...",

    // ========================================
    // PART 5 — MUSIC
    // ========================================


    "music.selectLabel":
        "Choose Your Song 💗",

    // ========================================
    // PART 6 — HYBRID SOURCE
    // ========================================

    // English source remains in CONFIG
    "birthday.message":
        CONFIG.message,

    "letter.message":
        CONFIG.letter,

    // Dynamic greeting template
    "birthday.personalGreeting":
        "Dear {name} 💖"
};

const stableTranslations = {
    en: Object.create(null),
    my: Object.create(null)
};

function buildStableTranslations() {
    for (const [key, english] of
        Object.entries(translationKeyMap)) {

        stableTranslations.en[key] = english;

        stableTranslations.my[key] =
            Object.prototype.hasOwnProperty.call(
                originalTranslations,
                english
            )
                ? originalTranslations[english]
                : english;
    }
}

buildStableTranslations();

stableTranslations.my["gallery.photo5Caption"] =
    "ကိုကိုနဲ့အတူရှိခဲ့တဲ့ နောက်ထပ်လှပတဲ့အမှတ်တရလေး 💖";


stableTranslations.my["birthday.personalGreeting"] =
    "ချစ်ရတဲ့ {name} ရေ 💖";


function validateStableTranslations() {
    const keys = Object.keys(translationKeyMap);

    // New translations not present in original 74
    const newTranslations = {
        "gallery.photo5Caption":
            "ကိုကိုနဲ့အတူရှိခဲ့တဲ့ နောက်ထပ်လှပတဲ့အမှတ်တရလေး 💖",

        "birthday.personalGreeting":
            "ချစ်ရတဲ့ {name} ရေ 💖"
    };

    const missing = [];
    const incorrect = [];

    for (const key of keys) {
        const english = translationKeyMap[key];

        // Validate English source
        if (stableTranslations.en[key] !== english) {
            incorrect.push(key);
            continue;
        }

        // Validate newly added translations
        if (Object.hasOwn(newTranslations, key)) {
            if (
                stableTranslations.my[key] !==
                newTranslations[key]
            ) {
                incorrect.push(key);
            }

            continue;
        }

        // Validate original translations
        if (!Object.hasOwn(originalTranslations, english)) {
            missing.push(key);
            continue;
        }

        if (
            stableTranslations.my[key] !==
            originalTranslations[english]
        ) {
            incorrect.push(key);
        }
    }

    // Check all original entries are mapped
    const mappedOriginals = new Set(
        keys
            .filter(key =>
                !Object.hasOwn(newTranslations, key)
            )
            .map(key => translationKeyMap[key])
    );

    const unmappedOriginals =
        Object.keys(originalTranslations).filter(
            english => !mappedOriginals.has(english)
        );

    const passed =
        keys.length === 76 &&
        Object.keys(originalTranslations).length === 74 &&
        missing.length === 0 &&
        incorrect.length === 0 &&
        unmappedOriginals.length === 0;

    console.table({
        totalStableKeys: keys.length,
        originalTranslations:
            Object.keys(originalTranslations).length,
        newTranslations:
            Object.keys(newTranslations).length,
        missingTranslations: missing.length,
        incorrectTranslations: incorrect.length,
        unmappedOriginals: unmappedOriginals.length,
        validationPassed: passed
    });

    console.log(
        passed
            ? "✅ Step 2 Part 6 PASSED!"
            : "❌ Step 2 Part 6 FAILED!"
    );

    if (!passed) {
        console.warn({
            missing,
            incorrect,
            unmappedOriginals
        });
    }

    return passed;
}

validateStableTranslations();


// ========================================
// PHASE 2 - STEP 1
// CENTRAL TRANSLATION LOOKUP
// ========================================

function getText(
    key,
    params = {},
    language = currentLanguage
) {
    // Validate requested language
    const lang = language === "my" ? "my" : "en";

    // Check English source
    if (!Object.hasOwn(stableTranslations.en, key)) {
        console.warn(
            `Missing translation key: ${key}`
        );

        return key;
    }

    // English fallback
    let text = Object.hasOwn(
        stableTranslations[lang],
        key
    )
        ? stableTranslations[lang][key]
        : stableTranslations.en[key];

    // Ensure valid translation
    if (typeof text !== "string") {
        text = stableTranslations.en[key];
    }

    // Replace dynamic placeholders
    text = text.replace(
        /\{([a-zA-Z][a-zA-Z0-9_]*)\}/g,
        (match, paramName) => {
            if (
                !Object.hasOwn(params, paramName) ||
                params[paramName] == null
            ) {
                console.warn(
                    `Missing parameter: ${paramName}`
                );

                return match;
            }

            return String(params[paramName]);
        }
    );

    return text;
}
initializeLanguageSwitcher();


// ========================================
// PHASE 2 - STEP 3B
// AUTO TRANSLATE NEW SCREENS
// ========================================

const screenLanguageObserver = new MutationObserver(
    (mutations) => {
        const screenChanged = mutations.some(
            mutation =>
                mutation.target === container &&
                mutation.type === "childList"
        );

        if (!screenChanged) return;

        // Apply the currently selected language
        // after a new screen has been rendered.
        applyLanguage();
    }
);

// Watch only the container's direct children.
// This detects screen replacement without
// watching every Typewriter character.
screenLanguageObserver.observe(container, {
    childList: true
});

console.log(
    "✅ Step 3B: New screen translation observer ready!"
);


function testBirthdayMusic() {
    const audio = document.getElementById("birthdayAudio");

    if (!audio) {
        console.error("Audio element not found!");
        return;
    }

    console.log("Audio Source:", audio.currentSrc);
    console.log("Paused:", audio.paused);
    console.log("Volume:", audio.volume);
    console.log("Muted:", audio.muted);
    console.log("Ready State:", audio.readyState);
    console.log("Audio Error:", audio.error);

    audio.muted = false;
    audio.volume = 0.5;

    audio.play()
        .then(() => {
            console.log("Music is playing! 🎵");
        })
        .catch(error => {
            console.error("Music Error:", error);
        });
}

async function testAllSongs() {
    console.log("🎵 Checking all songs...");

    for (let i = 0; i < playlist.length; i++) {
        const song = playlist[i];

        const audio = new Audio(song.src);
        audio.preload = "auto";

        console.log(`Testing: ${song.title}`);
        console.log(`Path: ${song.src}`);

        try {
            await new Promise((resolve, reject) => {
                audio.addEventListener(
                    "loadedmetadata",
                    resolve,
                    { once: true }
                );

                audio.addEventListener(
                    "error",
                    () => reject(
                        new Error(
                            `Audio load failed. Code: ${audio.error?.code ?? "unknown"
                            }`
                        )
                    ),
                    { once: true }
                );

                audio.load();
            });

            console.log(`✅ ${song.title} loaded`);
            console.log(`Duration: ${audio.duration}s`);

        } catch (error) {
            console.error(
                `❌ ${song.title} failed:`,
                error.message
            );
        }

        audio.src = "";
    }

    console.log("🎵 Test finished!");
}
