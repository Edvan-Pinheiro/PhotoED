(function () {
    const mainCanvas = document.getElementById('mainCanvas');
    const overlayCanvas = document.getElementById('overlayCanvas');
    const mainCtx = mainCanvas.getContext('2d');
    const overlayCtx = overlayCanvas.getContext('2d');

    const emptyState = document.getElementById('emptyState');
    const canvasViewport = document.getElementById('canvasViewport');
    const canvasWrapper = document.getElementById('canvasWrapper');
    const statusBar = document.getElementById('statusBar');

    const navAddImageLayerBtn = document.getElementById('navAddImageLayerBtn');
    const navOpenBtn = document.getElementById('navOpenBtn');
    const emptyOpenBtn = document.getElementById('emptyOpenBtn');
    const navAdjustBtn = document.getElementById('navAdjustBtn');
    const imageFileInput = document.getElementById('imageFileInput');

    const saveImageBtn = document.getElementById('saveImageBtn');
    const exportModal = document.getElementById('exportModal');
    const exportFileName = document.getElementById('exportFileName');
    const exportFormat = document.getElementById('exportFormat');
    const jpgQualityWrap = document.getElementById('jpgQualityWrap');
    const exportQuality = document.getElementById('exportQuality');
    const exportQualityVal = document.getElementById('exportQualityVal');
    const exportDimensions = document.getElementById('exportDimensions');
    const confirmExportBtn = document.getElementById('confirmExportBtn');
    const closeExportBtn = document.getElementById('closeExportBtn');
    const closeExportX = document.getElementById('closeExportX');

    const addLayerButton = document.getElementById('addLayerButton');
    const removeLayerButton = document.getElementById('removeLayerButton');
    const undoBtn = document.getElementById('undoBtn');
    const redoBtn = document.getElementById('redoBtn');

    const rotateBtn = document.getElementById('rotateBtn');
    const flipHBtn = document.getElementById('flipHBtn');
    const toggleFiltersBtn = document.getElementById('toggleFiltersBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomFitBtn = document.getElementById('zoomFitBtn');
    const zoomReadout = document.getElementById('zoomReadout');

    const activeToolLabel = document.getElementById('activeToolLabel');
    const toolSizeRange = document.getElementById('toolSizeRange');
    const toolSizeValue = document.getElementById('toolSizeValue');

    const textOptionsBar = document.getElementById('textOptionsBar');
    const textInputField = document.getElementById('textInputField');
    const textFontSize = document.getElementById('textFontSize');

    const cropOptionsBar = document.getElementById('cropOptionsBar');
    const cropReadout = document.getElementById('cropReadout');
    const applyCropBtn = document.getElementById('applyCropBtn');
    const cancelCropBtn = document.getElementById('cancelCropBtn');

    const filtersPanel = document.getElementById('filtersPanel');
    const filterBrightness = document.getElementById('filterBrightness');
    const filterContrast = document.getElementById('filterContrast');
    const filterSaturation = document.getElementById('filterSaturation');
    const filterBlur = document.getElementById('filterBlur');
    const valBrightness = document.getElementById('valBrightness');
    const valContrast = document.getElementById('valContrast');
    const valSaturation = document.getElementById('valSaturation');
    const valBlur = document.getElementById('valBlur');
    const presetBtns = document.querySelectorAll('.preset-btn');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const applyFiltersBtn = document.getElementById('applyFiltersBtn');

    const nomeProjetoInput = document.getElementById('nomeProjeto');
    const canvasWidthInput = document.getElementById('canvasWidth');
    const canvasHeightInput = document.getElementById('canvasHeight');
    const bgColorInput = document.getElementById('bgColor');
    const bgTransparentInput = document.getElementById('bgTransparent');
    const previewTitle = document.getElementById('previewTitle');
    const previewMeta = document.getElementById('previewMeta');

    const toolLabels = {
        move: 'Mover',
        brush: 'Pincel',
        eraser: 'Borracha',
        rect: 'Retangulo',
        fill: 'Preencher',
        text: 'Texto',
        crop: 'Cortar'
    };

    const doc = {
        ready: false,
        name: 'Projeto PhotoED',
        width: 800,
        height: 600,
        zoom: 1,
        layers: [],
        activeLayerId: null,
        nextLayerSeq: 1,
        tool: 'move',
        brushSize: 14,
        fileMode: 'open',
        filters: {
            brightness: 100,
            contrast: 100,
            saturation: 100,
            blur: 0,
            preset: 'none'
        },
        history: [],
        historyIndex: -1
    };

    let interaction = {
        active: false,
        startX: 0,
        startY: 0,
        lastX: 0,
        lastY: 0,
        origOffsetX: 0,
        origOffsetY: 0,
        cropRect: null
    };

    function setStatus(msg) {
        if (statusBar) statusBar.textContent = 'Status: ' + msg;
    }

    function updateNewPopupPreview() {
        const name = (nomeProjetoInput.value || 'Projeto sem nome').trim();
        const w = Math.max(16, Math.min(4096, parseInt(canvasWidthInput.value, 10) || 800));
        const h = Math.max(16, Math.min(4096, parseInt(canvasHeightInput.value, 10) || 600));
        const bg = bgTransparentInput.checked ? 'Transparente' : bgColorInput.value;
        previewTitle.textContent = name;
        previewMeta.textContent = w + ' x ' + h + ' px - ' + bg;
    }

    nomeProjetoInput.addEventListener('input', updateNewPopupPreview);
    canvasWidthInput.addEventListener('input', updateNewPopupPreview);
    canvasHeightInput.addEventListener('input', updateNewPopupPreview);
    bgColorInput.addEventListener('input', updateNewPopupPreview);
    bgTransparentInput.addEventListener('change', updateNewPopupPreview);
    updateNewPopupPreview();

    function createLayerCanvas(w, h) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        return c;
    }

    function cloneCanvas(source) {
        const copy = createLayerCanvas(source.width, source.height);
        copy.getContext('2d').drawImage(source, 0, 0);
        return copy;
    }

    function getActiveLayer() {
        return doc.layers.find(function (l) { return l.id === doc.activeLayerId; }) || null;
    }

    function syncControlsState() {
        const enabled = doc.ready;
        saveImageBtn.disabled = !enabled;
        navAddImageLayerBtn.disabled = !enabled;
        rotateBtn.disabled = !enabled;
        flipHBtn.disabled = !enabled;
        zoomOutBtn.disabled = !enabled;
        zoomInBtn.disabled = !enabled;
        zoomFitBtn.disabled = !enabled;
        undoBtn.disabled = doc.historyIndex <= 0;
        redoBtn.disabled = doc.historyIndex >= doc.history.length - 1;
    }

    function refreshLayersUI() {
        if (!window.PhotoEDLayersUI) return;
        window.PhotoEDLayersUI.render(doc.layers, doc.activeLayerId, {
            onSelect: function (id) {
                doc.activeLayerId = id;
                const layer = getActiveLayer();
                refreshLayersUI();
                if (layer) setStatus('Camada ativa: ' + layer.name);
            },
            onToggleVisibility: function (id) {
                const target = doc.layers.find(function (l) { return l.id === id; });
                if (!target) return;
                target.visible = !target.visible;
                renderComposite();
                refreshLayersUI();
                setStatus('Camada ' + target.name + (target.visible ? ' visivel' : ' oculta'));
            }
        });
    }

    function buildFilterCss(f) {
        const parts = [
            'brightness(' + f.brightness + '%)',
            'contrast(' + f.contrast + '%)',
            'saturate(' + f.saturation + '%)'
        ];
        if (f.blur > 0) parts.push('blur(' + f.blur + 'px)');
        if (f.preset === 'grayscale') parts.push('grayscale(100%)');
        else if (f.preset === 'sepia') parts.push('sepia(100%)');
        else if (f.preset === 'invert') parts.push('invert(100%)');
        else if (f.preset === 'vintage') parts.push('sepia(45%) contrast(112%) brightness(95%)');
        return parts.join(' ');
    }

    function hasLiveFilters() {
        const f = doc.filters;
        return f.brightness !== 100 || f.contrast !== 100 || f.saturation !== 100 || f.blur > 0 || f.preset !== 'none';
    }

    function renderCompositeTo(targetCtx, w, h) {
        targetCtx.clearRect(0, 0, w, h);
        const filterStr = buildFilterCss(doc.filters);
        const useFilter = hasLiveFilters();
        doc.layers.forEach(function (layer) {
            if (!layer.visible) return;
            targetCtx.save();
            targetCtx.filter = useFilter ? filterStr : 'none';
            targetCtx.drawImage(layer.canvas, layer.offsetX || 0, layer.offsetY || 0);
            targetCtx.restore();
        });
    }

    function renderComposite() {
        if (!doc.ready) return;
        mainCanvas.width = doc.width;
        mainCanvas.height = doc.height;
        overlayCanvas.width = doc.width;
        overlayCanvas.height = doc.height;
        renderCompositeTo(mainCtx, doc.width, doc.height);
        applyZoomDisplay();
    }

    function applyZoomDisplay() {
        if (!doc.ready) return;
        const w = Math.max(1, Math.round(doc.width * doc.zoom));
        const h = Math.max(1, Math.round(doc.height * doc.zoom));
        mainCanvas.style.width = w + 'px';
        mainCanvas.style.height = h + 'px';
        canvasWrapper.style.width = w + 'px';
        canvasWrapper.style.height = h + 'px';
        zoomReadout.textContent = Math.round(doc.zoom * 100) + '%';
    }

    function fitToViewport() {
        if (!doc.ready) return;
        const rect = canvasViewport.getBoundingClientRect();
        const availW = Math.max(120, rect.width - 36);
        const availH = Math.max(120, rect.height - 36);
        const ratio = Math.min(availW / doc.width, availH / doc.height, 1);
        doc.zoom = Math.max(0.1, Math.round(ratio * 100) / 100);
        applyZoomDisplay();
    }

    function pushHistory(label) {
        const snapshot = {
            width: doc.width,
            height: doc.height,
            activeLayerId: doc.activeLayerId,
            nextLayerSeq: doc.nextLayerSeq,
            filters: Object.assign({}, doc.filters),
            layers: doc.layers.map(function (l) {
                return {
                    id: l.id,
                    name: l.name,
                    visible: l.visible,
                    offsetX: l.offsetX || 0,
                    offsetY: l.offsetY || 0,
                    canvas: cloneCanvas(l.canvas)
                };
            })
        };
        if (doc.historyIndex < doc.history.length - 1) {
            doc.history = doc.history.slice(0, doc.historyIndex + 1);
        }
        doc.history.push(snapshot);
        if (doc.history.length > 25) {
            doc.history.shift();
        }
        doc.historyIndex = doc.history.length - 1;
        syncControlsState();
        if (label) setStatus(label + ' (' + doc.width + 'x' + doc.height + ' px)');
    }

    function restoreHistory(index) {
        if (index < 0 || index >= doc.history.length) return;
        const prevW = doc.width;
        const prevH = doc.height;
        const snap = doc.history[index];
        doc.historyIndex = index;
        doc.width = snap.width;
        doc.height = snap.height;
        doc.activeLayerId = snap.activeLayerId;
        doc.nextLayerSeq = snap.nextLayerSeq;
        doc.filters = Object.assign({}, snap.filters);
        doc.layers = snap.layers.map(function (l) {
            return {
                id: l.id,
                name: l.name,
                visible: l.visible,
                offsetX: l.offsetX,
                offsetY: l.offsetY,
                canvas: cloneCanvas(l.canvas)
            };
        });
        syncFilterInputs();
        renderComposite();
        if (prevW !== doc.width || prevH !== doc.height) {
            fitToViewport();
        }
        refreshLayersUI();
        syncControlsState();
    }

    function syncFilterInputs() {
        filterBrightness.value = String(doc.filters.brightness);
        filterContrast.value = String(doc.filters.contrast);
        filterSaturation.value = String(doc.filters.saturation);
        filterBlur.value = String(doc.filters.blur);
        valBrightness.textContent = doc.filters.brightness + '%';
        valContrast.textContent = doc.filters.contrast + '%';
        valSaturation.textContent = doc.filters.saturation + '%';
        valBlur.textContent = doc.filters.blur + 'px';
        presetBtns.forEach(function (btn) {
            btn.classList.toggle('active', btn.dataset.preset === doc.filters.preset);
        });
    }

    function showWorkspace() {
        doc.ready = true;
        emptyState.classList.add('hidden');
        canvasViewport.classList.remove('hidden');
        syncControlsState();
    }

    function resetFilters(silent) {
        doc.filters = { brightness: 100, contrast: 100, saturation: 100, blur: 0, preset: 'none' };
        syncFilterInputs();
        if (!silent && doc.ready) {
            renderComposite();
            setStatus('Ajustes resetados');
        }
    }

    window.createCanvas = function () {
        const name = (nomeProjetoInput.value || 'Projeto PhotoED').trim();
        const w = Math.max(16, Math.min(4096, parseInt(canvasWidthInput.value, 10) || 800));
        const h = Math.max(16, Math.min(4096, parseInt(canvasHeightInput.value, 10) || 600));
        const transparent = bgTransparentInput.checked;
        const bg = bgColorInput.value || '#ffffff';

        const baseCanvas = createLayerCanvas(w, h);
        const ctx = baseCanvas.getContext('2d');
        if (!transparent) {
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, w, h);
        }

        doc.name = name;
        doc.width = w;
        doc.height = h;
        doc.nextLayerSeq = 1;
        doc.layers = [{
            id: doc.nextLayerSeq++,
            name: 'Fundo',
            visible: true,
            offsetX: 0,
            offsetY: 0,
            canvas: baseCanvas
        }];
        doc.activeLayerId = doc.layers[0].id;
        doc.history = [];
        doc.historyIndex = -1;
        resetFilters(true);

        showWorkspace();
        renderComposite();
        fitToViewport();
        refreshLayersUI();
        pushHistory('Canvas criado: ' + name);

        if (window.location.hash === '#popup') {
            window.location.hash = '';
        }
    };

    function loadImageFile(file, asNewLayer) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (ev) {
            const img = new Image();
            img.onload = function () {
                const baseName = file.name.replace(/\.[^.]+$/, '') || 'Foto';
                if (!asNewLayer || !doc.ready) {
                    const maxDim = 2400;
                    let w = img.naturalWidth || img.width;
                    let h = img.naturalHeight || img.height;
                    if (w > maxDim || h > maxDim) {
                        const scale = Math.min(maxDim / w, maxDim / h);
                        w = Math.round(w * scale);
                        h = Math.round(h * scale);
                    }
                    const layerCanvas = createLayerCanvas(w, h);
                    layerCanvas.getContext('2d').drawImage(img, 0, 0, w, h);

                    doc.name = baseName;
                    doc.width = w;
                    doc.height = h;
                    doc.nextLayerSeq = 1;
                    doc.layers = [{
                        id: doc.nextLayerSeq++,
                        name: baseName,
                        visible: true,
                        offsetX: 0,
                        offsetY: 0,
                        canvas: layerCanvas
                    }];
                    doc.activeLayerId = doc.layers[0].id;
                    doc.history = [];
                    doc.historyIndex = -1;
                    resetFilters(true);

                    showWorkspace();
                    renderComposite();
                    fitToViewport();
                    refreshLayersUI();
                    pushHistory('Foto aberta: ' + file.name);
                } else {
                    const fitScale = Math.min(1, doc.width / img.width, doc.height / img.height);
                    const drawW = Math.round(img.width * fitScale);
                    const drawH = Math.round(img.height * fitScale);
                    const layerCanvas = createLayerCanvas(doc.width, doc.height);
                    const dx = Math.round((doc.width - drawW) / 2);
                    const dy = Math.round((doc.height - drawH) / 2);
                    layerCanvas.getContext('2d').drawImage(img, dx, dy, drawW, drawH);

                    const newLayer = {
                        id: doc.nextLayerSeq++,
                        name: baseName,
                        visible: true,
                        offsetX: 0,
                        offsetY: 0,
                        canvas: layerCanvas
                    };
                    doc.layers.push(newLayer);
                    doc.activeLayerId = newLayer.id;
                    renderComposite();
                    refreshLayersUI();
                    pushHistory('Camada adicionada: ' + file.name);
                }
            };
            img.onerror = function () {
                setStatus('Erro ao carregar imagem selecionada.');
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    }

    navOpenBtn.addEventListener('click', function () {
        doc.fileMode = 'open';
        imageFileInput.value = '';
        imageFileInput.click();
    });

    emptyOpenBtn.addEventListener('click', function () {
        doc.fileMode = 'open';
        imageFileInput.value = '';
        imageFileInput.click();
    });

    navAddImageLayerBtn.addEventListener('click', function () {
        if (!doc.ready) return;
        doc.fileMode = 'layer';
        imageFileInput.value = '';
        imageFileInput.click();
    });

    imageFileInput.addEventListener('change', function () {
        if (imageFileInput.files && imageFileInput.files[0]) {
            loadImageFile(imageFileInput.files[0], doc.fileMode === 'layer');
        }
    });

    function selectTool(tool) {
        doc.tool = tool;
        activeToolLabel.textContent = 'Ferramenta: ' + (toolLabels[tool] || tool);
        document.querySelectorAll('#sidebar .tool-btn').forEach(function (btn) {
            btn.classList.toggle('active', btn.dataset.tool === tool);
        });
        textOptionsBar.classList.toggle('hidden', tool !== 'text');
        cropOptionsBar.classList.toggle('hidden', tool !== 'crop');
        if (tool !== 'crop') {
            interaction.cropRect = null;
            applyCropBtn.disabled = true;
            overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
        }
        mainCanvas.style.cursor = tool === 'move' ? 'grab' : (tool === 'text' ? 'text' : 'crosshair');
        setStatus('Ferramenta ativa: ' + (toolLabels[tool] || tool));
    }

    document.querySelectorAll('#sidebar .tool-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            selectTool(btn.dataset.tool);
        });
    });

    toolSizeRange.addEventListener('input', function () {
        doc.brushSize = parseInt(toolSizeRange.value, 10) || 14;
        toolSizeValue.textContent = doc.brushSize + 'px';
    });

    addLayerButton.addEventListener('click', function () {
        if (!doc.ready) {
            window.createCanvas();
            return;
        }
        const blank = createLayerCanvas(doc.width, doc.height);
        const layer = {
            id: doc.nextLayerSeq++,
            name: 'Camada ' + (doc.nextLayerSeq - 2),
            visible: true,
            offsetX: 0,
            offsetY: 0,
            canvas: blank
        };
        doc.layers.push(layer);
        doc.activeLayerId = layer.id;
        renderComposite();
        refreshLayersUI();
        pushHistory('Nova camada criada: ' + layer.name);
    });

    removeLayerButton.addEventListener('click', function () {
        if (!doc.ready) return;
        if (doc.layers.length <= 1) {
            setStatus('Mantenha pelo menos uma camada no projeto.');
            return;
        }
        const idx = doc.layers.findIndex(function (l) { return l.id === doc.activeLayerId; });
        if (idx === -1) return;
        const removed = doc.layers.splice(idx, 1)[0];
        const nextIdx = Math.min(idx, doc.layers.length - 1);
        doc.activeLayerId = doc.layers[nextIdx].id;
        renderComposite();
        refreshLayersUI();
        pushHistory('Camada removida: ' + removed.name);
    });

    function getCanvasPoint(clientX, clientY) {
        const rect = mainCanvas.getBoundingClientRect();
        const scaleX = doc.width / rect.width;
        const scaleY = doc.height / rect.height;
        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    }

    function drawStroke(ctx, x1, y1, x2, y2, erase) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = doc.brushSize;
        if (erase) {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.strokeStyle = 'rgba(0,0,0,1)';
        } else {
            ctx.strokeStyle = window.PhotoEDColor ? window.PhotoEDColor.getRgbaString() : '#C30851';
        }
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
    }

    function normalizeRect(x1, y1, x2, y2) {
        const x = Math.max(0, Math.min(x1, x2));
        const y = Math.max(0, Math.min(y1, y2));
        const w = Math.min(doc.width - x, Math.abs(x2 - x1));
        const h = Math.min(doc.height - y, Math.abs(y2 - y1));
        return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
    }

    function drawOverlayCrop(rect) {
        overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
        if (!rect || rect.w < 4 || rect.h < 4) return;
        overlayCtx.save();
        overlayCtx.fillStyle = 'rgba(0, 0, 0, 0.55)';
        overlayCtx.fillRect(0, 0, doc.width, doc.height);
        overlayCtx.clearRect(rect.x, rect.y, rect.w, rect.h);
        overlayCtx.strokeStyle = '#C30851';
        overlayCtx.lineWidth = Math.max(2, Math.round(2 / doc.zoom));
        overlayCtx.strokeRect(rect.x, rect.y, rect.w, rect.h);
        overlayCtx.restore();
    }

    function handlePointerDown(clientX, clientY) {
        if (!doc.ready) return;
        const layer = getActiveLayer();
        if (!layer) return;
        const pt = getCanvasPoint(clientX, clientY);

        if (doc.tool === 'fill') {
            const ctx = layer.canvas.getContext('2d');
            ctx.save();
            ctx.fillStyle = window.PhotoEDColor ? window.PhotoEDColor.getRgbaString() : '#C30851';
            ctx.fillRect(0, 0, layer.canvas.width, layer.canvas.height);
            ctx.restore();
            renderComposite();
            pushHistory('Camada preenchida');
            return;
        }

        if (doc.tool === 'text') {
            const txt = (textInputField.value || '').trim();
            if (!txt) {
                setStatus('Digite um texto antes de clicar no canvas.');
                textInputField.focus();
                return;
            }
            const fSize = Math.max(12, Math.min(160, parseInt(textFontSize.value, 10) || 36));
            const ctx = layer.canvas.getContext('2d');
            ctx.save();
            ctx.font = 'bold ' + fSize + 'px "Courier New", monospace';
            ctx.fillStyle = window.PhotoEDColor ? window.PhotoEDColor.getRgbaString() : '#ffffff';
            ctx.textBaseline = 'middle';
            ctx.fillText(txt, pt.x - (layer.offsetX || 0), pt.y - (layer.offsetY || 0));
            ctx.restore();
            renderComposite();
            pushHistory('Texto inserido: "' + txt + '"');
            return;
        }

        interaction.active = true;
        interaction.startX = pt.x;
        interaction.startY = pt.y;
        interaction.lastX = pt.x;
        interaction.lastY = pt.y;
        interaction.origOffsetX = layer.offsetX || 0;
        interaction.origOffsetY = layer.offsetY || 0;

        if (doc.tool === 'brush' || doc.tool === 'eraser') {
            const ctx = layer.canvas.getContext('2d');
            const lx = pt.x - (layer.offsetX || 0);
            const ly = pt.y - (layer.offsetY || 0);
            drawStroke(ctx, lx, ly, lx + 0.01, ly + 0.01, doc.tool === 'eraser');
            renderComposite();
        }
    }

    function handlePointerMove(clientX, clientY) {
        if (!interaction.active || !doc.ready) return;
        const layer = getActiveLayer();
        if (!layer) return;
        const pt = getCanvasPoint(clientX, clientY);

        if (doc.tool === 'move') {
            layer.offsetX = Math.round(interaction.origOffsetX + (pt.x - interaction.startX));
            layer.offsetY = Math.round(interaction.origOffsetY + (pt.y - interaction.startY));
            renderComposite();
        } else if (doc.tool === 'brush' || doc.tool === 'eraser') {
            const ctx = layer.canvas.getContext('2d');
            drawStroke(
                ctx,
                interaction.lastX - (layer.offsetX || 0),
                interaction.lastY - (layer.offsetY || 0),
                pt.x - (layer.offsetX || 0),
                pt.y - (layer.offsetY || 0),
                doc.tool === 'eraser'
            );
            interaction.lastX = pt.x;
            interaction.lastY = pt.y;
            renderComposite();
        } else if (doc.tool === 'rect') {
            const r = normalizeRect(interaction.startX, interaction.startY, pt.x, pt.y);
            overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
            overlayCtx.save();
            overlayCtx.fillStyle = window.PhotoEDColor ? window.PhotoEDColor.getRgbaString() : '#C30851';
            overlayCtx.fillRect(r.x, r.y, r.w, r.h);
            overlayCtx.restore();
            interaction.lastX = pt.x;
            interaction.lastY = pt.y;
        } else if (doc.tool === 'crop') {
            const r = normalizeRect(interaction.startX, interaction.startY, pt.x, pt.y);
            interaction.cropRect = r;
            drawOverlayCrop(r);
            cropReadout.textContent = 'Selecao: ' + r.w + ' x ' + r.h + ' px';
            applyCropBtn.disabled = !(r.w >= 16 && r.h >= 16);
        }
    }

    function handlePointerUp() {
        if (!interaction.active || !doc.ready) return;
        interaction.active = false;
        const layer = getActiveLayer();
        if (!layer) return;

        if (doc.tool === 'move') {
            if (layer.offsetX !== interaction.origOffsetX || layer.offsetY !== interaction.origOffsetY) {
                pushHistory('Camada movida');
            }
        } else if (doc.tool === 'brush') {
            pushHistory('Pincel aplicado');
        } else if (doc.tool === 'eraser') {
            pushHistory('Borracha aplicada');
        } else if (doc.tool === 'rect') {
            overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
            const r = normalizeRect(interaction.startX, interaction.startY, interaction.lastX, interaction.lastY);
            if (r.w >= 2 && r.h >= 2) {
                const ctx = layer.canvas.getContext('2d');
                ctx.save();
                ctx.fillStyle = window.PhotoEDColor ? window.PhotoEDColor.getRgbaString() : '#C30851';
                ctx.fillRect(r.x - (layer.offsetX || 0), r.y - (layer.offsetY || 0), r.w, r.h);
                ctx.restore();
                renderComposite();
                pushHistory('Retangulo desenhado');
            }
        }
    }

    mainCanvas.addEventListener('pointerdown', function (ev) {
        if (ev.button !== 0 && ev.pointerType === 'mouse') return;
        mainCanvas.setPointerCapture(ev.pointerId);
        handlePointerDown(ev.clientX, ev.clientY);
    });
    mainCanvas.addEventListener('pointermove', function (ev) {
        handlePointerMove(ev.clientX, ev.clientY);
    });
    mainCanvas.addEventListener('pointerup', function () {
        handlePointerUp();
    });
    mainCanvas.addEventListener('pointercancel', function () {
        handlePointerUp();
    });

    applyCropBtn.addEventListener('click', function () {
        const r = interaction.cropRect;
        if (!doc.ready || !r || r.w < 16 || r.h < 16) return;
        doc.layers = doc.layers.map(function (layer) {
            const cropped = createLayerCanvas(r.w, r.h);
            cropped.getContext('2d').drawImage(
                layer.canvas,
                (layer.offsetX || 0) - r.x,
                (layer.offsetY || 0) - r.y
            );
            return {
                id: layer.id,
                name: layer.name,
                visible: layer.visible,
                offsetX: 0,
                offsetY: 0,
                canvas: cropped
            };
        });
        doc.width = r.w;
        doc.height = r.h;
        interaction.cropRect = null;
        overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
        applyCropBtn.disabled = true;
        renderComposite();
        fitToViewport();
        selectTool('move');
        pushHistory('Imagem cortada');
    });

    cancelCropBtn.addEventListener('click', function () {
        interaction.cropRect = null;
        applyCropBtn.disabled = true;
        overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
        cropReadout.textContent = 'Arraste sobre a imagem para selecionar a area de corte';
    });

    rotateBtn.addEventListener('click', function () {
        if (!doc.ready) return;
        const newW = doc.height;
        const newH = doc.width;
        doc.layers = doc.layers.map(function (layer) {
            const rotated = createLayerCanvas(newW, newH);
            const rCtx = rotated.getContext('2d');
            rCtx.translate(newW, 0);
            rCtx.rotate(Math.PI / 2);
            rCtx.drawImage(layer.canvas, layer.offsetX || 0, layer.offsetY || 0);
            return {
                id: layer.id,
                name: layer.name,
                visible: layer.visible,
                offsetX: 0,
                offsetY: 0,
                canvas: rotated
            };
        });
        doc.width = newW;
        doc.height = newH;
        renderComposite();
        fitToViewport();
        pushHistory('Rotacao 90 graus');
    });

    flipHBtn.addEventListener('click', function () {
        if (!doc.ready) return;
        doc.layers = doc.layers.map(function (layer) {
            const flipped = createLayerCanvas(doc.width, doc.height);
            const fCtx = flipped.getContext('2d');
            fCtx.translate(doc.width, 0);
            fCtx.scale(-1, 1);
            fCtx.drawImage(layer.canvas, layer.offsetX || 0, layer.offsetY || 0);
            return {
                id: layer.id,
                name: layer.name,
                visible: layer.visible,
                offsetX: 0,
                offsetY: 0,
                canvas: flipped
            };
        });
        renderComposite();
        pushHistory('Espelhado horizontalmente');
    });

    function toggleFiltersDrawer() {
        filtersPanel.classList.toggle('hidden');
    }
    navAdjustBtn.addEventListener('click', toggleFiltersDrawer);
    toggleFiltersBtn.addEventListener('click', toggleFiltersDrawer);

    function onLiveFilterChange() {
        doc.filters.brightness = parseInt(filterBrightness.value, 10);
        doc.filters.contrast = parseInt(filterContrast.value, 10);
        doc.filters.saturation = parseInt(filterSaturation.value, 10);
        doc.filters.blur = parseFloat(filterBlur.value);
        syncFilterInputs();
        if (doc.ready) {
            renderComposite();
            setStatus('Pre-visualizacao de ajustes ativa (clique Aplicar para gravar no historico)');
        }
    }

    filterBrightness.addEventListener('input', onLiveFilterChange);
    filterContrast.addEventListener('input', onLiveFilterChange);
    filterSaturation.addEventListener('input', onLiveFilterChange);
    filterBlur.addEventListener('input', onLiveFilterChange);

    presetBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            doc.filters.preset = btn.dataset.preset;
            syncFilterInputs();
            if (doc.ready) {
                renderComposite();
                setStatus('Filtro selecionado: ' + btn.textContent);
            }
        });
    });

    resetFiltersBtn.addEventListener('click', function () {
        resetFilters(false);
    });

    applyFiltersBtn.addEventListener('click', function () {
        if (!doc.ready) return;
        if (!hasLiveFilters()) {
            setStatus('Nenhum ajuste pendente para aplicar.');
            return;
        }
        const filterStr = buildFilterCss(doc.filters);
        doc.layers = doc.layers.map(function (layer) {
            const out = createLayerCanvas(doc.width, doc.height);
            const oCtx = out.getContext('2d');
            oCtx.save();
            oCtx.filter = filterStr;
            oCtx.drawImage(layer.canvas, layer.offsetX || 0, layer.offsetY || 0);
            oCtx.restore();
            return {
                id: layer.id,
                name: layer.name,
                visible: layer.visible,
                offsetX: 0,
                offsetY: 0,
                canvas: out
            };
        });
        resetFilters(true);
        renderComposite();
        pushHistory('Ajustes aplicados permanentemente');
    });

    zoomOutBtn.addEventListener('click', function () {
        if (!doc.ready) return;
        doc.zoom = Math.max(0.15, Math.round((doc.zoom - 0.15) * 100) / 100);
        applyZoomDisplay();
    });
    zoomInBtn.addEventListener('click', function () {
        if (!doc.ready) return;
        doc.zoom = Math.min(3, Math.round((doc.zoom + 0.15) * 100) / 100);
        applyZoomDisplay();
    });
    zoomFitBtn.addEventListener('click', fitToViewport);

    undoBtn.addEventListener('click', function () {
        if (doc.historyIndex > 0) {
            restoreHistory(doc.historyIndex - 1);
            setStatus('Acao desfeita');
        }
    });
    redoBtn.addEventListener('click', function () {
        if (doc.historyIndex < doc.history.length - 1) {
            restoreHistory(doc.historyIndex + 1);
            setStatus('Acao refeita');
        }
    });

    // Export modal
    function openExportModal() {
        if (!doc.ready) return;
        const slug = (doc.name || 'projeto-photoed').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-|-$/g, '');
        exportFileName.value = slug || 'projeto-photoed';
        exportDimensions.textContent = doc.width + ' x ' + doc.height + ' px';
        jpgQualityWrap.classList.toggle('hidden', exportFormat.value !== 'image/jpeg');
        exportModal.classList.remove('hidden');
    }

    function closeExportModal() {
        exportModal.classList.add('hidden');
    }

    saveImageBtn.addEventListener('click', openExportModal);
    closeExportBtn.addEventListener('click', closeExportModal);
    closeExportX.addEventListener('click', closeExportModal);

    exportFormat.addEventListener('change', function () {
        jpgQualityWrap.classList.toggle('hidden', exportFormat.value !== 'image/jpeg');
    });
    exportQuality.addEventListener('input', function () {
        exportQualityVal.textContent = Math.round(parseFloat(exportQuality.value) * 100) + '%';
    });

    confirmExportBtn.addEventListener('click', function () {
        if (!doc.ready) return;
        const mime = exportFormat.value;
        const ext = mime === 'image/jpeg' ? 'jpg' : 'png';
        const base = (exportFileName.value || 'projeto-photoed').trim();
        const filename = base.replace(/\.(png|jpe?g)$/i, '') + '.' + ext;

        const outCanvas = createLayerCanvas(doc.width, doc.height);
        const outCtx = outCanvas.getContext('2d');
        if (mime === 'image/jpeg') {
            outCtx.fillStyle = '#ffffff';
            outCtx.fillRect(0, 0, doc.width, doc.height);
        }
        renderCompositeTo(outCtx, doc.width, doc.height);

        const dataUrl = mime === 'image/jpeg'
            ? outCanvas.toDataURL('image/jpeg', parseFloat(exportQuality.value) || 0.92)
            : outCanvas.toDataURL('image/png');

        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();

        closeExportModal();
        setStatus('Imagem exportada: ' + filename + ' (' + doc.width + 'x' + doc.height + ' px)');
    });

    document.addEventListener('keydown', function (ev) {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z') {
            ev.preventDefault();
            if (ev.shiftKey) redoBtn.click();
            else undoBtn.click();
        } else if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'y') {
            ev.preventDefault();
            redoBtn.click();
        } else if (ev.key.toLowerCase() === 'v') selectTool('move');
        else if (ev.key.toLowerCase() === 'b') selectTool('brush');
        else if (ev.key.toLowerCase() === 'e') selectTool('eraser');
        else if (ev.key.toLowerCase() === 'r') selectTool('rect');
        else if (ev.key.toLowerCase() === 'g') selectTool('fill');
        else if (ev.key.toLowerCase() === 't') selectTool('text');
        else if (ev.key.toLowerCase() === 'c') selectTool('crop');
    });

    window.PhotoED = {
        getState: function () { return doc; },
        selectTool: selectTool,
        loadImageFile: loadImageFile
    };
})();
