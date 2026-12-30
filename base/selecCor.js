(function () {
    const colorPreview = document.getElementById('colorPreview');
    const redRange = document.getElementById('redRange');
    const greenRange = document.getElementById('greenRange');
    const blueRange = document.getElementById('blueRange');
    const alphaRange = document.getElementById('alphaRange');
    const redVal = document.getElementById('redVal');
    const greenVal = document.getElementById('greenVal');
    const blueVal = document.getElementById('blueVal');
    const alphaVal = document.getElementById('alphaVal');
    const rgbCode = document.getElementById('rgbCode');
    const hexCode = document.getElementById('hexCode');
    const coresContainer = document.querySelector('.cores');

    function componentToHex(value) {
        const clamped = Math.max(0, Math.min(255, Math.round(value)));
        return clamped.toString(16).padStart(2, '0').toUpperCase();
    }

    function rgbaToHex(r, g, b, a) {
        const alphaByte = Math.round(Math.max(0, Math.min(1, a)) * 255);
        return '#' + componentToHex(r) + componentToHex(g) + componentToHex(b) + componentToHex(alphaByte);
    }

    function getState() {
        return {
            r: parseInt(redRange.value, 10) || 0,
            g: parseInt(greenRange.value, 10) || 0,
            b: parseInt(blueRange.value, 10) || 0,
            a: parseFloat(alphaRange.value)
        };
    }

    function updateColor() {
        const state = getState();
        const rgba = 'rgba(' + state.r + ', ' + state.g + ', ' + state.b + ', ' + state.a + ')';
        const hex = rgbaToHex(state.r, state.g, state.b, state.a);

        colorPreview.style.backgroundColor = rgba;
        redVal.textContent = String(state.r);
        greenVal.textContent = String(state.g);
        blueVal.textContent = String(state.b);
        alphaVal.textContent = state.a.toFixed(2);
        rgbCode.textContent = 'rgba: ' + state.r + ', ' + state.g + ', ' + state.b + ', ' + state.a;
        hexCode.textContent = 'Hex: ' + hex;

        window.dispatchEvent(new CustomEvent('photoed:colorchange', {
            detail: { r: state.r, g: state.g, b: state.b, a: state.a, rgba: rgba, hex: hex }
        }));
    }

    function setRgba(r, g, b, a) {
        redRange.value = String(Math.max(0, Math.min(255, r)));
        greenRange.value = String(Math.max(0, Math.min(255, g)));
        blueRange.value = String(Math.max(0, Math.min(255, b)));
        alphaRange.value = String(typeof a === 'number' ? Math.max(0, Math.min(1, a)) : 1);
        updateColor();
    }

    function buildPalette() {
        if (!coresContainer) return;
        const fragment = document.createDocumentFragment();
        for (let r = 0; r < 256; r += 32) {
            for (let g = 0; g < 256; g += 32) {
                for (let b = 0; b < 256; b += 32) {
                    const swatch = document.createElement('button');
                    swatch.type = 'button';
                    swatch.className = 'cor';
                    swatch.style.backgroundColor = 'rgb(' + r + ', ' + g + ', ' + b + ')';
                    swatch.title = 'RGB(' + r + ', ' + g + ', ' + b + ')';
                    swatch.setAttribute('aria-label', swatch.title);
                    swatch.addEventListener('click', function () {
                        setRgba(r, g, b, 1);
                    });
                    fragment.appendChild(swatch);
                }
            }
        }
        coresContainer.innerHTML = '';
        coresContainer.appendChild(fragment);
    }

    redRange.addEventListener('input', updateColor);
    greenRange.addEventListener('input', updateColor);
    blueRange.addEventListener('input', updateColor);
    alphaRange.addEventListener('input', updateColor);

    buildPalette();
    updateColor();

    window.PhotoEDColor = {
        getState: getState,
        getRgbaString: function () {
            const s = getState();
            return 'rgba(' + s.r + ', ' + s.g + ', ' + s.b + ', ' + s.a + ')';
        },
        setRgba: setRgba
    };
})();
