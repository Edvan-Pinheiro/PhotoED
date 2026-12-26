document.addEventListener("DOMContentLoaded", function() {
    var addLayerButton = document.getElementById("addLayerButton");
    var removeLayerButton = document.getElementById("removeLayerButton");
    var layersContainer = document.getElementById("layersContainer");

    var layerCount = 0;

    function getRandomColor() {
        var component = Math.floor(Math.random() * 9); // Gera um número entre 0 e 8
        var color = "#" + component.toString() + component.toString() + component.toString();
        return color;
    }

    addLayerButton.addEventListener("click", function() {
        layerCount++;
        var newLayer = document.createElement("div");
        newLayer.textContent = "Conteúdo da Camada " + layerCount;
        newLayer.classList.add("layer"); // Adiciona a classe "layer"

        // Adiciona evento de clique para remover a camada selecionada
        newLayer.addEventListener("click", function() {
            layersContainer.removeChild(newLayer);
            layerCount--;
        });

        var randomColor = getRandomColor();
        newLayer.style.backgroundColor = randomColor;

        layersContainer.appendChild(newLayer);
    });

    removeLayerButton.addEventListener("click", function() {
        // Remova a última camada apenas se houver camadas para remover
        if (layerCount > 0) {
            var lastLayer = layersContainer.lastElementChild;
            layersContainer.removeChild(lastLayer);
            layerCount--;
        }
    });
});