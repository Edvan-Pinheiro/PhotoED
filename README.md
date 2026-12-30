<p align="center">
  <img src="docs/assets/banner_hero_1600x900.png" alt="PhotoED - Editor de Imagens Web com Camadas, Filtros e Paleta 512 Cores" width="100%" />
</p>

<h1 align="center">PhotoED</h1>

<p align="center">
  Editor de imagens web com camadas compostas em HTML5 Canvas 2D, paleta de 512 cores RGBA/Hex, ajustes de imagem em tempo real e exportacao PNG e JPG no navegador.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Motor-HTML5_Canvas_2D-C30851?style=flat-square" alt="Motor HTML5 Canvas 2D" />
  <img src="https://img.shields.io/badge/Ferramentas-7_Nativas-323435?style=flat-square" alt="7 Ferramentas Nativas" />
  <img src="https://img.shields.io/badge/Cores-512_RGB_RGBA-C30851?style=flat-square" alt="512 Cores RGB e RGBA" />
  <img src="https://img.shields.io/badge/Licenca-MIT-222222?style=flat-square" alt="Licenca MIT" />
</p>

---

## Visao Geral

O **PhotoED** e um editor grafico leve para navegador desenvolvido em JavaScript puro, HTML5 e CSS3, sem necessidade de servidor ou dependencias pesadas em runtime. A interface segue um tema grafite escuro com acento carmesim `#C30851`, barra vertical de ferramentas, palco central com grade de transparencia, painel de inspetor com sliders RGBA/Hex, pilha de camadas com visibilidade individual e grade completa de 512 cores RGB.

- **Pagina do Projeto:** [edvan.org/projetos/photoed](https://edvan.org/projetos/photoed/)
- **Demonstracao ao Vivo:** [edvan.org/projetos/projeto/WEB-PhotoED](https://edvan.org/projetos/projeto/WEB-PhotoED/)

---

## Galeria Real da Interface

| Tela Inicial (Desktop 1440x900) | Editor com Imagem Aberta |
| :---: | :---: |
| <img src="docs/prints/01_tela_inicial.png" alt="Tela inicial do PhotoED em desktop" width="100%" /> | <img src="docs/prints/02_editor_com_foto.png" alt="Foto aberta no palco principal do PhotoED" width="100%" /> |
| **Ajustes, Filtros e Camadas** | **Responsivo Mobile (390x844)** |
| <img src="docs/prints/03_filtros_ou_ferramentas.png" alt="Edicao ativa com pincel, retangulo, texto e painel de filtros" width="100%" /> | <img src="docs/prints/04_mobile.png" alt="Interface mobile responsiva do PhotoED em 390x844" width="100%" /> |

---

## Funcionalidades Reais

### 7 Ferramentas de Edicao (`#sidebar`)
- **Mover (`V`):** Reposiciona livremente a camada ativa por arraste no palco.
- **Pincel (`B`):** Traco continuo com tamanho ajustavel (`2px` a `64px`) usando a cor RGBA selecionada.
- **Borracha (`E`):** Apagamento preciso por composicao `destination-out` na camada ativa.
- **Retangulo (`R`):** Desenho de blocos e destaques com pre-visualizacao ao vivo durante o arraste.
- **Preencher Camada (`G`):** Preenchimento integral da camada selecionada com a cor ativa.
- **Texto (`T`):** Carimbo de texto na imagem com conteudo e tamanho de fonte configuraveis (`12px` a `160px`).
- **Cortar (`C`):** Selecao visual de recorte com acoes de **Aplicar Corte** ou **Cancelar**, redimensionando todas as camadas juntas.

### Camadas, Transformacoes e Historico
- **Gerenciador de Camadas (`base/camadas.js`):** Adicao de camadas em branco ou de novas fotos sobrepostas, selecao da camada ativa, alternancia de visibilidade (`Visivel` ou `Oculta`) e remocao segura com trava para manter ao menos uma camada.
- **Transformacoes Rapidas:** **Girar 90 graus**, **Espelhar Horizontal**, controles de **Zoom (`-`, `+`, `Ajustar`)** com reajuste automatico na tela.
- **Ajustes e Filtros em Tempo Real:** Sliders de **Brilho**, **Contraste**, **Saturacao** e **Desfoque**, alem dos modos **Normal**, **P e B**, **Sepia**, **Inverter** e **Vintage**, com **Resetar** ou **Aplicar** definitivo no historico.
- **Historico de 25 Passos:** Botoes **Desfazer (`Ctrl+Z`)** e **Refazer (`Ctrl+Y`)** restaurando dimensoes, camadas, filtros e nivel de zoom.
- **Exportacao Real:** Modal dedicada para salvar o arquivo final em **PNG** (sem perdas e com transparencia) ou **JPG** (com controle de qualidade de `20%` a `100%`).
- **Paleta 512 Cores e RGBA/Hex (`base/selecCor.js`):** Grade interativa `8x8x8` (passos de `32`) sincronizada com sliders individuais de **Vermelho**, **Verde**, **Azul**, **Alpha** e exibicao instantanea de codigos `rgba` e `Hex`.

---

## Estrutura do Repositorio

```text
PhotoED/
├── base/
│   ├── icons/
│   │   ├── Logo-PhotoED-Linha_animated.svg
│   │   ├── PhotoEd-ico.png
│   │   ├── add.svg
│   │   └── remove.svg
│   ├── camadas.js
│   ├── cssGeral.css
│   ├── editor.js
│   ├── fabric.min.js
│   ├── konva.js
│   └── selecCor.js
├── docs/
│   ├── assets/
│   │   ├── banner_hero_1600x900.png
│   │   ├── icone_512.png
│   │   ├── promo_1x1.png
│   │   └── promo_9x16.png
│   └── prints/
│       ├── 01_tela_inicial.png
│       ├── 02_editor_com_foto.png
│       ├── 03_filtros_ou_ferramentas.png
│       └── 04_mobile.png
├── index.html
├── LICENSE
└── README.md
```

> Nota tecnica: os arquivos legados `base/fabric.min.js` e `base/konva.js` permanecem preservados na pasta `base/`, enquanto o motor de edicao atual opera integralmente em HTML5 Canvas 2D nativo por meio de `base/editor.js`.

---

## Como Executar Localmente

1. Clone o repositorio:

```bash
git clone https://github.com/Edvan-Pinheiro/PhotoED.git
cd PhotoED
```

2. Inicie um servidor HTTP estatico local:

```bash
python3 -m http.server 8000
```

3. Abra `http://localhost:8000` no navegador.

---

## Identidade e Licenca

<p align="left">
  <img src="docs/assets/icone_512.png" alt="Icone PhotoED" width="72" />
</p>

Distribuido sob a licenca [MIT](./LICENSE). Desenvolvido por [Edvan Pinheiro](https://edvan.org).
