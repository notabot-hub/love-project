/* PERSONALIZE: Your love message */
const message = "My Sunshine, Thanks for existing in my life & being the source of my warmth and peace. Keep mhmm-ing in my ears all my life. And Be mine always, my love. I LOVE YOU";

let index = 0;

function startSurprise() {
    playMusic();
    typeMessage();
    createHearts();
}

/* Typing effect */
function typeMessage() {
    const textElement = document.getElementById("secret");

    if (index < message.length) {
        textElement.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeMessage, 60);
    }
}

/* Music */
function playMusic() {
    const music = document.getElementById("bgMusic");
    music.play();
}

/* Floating hearts generator */
function createHearts() {
    const container = document.querySelector(".hearts");

    setInterval(() => {
        const heart = document.createElement("span");
        heart.innerHTML = "❤";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = 4 + Math.random() * 3 + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 500);
}

