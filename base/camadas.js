(function () {
    const layersContainer = document.getElementById('layersContainer');

    function render(layers, activeId, callbacks) {
        if (!layersContainer) return;
        layersContainer.innerHTML = '';

        if (!layers || layers.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'layer-empty-msg';
            empty.textContent = 'Nenhuma camada criada';
            layersContainer.appendChild(empty);
            return;
        }

        // Topmost layer rendered first visually
        for (let i = layers.length - 1; i >= 0; i--) {
            const layer = layers[i];
            const row = document.createElement('div');
            row.className = 'layer-content' + (layer.id === activeId ? ' active' : '');
            row.dataset.layerId = String(layer.id);

            const title = document.createElement('span');
            title.className = 'layer-title';
            title.textContent = layer.name;
            title.title = layer.name;

            const visBtn = document.createElement('button');
            visBtn.type = 'button';
            visBtn.className = 'layer-vis-btn' + (layer.visible ? '' : ' is-hidden');
            visBtn.textContent = layer.visible ? 'Visivel' : 'Oculta';
            visBtn.title = layer.visible ? 'Ocultar camada' : 'Mostrar camada';
            visBtn.addEventListener('click', function (ev) {
                ev.stopPropagation();
                if (callbacks && callbacks.onToggleVisibility) {
                    callbacks.onToggleVisibility(layer.id);
                }
            });

            row.addEventListener('click', function () {
                if (callbacks && callbacks.onSelect) {
                    callbacks.onSelect(layer.id);
                }
            });

            row.appendChild(title);
            row.appendChild(visBtn);
            layersContainer.appendChild(row);
        }
    }

    window.PhotoEDLayersUI = {
        render: render
    };
})();
