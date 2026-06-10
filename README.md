# Conectividade Terceirizações — Site Institucional

Site institucional (one-page) da **Conectividade Terceirizações LTDA**, empresa de
fornecimento de mão de obra especializada sediada em Recife - PE, no mercado desde 2006.

🌐 Produção: https://www.conectividadeltda.com.br/

## Tecnologias

Site **estático e moderno**, sem etapa de build e sem dependências instaláveis:

- **HTML5** semântico
- **Tailwind CSS** via Play CDN (configurado inline no `<head>`)
- **JavaScript** puro (vanilla), sem jQuery — em `assets/js/site.js`
- **Google Fonts**: Montserrat (títulos) + Inter (texto)
- Animações de scroll com `IntersectionObserver` (nativo, sem bibliotecas)

## Estrutura

```
public_html/
├─ index.html          # Página única: Início, Sobre, Serviços, Contato
├─ fale.html           # Redirect legado → home
├─ robots.txt          # Diretrizes para crawlers
├─ sitemap.xml         # Mapa do site
└─ assets/
   ├─ js/site.js       # Toda a interatividade (menu, scroll, serviços, formulários)
   └─ images/          # Imagens, logos e fotos dos serviços (pasta sv/)
```

## Seções

- **Hero** — chamada principal com imagem de fundo
- **Sobre** — apresentação + diferenciais + anos de experiência (calculado automaticamente)
- **Serviços** — 11 serviços gerados dinamicamente a partir do array `SERVICOS` em `site.js`
- **Por que escolher** — 3 diferenciais
- **Contato** — informações, mapa do Google e formulário
- **Trabalhe Conosco** — modal com upload de currículo

> Para adicionar/editar um serviço, basta alterar o array `SERVICOS` no início de
> [`assets/js/site.js`](assets/js/site.js) — os cards são montados a partir dele.

## Formulários

Os dois formulários (contato e "Trabalhe Conosco") são enviados via `fetch` para um
handler externo de e-mail (`goftig.net/mail/conectividade.php`). O atributo `name` de
cada campo é o que o backend recebe — **não renomeie os `name`** sem ajustar o backend:

- Contato: `nome`, `email`, `assunto`, `msg`
- Trabalhe Conosco: `nome`, `email`, `tel`, `msg`, `upload[]`

O backend responde `OK` / `encv:OK` em caso de sucesso.

## Desenvolvimento local

Por ser estático, basta servir a pasta:

```bash
python -m http.server 8000   # ou: npx serve .
```

Acesse http://localhost:8000.

## Deploy (HostGator)

Publicar o conteúdo de `public_html/` na **raiz** (`public_html`) do servidor. Os
caminhos são relativos. Como o Gerenciador de Arquivos não sobe pastas, o caminho mais
seguro é compactar tudo em `.zip`, subir o zip e usar **Extract** no servidor.
