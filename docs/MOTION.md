# FASTER · Especificação de movimento e fundos (protótipo v2)

Decisões aprovadas: só 3 animações; cada uma corre **uma vez** e termina estática; sem loops; só `transform` e `opacity`.
Sem animação da mascote em Vídeos, Onde Encontrar, Parceiro e Contactos (imagens estáticas).

## Animações

| ID | Secção | Dispara | Sequência (ms) | Poses / elementos | Estado final |
|---|---|---|---|---|---|
| home | Home | Ao carregar (poses descodificadas, máx. 1,5 s de espera) | 0–500 chega em diagonal com rasto · 500–880 aterra: poeira, flash, pulso em "FASTER!" · 850–1500 levanta-se · 1450 gesto para o título | 8 → 2 → 5 → 3 | Pose 3 estática |
| about | Conheça a FASTER | 45% visível | 0–1300 pose confiante, entrada ligeira · 1300 abre a mão | 5 → 3 | Pose 3 estática |
| product | GEL FASTER | 40% visível | 300–1500 entra com inclinação · 1500–2000 inclina mais, anel e brilhos · 1750 passa brilho · 2000–2900 estabiliza na vertical | Imagem oficial do produto (por receber) | Produto na vertical |

Sem animação (ficam no estado final de imediato): `prefers-reduced-motion`, "poupar dados", ligação 2G, sem Web Animations API, ou visita repetida à Home na mesma sessão.

## Poses (folha de 8 poses, recortadas do ficheiro de referência; provisórias)

| Pose | Uso |
|---|---|
| 8 (salto) | Home: chegada |
| 2 (aterragem) | Home: impacto |
| 5 (mãos na cintura) | Home: levantar-se · Conheça: estado inicial |
| 3 (mão aberta, para a esquerda do ecrã) | Home e Conheça: pose final |
| 4 (a apontar para a direita) | Onde Encontrar (estática) |
| 7 (a acenar) | Contactos (estática) |
| Polegar para cima (ficheiro com transparência real) | Parceiro (estática) |
| 1 e 6 | Não usadas por agora |

Regra: **nunca espelhar** (o logótipo no peito inverteria). Por isso a mascote fica à direita do texto nas secções em que usa a pose 3.

## Fundos (só CSS/SVG)

| Secção | Ambiente | Notas |
|---|---|---|
| Home | Amarelo energético | gradiente radial, raios em cone, linhas de velocidade estáticas |
| Conheça | Claro institucional | creme, mancha amarela suave, padrão a 3% |
| GEL | Estúdio escuro | preto, halo de luz, anel no chão |
| Vídeos | Grafite | cartões escuros, destaques amarelos |
| Onde Encontrar | Funcional claro | cinza muito claro, sem padrão atrás do mapa |
| Parceiro | Amarelo plano + cartão preto | |
| Contactos | Branco | |

Separadores: corte diagonal (~4°) com filete vermelho, amarelo ou preto; corte reto onde a função pede calma.

## Assets em falta
1. Poses em alta resolução com transparência real (mínimo 1400 px de altura): 8, 2, 5, 3. As atuais vêm da folha e têm cerca de 450 px.
2. Pose nova a apontar para a esquerda (opcional).
3. Fotografia oficial do GEL FASTER com transparência e rótulo legível.
4. Storyboard da Home (a sequência atual é provisória).
5. Logótipo em vetor e cores oficiais.
