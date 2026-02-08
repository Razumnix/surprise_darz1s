const yes = document.getElementById("yes");
const no = document.getElementById("no");

let scale = 1;
let started = false;

no.addEventListener("click", () => {
    if (!started) {
        started = true;
        yes.style.position = "relative";
        yes.style.zIndex = "5";
    }

    scale += 0.35;
    yes.style.transform = `scale(${scale})`;

    if (scale >= 2.4) {
        no.style.opacity = "0";
        no.style.pointerEvents = "none";
    }
});

yes.addEventListener("click", () => {
    document.querySelector("h1").innerText = "Ну тогда заглянь в свою тумбочку и найди там кое-что❤️";
});
