document.addEventListener('DOMContentLoaded', function () {
    const colorPreview = document.getElementById('colorPreview');
    const redRange = document.getElementById('redRange');
    const greenRange = document.getElementById('greenRange');
    const blueRange = document.getElementById('blueRange');
    const alphaRange = document.getElementById('alphaRange');
    const rgbCode = document.getElementById('rgbCode');
    const hexCode = document.getElementById('hexCode');
    var cores = document.querySelector(".cores");

    function updateColorPreview() {
        const redValue = redRange.value;
        const greenValue = greenRange.value;
        const blueValue = blueRange.value;
        const alphaValue = alphaRange.value;

        const color = `rgba(${redValue}, ${greenValue}, ${blueValue}, ${alphaValue})`;
        colorPreview.style.background = color;

        const rgba = `rgba:${redValue},${greenValue},${blueValue},${alphaValue}`;
        const hex = `Hex:#${rgbToHex(redValue)}${rgbToHex(greenValue)}${rgbToHex(blueValue)}${alphaToHex(alphaValue)}`;

        rgbCode.textContent = rgba;
        hexCode.textContent = hex;
    }

    function rgbToHex(value) {
        const hex = Number(value).toString(16).toUpperCase();
        return hex.length === 1 ? `0${hex}` : hex;
    }

    function alphaToHex(alpha) {
        const hex = Math.round(alpha * 255).toString(16).toUpperCase();
        return hex.length === 1 ? `0${hex}` : hex;
    }

    function updateColorControls(color) {
        var rgb = color.match(/\d+/g);
        redRange.value = rgb[0];
        greenRange.value = rgb[1];
        blueRange.value = rgb[2];
        alphaRange.value = 1;

        updateColorPreview();
    }

    function setupColorPaletteClickEvent(colorPalette) {
        colorPalette.addEventListener("click", function () {
            updateColorControls(colorPalette.style.backgroundColor);
        });
    }

    // Gera todas as combinações possíveis de cores RGB
    for (var r = 0; r <= 255; r += 32) {
        for (var g = 0; g <= 255; g += 32) {
            for (var b = 0; b <= 255; b += 32) {
                var colorPalette = document.createElement("div");
                colorPalette.classList.add("color-palette");
                colorPalette.style.backgroundColor = `rgb(${r},${g},${b})`;

                setupColorPaletteClickEvent(colorPalette);

                cores.appendChild(colorPalette);
            }
        }
    }

    updateColorControls(cores.firstElementChild.style.backgroundColor);

    redRange.addEventListener('input', updateColorPreview);
    greenRange.addEventListener('input', updateColorPreview);
    blueRange.addEventListener('input', updateColorPreview);
    alphaRange.addEventListener('input', updateColorPreview);
});