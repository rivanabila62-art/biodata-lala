let indexBg = 0;

const daftarBackground = [
    "bg1.jpeg",
    "bg2.jpeg",
    "bg3.jpeg"
];

function gantiBackground() {
    document.body.style.backgroundImage =
        "url('" + daftarBackground[indexBg] + "')";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";

    indexBg++;
    if (indexBg >= daftarBackground.length) {
        indexBg = 0;
    }
}
