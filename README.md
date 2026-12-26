# PhotoED

<p align="left">
  <img src="https://img.shields.io/badge/Linguagem-JavaScript-0088FF?style=flat-square" alt="Linguagem JavaScript" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0D1117?style=flat-square" alt="Licenca MIT" />
  <img src="https://img.shields.io/badge/Release-v1.0.0-0088FF?style=flat-square" alt="Release v1.0.0" />
  <a href="https://edvan.org/projetos/projeto/WEB-PhotoED/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Demo-Online-0D1117?style=flat-square" alt="Demonstracao ao Vivo" /></a>
</p>

Editor grafico experimental para navegador com gerenciamento dinamico de camadas, seletor de cores RGBA/Hex em tempo real, identidade vetorial propria em SVG e base preparada com Fabric.js.

---

## Funcionalidades

- Criacao e remocao de camadas numeradas dinamicamente via `base/camadas.js`.
- Seletor de cores RGBA e Hexadecimal calculado em tempo real por sliders dedicados.
- Identidade visual vetorial em `base/icons/` com 8 variacoes SVG animadas e estaticas.
- Integracao estrutural com `base/fabric.min.js` para manipulacao de elementos em canvas.

---

## Tecnologias

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **HTML5 / CSS3** | Workspace de edicao e paineis laterais (`base/cssGeral.css`) |
| **JavaScript** | Gerenciador de camadas (`base/camadas.js`) e controles de cor |
| **Fabric.js** | Biblioteca de canvas interativo embarcada em `base/fabric.min.js` |
| **SVG** | Icones e logotipos vetoriais em `base/icons/` |

---

## Estrutura do Projeto

```text
PhotoED/
├── base/
│   ├── icons/
│   ├── camadas.js
│   ├── cssGeral.css
│   ├── fabric.min.js
│   ├── konva.js
│   └── ... (+1 arquivos)
├── index.html
├── LICENSE
└── README.md
```

---

## Como Executar Localmente

1. Clone o repositorio ou baixe o pacote ZIP da Release `v1.0.0`:

```bash
git clone https://github.com/Edvan-Pinheiro/PhotoED.git
cd PhotoED
```

2. Inicie um servidor HTTP local (necessario para carregamento de modulos ES e assets):

```bash
python3 -m http.server 8000
```

3. Acesse `http://localhost:8000` no navegador.

---

## Demonstracao ao Vivo

- **Aplicacao / Demo:** [https://edvan.org/projetos/projeto/WEB-PhotoED/](https://edvan.org/projetos/projeto/WEB-PhotoED/)
- **Pagina do Projeto:** [https://edvan.org/projetos/photoed/](https://edvan.org/projetos/photoed/)
- **Portfolio Oficial:** [edvan.org](https://edvan.org)

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** · [oi.edvan.org](https://oi.edvan.org) · [contato@edvan.org](mailto:contato@edvan.org)
