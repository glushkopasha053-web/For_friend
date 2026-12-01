
// =====================================
// ОТРИМУЄМО ЕЛЕМЕНТИ СТОРІНКИ
// =====================================

const intro = document.getElementById("intro");

const mainContent =
    document.getElementById("mainContent");

const startButton =
    document.getElementById("startButton");

const music =
    document.getElementById("music");

const musicButton =
    document.getElementById("musicButton");


// =====================================
// ЗАПУСК АНІМАЦІЇ
// =====================================

let animationStarted = false;

let heartTimer;
let petalTimer;


startButton.addEventListener("click", async function () {

    // Показуємо основний екран

    intro.classList.add("hide");

    mainContent.classList.add("show");


    // Запускаємо музику

    try {

        music.volume = 0.5;

        await music.play();

        musicButton.textContent =
            "♫ Музика: увімкнена";

    } catch (error) {

        musicButton.textContent =
            "♫ Увімкнути музику";

    }


    // Запускаємо ефекти тільки один раз

    if (!animationStarted) {

        animationStarted = true;

        startEffects();

    }

});


// =====================================
// КЕРУВАННЯ МУЗИКОЮ
// =====================================

musicButton.addEventListener("click", async function () {

    if (music.paused) {

        try {

            await music.play();

            musicButton.textContent =
                "♫ Музика: увімкнена";

        } catch (error) {

            musicButton.textContent =
                "♫ Спробувати ще раз";

        }

    } else {

        music.pause();

        musicButton.textContent =
            "♫ Музика: вимкнена";

    }

});


// =====================================
// ЗАПУСК ЕФЕКТІВ
// =====================================

function startEffects() {

    // Плаваючі сердечка

    heartTimer = setInterval(() => {

        createHeart();

    }, 350);


    // Падаючі пелюстки

    petalTimer = setInterval(() => {

        createPetal();

    }, 500);

}


// =====================================
// СТВОРЕННЯ СЕРДЕЧОК
// =====================================

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "particle";

    heart.textContent = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        15 + Math.random() * 25 + "px";

    const duration =
        4 + Math.random() * 4;

    heart.style.animationDuration =
        duration + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}


// =====================================
// СТВОРЕННЯ ПЕЛЮСТОК
// =====================================

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.style.left =
        Math.random() * 100 + "vw";

    const duration =
        5 + Math.random() * 5;

    petal.style.animationDuration =
        duration + "s";

    petal.style.transform =
        `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, duration * 1000);

}
