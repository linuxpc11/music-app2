const player = document.getElementById("player");
const musicSection = document.getElementById("music-section");
const radioSection = document.getElementById("radio-section");
const musicFileInput = document.getElementById("musicFile");

function setMode(mode) {
    if (mode === "music") {
        musicSection.style.display = "block";
        radioSection.style.display = "none";
        player.src = ""; // reset
    } else {
        musicSection.style.display = "none";
        radioSection.style.display = "block";
        player.src = ""; // reset
    }
}

// Eigene Musik laden
musicFileInput.addEventListener("change", () => {
    const file = musicFileInput.files[0];
    if (file) {
        player.src = URL.createObjectURL(file);
        player.play();
    }
});

// Online Radio laden
function loadRadio() {
    const select = document.getElementById("radioList");
    const url = select.value;

    if (url.trim() !== "") {
        player.src = url;
        player.play();
    }
}
