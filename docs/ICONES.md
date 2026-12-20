# Ícones "Ambientes sob ameaça"

Estado: **primeira versão provisória, a melhorar.** Desenhados em traço simples (SVG, 48×48, traço preto `#0e0e0e`, 2,6 px).

Para trocar um ícone, substituir o ficheiro com o **mesmo nome** em `assets/icons/` (SVG preferido; PNG/WebP exige mudar a extensão no `index.html`):

| Ficheiro | Ambiente |
|---|---|
| `casa.svg` | Casas |
| `escritorio.svg` | Escritórios |
| `mercearia.svg` | Mercearias |
| `restaurante.svg` | Restaurantes |
| `escola.svg` | Escolas |
| `hospital.svg` | Hospitais |

Recomendação: mesma grelha, mesmo peso de traço e uma só cor, para o conjunto parecer uma família. Tamanho de apresentação: 64 px (52 px no telemóvel), dentro de um círculo amarelo `#FFDD00` de 128 px (104 px no telemóvel) com contorno preto e sombra preta deslocada (estilo BD), sobre fundo papel liso; ao passar o rato sobe, cresce e ganha brilho amarelo.

## Movimento
Os ícones deslizam sozinhos num carrossel infinito de ponta a ponta do ecrã, sem esbatimento nas bordas, a ~36 px/s. O HTML tem um só conjunto; `buildMarquee()` em `js/app.js` repete-o (cópias com `aria-hidden`) até cobrir a largura do ecrã, para a volta nunca mostrar buracos, e refaz as cópias quando a largura da janela muda. Pausa com o rato por cima ou com foco por teclado. Com "reduzir movimento" no sistema, ficam parados e em grelha. Entram em sequência quando a secção aparece no ecrã.
