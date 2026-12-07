# Dra. Luana Vian — site

Site institucional da Dra. Luana Vian (Médica · CRM-PR 63814), voltado principalmente a quem chega pelo link da bio do Instagram.

Feito em HTML, CSS e um JavaScript mínimo, sem dependências e sem etapa de build. Basta enviar os arquivos para qualquer hospedagem.

## Estrutura

```
index.html                página principal
privacidade/index.html    política de privacidade
cookies/index.html        política de cookies
assets/
  css/estilos.css         todos os estilos (mobile first)
  js/site.js              cabeçalho ao rolar e ano do rodapé
  fonts/                  Cormorant Garamond e Montserrat (licença OFL)
  img/marca/              logo, monograma e onda da identidade visual
  img/compartilhamento.jpg imagem exibida ao compartilhar o link
favicon.png, apple-touch-icon.png
robots.txt, sitemap.xml
.htaccess                 segurança, cache e HTTPS (servidores Apache)
```

## Como visualizar

Abra o `index.html` no navegador. Para testar exatamente como no servidor, rode um servidor local na pasta do projeto:

```bash
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Onde editar

| O que | Onde |
|---|---|
| Textos da página principal | `index.html` |
| Cores, fontes e espaçamentos | `assets/css/estilos.css` (bloco `:root`) — paleta oficial, não alterar sem autorização |
| Telefone, e-mail e mensagens do WhatsApp | links `https://wa.me/...` e `mailto:` em cada página |
| Políticas | `privacidade/index.html` e `cookies/index.html` |

O cabeçalho e o rodapé se repetem nas quatro páginas. Ao mudar um contato, use "localizar e substituir" na pasta inteira.

### Mensagens do WhatsApp

Cada botão abre o WhatsApp com uma mensagem pronta:

- geral: "Olá, Dra. Luana! Vim pelo site e gostaria de mais informações sobre o atendimento."
- Mulher Inteira: "Olá, Dra. Luana! Vim pelo site e gostaria de saber mais sobre o Mulher Inteira."
- Ponto de Partida: "Olá, Dra. Luana! Vim pelo site e gostaria de agendar a consulta Ponto de Partida."

O texto vai codificado no link (espaço vira `%20`, "á" vira `%C3%A1`). Para gerar um link novo, use qualquer codificador de URL ou o gerador de links do próprio WhatsApp.

### Fotos

As duas molduras em arco mostram um espaço marcado como **Provisório**. Para colocar a foto:

1. Salve a foto em `assets/img/fotos/` (vertical, cerca de 900 × 1125 px, em WebP ou JPG, até 150 KB).
2. No `index.html`, procure o comentário `PROVISÓRIO` e troque o bloco `foto__provisoria` por:
   ```html
   <img src="assets/img/fotos/luana.webp" alt="Retrato da Dra. Luana Vian" width="900" height="1125">
   ```
   Na foto da primeira tela, acrescente `fetchpriority="high"`; na seção Sobre, `loading="lazy"`.

Use somente fotografias reais da Dra. Luana.

### Ícone do WhatsApp

Os botões usam um balão de conversa neutro, sempre com a classe `icone-whatsapp`. Para usar o ícone oficial, baixe-o nos recursos de marca do WhatsApp e troque o conteúdo de cada `<svg class="icone icone-whatsapp" ...>` pelo desenho oficial ("localizar e substituir" resolve). Se o ícone oficial for preenchido, acrescente ao CSS:

```css
.icone-whatsapp { fill: currentColor; stroke: none; }
```

## Domínio

O endereço provisório `https://www.dominio-a-definir.com.br` aparece em `index.html`, nas páginas de política, em `robots.txt` e em `sitemap.xml`. Quando o domínio for registrado, substitua-o em todos os arquivos de uma vez.

## Publicação

### GitHub Pages (esboço)

O repositório público é publicado pelo GitHub Pages a partir da branch `main` (pasta raiz). O arquivo `.nojekyll` faz o GitHub servir os arquivos como estão.

Endereço: `https://jonnathaleite.github.io/luana-vian-esboco/`

### Hospedagem definitiva

Funciona em qualquer hospedagem de site estático ou compartilhada (Hostinger, Locaweb, HostGator, KingHost, GitHub Pages etc.):

1. Envie todos os arquivos e pastas para a pasta pública do site (normalmente `public_html`), mantendo a estrutura.
2. Confirme que o `.htaccess` foi enviado (alguns programas de FTP escondem arquivos que começam com ponto).
3. Ative o certificado SSL (HTTPS) no painel da hospedagem.
4. Abra o site pelo link da bio no Instagram e teste os botões do WhatsApp.

Em hospedagens sem Apache, o `.htaccess` é ignorado. As páginas já trazem uma política de segurança de conteúdo (CSP) na própria tag `<meta>`, então a proteção básica continua ativa.

## Privacidade

O site não usa cookies, não tem formulários, não usa ferramentas de análise e não carrega nada de outros domínios: fontes e imagens são servidas pelo próprio site. Por isso não há aviso de cookies.

Se algum dia entrar análise de acesso, pixel de anúncio, vídeo ou mapa incorporado, é preciso **antes**:

1. incluir um aviso de cookies com opção de recusar tão visível quanto a de aceitar;
2. atualizar as políticas de privacidade e de cookies.

Dados de saúde nunca devem ser usados para rastreamento publicitário.

## Antes de publicar

- [ ] Textos validados pela Dra. Luana, incluindo as mensagens do WhatsApp.
- [ ] Políticas de privacidade e de cookies revisadas juridicamente. Substituir todos os campos marcados como **"A definir"** (procure `pendente` no HTML).
- [ ] Fotos reais nos dois espaços provisórios.
- [ ] Formação e qualificações na seção Sobre (procure `PROVISÓRIO`).
- [ ] Ícone oficial do WhatsApp.
- [ ] Domínio definitivo em todos os arquivos.
- [ ] Link do Instagram, se for incluído.

## Contraste e acessibilidade

O dourado `#BBA16B` tem contraste baixo sobre o off-white e é usado só em fios, ícones e detalhes. Os textos usam o marrom `#51473F`. Botões e links principais têm área de toque de pelo menos 44 px, as perguntas frequentes funcionam pelo teclado e há um atalho "Pular para o conteúdo".
