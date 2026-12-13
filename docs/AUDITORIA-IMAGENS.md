# Auditoria visual e plano de imagens (v6)

## Etapa 1 — Auditoria das imagens atuais

| Imagem | Onde | Estado | Ação |
|---|---|---|---|
| `mascote-3d.webp` / `-640.webp` (998×1536) | Home, Parceiros | Oficial, boa; resolução média para ecrãs retina | Manter; pedir versão ≥1800×2700 |
| `produto-gel.webp` (496×1176) | Home (ao lado da mascote), GEL FASTER | Recorte do render do protótipo "Faster Mais", limpo, inclinado | Manter até chegar o oficial (`gel-frente.png`) |
| `logo-dark.png`, `logo-yellow.webp` | Cabeçalho, ícone | Derivados de imagem, sem vetor | Substituir pelo logótipo oficial vetorial |
| `faster-promo-poster.webp` | Vídeo oficial | Fotograma; aceitável | Trocar por capa desenhada |
| `assets/icons/*.svg` (6) | Ambientes | Provisórios, bons | Substituir pelos ícones do cliente |
| Fotografias | — | **Nenhuma ainda** | Ver espaços abaixo |

Repetições/desatualização: nenhuma imagem repetida; a mascote aparece em Home e Parceiros (decisão do cliente: usar só a imagem 3D).

## Etapa 2 — Implementação (feita)

- **Sistema de espaços de imagem** (`window.FASTER_IMAGES` em `js/config.js`). Um espaço sem imagem fica **oculto**: o site não mostra caixas vazias e o layout não parte. Para ativar: guardar o ficheiro em `assets/img/...` e preencher `src`. Para ver onde cada imagem entra: abrir o site com `?slots=1`.
- **Ambientes sob ameaça:** cada cartão passa a ter fotografia própria (4:5) com o ícone sobreposto; sem foto, mantém o círculo com ícone.
- **Novo bloco "Como utilizar":** 3 passos com imagem por passo. Texto provisório baseado apenas no que a embalagem indica (ler o rótulo, locais indicados, fora do alcance de crianças); a aprovar.
- Preparados também: faixa de equipa em "Conheça a FASTER", duas imagens de aplicação no GEL FASTER, reunião em Parceiros, capas dos 3 vídeos por publicar.
- Imagens carregam com `loading="lazy"`, `decoding="async"` e `object-fit:cover`; se um ficheiro falhar, o espaço volta a ocultar-se.

### Decisões de design (e porquê)
1. **Hero sem fotografia de fundo.** Mascote + gel já são o foco; uma foto reduziria o contraste do título e a leitura. Fica o espaço para a mascote e a embalagem oficiais.
2. **Onde Encontrar sem fotos de lojas.** Mostrar lojas reais sugere pontos de venda oficiais que ainda não estão confirmados. Reservado para quando houver lista verificada.
3. **Contactos sem imagem.** A leitura dos contactos tem prioridade; fica como opcional (faixa institucional discreta).
4. **Fotografias só onde têm função:** ambientes (contexto de uso), aplicação (como se usa), equipa (credibilidade), parceiros (confiança comercial).

## Etapa 3 — Espaços para as imagens (lista completa)

Ficheiros em `assets/img/<pasta>/`. WebP, máx. ~150 KB cada.

| Espaço | Ficheiro | Tamanho | Conteúdo pretendido |
|---|---|---|---|
| `sobre-equipa` | `sobre/equipa-tecnicos.webp` | 1680×720 | Técnicos/equipa profissional |
| `amb-casa` | `ambientes/casa.webp` | 800×1000 | Cozinha doméstica limpa |
| `amb-escritorio` | `ambientes/escritorio.webp` | 800×1000 | Escritório/open space |
| `amb-mercearia` | `ambientes/mercearia.webp` | 800×1000 | Mercearia/loja de bairro |
| `amb-restaurante` | `ambientes/restaurante.webp` | 800×1000 | Cozinha profissional |
| `amb-escola` | `ambientes/escola.webp` | 800×1000 | Sala de aula |
| `amb-hospital` | `ambientes/hospital.webp` | 800×1000 | Corredor/enfermaria |
| `gel-aplicacao-1` | `produto/aplicacao-fresta.webp` | 1200×900 | Macro da aplicação numa fresta |
| `gel-aplicacao-2` | `produto/aplicacao-canto.webp` | 1200×900 | Aplicação num canto |
| `uso-1` | `uso/passo-1-rotulo.webp` | 1200×900 | Mãos a ler o rótulo |
| `uso-2` | `uso/passo-2-aplicar.webp` | 1200×900 | Aplicação em pequenos pontos |
| `uso-3` | `uso/passo-3-guardar.webp` | 1200×900 | Local seguro, fora do alcance de crianças |
| `parceiros-reuniao` | `parceiros/reuniao.webp` | 1200×800 | Reunião de comerciantes/distribuidores |
| `video-aplicar` | `videos/capa-como-aplicar.webp` | 1280×720 | Capa do vídeo |
| `video-prevenir` | `videos/capa-prevenir.webp` | 1280×720 | Capa do vídeo |
| `video-perguntas` | `videos/capa-perguntas.webp` | 1280×720 | Capa do vídeo |

Elementos oficiais (substituição direta, sem mexer no layout): logótipo (`assets/logo-dark.png`, `assets/logo-yellow.webp`), mascote (`assets/mascote-3d*.webp`), embalagem (`assets/produto-gel.webp`), ícones (`assets/icons/`).

## Imagens provisórias e fontes

**Nenhuma fotografia de terceiros foi integrada nesta versão.** A sessão de trabalho não tem acesso aos bancos de imagens (Unsplash, Pexels, Pixabay, Wikimedia). Quando houver acesso, cada imagem será registada aqui com: ficheiro, URL de origem, autor, licença e data.

| Ficheiro | Fonte (URL) | Autor | Licença | Verificado |
|---|---|---|---|---|
| (vazio) | | | | |

Critérios: licença que permita uso comercial sem atribuição obrigatória (Unsplash License, Pexels License, Pixabay Content License ou CC0); sem marca de água; mínimo 1600 px no lado maior; sem rostos reconhecíveis associados a alegações sobre a empresa (as fotos de "equipa" são provisórias e não podem ser apresentadas como a equipa real da FASTER).
