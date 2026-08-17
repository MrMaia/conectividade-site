# Melhorias de SEO, performance e descoberta por IA

Registro do que foi feito no site da **Elite Assessoria** (`elitegestao.com.br`),
escrito para ser reaproveitado em outro site de estrutura parecida: one-page
estático em HTML + Tailwind + JavaScript puro, hospedado em Apache/cPanel.

> **Como usar:** entregue este arquivo junto com o pedido. Comece pelo
> diagnóstico — nem tudo aqui vai se aplicar. Os itens estão em ordem de
> impacto: os **P0** são os que realmente movem o ponteiro.

Substitua nos exemplos:
- `SEUDOMINIO.com.br` → domínio real do outro site
- `Nome da Empresa` → razão social / nome fantasia

---

## 1. Diagnóstico — rode antes de mexer em qualquer coisa

Metade do trabalho é descobrir o que está quebrado. Estes comandos respondem
isso em um minuto:

```bash
# O domínio do canonical existe mesmo? (o erro mais caro que encontramos)
curl -s https://SEUDOMINIO.com.br/ | grep -oE '(canonical|og:url|og:image)[^>]*'
# pegue o domínio que aparecer e teste:
curl -s "https://dns.google/resolve?name=DOMINIO-DO-CANONICAL&type=A"
# "Status":3 = NXDOMAIN = o canonical aponta para o nada

# O conteúdo aparece sem executar JavaScript?
curl -s https://SEUDOMINIO.com.br/ | grep -c "Nome de um servico do site"
# 0 = invisível para GPTBot / ClaudeBot / PerplexityBot

# Quanto texto um crawler enxerga de verdade?
curl -s https://SEUDOMINIO.com.br/ \
  | sed -E 's/<script[^>]*>.*<\/script>//g; s/<[^>]+>/ /g' \
  | tr -s ' ' | wc -c

# O site responde em 4 endereços diferentes?
for u in http://SEUDOMINIO.com.br https://www.SEUDOMINIO.com.br; do
  curl -s -o /dev/null -w "$u -> %{http_code} %{redirect_url}\n" "$u"
done
# 200 sem redirect = conteúdo duplicado

# Tailwind rodando no navegador?
curl -s https://SEUDOMINIO.com.br/ | grep -c "cdn.tailwindcss.com"

# Arquivos de descoberta e erro
for f in robots.txt sitemap.xml llms.txt site.webmanifest 404.html; do
  curl -s -o /dev/null -w "$f = %{http_code}\n" "https://SEUDOMINIO.com.br/$f"
done
curl -s -o /dev/null -w "URL inexistente = %{http_code}\n" \
  https://SEUDOMINIO.com.br/pagina-que-nao-existe
```

---

## 2. P0 — Domínio errado no canonical

**O que estava acontecendo:** o site respondia em `elitegestao.com.br`, mas todo
o SEO apontava para `www.eliteassessoria.com.br`, um domínio **não registrado**
(NXDOMAIN). Um `canonical` para um host que não resolve manda o Google
consolidar o ranqueamento num endereço inexistente — a página real tende a
simplesmente não entrar no índice.

Costuma acontecer quando o site é feito antes de o domínio final ser decidido e
os `TODO: atualizar domínio` ficam para trás.

**Corrija em todos estes pontos** (foram 7 no nosso caso):

```html
<link rel="canonical" href="https://SEUDOMINIO.com.br/" />
<meta property="og:url"        content="https://SEUDOMINIO.com.br/" />
<meta property="og:image"      content="https://SEUDOMINIO.com.br/assets/images/preview.png" />
<meta name="twitter:image"     content="https://SEUDOMINIO.com.br/assets/images/preview.png" />
```

```jsonc
// no JSON-LD
"url": "https://SEUDOMINIO.com.br/"
```

```
# robots.txt
Sitemap: https://SEUDOMINIO.com.br/sitemap.xml
```

```xml
<!-- sitemap.xml -->
<loc>https://SEUDOMINIO.com.br/</loc>
```

**Decida www ou sem www e use sempre a mesma forma** — inclusive nos redirects
do `.htaccess` (item 8).

**Verificação:** `grep -rn "dominio-antigo" .` não pode retornar nada.

---

## 3. P0 — Conteúdo injetado por JavaScript

**O que estava acontecendo:** os 9 cards de serviço eram gerados por JS a partir
de um array, dentro de um `<div>` vazio no HTML. O Googlebot renderiza
JavaScript, mas **GPTBot, ClaudeBot e PerplexityBot não**. Todo o conteúdo mais
rico em palavras-chave era invisível justamente para quem responde "qual a
melhor empresa de X na minha cidade".

**Resultado da correção, medido no HTML bruto:**

| | antes | depois |
|---|---|---|
| texto indexável | 3.907 chars | **7.874 chars** |
| serviços visíveis no HTML | 0 | **todos** |

**Como fazer sem digitar tudo de novo:** escreva um script que lê o array do
próprio `site.js` e cospe o HTML com a marcação idêntica à que o JS gerava.
Assim nada muda visualmente e não há risco de erro de transcrição.

```js
// gera-cards.js — rode uma vez, cole o resultado no HTML
const fs = require("fs");
const src = fs.readFileSync("assets/js/site.js", "utf8");
const ini = src.indexOf("var SERVICOS = [");
const fim = src.indexOf("];", ini);
const SERVICOS = eval(src.slice(ini + "var SERVICOS = ".length, fim + 1));

const html = SERVICOS.map(s => `
    <article class="COPIE_AS_CLASSES_DO_JS_ORIGINAL">
        <h3>${s.titulo}</h3>
        <p>${s.texto}</p>
        <a href="#contato" data-servico="${s.titulo}">Solicitar proposta</a>
    </article>`).join("\n");

fs.writeFileSync("cards.html", html);
```

Depois **remova do `site.js`** o array e a função que montava os cards, e a
chamada dela no boot. **Cuidado:** se algum comportamento depende de atributos
nos cards (no nosso caso, `data-servico` pré-preenchia o assunto do formulário),
teste que continua funcionando — o listener era delegado no `document`, então
sobreviveu, mas isso não é garantido.

**Vale para qualquer conteúdo montado por JS:** depoimentos, portfólio, planos,
equipe. Se vende, tem que estar no HTML.

---

## 4. P1 — Tailwind Play CDN em produção

**O que estava acontecendo:** `<script src="https://cdn.tailwindcss.com">` baixa
o compilador do Tailwind e **gera o CSS dentro do navegador** a cada visita.
Isso atrasa a primeira renderização e causa flash de conteúdo sem estilo — dois
fatores de Core Web Vitals, que são critério de ranqueamento. A própria
documentação do Tailwind diz que o Play CDN não é para produção.

**Resultado:** um `site.css` de **28 KB minificados**, servido estático.

### Passo a passo

1. `tailwind.config.js` espelhando exatamente a config que estava inline no HTML:

```js
module.exports = {
  content: ["./index.html", "./404.html", "./assets/js/site.js"],
  theme: { extend: { colors: { brand: { /* as cores da marca */ } } } },
};
```

> **Inclua o `site.js` no `content`.** Classes que o JS adiciona via
> `classList.toggle("bg-white")` só entram no CSS se o Tailwind achar essas
> strings em algum arquivo escaneado. Sem isso, o header quebra ao rolar.

2. `assets/css/src.css` com as diretivas + o que estava no `<style>` do `<head>`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* estilos próprios abaixo */
```

3. `package.json`:

```json
{
  "scripts": {
    "build:css": "tailwindcss -i assets/css/src.css -o assets/css/site.css --minify",
    "watch:css": "tailwindcss -i assets/css/src.css -o assets/css/site.css --watch"
  },
  "devDependencies": { "tailwindcss": "^3.4.17" }
}
```

> Use **Tailwind 3**, não 4. A config inline do Play CDN é sintaxe v3; a v4
> mudou para configuração em CSS e a migração daria trabalho sem ganho aqui.

4. No HTML, troque o `<script>` do CDN, a config inline e o bloco `<style>` por:

```html
<link rel="stylesheet" href="assets/css/site.css" />
```

5. Adicione `node_modules/` ao `.gitignore`. **Versione o `site.css`** — o deploy
   é manual por FTP e um clone limpo precisa renderizar sem rodar build.

### ⚠️ A armadilha que quebrou o layout

Essa é a parte que custou caro, então leia antes de dar a migração por concluída.

Classes próprias que definem `background-image` (padrões decorativos, texturas)
**entram em conflito** com utilities do Tailwind que também definem
`background-image` — `bg-gradient-to-br` e afins. Mesma especificidade: vence
quem vem por último no arquivo.

Com o Play CDN, o Tailwind injetava as utilities no `<head>` **em tempo de
execução**, ou seja, depois do `<style>` da página → o **gradiente ganhava**.
No CSS compilado, os estilos próprios ficam depois de `@tailwind utilities` → o
`url()` passa a ganhar e **o fundo do elemento some**.

No nosso caso isso apagou o gradiente de dois blocos, e só percebemos depois de
publicar. **A correção é envolver as classes próprias em `@layer components`:**

```css
@layer components {
  .diamond-pattern {
    background-image: url("data:image/svg+xml,...");
  }
}
```

O Tailwind emite `components` antes de `utilities`, restaurando exatamente o
comportamento anterior.

**Verifique assim** — não confie só em olhar a tela:

```js
// no console do navegador, em todos os elementos que usam a classe própria
[...document.querySelectorAll(".sua-classe-de-fundo")].map(el => ({
  classes: el.className,
  temGradiente: getComputedStyle(el).backgroundImage.includes("linear-gradient"),
  temPadrao:    getComputedStyle(el).backgroundImage.includes("url("),
}));
```

**Confira também que a ordem no CSS gerado está certa:**

```bash
node -e "const c=require('fs').readFileSync('assets/css/site.css','utf8');
console.log(c.indexOf('.bg-gradient-to-br{') > c.indexOf('.sua-classe{') ? 'OK' : 'ERRO')"
```

---

## 5. P1 — Dados estruturados (JSON-LD)

**O que estava acontecendo:** um `ProfessionalService` mínimo, sem logo, sem
imagem, sem catálogo de serviços. É o campo que mais alimenta resposta de IA e
rich results locais.

**Vire um `@graph` com três entidades:**

```jsonc
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://SEUDOMINIO.com.br/#empresa",
      "name": "Nome da Empresa",
      "description": "...",
      "url": "https://SEUDOMINIO.com.br/",
      "logo":  "https://SEUDOMINIO.com.br/assets/images/logo.png",
      "image": "https://SEUDOMINIO.com.br/assets/images/preview.png",
      "telephone": "+55...",
      "email": "contato@...",
      "currenciesAccepted": "BRL",
      "address": { "@type": "PostalAddress", "...": "..." },
      "areaServed": {
        "@type": "City", "name": "Cidade",
        "containedInPlace": { "@type": "State", "name": "Estado" }
      },
      "openingHoursSpecification": { "...": "..." },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Serviços",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": {
              "@type": "Service", "name": "...", "description": "..." } }
          // um por serviço — o mesmo texto dos cards
        ]
      }
    },
    { "@type": "WebSite", "@id": "https://SEUDOMINIO.com.br/#site",
      "url": "https://SEUDOMINIO.com.br/", "inLanguage": "pt-BR",
      "publisher": { "@id": "https://SEUDOMINIO.com.br/#empresa" } },
    { "@type": "FAQPage", "@id": "https://SEUDOMINIO.com.br/#faq",
      "mainEntity": [ /* ver item 7 */ ] }
  ]
}
```

**Regras que evitam retrabalho:**

- **Não invente dado.** E-mail, telefone, coordenadas, redes sociais, faixa de
  preço: se não tiver confirmado, **omita o campo**. Dado inválido no schema é
  pior que campo ausente — no nosso caso o `email` apontava para um domínio
  inexistente, e omitir foi mais seguro que chutar.
- `sameAs` só se os perfis existirem de fato.
- Valide no [Rich Results Test](https://search.google.com/test/rich-results).

---

## 6. P1 — Open Graph e Twitter Card

**O que estava acontecendo:** `twitter:card` era `summary_large_image`, mas a
imagem apontava para a **logo quadrada**. E o `preview.png` correto existia no
repositório mas **nunca tinha sido enviado ao servidor** (dava 404).

```html
<meta property="og:image"        content="https://SEUDOMINIO.com.br/assets/images/preview.png" />
<meta property="og:image:width"  content="1200" />
<meta property="og:image:height" content="750" />
<meta property="og:image:alt"    content="Descrição da imagem" />
<meta name="twitter:image"       content="https://SEUDOMINIO.com.br/assets/images/preview.png" />
<meta name="twitter:image:alt"   content="Descrição da imagem" />
```

**Confirme que a imagem responde 200 no servidor** — não basta existir no repo.

---

## 7. P2 — Seção de FAQ com `FAQPage`

É o formato que mais rende citação em resposta de LLM, e cobre buscas de cauda
longa ("quanto custa terceirizar X", "como funciona Y").

**Use `<details>/<summary>` nativo** — abre e fecha sem JavaScript, e o texto
fica no HTML mesmo fechado, então crawler e leitor de tela enxergam tudo:

```html
<details class="group ...">
    <summary class="flex cursor-pointer items-center justify-between ... marker:content-['']">
        Pergunta aqui?
        <svg class="... transition-transform group-open:rotate-180">...</svg>
    </summary>
    <div class="px-6 pb-6 text-sm leading-relaxed">
        Resposta aqui.
    </div>
</details>
```

**Regra de ouro do `FAQPage`:** o texto do JSON-LD tem que ser **idêntico** ao
texto visível. O Google rejeita a marcação quando não bate. Verifique por script,
não no olho:

```js
const html = require("fs").readFileSync("index.html", "utf8");
const j = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const faq = j["@graph"].find(e => e["@type"] === "FAQPage");
for (const q of faq.mainEntity) {
  if (!html.includes(q.name)) console.log("pergunta fora do HTML:", q.name);
  if (!html.includes(q.acceptedAnswer.text)) console.log("resposta fora do HTML:", q.name);
}
```

**Escreva as respostas a partir do que o site já afirma.** Não prometa prazo,
preço, cobertura geográfica ou garantia que ninguém confirmou.

Adicione o link para a seção nos três menus: desktop, mobile e rodapé.

---

## 8. P2 — `.htaccess` (Apache)

**O que estava acontecendo:** `http://`, `https://`, `www.` e sem `www`
respondiam **200 cada um** — quatro URLs servindo a mesma página, dividindo o
ranqueamento entre si.

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On

    # http -> https (cobre hospedagem com e sem proxy/CDN)
    RewriteCond %{HTTPS} !=on
    RewriteCond %{HTTP:X-Forwarded-Proto} !https
    RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]

    # www -> sem www (inverta se preferir o contrário)
    RewriteCond %{HTTP_HOST} ^www\.(.+)$ [NC]
    RewriteRule ^ https://%1%{REQUEST_URI} [R=301,L]
</IfModule>

DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_mime.c>
    AddType application/manifest+json .webmanifest
    AddCharset UTF-8 .html .css .js .json .xml .txt .webmanifest
</IfModule>

<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/css text/xml
    AddOutputFilterByType DEFLATE application/javascript application/json
    AddOutputFilterByType DEFLATE image/svg+xml
</IfModule>

<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/html              "access plus 0 seconds"
    ExpiresByType text/css               "access plus 1 day"
    ExpiresByType application/javascript "access plus 1 day"
    ExpiresByType image/png              "access plus 1 month"
</IfModule>

<IfModule mod_headers.c>
    Header always set X-Content-Type-Options "nosniff"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set X-Frame-Options "SAMEORIGIN"

    <FilesMatch "^index\.html$">
        Header always set Link "</llms.txt>; rel=\"describedby\"; type=\"text/plain\""
    </FilesMatch>
</IfModule>
```

**Três cuidados:**

1. **Baixe o `.htaccess` que já existe no servidor antes de subir o novo.**
   Descobrimos que havia um (respondia 403 enquanto arquivo inexistente com o
   mesmo padrão dava 404) e ele não estava no repositório. Hospedagem costuma
   colocar regras próprias ali.
2. **Envolva tudo em `<IfModule>`.** Se o módulo não existir na hospedagem, o
   site inteiro cai com erro 500.
3. **Cache curto para CSS/JS** (1 dia). Como o deploy é manual e o nome do
   arquivo não muda, cache longo faz o visitante continuar vendo a versão antiga.

---

## 9. P2 — Página 404

```html
<meta name="robots" content="noindex, follow" />
```

**Use caminhos absolutos** (`/assets/css/site.css`), porque o Apache serve o 404
a partir de qualquer URL — inclusive `/pasta/inexistente/x`, onde caminho
relativo quebraria o CSS.

Reaproveite a identidade do site (mesmo fundo, mesma tipografia) e ofereça
saída: botão para a home, atalhos para as seções, telefone e e-mail.

---

## 10. P3 — Descoberta por agentes de IA

Barato e rápido. **Content Signals** no `robots.txt`:

```
User-agent: *
Allow: /

Content-Signal: search=yes, ai-input=yes, ai-train=no

Sitemap: https://SEUDOMINIO.com.br/sitemap.xml
```

> `ai-input=yes` permite que ChatGPT/Perplexity **citem** o site nas respostas;
> `ai-train=no` bloqueia uso para treinar modelos. Para empresa que quer ser
> encontrada, é a combinação certa. Decisão do cliente, não sua.

**`llms.txt`** na raiz — resumo em markdown do que a empresa faz, lista de
serviços, como trabalha e contato. Serve de fonte limpa para agentes.

**`site.webmanifest`** + `apple-touch-icon`:

```html
<link rel="apple-touch-icon" href="assets/images/favicon.png" />
<link rel="manifest" href="site.webmanifest" />
```

---

## 11. O que **não** vale a pena fazer

O relatório do isitagentready.com lista 11 itens de "agent readiness". Para um
site institucional estático **8 deles não se aplicam** — são para sites com API
e autenticação. Implementá-los cria arquivos que descrevem serviços inexistentes,
o que piora a credibilidade:

| Item | Por quê ignorar |
|---|---|
| API Catalog (RFC 9727) | não há API |
| OAuth/OIDC discovery | não há área autenticada |
| OAuth Protected Resource | idem |
| `auth.md` | não há registro de agentes |
| MCP Server Card | não há servidor MCP |
| DNS-AID + DNSSEC | exige controle de DNS, retorno nulo aqui |
| WebMCP | API experimental atrás de flag no Chrome |
| Markdown for Agents | recurso do Cloudflare; o `llms.txt` cobre o essencial |

**Vale a pena:** Content Signals e o `Link` header — os dois únicos que fazem
sentido sem backend.

---

## 12. Checklist final

Rode **depois** de publicar:

```bash
# redirects
curl -s -o /dev/null -w "http  -> %{http_code} %{redirect_url}\n" http://SEUDOMINIO.com.br/
curl -s -o /dev/null -w "www   -> %{http_code} %{redirect_url}\n" https://www.SEUDOMINIO.com.br/
# ambos devem dar 301 para a forma canônica

# 404 personalizado
curl -s -o /dev/null -w "%{http_code}\n" https://SEUDOMINIO.com.br/nao-existe
curl -s https://SEUDOMINIO.com.br/nao-existe | grep -o "texto da sua pagina 404"

# cabeçalhos
curl -s -I https://SEUDOMINIO.com.br/ | grep -i "link:\|x-content-type\|referrer-policy"

# arquivos de descoberta
for f in robots.txt sitemap.xml llms.txt site.webmanifest assets/css/site.css; do
  curl -s -o /dev/null -w "$f = %{http_code}\n" "https://SEUDOMINIO.com.br/$f"
done

# conteúdo visível sem JS
curl -s https://SEUDOMINIO.com.br/ | grep -c "nome de um servico"
```

No navegador:

- [ ] 1280px, 1024px e 375px sem transbordo horizontal
- [ ] menu mobile abre e fecha
- [ ] FAQ abre e fecha, e o ícone gira
- [ ] **todos** os elementos com classe de fundo própria mantiveram o fundo
- [ ] console sem erros
- [ ] Rich Results Test valida `ProfessionalService` e `FAQPage`
- [ ] pedir reindexação no Search Console

---

## 13. Ordem de execução sugerida

1. Diagnóstico (item 1) — descubra o que se aplica
2. Domínio/canonical (item 2) — trava tudo
3. Conteúdo JS → HTML (item 3) — maior ganho
4. JSON-LD e Open Graph (itens 5 e 6)
5. FAQ (item 7)
6. Tailwind compilado (item 4) — **deixe por último**, é o de maior risco
   visual, e a armadilha do `@layer` só aparece depois
7. `.htaccess`, 404 e arquivos de descoberta (itens 8, 9 e 10)
8. Checklist final (item 12)

---

## 14. Perguntas a fazer ao cliente antes de começar

Coisas que só ele responde, e que travam partes do trabalho:

- Qual o **domínio definitivo** e a forma canônica (com ou sem `www`)?
- Qual **e-mail de contato** está ativo de verdade?
- As **estatísticas** exibidas (clientes, anos, volume) são reais?
- **Ano de fundação** correto?
- Endereço, telefone e horário conferem?
- Existem **perfis de redes sociais** para o `sameAs`?
- Algum serviço deve **sair** do site?
- Quem sobe os arquivos, e dá para receber o `.htaccess` atual do servidor?
