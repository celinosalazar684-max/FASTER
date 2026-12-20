# Design tokens (v13)

Definidos em `css/style.css` (bloco "v13 · DESIGN TOKENS"). Aplicados à barra de benefícios, à faixa de ambientes e à transição para o GEL; o resto do site ainda usa as variáveis antigas (`--yellow`, `--paper`, `--ink`…) e pode migrar secção a secção.

| Token | Valor | Uso |
|---|---|---|
| `--c-ink` / `--c-text` | `#121316` | texto, ícones, foco; substitui o preto absoluto |
| `--c-ink-2` | `#1b1d21` | superfícies escuras elevadas |
| `--c-surface` | `#faf8f3` | fundo neutro quente (faixa de ambientes) |
| `--c-surface-raised` | `#ffffff` | cartões, barra de benefícios |
| `--c-surface-sunk` | `#f1ede3` | fundos recolhidos (chips na variante B, fotos a carregar) |
| `--c-border` | `#e5e0d4` | divisórias e contornos subtis (decorativos) |
| `--c-border-strong` | `#8c8270` | contornos que indicam estado |
| `--c-text-muted` | `#5b5850` | texto secundário |
| `--c-brand` | `#ffdd00` | identidade e CTA (hero, botões); não usar em grandes superfícies |
| `--c-accent` | `#e8b400` | acento mostarda (ícone em hover) |
| `--c-accent-strong` | `#b58a00` | contorno ativo/hover sobre branco |
| `--c-accent-soft` | `#fff3c4` | tinta suave atrás dos ícones |
| `--c-accent-ink` | `#7a5c00` | texto de acento sobre claro |
| `--c-action` | `#d9191f` | só ações principais e erros |
| `--c-focus` | `#121316` | anel de foco |
| `--studio` | `#121316` | fundo do bloco GEL (antes `#0b0b0b`) |

## Contraste (WCAG 2.1, calculado)

| Par | Rácio | Mínimo | |
|---|---|---|---|
| `#121316` sobre `#faf8f3` | 17,50:1 | 4,5 | ✔ |
| `#121316` sobre `#ffffff` | 18,58:1 | 4,5 | ✔ |
| `#5b5850` sobre `#faf8f3` | 6,69:1 | 4,5 | ✔ |
| `#121316` sobre `#fff3c4` | 16,69:1 | 4,5 | ✔ |
| `#7a5c00` sobre `#faf8f3` | 5,89:1 | 4,5 | ✔ |
| `#7a5c00` sobre `#fff3c4` | 5,62:1 | 4,5 | ✔ |
| `#121316` sobre `#e8b400` | 9,69:1 | 4,5 | ✔ |
| `#121316` sobre `#ffdd00` | 13,79:1 | 4,5 | ✔ |
| `#8c8270` sobre `#ffffff` (estado) | 3,79:1 | 3 | ✔ |
| `#b58a00` sobre `#ffffff` (hover) | 3,18:1 | 3 | ✔ |
| foco `#121316` sobre `#faf8f3` | 17,50:1 | 3 | ✔ |
| `#ffffff` sobre `#121316` | 18,58:1 | 4,5 | ✔ |

`--c-border` (`#e5e0d4`, 1,24:1) é decorativo: nunca é o único sinal de um estado.

## Faixa de ambientes
- Scroller nativo com `scroll-snap-type:x mandatory`, sem clones nem animação contínua. No desktop (≥1024 px) os 6 cartões cabem numa linha; abaixo disso desliza com o dedo ou com as setas.
- Esbatimento lateral só do lado onde ainda há cartões (`fade-l` / `fade-r`, calculado em `initCats()` em `js/app.js`).
- Quando transborda, o scroller ganha `tabindex="0"`, `role="region"` e o nome "Ambientes sob ameaça"; foco visível com anel de 2 px.
- Tamanhos fixos (ícone 32 px com `width`/`height`), por isso não há mudança de layout.

## Variante B (teste A/B)
Superfície neutra com amarelo só pontual: barra de benefícios sem círculos, ambientes em "pills" compactas, amarelo só no hover. Ativar com `?ab=b` no endereço, ou `#ab-b` (este funciona também no artefacto). Regras em `css/style.css`, seletor `[data-ab=b]`; o atributo é posto por um script no `<head>`, antes da primeira pintura.

## Mudança de layout (CLS)
A grelha do hero passou a `minmax(0,1fr) minmax(0,1fr)`. Antes, quando a fonte Barlow Condensed carregava, a coluna do título encolhia e a mascote crescia ~100 px, empurrando a barra de benefícios (CLS 0,31 no desktop). Agora fica 0,04–0,11, só de textos do hero a reajustar com a troca de fonte. Próximo passo possível: fonte de reserva com `size-adjust` ou `font-display:optional`.
