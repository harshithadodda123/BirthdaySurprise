
function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value;
    let error = document.getElementById("error");

    if (user === "hemu" && pass === "09-01-2004") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("surprisePage").style.display = "block";
        error.innerHTML = "";
        document.getElementById("birthdayMusic").play();
    } else {
        error.innerHTML = "Wrong username or password ❤️";
    }
}

function showCake() {
    document.getElementById("surprisePage").style.display = "none";
    document.getElementById("cakePage").style.display = "block";
}

function cutCake() {
    document.getElementById("cake").classList.add("cut");

    cakeConfettiBurst();

    document.getElementById("wishMessage").innerHTML =
        "May all your dreams come true! ❤️";

    document.getElementById("okButton").style.display = "none";
    document.getElementById("nextButton").style.display = "inline-block";
}

function showPhotos() {
    document.getElementById("cakePage").style.display = "none";
    document.getElementById("photoPage").style.display = "block";

    startSlideshow();
}

function showLetter() {
    document.getElementById("photoPage").style.display = "none";
    document.getElementById("letterPage").style.display = "block";
}

function openLetter() {
    let letter = document.getElementById("letterContent");
    let message = document.getElementById("envelopeMessage");
    let nextButton = document.getElementById("letterNextButton");

    if (letter.dataset.opened === "true") return;
    letter.dataset.opened = "true";

    letter.style.display = "block";
    startHearts();
    message.style.display = "none";
    nextButton.style.display = "none";

    let textNodes = [];

    let walker = document.createTreeWalker(
        letter,
        NodeFilter.SHOW_TEXT
    );

    while (walker.nextNode()) {
        textNodes.push(walker.currentNode);
    }

    let originalTexts = textNodes.map(node => node.textContent);

    textNodes.forEach(node => node.textContent = "");

    let nodeIndex = 0;
    let charIndex = 0;

    function typeLetter() {
        if (nodeIndex >= textNodes.length) {
            nextButton.style.display = "inline-block";
            return;
        }

        let currentText = originalTexts[nodeIndex];

        if (charIndex < currentText.length) {
            textNodes[nodeIndex].textContent += currentText.charAt(charIndex);
            charIndex++;

            setTimeout(typeLetter, 40);
        } else {
            nodeIndex++;
            charIndex = 0;
            typeLetter();
        }
    }

    typeLetter();
}

function showFinal() {
    document.getElementById("letterPage").style.display = "none";
    document.getElementById("finalPage").style.display = "block";

    startConfetti();

    document.getElementById("balloonContainer").classList.add("show");
}

function closeWebsite() {
    document.getElementById("finalPage").style.display = "none";
    document.getElementById("loginPage").style.display = "block";

    document.getElementById("extraSurprise").style.display = "none";
    document.getElementById("balloonContainer").classList.remove("show");
}

let currentPhoto = 0;
let photoTimer;

function startSlideshow() {
    let gallery = document.getElementById("photoGallery");
    let photos = gallery.querySelectorAll("img");
    let quote = document.getElementById("memoryQuote");

    if (photos.length === 0) return;

    gallery.classList.add("slideshow");
    quote.style.display = "none";

    photos.forEach(photo => photo.classList.remove("active"));

    currentPhoto = 0;
    photos[currentPhoto].classList.add("active");

    clearInterval(photoTimer);

    photoTimer = setInterval(function () {
        currentPhoto++;

        if (currentPhoto < photos.length) {
            photos.forEach(photo => photo.classList.remove("active"));
            photos[currentPhoto].classList.add("active");
        } else {
            clearInterval(photoTimer);
            gallery.classList.remove("slideshow");
            quote.style.display = "block";
        }
    }, 1000);
}

function startHearts() {
    let container = document.getElementById("floatingHearts");

    let heartTimer = setInterval(function () {
        let heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "%";

        container.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 5000);

    }, 700);
}

function showSurprise() {
    document.getElementById("extraSurprise").style.display = "block";
}

function startConfetti() {
    let container = document.getElementById("confettiContainer");

    container.innerHTML = "";

    let colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#c77dff"];

    for (let i = 0; i < 100; i++) {
        let piece = document.createElement("span");

        piece.className = "confetti";
        piece.style.left = Math.random() * 100 + "%";
        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay = Math.random() * 3 + "s";

        container.appendChild(piece);
    }
}

function cakeConfettiBurst() {
    let container = document.getElementById("cakeConfetti");
    let colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#c77dff"];

    for (let i = 0; i < 40; i++) {
        let piece = document.createElement("span");

        piece.className = "cake-confetti-piece";
        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.setProperty("--x", (Math.random() - 0.5) * 400 + "px");
        piece.style.setProperty("--y", (Math.random() - 0.8) * 300 + "px");

        container.appendChild(piece);

        setTimeout(function () {
            piece.remove();
        }, 1000);
    }
}
