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
e JavaScript puro, sem bibliotecas pesadas.

---

## ✨ O que foi implementado

- 🔹 **One-page responsivo** com seções de Início, Sobre, Serviços, FAQ e Contato
- 🔹 **Header dinâmico** que muda de transparente para sólido (e troca o logo) ao rolar
- 🔹 **7 serviços** escritos direto no HTML — indexáveis por buscadores e por
  crawlers de IA que não executam JavaScript
- 🔹 **FAQ** em `<details>/<summary>` nativo, sem JS, com marcação `FAQPage`
- 🔹 **Animações de scroll** suaves com `IntersectionObserver` (nativo, sem libs)
- 🔹 **Dois formulários** (Contato e Trabalhe Conosco) enviados via `fetch` com validação nativa
- 🔹 **Modal** de envio de currículo com upload de arquivo
- 📱 **Menu mobile** e **botão flutuante de WhatsApp**
- 🔎 **SEO completo** — meta tags, Open Graph, Twitter Card e dados estruturados
  (`ProfessionalService` + `WebSite` + `FAQPage` em um `@graph`)
- 🤖 **Descoberta por IA** — `llms.txt`, Content Signals no `robots.txt` e header `Link`
- ⚡ **CSS do Tailwind compilado** (~22 KB minificados) no lugar do Play CDN
- 🗺️ **Mapa do Google** integrado e contador de anos de experiência automático

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura semântica da página |
| Tailwind CSS 3 (compilado) | Estilização utilitária e responsividade |
| JavaScript (vanilla) | Interatividade, formulários e animações |
| Google Fonts | Tipografia (Montserrat + Inter) |
| Schema.org (JSON-LD) | Dados estruturados para SEO local e resposta de IA |
| Google Maps | Localização da empresa |
| Apache (`.htaccess`) | Redirects canônicos, cache, compressão e cabeçalhos |

---

## 📁 Estrutura do Projeto

```
public_html/
├── index.html          # Página única (Início, Sobre, Serviços, FAQ, Contato)
├── 404.html            # Página de erro personalizada (noindex)
├── fale.html           # Redirect legado → home
├── .htaccess           # Redirects canônicos, cache, gzip e cabeçalhos
├── robots.txt          # Diretrizes para crawlers + Content Signals
├── sitemap.xml         # Mapa do site
├── llms.txt            # Resumo em markdown para agentes de IA
├── site.webmanifest    # Manifest do site
├── tailwind.config.js  # Config do build de CSS
├── package.json        # Scripts build:css / watch:css
└── assets/
    ├── css/
    │   ├── src.css     # Fonte: diretivas do Tailwind + estilos próprios
    │   └── site.css    # Compilado e minificado (versionado)
    ├── js/
    │   └── site.js     # Toda a interatividade do site
    └── images/         # Logos, favicon, fotos dos serviços (sv/) e OG image
```

---

## ⚙️ Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/MrMaia/conectividade-site.git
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

## 🎨 Build do CSS

O `assets/css/site.css` **é versionado**, então um clone limpo já renderiza sem rodar
nada. Só é preciso recompilar ao mexer em classes do Tailwind:

```bash
npm install
npm run build:css     # gera o site.css minificado
npm run watch:css     # recompila a cada alteração, durante o desenvolvimento
```

> ⚠️ Classes próprias que definem `background-image` precisam ficar dentro de
> `@layer components` no `src.css`. Fora dele, elas vencem as utilities do Tailwind
> (`bg-gradient-to-br` e afins) e apagam o fundo do elemento.

---

## 📦 Deploy

Publicar o conteúdo da pasta na **raiz** (`public_html`) do servidor web. Os caminhos do
`index.html` são relativos, portanto a pasta deve ser servida como raiz do domínio.

> ⚠️ **Antes de subir o `.htaccess`:** já existe um arquivo `.htaccess` no servidor que
> não está neste repositório. Baixe o do servidor e junte as regras com as daqui — a
> hospedagem costuma colocar regras próprias ali.

Lembre-se de enviar também `assets/images/og-preview.png` e `assets/images/favicon.png`,
que são novos.

---

<div align="center">
  <p>Feito com ❤️ por <strong>AMS Tech</strong></p>
</div>
