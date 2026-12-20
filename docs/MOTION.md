# FASTER · movimento e fundos (v9)

**Decisão atual (substitui a v3):** hero cinematográfico com a mascote animada em camadas, loops discretos e entradas ao rolar no resto do site. Só CSS e um pouco de JS (`js/motion.js`); sem bibliotecas. Só `transform` e `opacity`.
Com **"reduzir movimento"** nada anima (as camadas extra nem são mostradas). Com **"poupar dados"** ou em ecrã tátil não há parallax. Todos os loops **pausam quando a secção sai do ecrã** (classe `is-off`).

## Mascote: uma imagem, várias camadas
Não existe modelo 3D nem ficheiro em camadas, por isso a mascote é animada com **cópias recortadas da mesma imagem** (`.mascot-layer`), sem deformar a personagem:

| Movimento | Como | Ritmo |
|---|---|---|
| Entrada heroica | entra pela direita com desaceleração (`hero-in`), sombra cresce nos pés | 1,15 s, uma vez por sessão |
| Respiração | escala uniforme 1 → 1,012 a partir dos pés | 4,8 s, contínuo |
| Capa ao vento | cópia recortada só da capa roda até 1,2° a partir do ponto de ligação à borda exterior | 5,6 s, contínuo |
| Polegar | cópia recortada da mão roda ±3,5° a partir do pulso | a cada 7 s |
| Brilho no logótipo do peito | faixa de luz com `mix-blend-mode:overlay` | a cada 6,5 s |
| Parallax | fundo, mascote e seringa a velocidades diferentes com o rato (`--px`, `--py`) | só desktop |
| Seringa | entra a rodar e depois flutua ±12 px / 3° | 6 s, contínuo |
| Raios do fundo | rotação lenta | 150 s por volta |

No ponto máximo da capa há um degrau de ~1,5 px junto à perna esquerda (limite do recorte numa imagem plana).
**Não é possível sem novos recursos:** piscar de olhos e movimento de cabeça (exigiriam desenhar sobre o rosto). Pedir ao cliente a mascote **em camadas** (PSD/PNG por parte: corpo, cabeça, olhos/pálpebras, braço direito, capa) ou um ficheiro 3D/Rive/Lottie, e uma versão ≥1800×2700 px.

## Resto do site
- Títulos, kickers e frases de apoio entram ao rolar (subida + opacidade, uma vez).
- Grupos com `data-stagger` (benefícios, cartões de ambientes, tags e vantagens do GEL, passos, vídeos, vantagens de parceiro) entram em sequência (70 ms entre itens).
- GEL: a seringa entra a rodar e flutua; estrela de BD e halo animados atrás dela.
- Botões: elevação no hover; CTA principal com contorno e sombra de BD, brilho e seta que avança.
- Kickers com um pequeno raio (toque de banda desenhada). Rolagem suave do menu (`scroll-behavior:smooth`).

## Fundos
Home amarela com raios, brilho central, linhas de velocidade e pontos de meio-tom · Barra de benefícios branca e faixa de ambientes neutra quente com cartões brancos (v13, ver TOKENS.md) · transição limpa, sem filete, para o GEL em carvão `#121316` · GEL estúdio escuro · Vídeos grafite · Onde Encontrar claro funcional · Parceiro amarelo · Contactos branco. Separadores diagonais com filete de cor.

## Tipografia
Barlow Condensed (títulos em itálico 900 maiúsculas; menu, botões e rótulos em 700 maiúsculas com espaçamento) + Barlow (texto corrido, 17 px, linha 1,65, máx. 62 caracteres).

## Cor
Amarelo oficial `#FFDD00`, preto `#0E0E0E`, vermelho `#D9191F` só em ação, azul só na mascote e na sombra do "3 DIAS", papel `#FFFBEA`, grafite `#17181A`.
