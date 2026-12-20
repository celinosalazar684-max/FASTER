# FASTER · Handoff do site (v13)

> **Atenção (revertido):** a pedido do cliente, a v13 foi revertida e o site voltou ao estado da **v12** (commit `ce4b595`): faixa amarela com linha vermelha, círculos amarelos de contorno grosso e carrossel infinito. O código transcrito abaixo é o da v13 e já **não** corresponde ao site atual; os tokens `--c-*` e `docs/TOKENS.md` deixaram de existir.

Documento de passagem do site de marca da **FASTER** (gel contra baratas, seringa de 10 g) para Moçambique e África do Sul, em português e inglês.

- **Repositório:** `celinosalazar684-max/FASTER`, branch `claude/zealous-bohr-a3ol4i`, commit `f852083` (v13).
- **Artefacto (pré-visualização):** https://claude.ai/artifact/3WprVdzLcCc4Drqsy37KPE (versão `1797776940-a2b9`, só visível para a conta dona até ser partilhado).
- **Variante B do teste A/B:** acrescentar `#ab-b` ao endereço (ou `?ab=b` no site normal).

---

## 1. Objetivos

1. **Clareza e conversão:** o visitante percebe o produto e sabe como o obter: **fazer um pedido**, **encontrar um ponto de venda** ou **candidatar-se a parceiro**. "Comprar Agora" tem de levar sempre a uma ação que funciona.
2. **Identidade FASTER:** amarelo, carvão/preto, mascote de super-herói, tom rápido, confiante e com humor ("Elas correm, mas não escapam."), mas credível para empresas e distribuidores.
3. **Qualidade técnica:** site estático leve, acessível (WCAG AA), sem dependências, funcional em PT/EN e nos dois mercados, sem erros na consola e sem scroll horizontal.
4. **Rigor:** não inventar alegações, números, lojas, contactos, testemunhos ou fotografias apresentadas como reais. Textos por validar mantêm a nota "a validar".

## 2. Regras do projeto

- Site estático de uma página: `index.html`, `css/style.css`, `js/config.js`, `js/app.js`, `js/motion.js`. Sem build, sem frameworks, JS ES5.
- **Todo o conteúdo editável vive em `js/config.js`:** mercados (`FASTER_REGIONS`), vídeos (`FASTER_VIDEOS`), espaços de imagem (`FASTER_IMAGES`) e textos PT/EN (`FASTER_I18N`). Texto novo entra sempre nas duas línguas, nunca diretamente no HTML.
- Mercado e idioma são independentes e ficam guardados em `localStorage`. Secções e canais sem dados não aparecem (`data-feature`, campos vazios).
- Espaços de imagem sem ficheiro ficam ocultos; `?slots=1` mostra onde entram.
- Verificar sempre a 1366, 768 e 390 px, em PT/EN e MZ/ZA, antes de cada commit.

## 3. Decisões de design e paleta

### 3.1 Cor
| Papel | Valor | Onde |
|---|---|---|
| Amarelo da marca | `#FFDD00` (`--yellow`, `--c-brand`) | hero, botões, identidade; **não** em grandes superfícies fora do hero (v13) |
| Mostarda (acento) | `#E8B400` (`--c-accent`) | ícone em hover |
| Mostarda forte | `#B58A00` (`--c-accent-strong`) | contorno ativo sobre branco |
| Amarelo suave | `#FFF3C4` (`--c-accent-soft`) | círculos atrás dos ícones |
| Texto de acento | `#7A5C00` (`--c-accent-ink`) | texto amarelo-escuro sobre claro |
| Carvão | `#121316` (`--c-ink`, `--c-text`, `--studio`) | texto, ícones, bloco GEL (substitui o preto absoluto) |
| Superfície neutra quente | `#FAF8F3` (`--c-surface`) | faixa de ambientes |
| Branco | `#FFFFFF` (`--c-surface-raised`) | cartões, barra de benefícios |
| Bordas | `#E5E0D4` subtil · `#8C8270` de estado | divisórias e estados |
| Texto secundário | `#5B5850` | |
| Vermelho | `#D9191F` (`--red`, `--c-action`) | **só** ações principais e erros |
| Azul | — | **só** na mascote e na sombra do "3 DIAS" |

Contraste verificado (WCAG 2.1): texto entre 5,6:1 e 18,6:1; bordas de estado e foco ≥ 3:1. Tabela completa em `docs/TOKENS.md`.
O resto do site ainda usa as variáveis antigas (`--yellow`, `--paper` `#FFFBEA`, `--ink` `#0E0E0E`, `--graphite` `#17181A`) e pode migrar para os tokens `--c-*` secção a secção.

### 3.2 Tipografia
Barlow Condensed (títulos em itálico 900 maiúsculas; menu, botões e rótulos em 700 maiúsculas com espaçamento) + Barlow (texto corrido, 17 px, linha 1,65, máx. ~62 caracteres). Google Fonts.

### 3.3 Decisões por secção (histórico resumido)
| Versão | Decisão |
|---|---|
| v8 | Formulários com canal por mercado (WhatsApp → email → telefone). Sem canal: cartão "Encomende por telefone" com botões `tel:`. Validação por campo PT/EN. Áreas de toque ≥ 44 px. Mercado passa para o menu no telemóvel. |
| v9 | Secção institucional (Missão/Visão/Valores) **retirada**. Hero cinematográfico: mascote maior, sobreposta à barra, sombra nos pés, seringa integrada, título com hierarquia reforçada, CTA com contorno e sombra de BD + "Comprar Agora". Mascote animada a partir da **única imagem** com camadas recortadas (respiração, capa, polegar, brilho no peito, parallax). Entradas ao rolar. Amarelo oficial `#FFDD00`. |
| v10 | Ambientes: **só o carrossel**, título mantido para leitores de ecrã. |
| v10.1–v12 | Iterações do carrossel (infinito de ponta a ponta, sem azul, sem raios, mais compacto). **Substituídas pela v13.** |
| v13 | Tokens semânticos. Barra de benefícios branca. Ambientes como **scroller nativo com scroll-snap** (sem clones nem movimento automático), cartões brancos com borda de 1 px e ícone em círculo amarelo suave, esbatimento só do lado com mais itens. Sem filete vermelho entre barra e carrossel. Transição limpa (diagonal sem filete) para o GEL em carvão. Variante B (pills neutras). Grelha do hero com `minmax(0,1fr)`: CLS 0,31 → 0,08. |

### 3.4 Movimento (ver `docs/MOTION.md`)
Só `transform`/`opacity`. Loops pausam fora do ecrã. Com "reduzir movimento" nada anima; com "poupar dados" ou ecrã tátil não há parallax. Entrada heroica da mascote uma vez por sessão.

## 4. Estrutura atual

### 4.1 Ficheiros
```
index.html              página única (secções abaixo)
css/style.css           estilos; blocos datados v3→v13 (v13 no fim: tokens, barra, ambientes, variante B)
js/config.js            dados e textos PT/EN (único sítio a editar conteúdo)
js/app.js               mercado/idioma, render, vídeos, lojas, contactos, formulários, scroller de ambientes
js/motion.js            mascote, parallax, entradas ao rolar, pausa de loops
assets/
  logo-dark.png (115 KB) · logo-yellow.webp (23 KB)
  mascote-3d.webp (998×1536, 164 KB) · mascote-3d-640.webp (624 px, 85 KB)
  produto-gel.webp (496×1176, 44 KB)
  icons/{casa,escritorio,mercearia,restaurante,escola,hospital}.svg   traço #121316, 2,4 px em 48×48
  video/faster-promo.mp4 (1,7 MB) · faster-promo-poster.webp
  img/                  vazio: fotografias por chegar (ver docs/AUDITORIA-IMAGENS.md)
docs/                   AUDITORIA-IMAGENS, CONTEUDO-VIDEO-OFICIAL, FORMULARIOS, ICONES, LEVANTAMENTO-IMAGENS, MOTION, TOKENS, HANDOFF
```

### 4.2 Ordem das secções
1. Cabeçalho fixo: logótipo, menu (8 links), seletor de mercado (no menu em ≤600 px), idioma, botão "Comprar Agora".
2. **Hero** (`#home`): título, 3 pontos, CTA "Conheça o produto" + "Comprar Agora", mascote animada e seringa.
3. **Barra de benefícios** (4 itens).
4. **Ambientes** (`#uses`): scroller de 6 categorias.
5. **GEL FASTER** (`#gel`): produto, tags, "3 DIAS" (a validar), vantagens da embalagem, factos.
6. **Pedido rápido** (`#order`): formulário WhatsApp/email ou cartão de telefone.
7. **Como utilizar** (`#howto`): 3 passos (texto a validar).
8. **Conteúdos** (`#videos`): filtros por categoria; vídeo oficial + 3 "em breve".
9. **Onde encontrar** (`#where`): filtro por província/cidade, só lojas `verified:true` (lista vazia).
10. **Parcerias** (`#partner`): formulário ou cartão de telefone.
11. Faixa de ação ("Não percas tempo…").
12. **Contactos** (`#contact`) e rodapé com seletor de mercado.

## 5. Pendentes e riscos

**Dados do cliente**
- Número de WhatsApp (qual dos dois: +258 82 450 8350 / +258 84 450 8350) e email de Moçambique. Sem eles, os formulários mostram o cartão de telefone.
- Contactos da África do Sul (hoje: "Ainda não disponível").
- Lista de pontos de venda verificados.
- Fotografias (15 espaços), logótipo vetorial, embalagem oficial.
- Mascote **em camadas** (corpo, cabeça, pálpebras, braço, capa) ou 3D/Rive/Lottie, e versão ≥ 1800×2700 px: necessária para piscar de olhos e movimento de cabeça.

**Textos a validar:** "3 DIAS", "rápida/silenciosa/poderoso/limpo", Fipronil 10 g/kg, passos de "Como utilizar", quantidade máxima por pedido.

**Técnico**
- Endpoint `/geo` (sugestão de país) não existe: dá 404 sem impacto.
- CLS restante no hero (0,04–0,11) pela troca de fonte: corrigir com fonte de reserva com `size-adjust` ou `font-display:optional`.
- Migrar o resto do site para os tokens `--c-*`.
- Decidir a variante A/B da barra e dos ambientes.
- No ponto máximo da capa há um degrau de ~1,5 px (limite do recorte numa imagem plana).
- Fase 2 por fazer: auditoria de acessibilidade completa (contraste em todas as secções, Esc e foco no menu burger).
- Sem alojamento definido (o site nunca foi publicado fora do artefacto).

---

## 6. Código completo do último artefacto (v13)

Estes são os ficheiros de texto do artefacto, iguais ao commit `f852083`. Os ficheiros binários (imagens e vídeo) estão listados em 4.1 e ficam no repositório. Os ícones SVG vão também abaixo.

### `index.html` (277 linhas)

```html
<!doctype html>
<html lang="pt">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FASTER – Gel contra baratas</title>
<meta name="claude:search" content="Site de marca de uma página para um gel contra baratas, com mascote de super-herói animada, secções de ambientes, produto, pedido rápido, vídeos, onde comprar, parcerias e contactos. Visual amarelo, preto e vermelho inspirado em banda desenhada, em português e inglês. Landing page, site institucional, montra de produto.">
<meta name="description" content="FASTER – First Choice. Gel contra baratas em Moçambique e na África do Sul.">
<meta name="theme-color" content="#0e0e0e">
<link rel="icon" href="assets/logo-yellow.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;1,800;1,900&family=Barlow:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="css/style.css">
<script>/[?&]ab=b(&|$)/.test(location.search)||location.hash==="#ab-b"?document.documentElement.setAttribute("data-ab","b"):0</script>
</head>
<body>
<div class="suggest" id="suggest" hidden role="region" aria-label="Sugestão de mercado">
  <span id="suggestText"></span>
  <button class="s-yes" id="suggestYes"></button><button class="s-no" id="suggestNo"></button>
</div>
<header class="site-header">
  <div class="wrap bar">
    <a class="logo" href="#home" aria-label="FASTER"><img src="assets/logo-dark.png" alt="FASTER First Choice" width="120" height="53"></a>
    <nav class="nav" id="nav" aria-label="Menu">
      <a href="#home" data-i18n="nav.home"></a>
      <a href="#uses" data-i18n="nav.uses"></a>
      <a href="#gel" data-i18n="nav.gel"></a>
      <a href="#howto" data-i18n="nav.howto"></a>
      <a href="#videos" data-feature="videos" data-i18n="nav.videos"></a>
      <a href="#where" data-feature="stores" data-i18n="nav.where"></a>
      <a href="#partner" data-feature="partner" data-i18n="nav.partner"></a>
      <a href="#contact" data-i18n="nav.contact"></a>
      <div class="nav-market" role="group" aria-label="Mercado / Market"><span data-i18n="footer.region"></span><button data-region="MZ">Moçambique</button><button data-region="ZA">South Africa</button></div>
    </nav>
    <div class="switch market" role="group" aria-label="Mercado / Market">
      <button data-region="MZ" aria-label="Moçambique">MZ</button><button data-region="ZA" aria-label="South Africa">ZA</button>
    </div>
    <div class="switch" role="group" aria-label="Idioma / Language">
      <button data-lang="pt" aria-label="Português">PT</button><button data-lang="en" aria-label="English">EN</button>
    </div>
    <a class="btn buy" id="buyBtn" href="#where"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Zm3 0a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span data-i18n="nav.buy"></span></a>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</header>

<main>
  <!-- HOME · amarelo energético · única secção com movimento -->
  <section class="hero env-yellow" id="home">
    <div class="hero-bg" aria-hidden="true"><div class="par"><div class="rays"></div></div><div class="glow"></div><div class="lines"></div><div class="dots"></div></div>
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="region-tag"><span id="regionBadge"></span></p>
        <h1 id="heroTitle">
          <span class="h-a" data-i18n="hero.l1"></span>
          <span class="h-b" data-i18n="hero.l2"></span>
          <span class="h-c">FASTER!</span>
        </h1>
        <ul class="points">
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3Zm-3 9 2.2 2.2L15.5 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-i18n="hero.p1"></span></li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span data-i18n="hero.p2"></span></li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9h3Zm0 0 4-7c1.6 0 2.4 1.1 2 2.6L12.5 10H19a2 2 0 0 1 2 2.4l-1.3 6A2 2 0 0 1 17.7 20H7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span data-i18n="hero.p3"></span></li>
        </ul>
        <div class="hero-ctas">
          <a class="btn red cta-hero" href="#gel"><span data-i18n="hero.cta"></span><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          <a class="btn ghost" href="#order" data-i18n="nav.buy"></a>
        </div>
      </div>
      <div class="hero-mascot" id="heroMascot">
        <div class="mascot-shadow" aria-hidden="true"></div>
        <div class="mascot-move">
          <div class="mascot-enter">
            <div class="mascot-rig">
              <img class="mascot-img" src="assets/mascote-3d-640.webp" srcset="assets/mascote-3d-640.webp 624w, assets/mascote-3d.webp 998w" sizes="(max-width:860px) 86vw, 560px" width="998" height="1536" alt="Mascote FASTER com o polegar para cima" fetchpriority="high">
              <img class="mascot-layer cape" src="assets/mascote-3d-640.webp" srcset="assets/mascote-3d-640.webp 624w, assets/mascote-3d.webp 998w" sizes="(max-width:860px) 86vw, 560px" width="998" height="1536" alt="" aria-hidden="true">
              <img class="mascot-layer hand" src="assets/mascote-3d-640.webp" srcset="assets/mascote-3d-640.webp 624w, assets/mascote-3d.webp 998w" sizes="(max-width:860px) 86vw, 560px" width="998" height="1536" alt="" aria-hidden="true">
              <span class="mascot-shine" aria-hidden="true"></span>
            </div>
          </div>
        </div>
        <div class="product-par"><div class="product-float"><img class="hero-product" src="assets/produto-gel.webp" alt="Seringa de gel FASTER Super Max Force" width="496" height="1176" decoding="async"></div></div>
      </div>
    </div>
  </section>
  <div class="trust" role="list" data-stagger><div class="trust-i" role="listitem"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9h3Zm0 0 4-7c1.6 0 2.4 1.1 2 2.6L12.5 10H19a2 2 0 0 1 2 2.4l-1.3 6A2 2 0 0 1 17.7 20H7"/></svg><span data-i18n="trust.easy"></span></div><div class="trust-i" role="listitem"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 3l9 8M5 10v11h14V10M10 21v-6h4v6"/></svg><span data-i18n="trust.places"></span></div><div class="trust-i" role="listitem"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg><span data-i18n="trust.attract"></span></div><div class="trust-i" role="listitem"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3Zm-3 9 2.2 2.2L15.5 10"/></svg><span data-i18n="trust.brand"></span></div></div>

  <!-- AMBIENTES · faixa de categorias (só o carrossel; título para leitores de ecrã) -->
  <section id="uses" class="cats-band" aria-labelledby="usesTitle">
    <h2 class="sr-only" id="usesTitle" data-i18n="uses.title"></h2>
    <div class="cats-scroll" id="usesScroll">
      <ul class="cats" data-stagger>
        <li class="cat"><span class="ph" data-slot="amb-casa" hidden></span><span class="cat-ico"><img src="assets/icons/casa.svg" alt="" width="32" height="32" loading="lazy" decoding="async"></span><span class="cat-label" data-i18n="u.home"></span></li>
        <li class="cat"><span class="ph" data-slot="amb-escritorio" hidden></span><span class="cat-ico"><img src="assets/icons/escritorio.svg" alt="" width="32" height="32" loading="lazy" decoding="async"></span><span class="cat-label" data-i18n="u.office"></span></li>
        <li class="cat"><span class="ph" data-slot="amb-mercearia" hidden></span><span class="cat-ico"><img src="assets/icons/mercearia.svg" alt="" width="32" height="32" loading="lazy" decoding="async"></span><span class="cat-label" data-i18n="u.shop"></span></li>
        <li class="cat"><span class="ph" data-slot="amb-restaurante" hidden></span><span class="cat-ico"><img src="assets/icons/restaurante.svg" alt="" width="32" height="32" loading="lazy" decoding="async"></span><span class="cat-label" data-i18n="u.rest"></span></li>
        <li class="cat"><span class="ph" data-slot="amb-escola" hidden></span><span class="cat-ico"><img src="assets/icons/escola.svg" alt="" width="32" height="32" loading="lazy" decoding="async"></span><span class="cat-label" data-i18n="u.school"></span></li>
        <li class="cat"><span class="ph" data-slot="amb-hospital" hidden></span><span class="cat-ico"><img src="assets/icons/hospital.svg" alt="" width="32" height="32" loading="lazy" decoding="async"></span><span class="cat-label" data-i18n="u.hosp"></span></li>
      </ul>
    </div>
  </section>
  <svg class="divider divider-clean" style="--from:#faf8f3;--to:#121316" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10 100 0v10Z" class="to"/></svg>

  <!-- GEL FASTER · estúdio escuro -->
  <section id="gel" class="section env-studio loop-zone">
    <div class="wrap two">
      <div class="product-stage" data-reveal>
        <svg class="burst" viewBox="0 0 200 200" aria-hidden="true"><path d="M100 0 112 62 158 18 132 76 200 62 142 100 200 138 132 124 158 182 112 138 100 200 88 138 42 182 68 124 0 138 58 100 0 62 68 76 42 18 88 62Z"/></svg>
        <div class="halo" aria-hidden="true"></div>
        <div class="ring" aria-hidden="true"></div>
        <img class="product-img" src="assets/produto-gel.webp" alt="Embalagem do GEL FASTER Super Max Force, seringa de 10 gramas" width="496" height="1176" loading="lazy" decoding="async">
      </div>
      <div>
        <p class="kicker">SUPER MAX FORCE</p>
        <h2>GEL FASTER</h2>
        <p class="sub light" data-i18n="gel.sub"></p>
        <p class="big" data-i18n="gel.lead"></p>
        <ul class="tags" data-stagger>
          <li data-i18n="t.fast"></li><li data-i18n="t.quiet"></li><li data-i18n="t.strong"></li><li data-i18n="t.clean"></li><li data-i18n="t.easy"></li>
        </ul>
        <div class="days"><span class="num">3</span><span class="lab" data-i18n="gel.days"></span><span class="dn" data-i18n="gel.daysnote"></span></div>
        <h3 class="advt" data-i18n="gel.advt"></h3>
        <ul class="adv" data-stagger>
          <li data-i18n="adv.1"></li><li data-i18n="adv.2"></li><li data-i18n="adv.3"></li><li data-i18n="adv.4"></li><li data-i18n="adv.5"></li><li data-i18n="adv.6"></li><li data-i18n="adv.7"></li>
        </ul>
        <div class="slots-2"><figure class="slot r-4x3" data-slot="gel-aplicacao-1" hidden></figure><figure class="slot r-4x3" data-slot="gel-aplicacao-2" hidden></figure></div>
        <p class="facts" data-i18n="gel.facts"></p>
        <p class="draft light" data-i18n="gel.draft"></p>
      </div>
    </div>
  </section>

  <svg class="divider" style="--from:#121316;--to:#fffbea" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 100 10H0Z" class="to"/><path d="M0 0 100 10V8.4L0 0Z" class="red"/></svg>

  <!-- PEDIDO RÁPIDO · claro -->
  <section id="order" class="section env-light">
    <div class="wrap two">
      <div>
        <p class="kicker" data-i18n="order.kicker"></p>
        <h2 data-i18n="order.title"></h2>
        <p class="sub" id="orderSub" data-i18n="order.sub"></p>
        <p class="draft" data-i18n="order.note"></p>
      </div>
      <form class="form light" id="orderForm" novalidate>
        <label for="oName"><span data-i18n="form.name"></span><input id="oName" name="name" required autocomplete="name"></label>
        <label for="oPhone"><span data-i18n="order.phone"></span><input id="oPhone" name="phone" type="tel" required autocomplete="tel"></label>
        <label for="oQty"><span data-i18n="order.qty"></span><input id="oQty" name="qty" type="number" min="1" step="1" inputmode="numeric" required></label>
        <label for="oPlace"><span data-i18n="order.place"></span><input id="oPlace" name="place" required></label>
        <button class="btn red" type="submit"><span data-i18n="order.send"></span></button>
        <p class="note" id="orderNote" role="status"></p>
      </form>
      <div class="form light form-alt" id="orderAlt" hidden></div>
    </div>
  </section>
  <svg class="divider" style="--from:#fffbea;--to:#f3f1e8" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h100v10H0Z" class="to"/></svg>
  <!-- COMO UTILIZAR · passos (imagens reservadas) -->
  <section id="howto" class="section env-howto">
    <div class="wrap">
      <p class="kicker" data-i18n="how.kicker"></p>
      <h2 data-i18n="how.title"></h2>
      <p class="sub" data-i18n="how.sub"></p>
      <ol class="steps" data-stagger>
        <li><figure class="slot r-4x3" data-slot="uso-1" hidden></figure><span class="n">1</span><h3 data-i18n="how.s1"></h3><p data-i18n="how.s1p"></p></li>
        <li><figure class="slot r-4x3" data-slot="uso-2" hidden></figure><span class="n">2</span><h3 data-i18n="how.s2"></h3><p data-i18n="how.s2p"></p></li>
        <li><figure class="slot r-4x3" data-slot="uso-3" hidden></figure><span class="n">3</span><h3 data-i18n="how.s3"></h3><p data-i18n="how.s3p"></p></li>
      </ol>
      <p class="draft light" data-i18n="how.draft"></p>
    </div>
  </section>
  <svg class="divider" data-feature="videos" style="--from:#f3f1e8;--to:#17181a" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10 100 0v10Z" class="to"/><path d="M0 10 100 0v1.6L0 10Z" class="red"/></svg>
  <!-- VÍDEOS · grafite -->
  <section id="videos" class="section env-media" data-feature="videos">
    <div class="wrap">
      <p class="kicker" data-i18n="videos.kicker"></p>
      <h2 data-i18n="videos.title"></h2>
      <p class="sub" data-i18n="videos.sub"></p>
      <div class="chips" id="videoChips" role="group" aria-label="Categorias"></div>
      <div class="video-grid" id="videoGrid" data-stagger></div>
      <p class="prev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg><span data-i18n="videos.prev"></span></p>
    </div>
  </section>
  <svg class="divider" data-feature="stores" style="--from:#17181a;--to:#f3f1e8" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h100v10H0Z" class="to"/></svg>

  <!-- ONDE ENCONTRAR · funcional (só Moçambique) -->
  <section id="where" class="section env-func" data-feature="stores">
    <div class="wrap">
      <p class="kicker" data-i18n="where.kicker"></p>
      <h2 data-i18n="where.title"></h2>
      <p class="sub" data-i18n="where.sub"></p>
      <div class="finder">
        <div class="filters">
          <label for="fProv"><span data-i18n="where.prov"></span><select id="fProv"></select></label>
          <label for="fCity"><span data-i18n="where.city"></span><input id="fCity" type="search" autocomplete="off"></label>
          <div class="stores" id="storeList" aria-live="polite"></div>
          <p class="disc" data-i18n="where.disc"></p>
        </div>
        <div class="map" role="img" aria-label="Mapa"><div class="map-ph"><svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.5" fill="currentColor"/></svg><span data-i18n="where.map"></span></div></div>
      </div>
    </div>
  </section>
  <section id="whereNotice" class="section env-func" hidden>
    <div class="wrap narrow"><h2 data-i18n="where.nt"></h2><p class="sub" data-i18n="where.np"></p>
      <a class="btn red" href="#contact" data-i18n="where.cta"></a></div>
  </section>
  <svg class="divider" data-feature="partner" style="--from:#f3f1e8;--to:#ffdd00" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10 100 0v10Z" class="to"/><path d="M0 10 100 0v1.6L0 10Z" class="black"/></svg>

  <!-- SEJA NOSSO PARCEIRO · amarelo plano + preto -->
  <section id="partner" class="section env-partner" data-feature="partner">
    <div class="wrap two">
      <div>
        <p class="kicker" data-i18n="partner.kicker"></p>
        <h2 data-i18n="partner.title"></h2>
        <p class="big" data-i18n="partner.lead"></p>
        <ul class="ticks" data-stagger><li data-i18n="partner.b1"></li><li data-i18n="partner.b2"></li><li data-i18n="partner.b3"></li></ul>
        <figure class="slot r-3x2" data-slot="parceiros-reuniao" hidden></figure>
        <div class="thumbs"><img src="assets/mascote-3d-640.webp" alt="" width="624" height="960" loading="lazy" decoding="async"></div>
      </div>
      <form class="form" id="partnerForm" novalidate>
        <label for="pCompany"><span data-i18n="pf.company"></span><input id="pCompany" name="company" required></label>
        <label for="pName"><span data-i18n="pf.name"></span><input id="pName" name="name" required></label>
        <label for="pEmail"><span data-i18n="pf.email"></span><input id="pEmail" name="email" type="email" required autocomplete="email"></label>
        <label for="pPhone"><span data-i18n="pf.phone"></span><input id="pPhone" name="phone" type="tel" autocomplete="tel"></label>
        <label for="pType"><span data-i18n="pf.type"></span><select id="pType" name="type"><option data-i18n="pf.t1"></option><option data-i18n="pf.t2"></option><option data-i18n="pf.t3"></option></select></label>
        <label for="pCity"><span data-i18n="pf.city"></span><input id="pCity" name="city"></label>
        <button class="btn dark" type="submit" data-i18n="pf.send"></button>
        <p class="note" id="partnerNote" role="status"></p>
      </form>
      <div class="form form-alt" id="partnerAlt" hidden></div>
    </div>
  </section>
  <svg class="divider" style="--from:#ffdd00;--to:#0e0e0e" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 100 10H0Z" class="to"/><path d="M0 0 100 10V8.4L0 0Z" class="red"/></svg>

  <!-- FAIXA DE AÇÃO · frases do vídeo oficial -->
  <section class="band">
    <div class="wrap band-in">
      <p class="band-t"><span data-i18n="band.t1"></span> <em data-i18n="band.t2"></em></p>
      <a class="btn buy" href="#contact" data-i18n="band.cta"></a>
    </div>
  </section>
  <svg class="divider" style="--from:#0e0e0e;--to:#ffffff" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10 100 0v10Z" class="to"/><path d="M0 10 100 0v1.6L0 10Z" class="yellow"/></svg>

  <!-- CONTACTOS · claro simples -->
  <section id="contact" class="section env-contact">
    <div class="wrap two">
      <div>
        <p class="kicker" data-i18n="contact.kicker"></p>
        <h2 data-i18n="contact.title"></h2>
        <p class="sub" data-i18n="contact.sub"></p>
        <ul class="contact-list" id="contactList"></ul>
        <div class="social" id="socialList"></div>
        <a class="btn wa" data-feature="whatsapp" id="waBtn" target="_blank" rel="noopener" data-i18n="contact.wa"></a>
      </div>
      <form class="form light" id="contactForm" novalidate>
        <label for="cName"><span data-i18n="form.name"></span><input id="cName" name="name" required autocomplete="name"></label>
        <label for="cEmail"><span data-i18n="form.email"></span><input id="cEmail" name="email" type="email" required autocomplete="email"></label>
        <label for="cMsg"><span data-i18n="form.msg"></span><textarea id="cMsg" name="msg" rows="4" required></textarea></label>
        <button class="btn red" type="submit" data-i18n="form.send"></button>
        <p class="note" id="formNote" role="status"></p>
      </form>
      <div class="form light form-alt" id="contactAlt" hidden></div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="wrap foot">
    <img src="assets/logo-dark.png" alt="FASTER" width="90" height="40">
    <span>© <span id="year"></span> FASTER. <span data-i18n="footer.rights"></span></span>
    <span class="region-switch"><span data-i18n="footer.region"></span>:
      <button data-region="MZ">Moçambique</button> · <button data-region="ZA">South Africa</button></span>
  </div>
</footer>

<script src="js/config.js"></script>
<script src="js/motion.js"></script>
<script src="js/app.js"></script>
</body>
</html>
```

### `css/style.css` (489 linhas)

```css
/* =====================================================================
   FASTER · sistema visual v3
   Tipografia: Barlow Condensed (títulos em itálico 900; interface em 700 maiúsculas) + Barlow (texto)
   Cor: amarelo da marca como protagonista, preto para contraste, vermelho só em ação, azul só na mascote
   Movimento: ver docs/MOTION.md e js/motion.js (v9)
   ===================================================================== */
:root{
  /* cor */
  --yellow:#ffdd00; --yellow-hi:#fff4a3; --amber:#ffc400;
  --black:#0e0e0e; --studio:#0b0b0b; --graphite:#17181a; --graphite-2:#222426;
  --paper:#fffbea; --paper-2:#f3f1e8; --white:#fff;
  --red:#d9191f; --red-deep:#a80f14; --blue:#1f4fd8;
  --ink:var(--black); --muted:#5c5840;
  /* tipografia */
  --display:"Barlow Condensed","Arial Narrow",Impact,sans-serif;
  --body:"Barlow",system-ui,-apple-system,"Segoe UI",sans-serif;
  --fs-h2:clamp(2.5rem,5.4vw,4.25rem); --fs-h3:1.55rem; --fs-lead:1.3rem; --fs-body:1.0625rem; --fs-small:.875rem;
  --track-ui:.07em;
}
*{box-sizing:border-box}[hidden]{display:none!important}
html{scroll-behavior:smooth;scroll-padding-top:84px;color-scheme:light}
body{margin:0;font:400 var(--fs-body)/1.65 var(--body);background:var(--paper);color:var(--ink);overflow-x:hidden;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img{max-width:100%;height:auto}
a{color:inherit}
p{margin:0 0 1em;max-width:62ch}
:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.wrap{max-width:1180px;margin:0 auto;padding-inline:max(16px,env(safe-area-inset-left,0px)) max(16px,env(safe-area-inset-right,0px))}
.two{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:center}.two.top{align-items:start}
.two>*{min-width:0}
.section{position:relative;padding:88px 0}

/* Títulos e textos de interface */
h2{margin:0 0 .35em;font:italic 900 var(--fs-h2)/.92 var(--display);letter-spacing:.005em;text-transform:uppercase;text-wrap:balance}
h3{margin:0 0 .2em;font:italic 800 var(--fs-h3)/1 var(--display);letter-spacing:.01em;text-transform:uppercase}
.kicker{margin:0 0 .5em;font:700 .95rem/1 var(--display);letter-spacing:.18em;text-transform:uppercase;color:var(--red)}
.big{font-size:var(--fs-lead);font-weight:500;line-height:1.5}
.sub{margin:0 0 2rem;color:var(--muted)}
.draft{margin:18px 0 0;font-size:var(--fs-small);color:var(--muted);font-style:italic}.draft.light{color:#a9a9a9}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:13px 28px;border-radius:999px;font:700 1.15rem/1 var(--display);letter-spacing:var(--track-ui);text-transform:uppercase;text-decoration:none;border:0;cursor:pointer;transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn.buy{flex:none;white-space:nowrap;background:var(--yellow);color:var(--ink);padding:10px 16px;font-size:1rem}
.btn.red{background:var(--red);color:#fff;box-shadow:0 5px 0 var(--red-deep)}
.btn.dark{background:var(--black);color:var(--yellow)}
.btn.wa{background:#25d366;color:#052e16;margin-top:10px}

/* Sugestão de mercado */
.suggest{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;background:var(--yellow);color:var(--ink);padding:8px 16px;font-weight:600;font-size:.92rem}
.suggest button{border:2px solid var(--ink);border-radius:999px;background:none;font:700 .85rem var(--body);padding:3px 14px;cursor:pointer}
.suggest .s-yes{background:var(--ink);color:var(--yellow)}

/* Cabeçalho */
.site-header{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:var(--black);border-bottom:3px solid var(--yellow)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--black);z-index:30}
.bar{display:flex;align-items:center;gap:14px;height:72px}
.logo{flex:none}.logo img{display:block;height:50px;width:auto;max-width:none}
.nav{display:flex;gap:16px;margin-inline:auto}
.nav a{color:#fff;text-decoration:none;font:700 1rem/1 var(--display);letter-spacing:var(--track-ui);text-transform:uppercase;padding:8px 0;border-bottom:3px solid transparent;white-space:nowrap}
.nav a:hover,.nav a.on{border-color:var(--yellow);color:var(--yellow)}
.switch{flex:none;display:flex;border:2px solid #444;border-radius:999px;overflow:hidden}
.switch button{border:0;background:none;color:#fff;font:700 .95rem/1 var(--display);letter-spacing:.06em;padding:8px 11px;cursor:pointer}
.switch button.on{background:var(--yellow);color:var(--ink)}
.burger{display:none;background:none;border:0;padding:8px;cursor:pointer}
.burger span{display:block;width:24px;height:3px;background:#fff;margin:5px 0;border-radius:2px}

/* ---------- HOME ---------- */
.hero{position:relative;isolation:isolate;overflow:hidden;padding-top:48px;
  background:radial-gradient(75% 90% at 72% 58%,var(--yellow-hi) 0,var(--yellow) 40%,var(--amber) 100%)}
.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:8px;align-items:end;min-height:660px}
.hero-copy{align-self:center;padding-bottom:56px}
.region-tag{margin:0 0 20px}
.region-tag span{display:inline-block;background:var(--black);color:var(--yellow);padding:6px 14px;border-radius:999px;font:700 .92rem/1 var(--display);letter-spacing:.14em;text-transform:uppercase}
h1{margin:0 0 30px;font-family:var(--display);font-style:italic;font-weight:900;line-height:.88;text-transform:uppercase;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
h1 span{display:inline-block}
.h-a{background:var(--yellow);color:var(--ink);font-size:clamp(2.6rem,7.4vw,6.2rem);padding:2px 22px 2px 14px;transform:rotate(-4deg) skewX(-4deg);border:3px solid var(--ink);box-shadow:5px 5px 0 var(--ink)}
.h-b{background:var(--black);color:#fff;font-size:clamp(1.6rem,4.1vw,3.3rem);letter-spacing:.02em;padding:4px 20px;transform:rotate(-4deg) translateX(18px)}
.h-c{color:var(--red);font-size:clamp(3.8rem,10.8vw,9.2rem);transform:rotate(-4deg) translateX(8px);-webkit-text-stroke:5px #fff;paint-order:stroke fill;text-shadow:5px 6px 0 var(--ink);padding-right:12px}
.points{list-style:none;display:flex;flex-wrap:wrap;gap:12px 22px;margin:0 0 28px;padding:0}
.points li{display:flex;align-items:center;gap:10px;font-weight:600;line-height:1.2;max-width:200px}
.points svg{flex:none;width:44px;height:44px;padding:9px;border-radius:50%;background:rgba(255,255,255,.6);color:var(--ink)}


/* Separadores diagonais */
.divider{display:block;width:100%;height:clamp(24px,4.5vw,60px);background:var(--from);margin:0}
.divider .to{fill:var(--to)}.divider .red{fill:var(--red)}.divider .yellow{fill:var(--yellow)}.divider .black{fill:var(--black)}

/* ---------- CONHEÇA · claro ---------- */
.env-light{background:var(--paper);overflow:hidden}
.env-light:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(14,14,14,.03) 0 2px,transparent 2px 26px);pointer-events:none}
.env-light .wrap{position:relative}

/* ---------- GEL · estúdio ---------- */
.env-studio{background:radial-gradient(60% 75% at 28% 52%,#2b2410 0,var(--studio) 72%);color:#fff;overflow:hidden}
.product-stage{position:relative;display:grid;place-items:center;min-height:500px}
.halo{position:absolute;width:92%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,221,0,.34) 0,rgba(255,221,0,.09) 40%,transparent 66%)}
.ring{position:absolute;bottom:4%;width:78%;height:16%;border-radius:50%;border:2px solid rgba(255,221,0,.5);box-shadow:0 0 28px rgba(255,221,0,.3),inset 0 0 22px rgba(255,221,0,.18)}
.product{position:relative;width:150px;height:400px;border-radius:26px 26px 40px 40px;background:#1a1a1a;border:2px dashed rgba(255,221,0,.7);display:grid;place-items:center}
.product-ph{display:grid;gap:8px;text-align:center;padding:14px;color:var(--yellow);font-size:var(--fs-small)}.product-ph b{font:italic 900 1.6rem/1 var(--display)}.product-ph span{color:#bbb}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:28px}
.cards article{background:#1b1b1b;border:2px solid #333;border-radius:16px;padding:18px}
.cards h3{color:var(--yellow)}.cards p{margin:0;font-size:var(--fs-small);opacity:.8}

/* ---------- VÍDEOS · grafite ---------- */
.env-media{background:var(--graphite);color:#fff}
.env-media .sub{color:#b9bcc0}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
.chip{border:2px solid #4a4d50;border-radius:999px;background:none;color:#fff;font:700 1rem/1 var(--display);letter-spacing:var(--track-ui);text-transform:uppercase;padding:9px 18px;cursor:pointer;text-decoration:none}
.chip.on{background:var(--yellow);border-color:var(--yellow);color:var(--ink)}
.video-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:20px}
.video{background:var(--graphite-2);border-radius:16px;padding:12px 12px 18px;border:1px solid #2f3235}
.thumb{position:relative;aspect-ratio:16/9;border-radius:10px;display:grid;place-items:center;overflow:hidden;background:repeating-linear-gradient(115deg,#2a2d30 0 14px,#25282b 14px 28px)}
.thumb .play{width:54px;height:54px;border-radius:50%;background:var(--red);color:#fff;display:grid;place-items:center;font-size:1.2rem;box-shadow:0 4px 0 var(--red-deep)}
.thumb .soon{position:absolute;left:10px;bottom:8px;font:600 .8rem var(--body);font-style:normal;color:#bbb}
.video .cat{display:inline-block;margin:14px 0 4px;font:700 .9rem/1 var(--display);letter-spacing:.14em;text-transform:uppercase;color:var(--yellow)}
.video h3{font-size:1.35rem;margin:0}

/* ---------- ONDE ENCONTRAR · funcional ---------- */
.env-func{background:var(--paper-2)}
.finder{display:grid;grid-template-columns:380px 1fr;gap:28px;align-items:start}
.filters{display:grid;gap:12px;align-content:start}
.filters label{display:grid;gap:4px;font-weight:600;font-size:.92rem}
.filters select,.filters input{font:inherit;padding:11px 13px;border:2px solid var(--ink);border-radius:10px;background:#fff;color:var(--ink);width:100%}
.stores{display:grid;gap:10px}.store{background:#fff;border:2px solid var(--ink);border-radius:12px;padding:12px 14px}.store p{margin:0;color:var(--muted)}
.empty{background:#fff;border:2px dashed var(--ink);border-radius:12px;padding:16px;display:grid;gap:12px;justify-items:start}.empty p{margin:0}
.disc{margin:0;font-size:var(--fs-small);color:var(--muted)}
.map{min-height:440px;border:2px solid var(--ink);border-radius:16px;display:grid;place-items:center;color:#777;
  background:linear-gradient(#e7e5db 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,#e7e5db 1px,transparent 1px) 0 0/48px 48px,#fbfaf5}
.map-ph{display:grid;gap:8px;justify-items:center;font-weight:600}
.narrow{max-width:720px}

/* ---------- PARCEIRO ---------- */
.env-partner{background:var(--yellow);overflow:hidden}
.ticks{list-style:none;padding:0;margin:24px 0 0;display:grid;gap:12px}
.ticks li{padding-left:38px;position:relative;font-weight:600}
.ticks li:before{content:"✔";position:absolute;left:0;top:-1px;width:26px;height:26px;border-radius:50%;background:var(--black);color:var(--yellow);display:grid;place-items:center;font-size:.8rem}
.thumbs img{display:block;width:200px;height:auto;margin:22px 0 -88px}
.form{display:grid;gap:14px;background:var(--black);color:#fff;padding:30px;border-radius:20px;box-shadow:8px 8px 0 var(--red)}
.form.light{background:var(--yellow);color:var(--ink);box-shadow:8px 8px 0 var(--black)}
.form label{display:grid;gap:5px;font:700 1rem/1 var(--display);letter-spacing:var(--track-ui);text-transform:uppercase}
.form input,.form textarea,.form select{font:500 1rem/1.4 var(--body);letter-spacing:0;text-transform:none;padding:12px 14px;border-radius:10px;border:2px solid transparent;background:#fff;color:var(--ink);width:100%}
.form input:focus,.form textarea:focus,.form select:focus{outline:3px solid var(--blue);border-color:var(--ink)}
.env-partner .form .btn{background:var(--yellow);color:var(--ink)}
.note{margin:0;font-weight:700;color:var(--yellow)}.light .note{color:var(--ink)}.note.err{color:#ff9a9a}.light .note.err{color:var(--red-deep)}

/* ---------- CONTACTOS ---------- */
.env-contact{background:#fff}
.contact-list{list-style:none;padding:0;margin:0 0 16px}.contact-list li{margin:8px 0;font-weight:600;font-size:1.1rem}.contact-list a{color:var(--red)}
.social{display:flex;gap:8px;flex-wrap:wrap}.social .chip{color:var(--ink);border-color:var(--ink)}

.site-footer{background:var(--black);color:#ddd;padding:26px 0;font-size:.9rem;border-top:4px solid var(--yellow)}
.foot{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.foot img{height:40px;width:auto}
.region-switch button{border:0;background:none;color:#bbb;font:inherit;text-decoration:underline;cursor:pointer}
.region-switch button.on{color:var(--yellow);font-weight:700}

@media (max-width:1340px){
  .burger{display:block}
  .nav{display:none;position:absolute;top:72px;left:0;right:0;flex-direction:column;gap:0;background:var(--black);border-bottom:3px solid var(--yellow);margin:0}
  .nav.open{display:flex}.nav a{padding:16px max(16px,env(safe-area-inset-left,0px));border:0;font-size:1.2rem}
  .btn.buy span{display:none}.btn.buy{padding:11px}
  .bar{gap:10px}.logo{margin-right:auto}
}
@media (max-width:860px){
  .hero{padding-top:28px}
  .hero-grid,.two,.cards,.finder{grid-template-columns:1fr}
  .hero-grid{min-height:0}.hero-copy{padding-bottom:12px}
  .section{padding:60px 0}.two{gap:34px}
  .h-c{-webkit-text-stroke-width:4px}
  .map{min-height:280px}.product-stage{min-height:440px}.thumbs img{margin-bottom:-60px}
}
@media (max-width:430px){.switch button{padding:8px 9px}.logo img{height:42px}}
@media (prefers-reduced-motion:reduce){*,*:before{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

/* ===== v4: conteúdo do vídeo oficial ===== */
:root{--sky:#1e96f0;--sky-deep:#0b62c4}
.sub.light{color:#c9c9c9;margin-bottom:1rem}

/* Onde usar: ícones em círculos como no vídeo (cores na v11) */

/* GEL: produto real (imagem do vídeo, baixa resolução) */
.product-img{position:relative;display:block;width:min(66%,320px);height:auto;filter:drop-shadow(0 22px 24px rgba(0,0,0,.55))}
.photo-note-unused{position:absolute;bottom:0;left:0;right:0;margin:0 auto;text-align:center;font-size:.78rem;color:#8d8d8d;font-style:italic}
.tags{list-style:none;padding:0;margin:18px 0 22px;display:flex;flex-wrap:wrap;gap:10px 22px}
.tags li{display:flex;align-items:center;gap:8px;font:italic 800 1.35rem/1 var(--display);text-transform:uppercase;letter-spacing:.02em}
.tags li:before{content:"✔";display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--yellow);color:var(--ink);font:700 .8rem/1 var(--body);font-style:normal}
.days{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 16px;margin:6px 0 26px;padding:16px 20px;border-radius:16px;background:rgba(30,150,240,.14);border:2px solid rgba(30,150,240,.5)}
.days .num{font:italic 900 5.4rem/.8 var(--display);color:#fff;text-shadow:4px 4px 0 var(--sky)}
.days .lab{font:italic 900 2.4rem/1 var(--display);color:#fff;text-shadow:3px 3px 0 var(--sky)}
.days .dn{flex-basis:100%;font-size:.8rem;color:#a7c7e6;font-style:italic}
.advt{color:var(--yellow);margin:0 0 .5em;font-size:1.45rem}
.adv{list-style:none;padding:0;margin:0 0 18px;display:grid;gap:7px;font-size:1rem}
.adv li{padding-left:22px;position:relative}.adv li:before{content:"";position:absolute;left:2px;top:.62em;width:8px;height:8px;border-radius:50%;background:var(--yellow)}
.facts{margin:0 0 6px;font-weight:600;color:#fff;font-size:.95rem}

/* Faixa de ação */
.band{background:var(--black);color:#fff;padding:54px 0}
.band-in{display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap}
.band-t{margin:0;max-width:none;font:italic 900 clamp(1.9rem,4.4vw,3.4rem)/.98 var(--display);text-transform:uppercase}
.band-t em{font-style:italic;color:var(--yellow)}
.band .btn.buy{font-size:1.2rem;padding:15px 28px}

/* Vídeos reais */
.thumb.real{padding:0;border:0;cursor:pointer;background:#000 center/cover no-repeat;width:100%}
.thumb video,.thumb iframe{width:100%;height:100%;object-fit:contain;background:#000;border:0}
.badge-lang{position:absolute;right:8px;top:8px;background:var(--yellow);color:var(--ink);font:700 .85rem/1 var(--display);letter-spacing:.08em;text-transform:uppercase;padding:4px 8px;border-radius:6px}
.contact-soon{margin:0 0 16px;color:var(--muted);font-style:italic}

@media (max-width:860px){
  .days .num{font-size:4.4rem}.band-in{align-items:flex-start}
}
.env-studio .kicker{color:var(--yellow)}
.thumb.real{background-size:contain;background-color:#2aa0f5}
.thumb.vert{aspect-ratio:9/16;max-height:78vh}

/* ---- v5: ícones em carrossel automático, seringa no hero, imagem do gel ---- */
.product-img{width:min(46%,230px)}

/* ---- v6: espaços de imagem, cartões de ambiente com fotografia, como utilizar ---- */
.slot{margin:0;border-radius:12px;overflow:hidden;background:#e9e6d8;position:relative}
.slot img{display:block;width:100%;height:100%;object-fit:cover}
.slot[hidden]{display:none}
.r-21x9{aspect-ratio:21/9}.r-4x3{aspect-ratio:4/3}.r-3x2{aspect-ratio:3/2}.r-4x5{aspect-ratio:4/5}.r-16x9{aspect-ratio:16/9}
.slot.wide{margin:34px 0 0}
.slot.slot-empty{display:grid;place-items:center;border:2px dashed rgba(0,0,0,.35);background:repeating-linear-gradient(135deg,rgba(0,0,0,.04) 0 14px,transparent 14px 28px),#f1eed9}
.slot-label{font:600 .8rem/1.3 var(--body);color:#555;padding:10px;text-align:center}
.slots-2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:22px 0}
.env-partner .slot{margin:22px 0;box-shadow:8px 8px 0 var(--ink)}
.env-howto{background:var(--paper-2);color:var(--ink)}
.env-howto .kicker{color:var(--red)}
.steps{list-style:none;margin:34px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.steps li{position:relative;background:#fff;border-radius:14px;padding:20px 20px 24px;box-shadow:0 6px 0 rgba(0,0,0,.08)}
.steps .slot{margin:-20px -20px 16px;border-radius:14px 14px 0 0}
.steps .n{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--yellow);font:900 1.2rem var(--display);font-style:italic;margin-bottom:10px}
.steps h3{margin:0 0 6px;font:800 1.35rem/1.1 var(--display);text-transform:uppercase}
.steps p{margin:0}
@media (max-width:860px){.steps{grid-template-columns:1fr}}

/* ---- v7: faixa de vantagens, menu de 9 itens, chamada de prevenção ---- */
.nav{gap:13px}.nav a{font-size:.92rem}
.prev{display:flex;align-items:center;gap:14px;margin:34px 0 0;padding:18px 22px;border-radius:12px;background:var(--yellow);color:var(--ink);font:italic 900 clamp(1.3rem,2.4vw,1.8rem)/1.1 var(--display);text-transform:uppercase}
.prev svg{flex:none;width:38px;height:38px;fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:1500px) and (min-width:1341px){.buy span{display:none}.buy{padding-inline:14px}}
.site-header .wrap.bar{max-width:1400px}

/* ---- v8: áreas de toque (≥44 px), estados dos botões, validação por campo, alternativa por telefone ---- */
.btn{min-height:48px;transition:transform .15s,box-shadow .15s,opacity .15s}
.btn:active{transform:translateY(2px)}
.btn.red:hover{box-shadow:0 7px 0 var(--red-deep)}.btn.red:active{box-shadow:0 2px 0 var(--red-deep)}
.btn:focus-visible{outline:3px solid var(--blue);outline-offset:3px}
.btn:disabled{opacity:.55;cursor:not-allowed;transform:none;box-shadow:none}
.btn[aria-busy="true"]{cursor:progress}
.btn[aria-busy="true"]:after{content:"";flex:none;width:16px;height:16px;border-radius:50%;border:3px solid currentColor;border-right-color:transparent;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.btn.buy{min-height:44px;min-width:44px}
.logo{display:flex;align-items:center;min-height:44px}
.nav a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px}
.switch button{min-width:44px;min-height:44px}
.switch button:hover:not(.on){background:rgba(255,255,255,.12)}
.burger{min-width:44px;min-height:44px}
.chip{display:inline-flex;align-items:center;min-height:44px;transition:background .15s,border-color .15s}
.chip:hover:not(.on){border-color:var(--yellow)}
.suggest button{min-height:44px}
.contact-list a{display:inline-flex;align-items:center;min-height:44px}
.region-switch button{min-height:44px;padding:0 6px}
.filters select,.filters input{min-height:48px}

/* Mercado dentro do menu móvel (no telemóvel não cabe no cabeçalho) */
.nav-market{display:none}
@media (max-width:600px){
  .switch.market{display:none}
  .nav-market{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:14px max(16px,env(safe-area-inset-left,0px));border-top:1px solid #333;color:#bbb;font:700 .95rem/1 var(--display);letter-spacing:var(--track-ui);text-transform:uppercase}
  .nav-market span{flex-basis:100%}
  .nav-market button{min-height:44px;padding:0 16px;border:2px solid #444;border-radius:999px;background:none;color:#fff;font:inherit;cursor:pointer}
  .nav-market button.on{background:var(--yellow);border-color:var(--yellow);color:var(--ink)}
}

/* Validação */
.form [aria-invalid="true"]{border-color:var(--red);box-shadow:0 0 0 1px var(--red)}
.field-err{display:block;margin:-8px 0 0;font:600 .9rem/1.3 var(--body);color:#ff9a9a}
.light .field-err{color:var(--red-deep)}

/* Alternativa quando o mercado não tem WhatsApp nem email */
.form-alt{align-content:start;gap:12px}
.form-alt h3{margin:0;font-size:1.7rem}
.form-alt p{margin:0}
.call-list{display:grid;gap:10px;margin-top:6px}
.call-list .btn{justify-content:space-between;width:100%}
.call-list .btn b{font-weight:700;letter-spacing:.04em}
.env-partner .form-alt .btn{background:var(--yellow);color:var(--ink)}

/* =====================================================================
   v9 · hero cinematográfico, mascote em camadas, ambientes em amarelo, entradas ao rolar
   Movimento só com transform/opacity; loops pausam fora do ecrã; nada com "reduzir movimento".
   ===================================================================== */

/* ---------- HERO: fundo em camadas ---------- */
.hero{z-index:2;overflow:visible;overflow-x:clip;padding-top:40px}
.hero-bg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.hero-bg>div{position:absolute;inset:0}
.hero-bg .par{transform:translate3d(calc(var(--px,0) * -14px),calc(var(--py,0) * -8px),0)}
.rays{position:absolute;left:72%;top:60%;width:240vmax;height:240vmax;margin:-120vmax 0 0 -120vmax;opacity:.62;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.42) 0 2.6deg,transparent 2.6deg 9deg);
  -webkit-mask-image:radial-gradient(circle closest-side,#000 0,rgba(0,0,0,.6) 20%,transparent 44%);mask-image:radial-gradient(circle closest-side,#000 0,rgba(0,0,0,.6) 20%,transparent 44%)}
.hero-bg .glow{inset:auto;left:72%;top:56%;width:min(72vw,940px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;
  background:radial-gradient(circle,rgba(255,255,255,.9) 0,rgba(255,246,170,.6) 20%,rgba(255,221,0,0) 62%)}
.hero-bg .lines{opacity:.45;background:repeating-linear-gradient(100deg,transparent 0 64px,rgba(255,255,255,.5) 64px 67px,transparent 67px 168px);
  -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%,#000 55%,transparent 90%);mask-image:linear-gradient(90deg,transparent 0,#000 30%,#000 55%,transparent 90%)}
.hero-bg .dots{background-image:radial-gradient(rgba(14,14,14,.17) 1.3px,transparent 1.9px);background-size:11px 11px;
  -webkit-mask-image:radial-gradient(70% 70% at 0 100%,#000 0,transparent 60%);mask-image:radial-gradient(70% 70% at 0 100%,#000 0,transparent 60%)}
.hero-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0;min-height:680px}   /* colunas fixas: a troca de fonte não muda o tamanho da mascote (CLS) */
.hero-copy{position:relative;z-index:3}

/* ---------- HERO: título e ações ---------- */
.h-a{--t:rotate(-4deg) skewX(-4deg);transform:var(--t);box-shadow:6px 6px 0 var(--ink)}
.h-b{--t:rotate(-4deg) translateX(18px);transform:var(--t)}
.h-c{--t:rotate(-4deg) translateX(8px);transform:var(--t);font-size:clamp(4.2rem,11.4vw,10rem);text-shadow:6px 7px 0 var(--ink),11px 13px 0 rgba(0,0,0,.14)}
.hero-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px}
.btn.red.cta-hero{position:relative;overflow:hidden;padding:18px 32px;font-size:1.4rem;border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink)}
.btn.red.cta-hero:hover{transform:translate(-2px,-3px);box-shadow:9px 9px 0 var(--ink)}
.btn.red.cta-hero:active{transform:translate(3px,3px);box-shadow:2px 2px 0 var(--ink)}
.cta-hero svg{transition:transform .2s}.cta-hero:hover svg{transform:translateX(5px)}
.cta-hero:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);transition:left .55s ease}
.cta-hero:hover:after{left:130%}
.btn.ghost{background:transparent;color:var(--ink);border:3px solid var(--ink);padding:15px 24px}
.btn.ghost:hover{background:var(--ink);color:var(--yellow)}
.btn.dark:hover,.btn.buy:hover{box-shadow:0 8px 18px rgba(0,0,0,.25)}

/* ---------- HERO: mascote em camadas (uma só imagem, sem deformação) ---------- */
.hero-mascot{position:relative;z-index:2;justify-self:end;width:min(100%,540px,calc((100vh - 110px) / 1.47));margin-bottom:-34px}
@supports (height:100svh){.hero-mascot{width:min(100%,540px,calc((100svh - 110px) / 1.47))}}
.mascot-shadow{position:absolute;left:12%;right:6%;bottom:0;height:6.5%;border-radius:50%;background:radial-gradient(closest-side,rgba(50,25,0,.55),rgba(50,25,0,.22) 60%,transparent)}
.mascot-move{position:relative;transform:translate3d(calc(var(--px,0) * 12px),calc(var(--py,0) * 6px),0) rotate(calc(var(--px,0) * 1.5deg));transform-origin:50% 100%}
.mascot-rig{position:relative;transform-origin:50% 97%}
.mascot-img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 22px 22px rgba(90,50,0,.26))}
.mascot-layer{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none}
.mascot-layer.cape{clip-path:polygon(0 48.5%,6% 48%,36% 46%,37% 56%,30.5% 64%,30.5% 74.5%,16% 79%,0 76%);transform-origin:6% 48%}
.mascot-layer.hand{clip-path:polygon(31% 10%,49% 10%,49.5% 31%,41% 37%,31% 37%);transform-origin:31% 30%}
.mascot-shine{position:absolute;left:54%;top:31.5%;width:27.5%;height:9%;border-radius:50%;overflow:hidden;mix-blend-mode:overlay;pointer-events:none}
.mascot-shine:before{content:"";position:absolute;top:-20%;bottom:-20%;left:0;width:45%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.95) 50%,transparent);transform:translateX(-120%) skewX(-18deg)}
.product-par{position:absolute;left:-13%;bottom:6%;width:24%;z-index:3;transform:translate3d(calc(var(--px,0) * 22px),calc(var(--py,0) * 10px),0)}
.product-par:before{content:"";position:absolute;left:-40%;right:-40%;top:15%;bottom:15%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.75),rgba(255,255,255,0))}
.hero-product{position:relative;display:block;width:100%;height:auto;transform:rotate(-16deg);filter:drop-shadow(0 20px 16px rgba(60,30,0,.32))}

@media (prefers-reduced-motion:no-preference){
  .js h1 .h-a{animation:slam .5s cubic-bezier(.2,1.4,.4,1) both}
  .js h1 .h-b{animation:slam .5s .1s cubic-bezier(.2,1.4,.4,1) both}
  .js h1 .h-c{animation:slam .55s .2s cubic-bezier(.2,1.4,.4,1) both}
  .js .hero-mascot:not(.enter):not(.rest) .mascot-enter,.js .hero-mascot:not(.enter):not(.rest) .hero-product,.js .hero-mascot:not(.enter):not(.rest) .mascot-shadow{opacity:0}
  .hero-mascot.enter .mascot-enter{animation:hero-in 1.15s cubic-bezier(.16,1,.3,1) both}
  .hero-mascot.enter .mascot-shadow{animation:shadow-in 1.15s cubic-bezier(.16,1,.3,1) both,shadow-breathe 4.8s 1.15s ease-in-out infinite}
  .hero-mascot.rest .mascot-shadow{animation:shadow-breathe 4.8s ease-in-out infinite}
  .hero-mascot.enter .hero-product{animation:product-in .9s .55s cubic-bezier(.2,1.3,.4,1) both}
  .mascot-rig{animation:breathe 4.8s ease-in-out infinite}
  .mascot-layer.cape{animation:cape 5.6s ease-in-out infinite}
  .mascot-layer.hand{animation:thumb 7s 2.6s ease-in-out infinite}
  .mascot-shine:before{animation:shine 6.5s 1.8s ease-in-out infinite}
  .product-float{animation:float 6s ease-in-out infinite}
  .rays{animation:spin 150s linear infinite}
  .is-off,.is-off *,.is-off :before,.is-off :after{animation-play-state:paused!important}
}
@media (prefers-reduced-motion:reduce){.mascot-layer,.mascot-shine{display:none}}
@keyframes slam{from{opacity:0;transform:var(--t) scale(1.6)}to{opacity:1;transform:var(--t)}}
@keyframes hero-in{from{opacity:0;transform:translate3d(38%,3%,0) scale(.9) rotate(4deg)}55%{opacity:1}to{opacity:1;transform:none}}
@keyframes shadow-in{from{opacity:0;transform:scaleX(.35)}to{opacity:1;transform:none}}
@keyframes shadow-breathe{0%,100%{transform:none}50%{transform:scaleX(.95);opacity:.85}}
@keyframes product-in{from{opacity:0;transform:translateY(50px) rotate(-48deg) scale(.6)}to{opacity:1;transform:rotate(-16deg)}}
@keyframes breathe{0%,100%{transform:none}50%{transform:translateY(-3px) scale(1.012)}}
@keyframes cape{0%,100%{transform:none}30%{transform:rotate(.9deg)}55%{transform:rotate(.3deg)}78%{transform:rotate(1.2deg)}}
@keyframes thumb{0%,80%,100%{transform:none}85%{transform:rotate(-3.5deg)}90%{transform:rotate(1.2deg)}95%{transform:rotate(-1deg)}}
@keyframes shine{0%,55%{transform:translateX(-120%) skewX(-18deg)}80%,100%{transform:translateX(340%) skewX(-18deg)}}
@keyframes float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-12px) rotate(3deg)}}
@keyframes pulse{0%,100%{opacity:.75;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}

@media (max-width:860px){
  .hero{padding-top:28px}
  .hero-grid{grid-template-columns:1fr}
  .hero-mascot{justify-self:center;width:min(84%,400px);margin-bottom:-22px}
  .product-par{left:-8%;bottom:5%;width:23%}
  .rays,.hero-bg .glow{left:50%;top:72%}
  .hero-bg .glow{width:120vw}
}
@media (max-width:430px){.hero-ctas .btn{flex:1 1 100%}.btn.red.cta-hero{font-size:1.25rem}}
@media (max-width:860px){.h-c{text-shadow:4px 5px 0 var(--ink)}}

/* ---------- GEL: destaque do produto ---------- */
.burst{position:absolute;width:86%;max-width:520px;fill:rgba(255,221,0,.09);stroke:rgba(255,221,0,.35);stroke-width:.8}
.product-img{transition:opacity .7s ease,transform 1s cubic-bezier(.2,1.2,.3,1)}
@media (prefers-reduced-motion:no-preference){
  .burst{animation:spin 100s linear infinite}
  .halo{animation:pulse 4.5s ease-in-out infinite}
  .rv-on .product-stage:not(.in) .product-img{opacity:0;transform:translateY(60px) rotate(-18deg) scale(.85)}
  .product-stage.in .product-img{animation:float 6s 1.1s ease-in-out infinite}
}

/* ---------- Toques de banda desenhada ---------- */
.kicker:before{content:"";display:inline-block;width:.75em;height:.95em;margin:0 .45em -.08em 0;background:currentColor;clip-path:polygon(60% 0,10% 58%,45% 58%,32% 100%,90% 38%,55% 38%)}

/* ---------- Entradas ao rolar (só com JS e sem "reduzir movimento") ---------- */
[data-stagger]>*{--i:0}
[data-stagger]>:nth-child(2){--i:1}[data-stagger]>:nth-child(3){--i:2}[data-stagger]>:nth-child(4){--i:3}[data-stagger]>:nth-child(5){--i:4}[data-stagger]>:nth-child(6){--i:5}
[data-stagger]>:nth-child(7){--i:6}[data-stagger]>:nth-child(8){--i:7}[data-stagger]>:nth-child(9){--i:8}[data-stagger]>:nth-child(10){--i:9}[data-stagger]>:nth-child(n+11){--i:10}
@media (prefers-reduced-motion:no-preference){
  .rv-on .rv:not(.in){opacity:0;transform:translateY(24px)}
  .rv-on .rv{transition:opacity .6s ease,transform .7s cubic-bezier(.2,.9,.3,1)}
  .rv-on [data-stagger]:not(.in)>*{opacity:0;transform:translateY(26px) scale(.96)}
  .rv-on [data-stagger]>*{transition:opacity .5s ease calc(var(--i) * 70ms),transform .6s cubic-bezier(.2,.9,.3,1.15) calc(var(--i) * 70ms)}
}

/* ---- v10: Ambientes só com o carrossel (título mantido para leitores de ecrã) ---- */
.sr-only{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}

/* =====================================================================
   v13 · DESIGN TOKENS semânticos (contraste validado em docs/TOKENS.md)
   O amarelo da marca (#FFDD00) fica para identidade e CTA; nas superfícies usa-se
   neutro quente, e o amarelo entra só como acento (mostarda) ou tinta suave.
   ===================================================================== */
:root{
  --c-ink:#121316; --c-ink-2:#1b1d21;
  --c-surface:#faf8f3; --c-surface-raised:#fff; --c-surface-sunk:#f1ede3;
  --c-border:#e5e0d4; --c-border-strong:#8c8270;
  --c-text:#121316; --c-text-muted:#5b5850;
  --c-brand:#ffdd00; --c-accent:#e8b400; --c-accent-strong:#b58a00; --c-accent-soft:#fff3c4; --c-accent-ink:#7a5c00;
  --c-action:#d9191f; --c-focus:#121316;
  --radius-s:10px; --radius-m:14px;
  --shadow-1:0 1px 2px rgba(18,19,22,.06),0 4px 12px rgba(18,19,22,.06);
  --shadow-2:0 2px 4px rgba(18,19,22,.06),0 10px 24px rgba(18,19,22,.10);
  --studio:#121316;                                   /* bloco GEL: carvão em vez de preto absoluto */
}

/* ---------- Barra de benefícios ---------- */
.trust{position:relative;z-index:1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:var(--c-surface-raised);border-bottom:1px solid var(--c-border)}
.trust-i{display:flex;align-items:center;justify-content:center;gap:12px;min-height:72px;padding:14px 16px;border-right:1px solid var(--c-border);
  font:700 .98rem/1.15 var(--display);letter-spacing:.05em;text-transform:uppercase;color:var(--c-text)}
.trust-i:last-child{border-right:0}
.trust-i svg{flex:none;width:40px;height:40px;padding:9px;border-radius:50%;background:var(--c-accent-soft);fill:none;stroke:var(--c-text);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:860px){
  .trust{grid-template-columns:repeat(2,minmax(0,1fr))}
  .trust-i{justify-content:flex-start;min-height:64px;padding:12px 14px;font-size:.88rem}
  .trust-i:nth-child(odd){border-right:1px solid var(--c-border)}.trust-i:nth-child(even){border-right:0}
  .trust-i:nth-child(-n+2){border-bottom:1px solid var(--c-border)}
  .trust-i svg{width:34px;height:34px;padding:7px}
}

/* ---------- Faixa de ambientes (scroller nativo, scroll-snap, esbatimento só onde há mais itens) ---------- */
.cats-band{position:relative;background:var(--c-surface);padding:20px 0 18px}
.cats-scroll{max-width:1180px;margin:0 auto;padding:6px 16px 10px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scroll-padding-inline:16px;scrollbar-width:none}
.cats-scroll::-webkit-scrollbar{display:none}
.cats-scroll:focus-visible{outline:2px solid var(--c-focus);outline-offset:-2px;border-radius:var(--radius-m)}
.cats-scroll.fade-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 48px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 48px),transparent)}
.cats-scroll.fade-l{-webkit-mask-image:linear-gradient(90deg,transparent,#000 48px);mask-image:linear-gradient(90deg,transparent,#000 48px)}
.cats-scroll.fade-l.fade-r{-webkit-mask-image:linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent);mask-image:linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent)}
.cats{display:flex;gap:12px;margin:0;padding:0;list-style:none}
.cat{flex:0 0 132px;scroll-snap-align:start;display:grid;justify-items:center;align-content:start;gap:10px;padding:16px 10px 14px;
  background:var(--c-surface-raised);border:1px solid var(--c-border);border-radius:var(--radius-m);box-shadow:var(--shadow-1);
  text-align:center;transition:border-color .2s,box-shadow .2s,transform .2s}
.cat-ico{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--c-accent-soft);transition:background-color .2s}
.cat-ico img{display:block;width:32px;height:32px}
.cat-label{font:700 .92rem/1.1 var(--display);letter-spacing:.05em;text-transform:uppercase;color:var(--c-text)}
@media (hover:hover) and (pointer:fine){
  .cat:hover{border-color:var(--c-accent-strong);box-shadow:var(--shadow-2);transform:translateY(-2px)}
  .cat:hover .cat-ico{background:var(--c-accent)}
}
@media (min-width:1024px){.cats-scroll{overflow:visible;padding-block:6px 4px}.cat{flex:1 1 0}}
@media (prefers-reduced-motion:reduce){.cat{transition:none}.cat:hover{transform:none}}
/* com fotografia (FASTER_IMAGES amb-*) */
.cat .ph{display:none}
.cat.has-photo{flex-basis:168px;padding-top:10px}
.cat.has-photo .ph{display:block;width:100%;aspect-ratio:4/5;border-radius:var(--radius-s);overflow:hidden;background:var(--c-surface-sunk)}
.cat.has-photo .ph img{display:block;width:100%;height:100%;object-fit:cover}
.cat.has-photo .cat-ico{width:44px;height:44px;margin-top:-32px;border:3px solid var(--c-surface-raised)}
.cat.has-photo .cat-ico img{width:24px;height:24px}
.cat .ph.slot-empty{display:grid;place-items:center;border:1px dashed var(--c-border-strong)}

/* ---------- Transição limpa para o bloco escuro ---------- */
.divider-clean{height:clamp(18px,3vw,40px)}

/* ---------- Variante B (A/B): superfície neutra, amarelo só pontual · ativar com ?ab=b ou #ab-b ---------- */
[data-ab=b] .trust{background:var(--c-surface)}
[data-ab=b] .trust-i svg{background:none;padding:6px;stroke:var(--c-text)}
[data-ab=b] .cats-band{padding:14px 0 12px}
[data-ab=b] .cats{gap:8px}
[data-ab=b] .cat{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:8px 16px 8px 10px;border-radius:999px;box-shadow:none;min-height:48px}
[data-ab=b] .cat-ico{width:32px;height:32px;background:var(--c-surface-sunk)}
[data-ab=b] .cat-ico img{width:20px;height:20px}
[data-ab=b] .cat-label{font-size:.88rem}
@media (hover:hover) and (pointer:fine){
  [data-ab=b] .cat:hover{transform:none;box-shadow:none;background:var(--c-accent-soft)}
  [data-ab=b] .cat:hover .cat-ico{background:var(--c-accent)}
}
@media (min-width:1024px){[data-ab=b] .cats{justify-content:center}[data-ab=b] .cat{flex:0 0 auto}}
```

### `js/config.js` (148 linhas)

```js
/* ==========================================================
   FASTER – CONFIGURAÇÃO POR MERCADO (protótipo)
   Mercado e idioma são independentes. Canais sem valor não aparecem.
   features: videos, whatsapp, stores, partner
   ========================================================== */
window.FASTER_REGIONS = {
  MZ: {
    name: { pt: "Moçambique", en: "Mozambique" },
    defaultLang: "pt", langs: ["pt", "en"],
    features: ["videos", "stores", "partner"],
    // Dados do vídeo oficial. WhatsApp e email ainda por confirmar (campos vazios não aparecem).
    email: "",
    phones: ["+258 82 450 8350", "+258 84 450 8350"],
    whatsapp: "",                       // ex.: "258844508350" (ativa o botão de WhatsApp)
    address: { pt: "Rua Kamba Simango, Nº 370-R/C", en: "Rua Kamba Simango, No. 370-R/C" },
    socials: [],                        // ex.: { type: "facebook", url: "https://..." }
    provinces: ["Cabo Delgado","Gaza","Inhambane","Manica","Maputo (Cidade)","Maputo (Província)","Nampula","Niassa","Sofala","Tete","Zambézia"],
    stores: []                          // { name, province, city, address, phone, verified: true }
  },
  ZA: {
    name: { pt: "África do Sul", en: "South Africa" },
    defaultLang: "en", langs: ["en", "pt"],
    features: ["videos", "partner"],
    email: "", phones: [], whatsapp: "", address: { pt: "", en: "" },
    socials: [], provinces: [], stores: []
  }
};
window.FASTER_DEFAULT_MARKET = "MZ";
// Endpoint próprio (função de borda) que devolve só { country: "MZ" }. Ainda não existe: o site funciona sem ele.
window.FASTER_GEO_URL = "/geo";

// Vídeos. O primeiro é o vídeo oficial (em português). Os restantes são marcadores.
window.FASTER_VIDEOS = [
  { cat: "promo", lang: "pt", file: "assets/video/faster-promo.mp4", poster: "assets/video/faster-promo-poster.webp",
    title: { pt: "FASTER: Elas correm, mas não escapam", en: "FASTER: They run, but they can't escape" } },
  { cat: "use", slot: "video-aplicar", title: { pt: "Como aplicar o GEL FASTER", en: "How to apply GEL FASTER" } },
  { cat: "prevent", slot: "video-prevenir", title: { pt: "Como prevenir baratas", en: "How to prevent cockroaches" } },
  { cat: "faq", slot: "video-perguntas", title: { pt: "Perguntas frequentes", en: "Frequently asked questions" } }
];

/* Imagens do site. Para ativar uma imagem: guardar o ficheiro em "file" e escrever o mesmo caminho em "src".
   Enquanto "src" estiver vazio o espaço fica oculto e o layout não parte. Pré-visualizar espaços: abrir o site com ?slots=1 */
window.FASTER_IMAGES = {
  "amb-casa": { src: "", file: "assets/img/ambientes/casa.webp", alt: { pt: "Cozinha de uma casa limpa", en: "Clean home kitchen" }, spec: "800x1000 (4:5) · cozinha doméstica" },
  "amb-escritorio": { src: "", file: "assets/img/ambientes/escritorio.webp", alt: { pt: "Escritório moderno", en: "Modern office" }, spec: "800x1000 (4:5) · escritório/open space" },
  "amb-mercearia": { src: "", file: "assets/img/ambientes/mercearia.webp", alt: { pt: "Interior de uma mercearia", en: "Grocery store interior" }, spec: "800x1000 (4:5) · mercearia/loja de bairro" },
  "amb-restaurante": { src: "", file: "assets/img/ambientes/restaurante.webp", alt: { pt: "Cozinha de restaurante", en: "Restaurant kitchen" }, spec: "800x1000 (4:5) · cozinha profissional" },
  "amb-escola": { src: "", file: "assets/img/ambientes/escola.webp", alt: { pt: "Sala de aula", en: "Classroom" }, spec: "800x1000 (4:5) · sala de aula" },
  "amb-hospital": { src: "", file: "assets/img/ambientes/hospital.webp", alt: { pt: "Corredor de hospital", en: "Hospital corridor" }, spec: "800x1000 (4:5) · corredor/enfermaria" },
  "gel-aplicacao-1": { src: "", file: "assets/img/produto/aplicacao-fresta.webp", alt: { pt: "Aplicação do gel numa fresta", en: "Gel applied in a crack" }, spec: "1200x900 (4:3) · macro da aplicação" },
  "gel-aplicacao-2": { src: "", file: "assets/img/produto/aplicacao-canto.webp", alt: { pt: "Aplicação do gel num canto", en: "Gel applied in a corner" }, spec: "1200x900 (4:3) · canto de armário/bancada" },
  "uso-1": { src: "", file: "assets/img/uso/passo-1-rotulo.webp", alt: { pt: "Leitura do rótulo do produto", en: "Reading the product label" }, spec: "1200x900 (4:3) · mãos a ler o rótulo" },
  "uso-2": { src: "", file: "assets/img/uso/passo-2-aplicar.webp", alt: { pt: "Aplicação do gel em pequenos pontos", en: "Applying the gel in small spots" }, spec: "1200x900 (4:3) · aplicação em canto/fresta" },
  "uso-3": { src: "", file: "assets/img/uso/passo-3-guardar.webp", alt: { pt: "Produto guardado em local seguro", en: "Product stored safely" }, spec: "1200x900 (4:3) · local seguro, fora do alcance de crianças" },
  "parceiros-reuniao": { src: "", file: "assets/img/parceiros/reuniao.webp", alt: { pt: "Reunião de negócios", en: "Business meeting" }, spec: "1200x800 (3:2) · reunião/comerciantes" },
  "video-aplicar": { src: "", file: "assets/img/videos/capa-como-aplicar.webp", alt: { pt: "", en: "" }, spec: "1280x720 (16:9) · capa do vídeo Como aplicar" },
  "video-prevenir": { src: "", file: "assets/img/videos/capa-prevenir.webp", alt: { pt: "", en: "" }, spec: "1280x720 (16:9) · capa do vídeo Como prevenir" },
  "video-perguntas": { src: "", file: "assets/img/videos/capa-perguntas.webp", alt: { pt: "", en: "" }, spec: "1280x720 (16:9) · capa do vídeo Perguntas frequentes" }
};

window.FASTER_I18N = {
  pt: {
    "order.subMail":"Preencha os dados e a mensagem do pedido abre no seu email, pronta a enviar.","order.subCall":"Ligue-nos e registamos o pedido consigo por telefone.",
    "alt.orderT":"Encomende por telefone","alt.orderP":"Ligue para um dos números abaixo. Confirmamos consigo a quantidade e o local de entrega.",
    "alt.partnerT":"Fale connosco sobre parcerias","alt.partnerP":"O formulário de candidatura ainda não está ativo. Ligue-nos para falar sobre vender a FASTER na sua região.",
    "alt.contactT":"Formulário em preparação","alt.contactP":"Ainda não é possível enviar mensagens por aqui. Use os contactos indicados.",
    "alt.noneT":"Ainda não disponível","alt.noneP":"Os canais de contacto para {m} estão em preparação.","alt.call":"Ligar",
    "err.req":"Campo obrigatório.","err.email":"Email inválido. Exemplo: nome@empresa.co.mz","err.phone":"Número inválido. Exemplo: +258 84 000 0000","err.qty":"Indique um número inteiro, a partir de 1.",
    "form.fix":"Corrija os campos assinalados.","form.opening":"A abrir…","form.okWa":"O WhatsApp abriu com a mensagem pronta. Carregue em Enviar para concluir.","form.okMail":"A sua aplicação de email abriu com a mensagem pronta. Carregue em Enviar para concluir.",
    "order.kicker":"Pedido rápido","order.title":"Faça o seu pedido","order.sub":"Preencha os dados e a mensagem do pedido segue por WhatsApp para confirmarmos consigo.","order.note":"Sem pagamento online nesta fase. O pedido é confirmado diretamente com a equipa.","order.phone":"Telefone","order.qty":"Quantidade","order.place":"Local de entrega","order.send":"Enviar pedido","order.msg":"Pedido FASTER",
    "how.kicker":"Como utilizar","how.title":"Aplicação simples, passo a passo","how.sub":"Resumo para uma utilização responsável.","how.s1":"Leia o rótulo","how.s1p":"Confira as instruções e precauções indicadas na embalagem antes de aplicar.","how.s2":"Aplique nos locais indicados","how.s2p":"Use pequenas quantidades, como indicado no rótulo.","how.s3":"Guarde em segurança","how.s3p":"Mantenha fora do alcance das crianças.","how.draft":"Texto provisório, a aprovar com as instruções oficiais do produto.",
    "trust.easy":"Fácil de aplicar","trust.places":"Para todos os ambientes","trust.attract":"Altamente atrativo para baratas","trust.brand":"Marca moçambicana","videos.prev":"Prevenção é a melhor solução!","nav.uses":"Ambientes","nav.howto":"Como utilizar",
    "nav.home":"Início","nav.gel":"GEL FASTER","nav.videos":"Conteúdos","nav.where":"Onde encontrar","nav.partner":"Parcerias","nav.contact":"Contactos","nav.buy":"Comprar Agora",
    "hero.l1":"Baratas?","hero.l2":"Deixa isso com a",
    "hero.p1":"Protegemos os seus espaços","hero.p2":"Eliminamos baratas","hero.p3":"Mais proteção, mais tranquilidade","hero.cta":"Conheça o produto",
    
    
    
    "uses.title":"Ambientes sob ameaça",
    "u.home":"Casas","u.office":"Escritórios","u.shop":"Mercearias","u.rest":"Restaurantes","u.school":"Escolas","u.hosp":"Hospitais",
    "gel.sub":"Gel para matar baratas · Seringa de 10 gramas",
    "gel.lead":"Rápida, silenciosa, poderosa, limpa e simples de usar.",
    "t.fast":"Rápida","t.quiet":"Silenciosa","t.strong":"Poderoso","t.clean":"Limpo","t.easy":"Simples de usar",
    "gel.days":"DIAS","gel.daysnote":"Prazo apresentado no vídeo oficial. Texto a validar.",
    "gel.advt":"Vantagens (conforme a embalagem)",
    "adv.1":"Prático e confiável no controlo de pragas de baratas","adv.2":"Fácil de manusear e aplicar","adv.3":"Uso no interior ou exterior da infraestrutura","adv.4":"Altamente atrativo para baratas","adv.5":"Matriz de isco de alto desempenho","adv.6":"Não precisa de altas despesas com fumigação","adv.7":"Não é necessário remover utensílios de cozinha nem paralisar qualquer atividade",
    "gel.facts":"Substância ativa: Fipronil 10 g/kg · Ação rápida · Mantenha fora do alcance das crianças",
    "gel.draft":"Informação retirada da embalagem e do vídeo oficial. A confirmar com a documentação do produto.",
    "videos.kicker":"Aprenda","videos.title":"Conteúdos educativos","videos.sub":"Veja o vídeo oficial e aprenda a usar o produto.","videos.soon":"Vídeo em breve","videos.pt":"Em português",
    "cat.all":"Todos","cat.use":"Como usar","cat.product":"O produto","cat.prevent":"Prevenção","cat.faq":"Perguntas","cat.promo":"Promocionais",
    "where.kicker":"Compre","where.title":"Onde encontrar","where.sub":"Pesquise por província ou cidade.",
    "where.prov":"Província","where.city":"Cidade","where.all":"Todas as províncias","where.map":"Mapa em breve",
    "where.empty":"Ainda não há pontos de venda listados. Contacte-nos para saber onde comprar.","where.cta":"Falar connosco",
    "where.disc":"Confirme a disponibilidade diretamente com o estabelecimento.",
    "where.nt":"Ainda não disponível na África do Sul","where.np":"Estamos a preparar esta funcionalidade. Entretanto, fale connosco.",
    "partner.kicker":"Parcerias","partner.title":"Seja nosso parceiro","partner.lead":"Comerciantes, distribuidores e empresas: venda a FASTER na sua região.",
    "partner.b1":"Marca com identidade forte","partner.b2":"Apoio comercial e material de divulgação","partner.b3":"Vídeos educativos para formar a sua equipa",
    "pf.company":"Empresa","pf.name":"Pessoa de contacto","pf.email":"Email","pf.phone":"Telefone","pf.type":"Tipo de parceria","pf.t1":"Distribuidor","pf.t2":"Retalhista","pf.t3":"Revendedor","pf.city":"Cidade / Província","pf.send":"Enviar candidatura",
    "band.t1":"Não percas tempo.","band.t2":"Livra-te de vez das visitas indesejadas.","band.cta":"Falar connosco",
    "contact.kicker":"Contactos","contact.title":"Fale connosco","contact.sub":"Respondemos o mais depressa possível.","contact.wa":"Falar no WhatsApp","contact.soon":"Contactos deste mercado em preparação.",
    "form.name":"Nome","form.email":"Email","form.msg":"Mensagem","form.send":"Enviar mensagem",
    "footer.rights":"Todos os direitos reservados.","footer.region":"Mercado","badge":"Mercado",
    "sug.to":"Parece que está em {c}. Ver o site para {c}?","sug.yes":"Sim","sug.no":"Manter"
  },
  en: {
    "order.subMail":"Fill in your details and the order message opens in your email app, ready to send.","order.subCall":"Call us and we'll take your order over the phone.",
    "alt.orderT":"Order by phone","alt.orderP":"Call one of the numbers below. We'll confirm the quantity and delivery location with you.",
    "alt.partnerT":"Talk to us about partnerships","alt.partnerP":"The application form is not active yet. Call us to talk about selling FASTER in your region.",
    "alt.contactT":"Form coming soon","alt.contactP":"Messages can't be sent from here yet. Please use the contact details shown.",
    "alt.noneT":"Not available yet","alt.noneP":"Contact channels for {m} are being prepared.","alt.call":"Call",
    "err.req":"This field is required.","err.email":"Invalid email. Example: name@company.com","err.phone":"Invalid number. Example: +27 82 000 0000","err.qty":"Enter a whole number, 1 or more.",
    "form.fix":"Please correct the highlighted fields.","form.opening":"Opening…","form.okWa":"WhatsApp has opened with your message ready. Tap Send to finish.","form.okMail":"Your email app has opened with your message ready. Press Send to finish.",
    "order.kicker":"Quick order","order.title":"Place your order","order.sub":"Fill in your details and the order message is sent over WhatsApp so we can confirm with you.","order.note":"No online payment at this stage. Orders are confirmed directly with the team.","order.phone":"Phone","order.qty":"Quantity","order.place":"Delivery location","order.send":"Send order","order.msg":"FASTER order",
    "how.kicker":"How to use","how.title":"Simple application, step by step","how.sub":"A summary for responsible use.","how.s1":"Read the label","how.s1p":"Check the instructions and precautions on the pack before applying.","how.s2":"Apply where indicated","how.s2p":"Use small amounts, as shown on the label.","how.s3":"Store safely","how.s3p":"Keep out of the reach of children.","how.draft":"Provisional text, to be approved against the official product instructions.",
    "trust.easy":"Easy to apply","trust.places":"For every space","trust.attract":"Highly attractive to cockroaches","trust.brand":"Mozambican brand","videos.prev":"Prevention is the best solution!","nav.uses":"Spaces","nav.howto":"How to use",
    "nav.home":"Home","nav.gel":"GEL FASTER","nav.videos":"Content","nav.where":"Where to Buy","nav.partner":"Partners","nav.contact":"Contact","nav.buy":"Buy Now",
    "hero.l1":"Cockroaches?","hero.l2":"Leave it to",
    "hero.p1":"We protect your spaces","hero.p2":"We eliminate cockroaches","hero.p3":"More protection, more peace of mind","hero.cta":"Discover the product",
    
    
    
    "uses.title":"Spaces under threat",
    "u.home":"Homes","u.office":"Offices","u.shop":"Grocery shops","u.rest":"Restaurants","u.school":"Schools","u.hosp":"Hospitals",
    "gel.sub":"Cockroach killer gel · 10 gram syringe",
    "gel.lead":"Fast, quiet, powerful, clean and easy to use.",
    "t.fast":"Fast","t.quiet":"Quiet","t.strong":"Powerful","t.clean":"Clean","t.easy":"Easy to use",
    "gel.days":"DAYS","gel.daysnote":"Timeframe shown in the official video. Wording to be validated.",
    "gel.advt":"Advantages (as printed on the pack)",
    "adv.1":"Reliable cockroach control","adv.2":"Easy to handle and apply","adv.3":"Indoor and outdoor use","adv.4":"Highly attractive to cockroaches","adv.5":"High-performing bait matrix","adv.6":"No more high fumigation bills","adv.7":"No need to remove kitchen utensils or stop any activity",
    "gel.facts":"Active substance: Fipronil 10 g/kg · Fast action · Keep out of reach of children",
    "gel.draft":"Information taken from the pack and the official video. To be confirmed against the product documentation.",
    "videos.kicker":"Learn","videos.title":"Educational content","videos.sub":"Watch the official video and learn how to use the product.","videos.soon":"Video coming soon","videos.pt":"In Portuguese",
    "cat.all":"All","cat.use":"How to use","cat.product":"The product","cat.prevent":"Prevention","cat.faq":"FAQ","cat.promo":"Promotional",
    "where.kicker":"Buy","where.title":"Where to buy","where.sub":"Search by province or city.",
    "where.prov":"Province","where.city":"City","where.all":"All provinces","where.map":"Map coming soon",
    "where.empty":"No stockists listed yet. Get in touch to find out where to buy.","where.cta":"Contact us",
    "where.disc":"Please confirm availability directly with the store.",
    "where.nt":"Not yet available in South Africa","where.np":"We are preparing this feature. In the meantime, get in touch.",
    "partner.kicker":"Partnerships","partner.title":"Become a partner","partner.lead":"Retailers, distributors and businesses: sell FASTER in your region.",
    "partner.b1":"A brand with a strong identity","partner.b2":"Sales support and promotional material","partner.b3":"Educational videos to train your team",
    "pf.company":"Company","pf.name":"Contact person","pf.email":"Email","pf.phone":"Phone","pf.type":"Partnership type","pf.t1":"Distributor","pf.t2":"Retailer","pf.t3":"Reseller","pf.city":"City / Province","pf.send":"Send application",
    "band.t1":"Don't waste time.","band.t2":"Get rid of unwanted visitors for good.","band.cta":"Contact us",
    "contact.kicker":"Contact","contact.title":"Get in touch","contact.sub":"We reply as soon as we can.","contact.wa":"Chat on WhatsApp","contact.soon":"Contact details for this market are being prepared.",
    "form.name":"Name","form.email":"Email","form.msg":"Message","form.send":"Send message",
    "footer.rights":"All rights reserved.","footer.region":"Market","badge":"Market",
    "sug.to":"It looks like you are in {c}. View the {c} site?","sug.yes":"Yes","sug.no":"Stay"
  }
};
```

### `js/app.js` (256 linhas)

```js
(function () {
  var R = window.FASTER_REGIONS, T = window.FASTER_I18N, DEF = window.FASTER_DEFAULT_MARKET;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return document.querySelectorAll(s); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var state = { market: DEF, lang: R[DEF].defaultLang, cat: "all" };
  function t(k) { return (T[state.lang] && T[state.lang][k]) || k; }
  function M() { return R[state.market]; }
  function has(f) { return M().features.indexOf(f) !== -1; }
  function mk(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  /* ---------- Mercado e idioma (independentes) ---------- */
  function pickLang(market, wanted) { return R[market].langs.indexOf(wanted) !== -1 ? wanted : R[market].defaultLang; }
  function setLang(l) { state.lang = l; store.set("faster.lang", l); render(); }
  function setMarket(m, manual) {
    state.market = m; if (manual) store.set("faster.market", m);
    state.lang = pickLang(m, store.get("faster.lang") || R[m].defaultLang);   // idioma escolhido pelo visitante tem prioridade
    render();
  }

  /* ---------- Sugestão de país: só sugere, nunca redirecciona ---------- */
  function suggest() {
    if (store.get("faster.market") || !window.FASTER_GEO_URL || !window.fetch) return;
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 2500);
    fetch(window.FASTER_GEO_URL, { signal: ctl && ctl.signal, cache: "no-store" })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        clearTimeout(tm); var c = String((d && d.country) || "").toUpperCase();
        if (!R[c] || c === state.market) return;
        var bar = $("#suggest");
        $("#suggestText").textContent = t("sug.to").replace(/\{c\}/g, R[c].name[state.lang]);
        $("#suggestYes").textContent = t("sug.yes"); $("#suggestNo").textContent = t("sug.no");
        $("#suggestYes").onclick = function () { bar.hidden = true; setMarket(c, true); };
        $("#suggestNo").onclick = function () { bar.hidden = true; store.set("faster.market", state.market); };
        bar.hidden = false;
      }).catch(function () {});
  }

  /* ---------- Faixa de ambientes: scroller nativo com scroll-snap ----------
     Sem clones nem animação. Quando o conteúdo transborda, o scroller ganha foco por teclado (setas)
     e esbate só o lado em que ainda há itens (classes fade-l / fade-r). No desktop cabe tudo e nada disto liga. */
  function initCats() {
    var sc = $("#usesScroll"); if (!sc) return;
    var raf = 0;
    function update() {
      raf = 0;
      var max = sc.scrollWidth - sc.clientWidth, over = max > 1, x = Math.abs(sc.scrollLeft);
      sc.classList.toggle("fade-l", over && x > 2);
      sc.classList.toggle("fade-r", over && x < max - 2);
      if (over) { sc.tabIndex = 0; sc.setAttribute("role", "region"); sc.setAttribute("aria-labelledby", "usesTitle"); }
      else { sc.removeAttribute("tabindex"); sc.removeAttribute("role"); sc.removeAttribute("aria-labelledby"); }
    }
    function queue() { if (!raf) raf = requestAnimationFrame(update); }
    sc.addEventListener("scroll", queue, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(queue).observe(sc); else window.addEventListener("resize", queue);
    update();
  }

  /* ---------- Render ---------- */
  /* ---------- Imagens: espaços reservados (ver FASTER_IMAGES) ---------- */
  var PREVIEW = /[?&]slots=1/.test(location.search);
  function slotCfg(k) { return (window.FASTER_IMAGES || {})[k] || {}; }
  function renderSlots() {
    $$("[data-slot]").forEach(function (el) {
      var k = el.getAttribute("data-slot"), c = slotCfg(k), li = el.closest("li");
      el.innerHTML = "";
      if (c.src) {
        var im = document.createElement("img"); im.src = c.src; im.alt = (c.alt && c.alt[state.lang]) || ""; im.loading = "lazy"; im.decoding = "async";
        im.onerror = function () { el.hidden = true; if (li) li.classList.remove("has-photo"); };
        el.appendChild(im); el.hidden = false; el.classList.remove("slot-empty"); if (li) li.classList.add("has-photo");
      } else if (PREVIEW) {
        el.hidden = false; el.classList.add("slot-empty"); if (li) li.classList.add("has-photo"); el.appendChild(mk("span", "slot-label", k + (c.spec ? " · " + c.spec : "")));
      } else { el.hidden = true; if (li) li.classList.remove("has-photo"); }
    });
  }

  function renderVideos() {
    var cats = ["all", "use", "product", "prevent", "faq", "promo"], box = $("#videoChips"); box.innerHTML = "";
    cats.forEach(function (c) {
      var b = mk("button", "chip" + (state.cat === c ? " on" : ""), t("cat." + c)); b.type = "button"; b.setAttribute("aria-pressed", state.cat === c);
      b.onclick = function () { state.cat = c; renderVideos(); }; box.appendChild(b);
    });
    var g = $("#videoGrid"); g.innerHTML = "";
    window.FASTER_VIDEOS.filter(function (v) { return state.cat === "all" || v.cat === state.cat; }).forEach(function (v) {
      var c = mk("article", "video"), th;
      if (v.file) {
        th = mk("button", "thumb real"); th.type = "button"; th.setAttribute("aria-label", v.title[state.lang] || v.title.en);
        if (v.poster) th.style.backgroundImage = "url(" + v.poster + ")";
        th.appendChild(mk("span", "play", "▶"));
        if (v.lang && v.lang !== state.lang) th.appendChild(mk("span", "badge-lang", t("videos.pt")));
        th.onclick = function () {
          var d = mk("div", "thumb vert"), vid = document.createElement("video");
          vid.src = v.file; vid.controls = true; vid.autoplay = true; vid.playsInline = true; vid.preload = "none";
          if (v.poster) vid.poster = v.poster; d.appendChild(vid); th.replaceWith(d); vid.play && vid.play().catch(function () {});
        };
      } else {
        th = mk("div", "thumb"); var sc = v.slot && slotCfg(v.slot); if (sc && sc.src) { th.style.background = "#000 url(" + sc.src + ") center/cover no-repeat"; } th.appendChild(mk("span", "play", "▶")); th.appendChild(mk("em", "soon", t("videos.soon")));
      }
      c.appendChild(th); c.appendChild(mk("span", "cat", t("cat." + v.cat))); c.appendChild(mk("h3", "", v.title[state.lang] || v.title.en));
      g.appendChild(c);
    });
  }
  function renderStores() {
    var m = M(), sel = $("#fProv"), cur = sel.value; sel.innerHTML = "";
    var o = mk("option", "", t("where.all")); o.value = ""; sel.appendChild(o);
    m.provinces.forEach(function (p) { var e = mk("option", "", p); e.value = p; sel.appendChild(e); }); sel.value = cur;
    var city = $("#fCity").value.trim().toLowerCase(), box = $("#storeList"); box.innerHTML = "";
    var list = m.stores.filter(function (s) { return s.verified && (!sel.value || s.province === sel.value) && (!city || (s.city || "").toLowerCase().indexOf(city) !== -1); });
    if (!list.length) {
      var e = mk("div", "empty"); e.appendChild(mk("p", "", t("where.empty"))); var a = mk("a", "btn red", t("where.cta")); a.href = "#contact"; e.appendChild(a); box.appendChild(e); return;
    }
    list.forEach(function (s) { var d = mk("div", "store"); d.appendChild(mk("h3", "", s.name)); [s.city, s.address, s.phone].forEach(function (x) { if (x) d.appendChild(mk("p", "", x)); }); box.appendChild(d); });
  }
  function renderContact() {
    var m = M(), ul = $("#contactList"); ul.innerHTML = "";
    var rows = [];
    if (m.email) rows.push(["✉", m.email, "mailto:" + m.email]);
    (m.phones || []).forEach(function (p) { rows.push(["☎", p, "tel:" + String(p).replace(/[^\d+]/g, "")]); });
    var ad = m.address && (m.address[state.lang] || m.address.en); if (ad) rows.push(["⌖", ad]);
    rows.forEach(function (x) {
      var li = mk("li"); li.appendChild(document.createTextNode(x[0] + " "));
      if (x[2]) { var a = mk("a", "", x[1]); a.href = x[2]; li.appendChild(a); } else li.appendChild(document.createTextNode(x[1])); ul.appendChild(li);
    });
    if (!rows.length) { var li0 = mk("li", "contact-soon", t("contact.soon")); ul.appendChild(li0); }
    var so = $("#socialList"); so.innerHTML = "";
    (m.socials || []).forEach(function (s) { if (!s.url) return; var a = mk("a", "chip", s.type); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; so.appendChild(a); });
    if (m.whatsapp) $("#waBtn").href = "https://wa.me/" + m.whatsapp;
  }
  function render() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === state.lang); b.hidden = M().langs.indexOf(b.dataset.lang) === -1; });
    $$("[data-region]").forEach(function (b) { b.classList.toggle("on", b.dataset.region === state.market); });
    $("#regionBadge").textContent = t("badge") + ": " + M().name[state.lang];
    $("#year").textContent = new Date().getFullYear();
    $$("[data-feature]").forEach(function (el) { el.hidden = !has(el.getAttribute("data-feature")); });
    $("#waBtn").hidden = !M().whatsapp;
    $("#buyBtn").setAttribute("href", "#order");
    $("#whereNotice").hidden = !(location.hash === "#where" && !has("stores"));
    renderVideos(); renderStores(); renderContact(); renderSlots(); renderForms();
    $$("[data-k]").forEach(function (el) { var k = el.getAttribute("data-k"); if (k) el.textContent = t(k); });   // erros e avisos acompanham o idioma
  }

  $$("[data-lang]").forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  $$("[data-region]").forEach(function (b) { b.onclick = function () { setMarket(b.dataset.region, true); }; });
  $("#fProv").addEventListener("change", renderStores); $("#fCity").addEventListener("input", renderStores);
  window.addEventListener("hashchange", render);

  var burger = $("#burger"), nav = $("#nav");
  burger.onclick = function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  nav.addEventListener("click", function () { nav.classList.toggle("open", false); burger.setAttribute("aria-expanded", "false"); });

  /* ---------- Formulários ----------
     Canal: pedido usa WhatsApp e, sem ele, email; contacto e parceria usam email e, sem ele, WhatsApp.
     Sem canal nenhum, o formulário dá lugar a um cartão com os telefones do mercado (ou a um aviso, se não houver). */
  var FORMS = {
    order:   { form: "#orderForm",   alt: "#orderAlt",   note: "#orderNote",   pref: ["wa", "mail"], subject: function () { return t("order.msg"); },
               fields: [["name", "form.name"], ["phone", "order.phone"], ["qty", "order.qty"], ["place", "order.place"]] },
    contact: { form: "#contactForm", alt: "#contactAlt", note: "#formNote",    pref: ["mail", "wa"], subject: function () { return "FASTER"; },
               fields: [["name", "form.name"], ["email", "form.email"], ["msg", "form.msg"]] },
    partner: { form: "#partnerForm", alt: "#partnerAlt", note: "#partnerNote", pref: ["mail", "wa"], subject: function () { return "FASTER Partner"; },
               fields: [["company", "pf.company"], ["name", "pf.name"], ["email", "pf.email"], ["phone", "pf.phone"], ["type", "pf.type"], ["city", "pf.city"]] }
  };
  function channel(kind) {
    var m = M(), p = FORMS[kind].pref;
    for (var i = 0; i < p.length; i++) { if (p[i] === "wa" && m.whatsapp) return "wa"; if (p[i] === "mail" && m.email) return "mail"; }
    return "";
  }
  function renderForms() {
    Object.keys(FORMS).forEach(function (k) {
      var c = FORMS[k], ok = !!channel(k), form = $(c.form), alt = $(c.alt), m = M();
      form.hidden = !ok; alt.hidden = ok; alt.innerHTML = "";
      if (ok) return;
      var phones = m.phones || [], none = !phones.length;
      alt.appendChild(mk("h3", "", t(none ? "alt.noneT" : "alt." + k + "T")));
      alt.appendChild(mk("p", "", none ? t("alt.noneP").replace("{m}", m.name[state.lang]) : t("alt." + k + "P")));
      if (k === "contact" || none) return;                       // em Contactos os telefones já estão na lista ao lado
      var list = mk("div", "call-list");
      phones.forEach(function (ph) {
        var a = mk("a", "btn " + (k === "order" ? "red" : "dark"));
        a.href = "tel:" + String(ph).replace(/[^\d+]/g, "");
        a.appendChild(mk("span", "", t("alt.call"))); a.appendChild(mk("b", "", ph)); list.appendChild(a);
      });
      alt.appendChild(list);
    });
    var oc = channel("order"); $("#orderSub").setAttribute("data-i18n", oc === "wa" ? "order.sub" : oc === "mail" ? "order.subMail" : "order.subCall"); $("#orderSub").textContent = t($("#orderSub").getAttribute("data-i18n"));
  }

  var RX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function fieldError(el) {
    var v = el.value.trim(), digits = v.replace(/\D/g, "");
    if (el.required && !v) return "err.req";
    if (!v) return "";
    if (el.type === "email" && !RX_EMAIL.test(v)) return "err.email";
    if (el.type === "tel" && (!/^\+?[\d\s().-]+$/.test(v) || digits.length < 9 || digits.length > 15)) return "err.phone";
    if (el.type === "number" && (!/^\d+$/.test(v) || +v < 1)) return "err.qty";
    return "";
  }
  function showError(el, key) {
    var id = el.id + "Err", msg = document.getElementById(id);
    if (!msg) { msg = mk("small", "field-err"); msg.id = id; el.closest("label").insertAdjacentElement("afterend", msg); }
    msg.setAttribute("data-k", key || ""); msg.textContent = key ? t(key) : ""; msg.hidden = !key;
    if (key) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", id); }
    else { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); }
  }
  function validate(form) {
    var first = null;
    Array.prototype.forEach.call(form.querySelectorAll("input,select,textarea"), function (el) {
      var k = fieldError(el); showError(el, k); if (k && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  function setNote(note, key, err) { note.setAttribute("data-k", key); note.textContent = t(key); note.className = "note" + (err ? " err" : ""); }

  function submit(kind, e) {
    e.preventDefault();
    var c = FORMS[kind], form = e.target, note = $(c.note), btn = form.querySelector("[type=submit]"), ch = channel(kind), m = M();
    if (!validate(form)) { setNote(note, "form.fix", true); return; }
    if (!ch) { renderForms(); return; }
    var v = function (n) { return form.elements[n] ? form.elements[n].value.trim() : ""; };
    var body = c.fields.map(function (f) { return v(f[0]) && (t(f[1]) + ": " + v(f[0])); }).filter(Boolean).join("\n");
    var subj = c.subject() + " – " + (v("company") || v("name"));
    btn.disabled = true; btn.setAttribute("aria-busy", "true"); setNote(note, "form.opening");
    if (ch === "wa") {
      var url = "https://wa.me/" + m.whatsapp + "?text=" + encodeURIComponent(subj + "\n" + body), w = window.open(url, "_blank");
      if (w) w.opener = null; else location.href = url;
    } else {
      location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
    }
    setTimeout(function () { btn.disabled = false; btn.removeAttribute("aria-busy"); setNote(note, ch === "wa" ? "form.okWa" : "form.okMail"); }, 1200);
  }
  Object.keys(FORMS).forEach(function (k) {
    var form = $(FORMS[k].form);
    form.addEventListener("submit", function (e) { submit(k, e); });
    form.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid")) showError(e.target, fieldError(e.target)); });
  });

  document.documentElement.classList.add("js");
  if ("IntersectionObserver" in window) {
    var links = {}; $$(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && links[e.target.id]) { $$(".nav a").forEach(function (a) { a.classList.toggle("on", false); }); links[e.target.id].classList.toggle("on", true); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { so.observe(s); });
  }

  var sm = store.get("faster.market"); if (sm && R[sm]) state.market = sm;
  state.lang = pickLang(state.market, store.get("faster.lang") || R[state.market].defaultLang);
  render();
  initCats();                                    // depois do render: os nomes já têm texto e largura real
  if (window.FasterMotion) FasterMotion.init();
  (window.requestIdleCallback || function (f) { setTimeout(f, 1200); })(suggest);
})();
```

### `js/motion.js` (61 linhas)

```js
/* Movimento FASTER (v9) · ver docs/MOTION.md
   1) Home: entrada heroica da mascote (uma vez por sessão), loops discretos em CSS e parallax por camadas com o rato.
   2) Resto do site: títulos e grupos de cartões entram ao rolar (uma vez).
   3) Loops pausam quando a sua secção sai do ecrã.
   Nada disto corre com "reduzir movimento"; o parallax também não corre com "poupar dados" nem em ecrãs táteis. */
(function () {
  var mq = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
  var reduce = mq("(prefers-reduced-motion: reduce)");
  var saveData = (navigator.connection || {}).saveData === true;
  var hasIO = "IntersectionObserver" in window;

  function hero() {
    var hero = document.getElementById("home"), box = document.getElementById("heroMascot");
    if (!hero || !box) return;
    if (reduce) { box.classList.add("rest"); return; }

    var seen = false; try { seen = sessionStorage.getItem("faster.home") === "1"; } catch (e) {}
    if (seen) box.classList.add("rest");
    else {
      var img = box.querySelector(".mascot-img");
      var go = function () { box.classList.add("enter"); try { sessionStorage.setItem("faster.home", "1"); } catch (e) {} };
      if (img && img.decode) img.decode().then(go, go); else go();
    }

    // Parallax: o rato define --px/--py (-1 a 1); o CSS move fundo, mascote e seringa a velocidades diferentes.
    if (saveData || !mq("(hover:hover) and (pointer:fine)")) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function tick() {
      cx += (tx - cx) * .1; cy += (ty - cy) * .1;
      hero.style.setProperty("--px", cx.toFixed(3)); hero.style.setProperty("--py", cy.toFixed(3));
      raf = (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) ? requestAnimationFrame(tick) : 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; kick();
    }, { passive: true });
    hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); });
  }

  function reveal() {
    if (reduce || !hasIO) return;                          // sem IO ou com "reduzir movimento", tudo fica visível
    document.documentElement.classList.add("rv-on");
    var nodes = document.querySelectorAll("main section:not(.hero) h2, main section:not(.hero) .kicker, main section:not(.hero) .sub");
    Array.prototype.forEach.call(nodes, function (n) { n.classList.add("rv"); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".rv, [data-stagger], [data-reveal]"), function (n) { io.observe(n); });
  }

  function pauseOffscreen() {
    if (reduce || !hasIO) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("is-off", !e.isIntersecting); });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".hero, .loop-zone"), function (n) { io.observe(n); });
  }

  window.FasterMotion = { init: function () { hero(); reveal(); pauseOffscreen(); } };
})();
```

### `assets/icons/casa.svg` (1 linhas)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#121316" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 23 24 7l19 16"/><path d="M11 20v21h26V20"/><path d="M20 41V29h8v12"/><path d="M33 12v6"/></svg>
```

### `assets/icons/escritorio.svg` (1 linhas)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#121316" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="5" width="28" height="36" rx="2"/><path d="M16 12h4M24 12h4M16 19h4M24 19h4M16 26h4M24 26h4"/><path d="M20 41v-6h8v6M5 41h38"/></svg>
```

### `assets/icons/mercearia.svg` (1 linhas)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#121316" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20 10 8h28l3 12"/><path d="M7 20c0 3 3 4 5.7 4s5.6-1 5.6-4c0 3 3 4 5.7 4s5.7-1 5.7-4c0 3 3 4 5.7 4 2.7 0 5.6-1 5.6-4"/><path d="M10 25v16h28V25"/><path d="M19 41V31h10v10"/></svg>
```

### `assets/icons/restaurante.svg` (1 linhas)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#121316" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12a4 4 0 0 0 8 0V6M16 6v36"/><path d="M34 42V6c-5 2-8 8-8 14 0 4 3 6 8 6"/></svg>
```

### `assets/icons/escola.svg` (1 linhas)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#121316" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18 24 8l20 10-20 10L4 18Z"/><path d="M12 23v11c0 3 5 6 12 6s12-3 12-6V23"/><path d="M44 18v12"/></svg>
```

### `assets/icons/hospital.svg` (1 linhas)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#121316" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="7" width="32" height="34" rx="2"/><path d="M24 15v14M17 22h14"/><path d="M20 41v-6h8v6"/></svg>
```
