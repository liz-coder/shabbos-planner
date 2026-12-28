function toggleMenu() {
    const nav = document.querySelector("nav");
    if (nav.style.display === "flex") {
        nav.style.display = "";
    } else {
        nav.style.display = "flex";
    }
}

const button = document.getElementById("menu-button");
button.addEventListener("click", toggleMenu);

function lightCandles() {
    document.getElementById("candles").src = "images/candles-lit.png";
    document.getElementById("candle-button").textContent = "Good Shabbos!";
}
