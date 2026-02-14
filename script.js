const screens = document.querySelectorAll('.screen');
const music = document.getElementById('music');

let restartCount = 0;

const frasesReinicio = [
    "Cada historia contigo vale la pena vivirla otra vez 💖",
    "Si pudiera elegir, volvería a comenzar contigo siempre ✨",
    "Nuestro inicio es mi parte favorita 💕",
    "Volver a empezar contigo es mi lugar seguro 💫"
];

function startExperience() {
    music.play();
    changeScreen(1);
    startCounter();
}

function changeScreen(index) {
    screens.forEach(s => s.classList.remove('active'));
    screens[index].classList.add('active');
}

function startCounter() {
    const startDate = new Date("2025-05-30");
    const today = new Date();
    const diff = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));

    document.getElementById("counter").innerText =
        `Han pasado ${diff} días desde que empezó esta historia 💖`;

    setTimeout(() => changeScreen(2), 4000);
    setTimeout(showChat, 5000);
}

function showChat() {
    const messages = [
        "Desde que te conocí...",
        "algo cambió dentro de mí 💕.",
        "No dejo de pensar en ti 😊,",
        "saber de ti me hace feliz 😃.",
        "Confío en que Dios permitirá 🙏", 
        "que tambien podamos estar juntos 👫", 
        "en la realidad física 💖"
        
    ];

    let chat = document.getElementById("chat");

    messages.forEach((msg, i) => {
        setTimeout(() => {
            let bubble = document.createElement("div");
            bubble.innerText = msg;
            bubble.style.margin = "10px";
            bubble.style.background = "#ff4da6";
            bubble.style.padding = "10px";
            bubble.style.borderRadius = "20px";
            chat.appendChild(bubble);
        }, i * 1500);
    });

    setTimeout(() => {
        changeScreen(3);
        startCarousel(); // 🔥 inicia el carrusel
    }, 12000);

}

document.getElementById("noBtn").addEventListener("mouseover", function () {
    this.style.position = "absolute";
    this.style.top = Math.random() * 80 + "%";
    this.style.left = Math.random() * 80 + "%";
});

function yesAnswer() {
    changeScreen(5);
    launchFireworks();
}

function launchFireworks() {
    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            ctx.fillStyle = `hsl(${Math.random() * 360},100%,50%)`;
            ctx.beginPath();
            ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 5, 0, Math.PI * 2);
            ctx.fill();
        }, i * 100);
    }
}

function restartExperience() {

    const finalScreen = document.getElementById("finalScreen");
    const introText = document.getElementById("introText");

    restartCount++;
    finalScreen.classList.add("fade-out");

    setTimeout(() => {

        music.pause();
        music.currentTime = 0;

        document.getElementById("chat").innerHTML = "";

        const canvas = document.getElementById("fireworks");
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        finalScreen.classList.remove("fade-out");

        if (restartCount < 3) {
            const frase = frasesReinicio[Math.floor(Math.random() * frasesReinicio.length)];
            introText.innerHTML = frase;
        }

        if (restartCount === 3) {
            introText.innerHTML =
                "Hay algo que aún no te he dicho... 💍<br><br>Quiero intentarlo contigo de verdad.";
            document.body.style.background = "linear-gradient(45deg, #ff4da6, #000000)";
            setTimeout(() => {
                document.body.style.background = "black";
            }, 3000);
        }

        clearInterval(carouselInterval);
        currentSlide = 0;

        changeScreen(0);

    }, 800);
}


let currentSlide = 0;
let carouselInterval;
const autoDelay = 4000; // 4 segundos

function startCarousel() {
    const carousel = document.getElementById("carousel");
    const totalSlides = carousel.children.length;

    currentSlide = 0; // 🔥 IMPORTANTE
    updateCarousel();

    let autoCount = 0;

    clearInterval(carouselInterval); // 🔥 evitar duplicados

    carouselInterval = setInterval(() => {
        currentSlide++;
        autoCount++;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        updateCarousel();

        if (autoCount >= totalSlides) {
            clearInterval(carouselInterval);

            setTimeout(() => {
                changeScreen(4);    // Cambia a "¿Quieres ser mi San Valentín?"
            }, 3000);
        }

    }, autoDelay);
}

function updateCarousel() {
    const carousel = document.getElementById("carousel");
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    const carousel = document.getElementById("carousel");
    const totalSlides = carousel.children.length;

    currentSlide++;
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    updateCarousel();
}

function prevSlide() {
    const carousel = document.getElementById("carousel");
    const totalSlides = carousel.children.length;

    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    updateCarousel();
}
