# Conectividade Terceirizações — Site Institucional

Site institucional estático (one-page) da **Conectividade Terceirizações LTDA**,
empresa de fornecimento de mão de obra especializada sediada em Recife - PE,
no mercado desde 2006.

🌐 Produção: https://www.conectividadeltda.com.br/

## Tecnologias

Site **estático** (HTML + CSS + JavaScript), sem etapa de build. Bibliotecas de
terceiros versionadas em `assets/lib/`:

- Bootstrap, jQuery, GSAP (TweenMax), Owl Carousel, Lightbox2, FlexSlider, Remodal
- Font Awesome (via kit) e Google Fonts (Montserrat / Open Sans)

## Estrutura

```
public_html/
├─ index.html          # Página única: Início, Sobre, Serviços, Contato
├─ fale.html           # Redirect legado → home
├─ robots.txt          # Diretrizes para crawlers
├─ sitemap.xml         # Mapa do site
└─ assets/
   ├─ css/style.css    # Estilos do site
   ├─ js/              # Scripts próprios (config, core, inertia, zanimation, main, form)
   ├─ images/          # Imagens, logos e fotos
   └─ lib/             # Bibliotecas de terceiros
```

## Formulários

Há dois formulários (contato e "Trabalhe Conosco"), validados em
[`assets/js/form.js`](assets/js/form.js) e enviados via AJAX para um handler
externo de e-mail (`goftig.net/mail/conectividade.php`). O campo `name` de cada
input é o que o backend recebe — **não renomeie os `name`** sem ajustar o backend.

## Desenvolvimento local

Por ser estático, basta servir a pasta. Exemplo:

```bash
# Python
python -m http.server 8000
# ou Node
npx serve .
```

Acesse http://localhost:8000.

## Deploy

Publicar o conteúdo de `public_html/` na raiz do servidor web. Os caminhos são
relativos, portanto a pasta deve ser servida como raiz do domínio.

## Notas de manutenção

- Alguns serviços de Departamento Pessoal (Folha de Pagamento, DIRF/RAIS, Férias,
  Admissão/Rescisão) estão no HTML porém **ocultos** (`hidden`), tanto no menu
  quanto no conteúdo. Para exibi-los, remova o atributo `hidden` do `<li>` no menu
  e do `<div id="sv5|sv8|sv9|sv10">` correspondente na seção de serviços.
- Os favicons estão embutidos em base64 no `<head>`.
