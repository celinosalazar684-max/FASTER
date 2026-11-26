# FASTER · movimento e fundos (v3)

**Decisão atual:** animação só na Home, só com a mascote 3D (um único ficheiro: `assets/mascote-3d.webp`). As animações anteriores (sequência de poses, Conheça, produto, poeira, revelação ao rolar) foram removidas.

## Home: pequenos movimentos da mascote (`js/motion.js`, `css/style.css`)
| Movimento | Quando | Duração |
|---|---|---|
| Entrada: desliza da direita, com ligeira rotação | Ao carregar, uma vez por sessão | 0,85 s |
| Aceno de aprovação: pequena subida com inclinação | Logo a seguir, uma vez | 0,8 s |
| Inclinação suave a seguir o rato | Só desktop, só com o rato sobre a Home | contínuo, só quando o rato se move |

Sem loops. Respeita "reduzir movimento" (fica parada) e "poupar dados" (sem inclinação). Só `transform` e `opacity`.

## Mascote
Usa-se apenas a imagem 3D com transparência real (polegar para cima): Home (animada) e Parceiro (estática, tamanho pequeno). Versões: 998 px (164 KB) e 624 px (84 KB) em `srcset`.

## Fundos (só CSS/SVG)
Home amarelo energético · Conheça claro · GEL estúdio escuro · Vídeos grafite · Onde Encontrar claro funcional · Parceiro amarelo plano · Contactos branco. Separadores diagonais com filete de cor.

## Tipografia
Barlow Condensed (títulos em itálico 900 maiúsculas; menu, botões e rótulos em 700 maiúsculas com espaçamento) + Barlow (texto corrido, 17 px, linha 1,65, máx. 62 caracteres).

## Cor
Amarelo da marca `#FEDF04` (aproximado do logótipo), preto `#0E0E0E`, vermelho `#D9191F` só em ação, azul só na mascote, papel `#FFFBEA`, grafite `#17181A`.
