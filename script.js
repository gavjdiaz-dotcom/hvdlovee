// Get all DOM elements
const envelopeContainer = document.getElementById("envelopeContainer");
const flap = document.getElementById("flap");
const heartSeal = document.getElementById("heartSeal");
const messagePanel = document.getElementById("messagePanel");
const music = document.getElementById("bgMusic");
const popSound = document.getElementById("popSound");

const title = document.getElementById("title");
const question = document.getElementById("question");
const popup = document.getElementById("popup");
const questionChoices = document.getElementById("questionChoices");
const letterPages = document.getElementById("letterPages");

const confettiCanvas = document.getElementById("confettiCanvas");
const confettiCtx = confettiCanvas.getContext("2d");
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

let opened = false;

// Resize canvas on window resize
window.addEventListener('resize', () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});

// Confetti particles
const confettiParticles = [];
for (let i = 0; i < 150; i++) {
    confettiParticles.push({
        x: Math.random() * confettiCanvas.width,
        y: Math.random() * confettiCanvas.height - confettiCanvas.height,
        r: Math.random() * 6 + 4,
        d: Math.random() * 10 + 5,
        color: `hsl(${Math.random() * 360}, 80%, 60%)`,
        tilt: Math.random() * 10 - 10,
        tiltAngleIncrement: Math.random() * 0.07 + 0.05,
        tiltAngle: 0
    });
}

function drawConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles.forEach(p => {
        p.tiltAngle += p.tiltAngleIncrement;
        p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
        p.tilt = Math.sin(p.tiltAngle) * 15;
        confettiCtx.beginPath();
        confettiCtx.lineWidth = p.r / 2;
        confettiCtx.strokeStyle = p.color;
        confettiCtx.moveTo(p.x + p.tilt + p.r / 4, p.y);
        confettiCtx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4);
        confettiCtx.stroke();
    });
    requestAnimationFrame(drawConfetti);
}

// Start confetti animation
function startConfetti() {
    drawConfetti();
    setTimeout(() => confettiParticles.forEach(p => p.y = -Math.random() * confettiCanvas.height), 2000);
}

// Envelope click opens message
envelopeContainer.addEventListener("click", () => {
    if (!opened) {
        flap.style.transform = "rotateX(-180deg)";
        heartSeal.classList.add("fly");
        startConfetti();

        setTimeout(() => {
            messagePanel.classList.remove("hidden");
            music.volume = 0.4;
            music.play().catch(err => {
                console.log("Audio autoplay prevented. User interaction required.");
            });
            document.body.classList.add("open");
        }, 600);

        opened = true;
    }
});

// Wrong answer counter
let wrongAnswerCount = 0;
const whyMessages = [
    "Really? Jungkork?!",
    "But why though? 😭",
    "Are you serious right now?!",
    "Come on... really?! 💔",
    "You're breaking my heart! 😢",
    "Still Jungkork?! WHY?! 😭😭"
];

// Answer function for the question
function answer(correct) {
    popSound.play().catch(err => {
        console.log("Sound play prevented.");
    });

    if (!correct) {
        // Show the wrong answer modal
        const wrongAnswerModal = document.getElementById("wrongAnswerModal");
        const wrongAnswerText = document.getElementById("wrongAnswerText");
        const modalContent = document.querySelector(".modal-content");

        wrongAnswerText.textContent = whyMessages[Math.min(wrongAnswerCount, whyMessages.length - 1)];
        wrongAnswerModal.classList.remove("hidden");
        wrongAnswerCount++;

        // Add shake animation
        modalContent.classList.add("shake");
        setTimeout(() => {
            modalContent.classList.remove("shake");
        }, 500);

        return;
    }

    // Close modal if it's open
    const wrongAnswerModal = document.getElementById("wrongAnswerModal");
    wrongAnswerModal.classList.add("hidden");

    // Show the success modal
    const successChoiceModal = document.getElementById("successChoiceModal");
    successChoiceModal.classList.remove("hidden");
}

// Proceed from special choice modal to the letter
function finishSuccessFlow() {
    const successChoiceModal = document.getElementById("successChoiceModal");
    successChoiceModal.classList.add("hidden");

    setTimeout(() => {
        document.getElementById("questionPage").classList.add("hidden");
        letterPages.classList.remove("hidden");
        // Trigger typewriter for page 1
        nextPage(1);
    }, 500);
}


// Keep asking "Why?"
function keepAsking() {
    const modalContent = document.querySelector(".modal-content");
    const wrongAnswerText = document.getElementById("wrongAnswerText");

    popSound.play().catch(err => {
        console.log("Sound play prevented.");
    });

    // Shake the modal
    modalContent.classList.add("shake");
    setTimeout(() => {
        modalContent.classList.remove("shake");
    }, 500);

    // Change the message
    wrongAnswerText.textContent = whyMessages[Math.min(wrongAnswerCount, whyMessages.length - 1)];
    wrongAnswerCount++;
}

// Show confession and correct choice button
function showConfession() {
    const correctChoiceBtn = document.getElementById("correctChoiceBtn");
    const wrongAnswerText = document.getElementById("wrongAnswerText");
    const modalChoices = document.querySelector(".modal-choices");

    popSound.play().catch(err => {
        console.log("Sound play prevented.");
    });

    // Update text and show the correct choice button
    wrongAnswerText.textContent = "Good! Now choose the right one! 💕";
    modalChoices.classList.add("hidden");
    correctChoiceBtn.classList.remove("hidden");
}


// Click-to-Heart Burst
window.addEventListener('click', (e) => {
    // Don't burst on buttons to avoid clutter
    if (e.target.tagName === 'BUTTON') return;

    const heart = document.createElement('div');
    heart.className = 'burst-heart';
    heart.innerHTML = '❤️';
    heart.style.left = (e.clientX - 10) + 'px';
    heart.style.top = (e.clientY - 10) + 'px';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
});

// Typewriter Effect
function typeWriter(element, text, speed = 50, callback = null) {
    element.innerHTML = '';
    element.classList.add('typewriter');
    let i = 0;

    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '<') {
                const closingIndex = text.indexOf('>', i);
                element.innerHTML += text.substring(i, closingIndex + 1);
                i = closingIndex + 1;
            } else {
                element.innerHTML += text.charAt(i);
                i++;
            }
            setTimeout(type, speed);
        } else {
            element.classList.remove('typewriter');
            if (callback) callback();
        }
    }
    type();
}

// Letter texts
const letterTexts = {
    page1: `first, thank you for making my years chaotic. i love it. it's crazy. a whole year went by, yet all the memories i fondly remember are those made starting from the day i was so nervous to talk to you.<br><br>since then, i’ve been doing the most ridiculous stuff imaginable ever since dating you, perhaps this is what it means to love someone to the point of stupidity. regardless, i’ve had so much fun. every silly moment, every laugh, every unexpected adventure with you has made my world brighter.<br><br>you often mention how i’m not turned off yet, or how sure i am, and that i should run away while i still can. to that, my response is this: i’m intrigued by you. truly, i want to know everything about you, your details down to your intricacies. ever since that day, everything about you seemed to take on color. the more i learn, the more i’m amazed by the depth of your heart, your quirks, and the way you make life feel exciting just by being you.`,
    page2: `i also have to admit something. this is actually my first time coding anything like this. i was so unlucky that i just missed the flower shop cutoff, dang it. so i made this instead. i hope it makes up for the flowers, because it comes with all my effort, my love, and a whole lot of heart.<br><br>moreover, from the moment you came into my life, everything changed in the softest, most beautiful way. you became my comfort on hard days, my laughter on ordinary ones, and the reason my heart feels so full.<br><br>furthermore, loving you is effortless. even on days we don’t understand each other perfectly, my heart still chooses you, always. i love the way you exist, the way you care, and the way you make the world feel warmer just by being in it.`,
    page3: `i also want to thank you for showing me patience, for pushing me to be better, and for reminding me that love is both simple and extraordinary when shared with the right person. with you, every small gesture, every jokes, every shared memories carries meaning that i never imagined i could feel.<br><br>finally, if i had a thousand lifetimes, i would find you in every one of them. you are my favorite person, my safe place, and my baby. as we move forward together, i promise to keep discovering the little details about you that make you, you, to keep laughing with you in the ordinary moments, and to always choose you again and again, no matter what.`
};

// Navigate to next page with typewriter effect
function nextPage(pageNum) {
    document.querySelectorAll(".letter-page").forEach(p => p.classList.add("hidden"));
    const page = document.getElementById("page" + pageNum);
    page.classList.remove("hidden");

    const textElement = page.querySelector('.letter-text');
    const nextBtn = page.querySelector('.nextBtn');

    if (nextBtn) nextBtn.classList.remove('show-opacity');

    if (textElement) {
        typeWriter(textElement, letterTexts["page" + pageNum], 30, () => {
            if (nextBtn) {
                nextBtn.classList.add('show-opacity');
            }
            if (pageNum === 3) {
                // Final question typewriter
                const finalQuestion = document.getElementById('finalQuestion');
                finalQuestion.classList.add('show-opacity');
                typeWriter(finalQuestion, "Will you be mine, today and always?", 50, () => {
                    document.getElementById('finalChoices').classList.add('show-opacity');
                    setupNoButton(); // Ensure No button works
                });
            }
        });
    }
}

// Setup No Button behavior
function setupNoButton() {
    const noBtn = document.getElementById("noBtn");
    if (!noBtn) return;

    noBtn.onmouseover = () => {
        const maxX = 150;
        const maxY = 150;
        const randomX = (Math.random() - 0.5) * maxX * 2;
        const randomY = (Math.random() - 0.5) * maxY * 2;
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    };

    noBtn.onclick = (e) => {
        e.preventDefault();
        alert("Nice try! But you can't click this button! 😄");
    };
}

// Yes button response
function yes() {
    const finalEnvelopeOverlay = document.getElementById("finalEnvelopeOverlay");
    finalEnvelopeOverlay.classList.remove("hidden");

    // Setup final envelope interaction
    const finalEnvelopeContainer = document.getElementById("finalEnvelopeContainer");
    const finalFlap = document.getElementById("finalFlap");
    const finalHeartSeal = document.getElementById("finalHeartSeal");
    const finalMessage = document.getElementById("finalMessage");
    let finalOpened = false;

    finalEnvelopeContainer.onclick = () => {
        if (!finalOpened) {
            finalFlap.style.transform = "rotateX(-180deg)";
            finalHeartSeal.classList.add("fly");
            popSound.play().catch(() => { });
            setTimeout(() => {
                finalMessage.classList.remove("hidden");
                createBouquet();
            }, 600);
            finalOpened = true;
        }
    };

    popSound.play().catch(() => { });
}

// Music source update - Lovers Anna of the North
const musicSource = document.querySelector("#bgMusic source");
musicSource.src = "lovers.mp3";
document.getElementById("bgMusic").load();

// Update toggle icon for clarity
function toggleMusic() {
    const music = document.getElementById("bgMusic");
    const icon = document.getElementById("musicIcon");
    const btn = document.getElementById("musicToggle");

    if (music.paused) {
        music.play();
        icon.innerHTML = '❤️';
        btn.classList.remove('muted');
    } else {
        music.pause();
        icon.innerHTML = '💔';
        btn.classList.add('muted');
    }
}