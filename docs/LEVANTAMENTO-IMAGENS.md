# Levantamento de imagens FASTER

Regras gerais para tudo o que for enviado:

- Enviar **originais**, não capturas de ecrã nem ficheiros reenviados pelo WhatsApp (perdem qualidade).
- **Fundo transparente de verdade** (PNG ou WebP com alfa) nos recortes. Nunca o quadriculado desenhado na imagem.
- Sem sombras, textos ou fundos "cozinhados" na imagem; as sombras e fundos são feitos no site.
- Não espelhar a mascote nem o logótipo. Não redesenhar a mascote nem a embalagem.
- Nomes de ficheiro simples, sem espaços: `mascote-home.png`, `gel-frente.png`.
- Enviar tudo numa pasta/zip com as subpastas abaixo.

## 1. Estrutura do site (logótipo, ícone do separador, partilha)

| Ficheiro | Formato | Tamanho | Para quê |
|---|---|---|---|
| `logo.svg` (ou `.ai`/`.pdf` vetorial) | vetor | — | Cabeçalho, rodapé, qualquer tamanho |
| `logo-fundo-escuro.png` | PNG transparente | 1200 px de largura | Logótipo para fundo preto |
| `logo-fundo-claro.png` | PNG transparente | 1200 px de largura | Para fundo branco/amarelo |
| `icone-site.png` | PNG | 512 × 512, quadrado | Ícone do separador e do telemóvel |
| `partilha.jpg` | JPG | 1200 × 630 | Pré-visualização ao partilhar o link (WhatsApp, Facebook) |
| Cores oficiais | texto | — | Código do amarelo, vermelho e preto da marca (hoje usamos `#fedf04` medido do logótipo) |

Hoje: logótipo derivado de imagem, sem vetor. Um vetor oficial resolve nitidez e cor.

## 2. Mascote (Home)

Hoje: `mascote-3d.webp`, 998 × 1536, polegar para cima.

- **Pose:** corpo inteiro, de pé, pés visíveis e inteiros na base da imagem (o site põe a sombra no chão).
- **Formato:** PNG transparente, **mínimo 1800 × 2700 px** (ideal 2400 × 3600). Proporção vertical livre, mas sem muito vazio à volta.
- **Recorte:** limpo, sem halo claro nas bordas (importante no fundo amarelo). Capa e mãos inteiras.
- **Luz:** a iluminação atual (de cima-esquerda, suave) funciona; se houver outras poses, usar a mesma luz.
- **Se houver mais poses no futuro:** mesmo tamanho de tela e mesma posição dos pés em todas, para trocar sem saltos.
- Decisão em vigor: só esta imagem, movimentos pequenos apenas no Home.

## 3. Produto (GEL FASTER)

Hoje: recorte em alta resolução vindo do protótipo (496 × 1176), seringa inclinada.

Enviar, por ordem de prioridade:

1. `gel-frente.png` — seringa **na vertical, vista de frente**, rótulo todo legível. PNG transparente, 2000 px de altura mínimo.
2. `gel-inclinada.png` — como a atual, inclinada, mesma qualidade.
3. `gel-rotulo.png` — o **rótulo planificado** (de frente, sem curvatura), para o texto (substância ativa, instruções) ficar legível. Esta é a que permite confirmar Fipronil 10 g/kg e o resto.
4. `gel-embalagem.png` — caixa/embalagem exterior, se existir, de frente e de lado.
5. `gel-aplicacao.jpg` — fotografia real da aplicação do gel (gota numa fresta), se for possível; só fotos reais, não ilustrações.

Qualidade: foto com luz difusa, fundo liso (branco ou cinza) para facilitar o recorte, sem reflexos a tapar o texto, sem retoque no rótulo. Se tiverem a renderização 3D original, enviar essa.

## 4. Ícones ("Ambientes sob ameaça" e outros)

Hoje: 6 ícones provisórios em `assets/icons/`, SVG, traço azul.

- **Formato preferido:** **SVG**, tela 48 × 48, **uma só cor**, traço uniforme (hoje 2,6 px), cantos arredondados, sem texto. Alternativa: PNG transparente 512 × 512.
- **Estilo:** o mesmo para todos (todos de traço, ou todos preenchidos). Misturar estilos estraga o conjunto.
- **Cor:** pode ser preto; o site recolore. Evitar degradês e sombras.
- **Nomes dos ficheiros** (substituem os atuais): `casa`, `escritorio`, `mercearia`, `restaurante`, `escola`, `hospital`.
- **Possíveis novos ícones:** os do Home (proteção, alvo, polegar), vantagens (rápido, silencioso, limpo, fácil), contactos (telefone, WhatsApp, email, localização). Digam quais querem e eu listo os nomes.
- Os ícones das redes sociais (Facebook, Instagram, TikTok, YouTube, WhatsApp) são oficiais de cada rede; não é preciso desenhá-los.

## 5. Capas dos vídeos

Hoje: a capa do vídeo oficial é um fotograma (frame aos 8,5 s). Os outros 3 vídeos são cartões "em breve".

- **Formato:** JPG ou WebP, qualidade alta, **menos de 200 KB** depois de exportado (eu comprimo se for maior).
- **Tamanho:** vídeos horizontais **1280 × 720** (16:9). Vídeos verticais **720 × 1280** (9:16), como o vídeo oficial atual (que é quase vertical, 478 × 850).
- **Conteúdo:** uma cena clara do próprio vídeo ou imagem desenhada para a capa. Texto grande e curto (máximo 4 a 5 palavras), com margem de segurança de ~8 % em todos os lados (o site corta um pouco em ecrãs pequenos).
- **Cores:** amarelo/preto da marca, para coerência; evitar muito texto pequeno.
- **Um ficheiro por vídeo**, com nome igual ao vídeo: `capa-promo.jpg`, `capa-como-aplicar.jpg`, etc.
- **Idioma:** se o vídeo existir em PT e EN, uma capa por idioma (`capa-xxx-pt.jpg`, `capa-xxx-en.jpg`).
- Se a mascote aparecer na capa, usar a mesma imagem 3D (sem espelhar).

### Ficheiros de vídeo

- MP4 (H.264 + áudio AAC), **720p**, ideal **abaixo de 20 MB** cada (eu comprimo para a web), com legendas PT/EN se possível.
- Informar para cada vídeo: título, duração, idioma, categoria (promoção, como usar, prevenção, perguntas) e em que mercado deve aparecer (MZ, ZA ou ambos).

## 6. Outras imagens úteis (opcional)

- Fotos reais de pontos de venda (só com autorização e depois de confirmados).
- Fotos de parceiros/equipa, se quiserem uma secção de confiança.
- Logótipos de parceiros, em SVG ou PNG transparente.

## Como enviar

Pasta (ou zip) com esta estrutura:

```
faster-imagens/
  estrutura/   logo.svg, logo-fundo-escuro.png, icone-site.png, partilha.jpg
  mascote/     mascote-home.png
  produto/     gel-frente.png, gel-inclinada.png, gel-rotulo.png, ...
  icones/      casa.svg, escritorio.svg, ...
  videos/      capa-*.jpg  e os .mp4
  notas.txt    cores oficiais e títulos dos vídeos
```

Quando chegarem, eu otimizo (WebP, vários tamanhos), ligo ao site e confirmo como ficou.
