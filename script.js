// slides
let currentSlide = 0;
let typingTimeout;
const slides = document.querySelectorAll(".slide");

// typing texts
const texts = [
    "Papa, today is your special day ❤️",
    "You are the strongest and kindest person in my life 💪",
    "Thank you for always supporting me, guiding me, and believing in me. I am truly lucky to have you 🙏"
];

let charIndex = 0;

// start screen + music
function startExperience() {
    document.getElementById("bgMusic").play();
    document.getElementById("startScreen").style.display = "none";

    typeText();
    startSlides(); // 
}

// typing function
function typeText() {
    const element = document.getElementById("typing" + (currentSlide + 1));
    const text = texts[currentSlide];

    if (!element) return;

    clearTimeout(typingTimeout);

    element.innerHTML = "";
    charIndex = 0;

    function typing() {
        if (charIndex < text.length) {
            element.innerHTML += text.charAt(charIndex);
            charIndex++;
            typingTimeout = setTimeout(typing, 60);
        } else {
            // 👇 when typing finishes, wait 2 sec then go next slide
            setTimeout(nextSlide, 2000);
        }
    }

    typing();
}

// slide change
function nextSlide() {
    slides[currentSlide].classList.remove("active");
    currentSlide++;

  if (currentSlide >= slides.length) {
    return; // stop at last slide
}

    slides[currentSlide].classList.add("active");

    typeText();
}

// auto slide (starts AFTER click)
function startSlides() {
    
}

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pieces = [];

for (let i = 0; i < 100; i++) {
    pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 5 + 2,
        speed: Math.random() * 3 + 1
    });
}

function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
        p.y += p.speed;

        if (p.y > canvas.height) {
            p.y = 0;
            p.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
    });

    requestAnimationFrame(updateConfetti);
}

// start animation
updateConfetti();