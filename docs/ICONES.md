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

Recomendação: mesma grelha, mesmo peso de traço e uma só cor, para o conjunto parecer uma família. Traço `#121316`, 2,4 px numa grelha de 48; apresentados a 32 px dentro de um círculo de 56 px com tinta `--c-accent-soft`, num cartão branco com contorno de 1 px (ver `docs/TOKENS.md`).

## Movimento
Sem carrossel automático (v13): é um scroller nativo com scroll-snap. No desktop cabem todos; no tablet e telemóvel desliza, com esbatimento só do lado onde há mais cartões. Ao passar o rato, o cartão sobe 2 px, o contorno fica mostarda e o círculo do ícone fica amarelo.
