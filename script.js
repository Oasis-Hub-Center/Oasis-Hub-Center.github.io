const root = document.documentElement;
const downloadButton = document.getElementById("downloadButton");
const downloadLabel = document.getElementById("downloadLabel");
const floatLayers = document.querySelectorAll(".float-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let pointerX = window.innerWidth / 2;
let pointerY = window.innerHeight / 2;
let frameRequested = false;

function renderPointerEffects() {
    root.style.setProperty("--pointer-x", `${pointerX}px`);
    root.style.setProperty("--pointer-y", `${pointerY}px`);

    const horizontal = pointerX / window.innerWidth - 0.5;
    const vertical = pointerY / window.innerHeight - 0.5;

    floatLayers.forEach((layer) => {
        const depth = Number(layer.dataset.depth || 0.5);
        layer.style.marginLeft = `${horizontal * 18 * depth}px`;
        layer.style.marginTop = `${vertical * 18 * depth}px`;
    });

    frameRequested = false;
}

window.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches) {
        return;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!frameRequested) {
        frameRequested = true;
        requestAnimationFrame(renderPointerEffects);
    }
});

downloadButton.addEventListener("click", (event) => {
    const rectangle = downloadButton.getBoundingClientRect();
    const ripple = document.createElement("span");

    ripple.className = "click-ripple";
    ripple.style.left = `${event.clientX - rectangle.left - 8}px`;
    ripple.style.top = `${event.clientY - rectangle.top - 8}px`;

    downloadButton.appendChild(ripple);
    downloadButton.setAttribute("aria-busy", "true");
    downloadLabel.textContent = "STARTING DOWNLOAD";

    window.setTimeout(() => {
        ripple.remove();
        downloadButton.removeAttribute("aria-busy");
        downloadLabel.textContent = "DOWNLOAD OASIS";
    }, 1500);
});
