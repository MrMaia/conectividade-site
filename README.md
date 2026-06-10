<div align="center">
  <img src="assets/images/logo-dark.png" alt="Conectividade Terceirizações" width="200"/>

  <h1>🤝 Conectividade Terceirizações</h1>
  <p><strong>Site institucional de uma empresa de mão de obra especializada, em Recife - PE</strong></p>

  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/status-online-success?style=for-the-badge"/>
</div>

---

> 🌐 **No ar:** [www.conectividadeltda.com.br](https://www.conectividadeltda.com.br/)

---

## 📸 Preview

![Página inicial do site da Conectividade Terceirizações](assets/images/preview.png)

---

## 🚀 Sobre o Projeto

**Conectividade Terceirizações** é o site institucional de uma empresa fundada em 2006,
especializada no fornecimento de **mão de obra qualificada** e serviços técnicos para
diversos segmentos — atividades portuárias, construção civil, limpeza, recursos humanos,
departamento pessoal e segurança.

O site foi **totalmente recriado** a partir de um template antigo (jQuery + Bootstrap +
GSAP), dando lugar a uma versão **moderna, leve e responsiva**, construída com Tailwind CSS
e JavaScript puro, sem bibliotecas pesadas e sem etapa de build.

---

## ✨ O que foi implementado

- 🔹 **One-page responsivo** com seções de Início, Sobre, Serviços e Contato
- 🔹 **Header dinâmico** que muda de transparente para sólido (e troca o logo) ao rolar
- 🔹 **11 serviços** gerados dinamicamente a partir de um array em JavaScript
- 🔹 **Animações de scroll** suaves com `IntersectionObserver` (nativo, sem libs)
- 🔹 **Dois formulários** (Contato e Trabalhe Conosco) enviados via `fetch` com validação nativa
- 🔹 **Modal** de envio de currículo com upload de arquivo
- 📱 **Menu mobile** e **botão flutuante de WhatsApp**
- 🔎 **SEO completo** — meta tags, Open Graph, Twitter Card e dados estruturados (JSON-LD)
- 🗺️ **Mapa do Google** integrado e contador de anos de experiência automático

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura semântica da página |
| Tailwind CSS (CDN) | Estilização utilitária e responsividade |
| JavaScript (vanilla) | Interatividade, serviços, formulários e animações |
| Google Fonts | Tipografia (Montserrat + Inter) |
| Schema.org (JSON-LD) | Dados estruturados para SEO local |
| Google Maps | Localização da empresa |

---

## 📁 Estrutura do Projeto

```
public_html/
├── index.html          # Página única (Início, Sobre, Serviços, Contato)
├── fale.html           # Redirect legado → home
├── robots.txt          # Diretrizes para crawlers
├── sitemap.xml         # Mapa do site
├── README.md
└── assets/
    ├── js/
    │   └── site.js     # Toda a interatividade do site
    └── images/         # Logos, fotos dos serviços (pasta sv/) e preview
```

---

## ⚙️ Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/MrMaia/conectividade-terceirizacoes.git
   ```

2. Por ser um site estático, basta servir a pasta:
   ```bash
   python -m http.server 8000
   # ou
   npx serve .
   ```

3. Acesse [http://localhost:8000](http://localhost:8000).

> Os formulários enviam para um handler externo de e-mail e exigem conexão com a internet.

---

## 📦 Deploy

Publicar o conteúdo da pasta na **raiz** (`public_html`) do servidor web. Os caminhos são
relativos, portanto a pasta deve ser servida como raiz do domínio.

---

<div align="center">
  <p>Feito com ❤️ por <strong>AMS Tech</strong></p>
</div>
