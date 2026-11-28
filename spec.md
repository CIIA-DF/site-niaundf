# SPEC — Site Institucional do NIAUnDF

> **Documento de contexto mestre (Source of Truth)**  
> Última revisão completa: **28/11/2026** · Branch auditada: `design-ciia` (commit `2eb9748`)  
> Repositório remoto: `https://github.com/CIIA-DF/site-niaundf.git`

Use este arquivo como referência em qualquer nova conversa ou tarefa de desenvolvimento. Ele consolida a arquitetura, as regras editoriais/institucionais inegociáveis, os contratos de dados, a infraestrutura de deploy e o diagnóstico técnico completo (bugs, pendências e melhorias) do site do **NIAUnDF**.

---

## 1. Visão Geral do Projeto

### 1.1 O que é
O site oficial do **NIAUnDF** (*Núcleo de Inteligência Artificial da Universidade do Distrito Federal Professor Jorge Amaury Maia Nunes*), braço acadêmico do **CIIA-DF** (*Centro Integrado de Inteligência Artificial do Distrito Federal*).

**Objetivo principal:** em até 2 minutos, qualquer visitante deve entender **o que é o núcleo, o que ele faz, onde quer chegar e como participar**, além de acessar os projetos, os sistemas já no ar, os materiais de divulgação e a situação oficial da criação na UnDF.

### 1.2 Públicos-alvo
| Público | O que busca | Onde encontra |
|---|---|---|
| Alunos de qualquer curso | Entrar em projetos, aprender IA, DataCamp gratuito | `index.html#participe`, `projetos.html` |
| Professores | Propor projetos, orientar, publicar, criar cursos | `index.html#participe`, `institucional.html` |
| Gestão UnDF / Conselheiros | Tramitação no SEI, Regimento V4, governança | `institucional.html` |
| Órgãos públicos e parceiros | Entregas, sistemas no ar, parcerias | `projetos.html`, `institucional.html#parcerias` |
| Imprensa e comunidade | Explicação simples, vídeos, podcasts e infográficos | `index.html`, `midia.html` |

### 1.3 Marcos e Datas Críticas
- **Tramitação oficial:** Processo SEI `04030-00001179/2025-55` (nove instâncias manifestadas; Regimento Interno Versão 4 consolidado em `16/11/2026`; próximo passo: deliberação no **CONSEPE**).
- **Prazo sugerido para publicação em HTTPS:** `09/12/2026`.
- **Evento de apresentação:** **Evento NIAUnDF e Extensão Curricularizada ESETI**, em `10/12/2026` (8h30 às 17h, auditório da UnDF, Campus Norte).

---

## 2. Regras Inegociáveis (Governança, Marca e Conteúdo)

Qualquer alteração de código, texto ou mídia **DEVE** respeitar integralmente estas regras:

1. **Grafia oficial:** o nome é **`NIAUnDF`** (sem hífen).
2. **Logos sempre sobre fundo branco:** logos do NIAUnDF (2026), UnDF, CIIA-DF e parceiros devem sempre aparecer sobre `background: #fff` (nunca direto sobre fundo azul/escuro sem caixa branca).
3. **NÃO afirmar que o núcleo já foi aprovado:** a criação oficial está em tramitação para deliberação no **CONSEPE** (todas as 9 instâncias já se manifestaram). Só alterar essa redação após confirmação formal da coordenação.
4. **Sem nomes de pessoas:** nunca publicar nomes de alunos ou professores, **exceto os dois coordenadores pro tempore previstos**: **Prof. Ricardo Sampaio** (Coordenador Geral) e **Prof. Adam Gontijo** (Vice-Coordenador Geral). Os demais aparecem apenas por papel.
5. **Nomes padronizados de obras e sistemas:**
   - Usar sempre **"Livro de proposições institucionais sobre IA"** (nunca "Livro Branco" em textos públicos).
   - Usar sempre **"BBSIA — Banco Brasileiro de Soluções de IA"** (nunca apenas a sigla solta na primeira menção/título).
   - Usar **"Observatório de IA"** e **"VigiaDengue"**.
6. **Fonte da verdade dos projetos:** o texto de `site/data/projetos.json` é gerado pela coordenação a partir do *vault* (scripts em `ferramentas/`, mantidos fora do repositório). Não inventar dados nem usar material do NotebookLM como fonte primária (o NotebookLM já errou nomes e vínculos de projetos). Não editar `projetos.json` manualmente sem alinhamento com a coordenação.
7. **Links apenas confirmados:** URL vazia (`""`) em `site/data/config.json` oculta o botão automaticamente. Nunca inventar subdomínios ou URLs.
8. **Mídia apenas após revisão humana:** itens em `site/data/midia.json` só são renderizados quando `"revisado": true`. Em produção, **nenhuma** peça pode ter `"revisado": true` sem revisão prévia da coordenação conferindo nomes, siglas, números, ausência de nomes de alunos/docentes e status no CONSEPE.
9. **Acessibilidade e Mobile-first:** todas as imagens com `alt`, contraste adequado (azul institucional sobre branco / branco sobre azul escuro), navegação por teclado e layout funcional a partir de `390px` de largura.

---

## 3. Arquitetura Técnica e Stack

- **Tipo:** Site 100% estático (HTML5, CSS3 e JavaScript ES6+ puros).
- **Zero dependências externas:** sem frameworks (React/Vue/etc.), sem etapa de build/bundler, sem CDN de fontes (usa `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`).
- **Separação conteúdo × código:** as páginas HTML fornecem a casca e os textos institucionais fixos; todo conteúdo dinâmico (sistemas no ar, catálogo de projetos, página individual de projeto, documentos, canais e mídia) é carregado via `fetch(..., { cache: "no-cache" })` de `site/data/*.json` pelo script único `site/assets/js/site.js`.
- **Requisito de execução local:** **não funciona via `file://`** (CORS bloqueia `fetch` de JSON local). Rodar sempre via HTTP:
  ```bash
  cd site
  python -m http.server 8000
  # abrir http://localhost:8000
  ```
- **Cache-busting manual:** todas as 5 páginas importam `assets/css/site.css?v=3` e `assets/js/site.js?v=3`. Ao alterar CSS ou JS para produção, incrementar o parâmetro `?v=X` nas 5 páginas HTML.

---

## 4. Estrutura do Repositório e Controle de Versão

### 4.1 Branches Git (Estado em 28/11/2026)
- **`main`** (`8073369`): versão inicial (v1) + `README.md` na raiz com prints antigos (anteriores ao redesign).
- **`design-ciia`** (`2eb9748` — **branch ativa**): redesign visual alinhado ao portal do CIIA-DF (v3), incluindo foto de Brasília no herói, logos oficiais de parceiros, ícones SVG para todos os 18 projetos, seção dedicada de Reels 9:16, lightbox com zoom para diagramas e player de áudio customizado.
- **Alteração local não commitada (em `design-ciia`):** `site/index.html` teve removida a linha `<span class="selo">Universidade do Distrito Federal · braço acadêmico do CIIA-DF</span>` do herói.

### 4.2 Árvore de Arquivos
```text
NIAUnDF_Site/
├── spec.md                                 ← este documento de contexto mestre
├── README.md                               ← guia técnico e prévia visual no GitHub
├── 00_LEIA-ME_Proposta_Site_NIAUnDF.html   ← proposta institucional autocontida (HTML + imagens base64)
├── .gitignore                              ← ignora *.zip, .DS_Store, Thumbs.db
├── site.zip                                ← arquivo local (~258 MB, ignorado pelo Git)
├── servidor/
│   └── nginx_niaundf.conf                  ← configuração Nginx de produção (HTTPS, cache, mp4, gzip)
└── site/                                   ← pasta servida em /var/www/niaundf/site
    ├── index.html                          ← Página inicial
    ├── projetos.html                       ← Catálogo filtrável por frente / NIASci
    ├── projeto.html                        ← Template dinâmico (?id=<id>)
    ├── institucional.html                  ← Tramitação SEI, regimento, coordenação, NIASci, parcerias, publicações
    ├── midia.html                          ← Vídeos 16:9, Reels 9:16, Podcasts, Diagramas e Documentos
    ├── assets/
    │   ├── css/site.css                    ← Folha de estilo única (v3, alinhada ao CIIA-DF)
    │   ├── js/site.js                      ← Script único (layout global, dados, player, lightbox)
    │   └── img/
    │       ├── niaundf.jpg                 ← Logo NIAUnDF (2026) + favicon + og:image
    │       ├── undf.png                    ← Logo UnDF (rodapé)
    │       ├── ciia.png                    ← Logo CIIA-DF (rodapé e parcerias)
    │       ├── hero-brasilia.jpg           ← Imagem de fundo do herói da home (594 KB)
    │       ├── parceiros/                  ← fapdf.png, ibict.png, gdf.png, escs.webp, enap.png, inpi.jpg
    │       └── projetos/                   ← 18 SVGs (<id>.svg) + acompanhamento-projetos.png (não usado)
    ├── data/
    │   ├── config.json                     ← URLs de sistemas no ar, canais sociais e documentos
    │   ├── projetos.json                   ← Frentes e catálogo dos 18 itens (19 projetos)
    │   └── midia.json                      ← Inventário completo de mídia (51 itens)
    ├── docs/prints/                        ← Prints usados no README.md (desatualizados vs design-ciia)
    └── midia/                              ← Arquivos pesados (~250 MB): videos/, audios/, infograficos/, slides/, relatorios/
        └── LEIA-ME_midia.md                ← Checklist de revisão de cada peça do NotebookLM
```

---

## 5. Design System, Páginas e Componentes

### 5.1 Identidade Visual (Paleta CIIA-DF em `site.css`)
- `--azul-escuro: #00335f` (títulos, herói, rodapé, bordas de destaque, botões primários)
- `--azul: #1458a8` (links, números em destaque, hover CTA, linha do tempo)
- `--azul-claro: #eaf3fa` (seções alternadas `section.alt` e etiquetas)
- `--azul-borda: #cfe0ef` · `--fundo: #ffffff` · `--fundo-alt: #f3f7fb`
- `--texto: #1b2433` · `--texto-suave: #4f5d6e`
- Largura máxima: `--largura: 1280px` · Bordas sutis `--raio: 4px` · Breakpoints: `960px` (3→2 colunas) e `820px` (menu hambúrguer e 1 coluna).
- Badges de estado/núcleo: `.etiqueta` (NIAUnDF), `.etiqueta.niasci` (verde-petróleo `#0d5c4f`), `.etiqueta.saude` (vermelho `#8a1f1f`), `.etiqueta.noar` (verde `#1d6b2a`), `.etiqueta.reel` (índigo `#1e3a8a`).

### 5.2 Layout Global Injetado (`site.js`)
Injetado automaticamente em todas as 5 páginas:
- **Header sticky (`.topo`):** logo NIAUnDF (`assets/img/niaundf.jpg`) + menu (`Início`, `Projetos`, `Institucional`, `Mídia`, e botão CTA `Participe` apontando para `index.html#participe`). Destaca página ativa com `aria-current="page"`. Em `≤ 820px`, recolhe no botão `Menu`.
- **Footer (`.rodape-site`):** logos `NIAUnDF`, `UnDF` e `CIIA-DF` dentro de caixas brancas, texto institucional oficial, coordenação pro tempore e parágrafo `#canais` preenchido a partir de `config.json`.
- **Lightbox global (`.lightbox`):** modal em tela cheia disparado por qualquer elemento `[data-lightbox]` com controles de zoom (`50%` a `250%` em passos de `25%`), link opcional `"Ver projeto →"`, link `"Abrir arquivo original ↗"` e fechamento via botão, clique no fundo ou tecla `Escape`.

### 5.3 Mapa das 5 Páginas
1. **`index.html` (Início):**
   - Herói com foto de Brasília (`.heroi.heroi-foto`) e CTAs (`Ver os projetos`, `Como participar`).
   - Seções estáticas: *O que é o NIAUnDF* (4 pilares), *Objetivos* (6 finalidades do regimento), *Onde queremos chegar*, *O núcleo em números* (`19` projetos, `88` alunos, `21` professores, `11` autores — hardcoded no HTML), *Quatro frentes de projetos* (links com hash para `projetos.html#<frente>`).
   - Seção dinâmica `#destaque-noar`: exibe projetos com `link` em `config.json` que tenham `url` não vazia e `!externo`.
   - Blocos *NIASci* e *Com o CIIA-DF*, *Evento de 10/12/2026* e *Participe* (`#participe`).
2. **`projetos.html` (Catálogo de Projetos):**
   - Barra de filtros `#filtros`: `Todos`, as 4 frentes de `projetos.json` e `Só NIASci`. Sincroniza com `location.hash` (`#formacao`, `#gestao`, `#saude`, `#ciencia`, `#NIASci`).
   - Ao selecionar uma frente (exceto `todos`), renderiza `#midia-frente` com podcasts, infográficos, vídeos e relatórios daquela frente (`!x.projeto`).
   - Renderiza cards com ícone SVG, etiquetas (núcleo, `● no ar`, `Diagrama(s)`, `Vídeo`), título, chamada e link para `projeto.html?id=<id>`.
3. **`projeto.html` (Página de Projeto Individual):**
   - Lê `?id=<id>` da querystring, busca em `projetos.json`, atualiza `document.title`.
   - Herói com logo SVG, selo clicável da frente, título, chamada e botão de acesso ao sistema (se `s.url` existir em `config.json`, inclusive se `externo: true`).
   - Corpo em 2 colunas (`.projeto-corpo`): conteúdo principal (aviso se `em_preparacao`, diagramas/vídeos do projeto, seções HTML `problema`, `fazemos`, `resultados`, `parceiros`, `participar`, e materiais da frente) + `<aside>` sticky com frente, modalidade e `nucleo_html`.
4. **`institucional.html` (Institucional):**
   - Linha do tempo (`.tempo`) da criação oficial no SEI (`20/09/2024` até `Próximo — deliberação no CONSEPE`).
   - Documentos dinâmicos via `[data-doc="regimento"]` e `[data-doc="minuta_niasci"]` (lidos de `config.json`; quando `url` é `""`, exibe `"— publicação em breve."`).
   - Coordenação pro tempore, funcionamento (Assembleia, Conselho, Coordenação, Ética/LGPD), NIASci, 6 cards de Parcerias com logos oficiais (`CIIA-DF`, `FAPDF`, `IBICT`, `GDF`, `ESCS`, `ENAP e INPI`) e Publicações (`livro_branco`, `livro_verde`).
5. **`midia.html` (Biblioteca de Mídia):**
   - Consome `data/midia.json` filtrando por `temMidia(x) = (x.arquivo || x.youtube) && x.revisado === true`.
   - 5 seções:
     1. `#m-videos`: vídeos horizontais (`!v.vertical`), suportando embed `youtube-nocookie.com` (se `v.youtube` preenchido) ou `<video>` local em `.palco-video` (16:9).
     2. `#m-reels`: vídeos verticais (`v.vertical === true`) em grade `.g-reels` com moldura `.palco-reel` (9:16).
     3. `#m-audios`: player customizado (`.player-audio`) com play/pause, pausa automática de outros players, scrubber de tempo, seletor de velocidade (`1x`, `1.25x`, `1.5x`, `2x`) e botão de download.
     4. `#m-infograficos`: grade `.galeria` de cartões com preview e abertura no Lightbox em tela cheia.
     5. `#m-documentos`: cards para PDFs/slides e relatórios `.md`.

---

## 6. Contratos de Dados (`site/data/*.json`)

### 6.1 `site/data/config.json`
Controla URLs externas, canais e documentos oficiais:
- **`sistemas`**:
  - `acompanhamento_projetos`: `https://pla.niaundf.cloud` *(no ar)*
  - `elattes`: `https://fapdf.elattes.com.br` *(no ar — instância de trabalho; trocar pela instância UnDF se houver)*
  - `lupa_digital`: `https://lupadigital.niaundf.cloud/` *(no ar)*
  - `hermes`: `https://niaundf.cloud/` *(no ar — **ver alerta de conflito de domínio na Seção 8**)*
  - `seia`: `""` *(pendente)*
  - `bbsia`: `""` *(pendente)*
  - `observatorio`: `https://iafuturo.ibict.br` (`externo: true`)
  - `datacamp`: `""` (`externo: true`, pendente)
- **`canais`**: `youtube`, `instagram`, `email` — **todos vazios (`""`) atualmente**.
- **`documentos`**: `regimento`, `minuta_niasci`, `livro_branco`, `livro_verde` — **todos com `url: ""` atualmente**.

### 6.2 `site/data/projetos.json`
Atualizado em `2026-11-25`. Contém `frentes` (4 chaves) e `projetos` (**18 páginas representando 19 projetos**, pois SIS-ARBO e EPHIC dividem uma página):

| Frente | IDs dos Projetos | Observações |
|---|---|---|
| `formacao` (Formação de pessoas) | `ia-para-universitarios`, `seia`, `ia-com-responsabilidade` | 3 páginas |
| `gestao` (IA na gestão pública) | `hermes`, `acompanhamento-projetos`, `mmi`, `bbsia`, `sedes`, `governanca-ia` | 6 páginas |
| `saude` (IA na saúde) | `sis-arbo-ephic`, `vigiadengue`, `spa`, `simulacao-aedes` | 4 páginas (`spa` e `simulacao-aedes` com `em_preparacao: true`) |
| `ciencia` (Ciência da ciência / NIASci) | `elattes`, `bases-cientificas`, `lupa-digital`, `patentes`, `observatorio` | 5 páginas (todos com `nucleo: "NIASci"`) |

Cada objeto de projeto suporta: `id`, `titulo`, `chamada`, `frente`, `frente_nome`, `nucleo`, `modalidade`, `link` (chave em `config.sistemas` ou `null`), `problema_html`, `fazemos_html`, `resultados_html`, `parceiros_html`, `participar_html`, `nucleo_html`, e opcional `em_preparacao` (boolean).
**Dependência implícita:** todo projeto exige o arquivo `site/assets/img/projetos/<id>.svg`. Todos os 18 SVGs existem atualmente.

### 6.3 `site/data/midia.json`
Total de **51 itens cadastrados** (todos os arquivos físicos existem em `site/midia/` e todas as referências de `projeto` são válidas):
- `videos`: **14** (7 Reels verticais `R01`–`R07` + 1 vídeo institucional `V01` + 6 vídeos curtos de projetos `V26`–`V31`). Nenhum usa o campo `youtube` ainda.
- `audios`: **7** (3 institucionais/debate `A01`, `A02`, `A03b` + 4 por frente `A11`–`A14`, formato `.m4a`).
- `infograficos`: **21** (3 de frentes `F1`, `F3`, `F4` + 1 do Livro `I04b` + 17 de projetos `P01`–`P17`, formato `.png`).
- `documentos`: **9** (1 PDF de slides `S02` + 8 relatórios em Markdown `T01`, `T02`, `T04`, `T11`–`T15`).

---

## 7. Infraestrutura e Deploy (VPS Hostinger + Nginx)

Referência: `servidor/nginx_niaundf.conf`.
- **Diretório raiz no servidor:** `/var/www/niaundf/site` (`index index.html`).
- **Política de cache no Nginx:**
  - `/data/`: `Cache-Control "no-cache"` (atualizações em JSON aparecem imediatamente).
  - `/midia/`: `Cache-Control "public, max-age=604800"` (7 dias) + diretiva `mp4;` (suporte a range/seek em vídeos).
  - `/assets/`: `Cache-Control "public, max-age=86400"` (1 dia).
- **Segurança e compressão:** HTTPS obrigatório (301 da porta 80 para 443), `http2`, `X-Content-Type-Options nosniff`, `Referrer-Policy strict-origin-when-cross-origin`, `gzip` para CSS/JS/JSON/SVG.
- **Fluxo de publicação na VPS:**
  1. Clonar o repositório em `/var/www/niaundf` (ou fazer `git checkout` da branch aprovada — hoje `design-ciia` precisa ser mesclada em `main` antes!).
  2. Configurar DNS apontando para o IP da VPS e emitir certificado com `certbot --nginx`.
  3. Aplicar as diretivas de `servidor/nginx_niaundf.conf`, testar com `sudo nginx -t` e recarregar com `sudo systemctl reload nginx`.

---

## 8. Review Completo da Aplicação — Achados, Bugs e Pendências

Auditoria realizada em `28/11/2026` sobre HTML, CSS, JS, JSONs, mídia, acessibilidade, performance e governança.

### 🔴 Crítico (Resolver antes de publicar em produção)

1. **Mídia liberada sem revisão formal da coordenação (`site/data/midia.json`)**
   - Atualmente `"_revisado_por": "Visualização local ativada"` e **todos os 51 itens estão com `"revisado": true`**.
   - Segundo `site/midia/LEIA-ME_midia.md`, vídeos e áudios ainda **não foram assistidos/ouvidos** e peças anteriores a 26/11 podem conter termos proibidos (`"Livro Branco"`, `"BBSIA"` sem nome completo) ou erros factuais do NotebookLM.
   - **Ação:** voltar `"revisado": false` para tudo que não foi formalmente aprovado antes do deploy em produção.

2. **Conflito potencial de domínio (`niaundf.cloud`)**
   - Em `servidor/nginx_niaundf.conf`, o domínio sugerido para o site institucional é `niaundf.cloud`.
   - Em `site/data/config.json`, `hermes` (Benchmark SEI) já aponta para `https://niaundf.cloud/`.
   - **Ação:** confirmar com a coordenação qual endereço ficará para o site principal e qual subdomínio ficará para o Benchmark Hermes (ex.: `benchmark.niaundf.cloud` ou `hermes.niaundf.cloud`).

3. **Nota interna de desenvolvimento visível na Home (`site/index.html`, linhas 142–143)**
   - Texto público atual: `"Números de novembro de 2026. Atualize em index.html quando a coordenação divulgar novos."`
   - **Ação:** remover a segunda frase (deixar apenas `"Números de novembro de 2026."`).

4. **Placeholders vazios e notas internas em `site/data/projetos.json`**
   - Vários textos têm frases cortadas terminando em `: .` ou espaço antes do ponto final (resquício de remoção de marcadores do vault) e notas técnicas internas expostas:
     - `ia-para-universitarios`: `"Links:  até as páginas serem publicadas."` e `"pelo link de convite ."`.
     - `seia`: `"Resultado da validação com docentes e estudantes: ."`, `"Parceria com professores da pedagogia para o grupo consultivo: ."`, e nota interna `"(item C1 da crítica do código, 26/11)"`.
     - `hermes`: `"Resultados comparativos da Camada 1 e artigo: ."`.
     - `acompanhamento-projetos`: `"Resultado da validação com docentes e alunos: ."`, `"que o projeto vai conversar ."`, e URL `https://pla.niaundf.cloud` em texto puro (sem tag `<a>`).
     - `sis-arbo-ephic`: `"entregue em 10/12/2026 ."`, `"resultados de bancada: ."`, `"Primeira versão da interface do EPHIC: ."`, `"ações contra as arboviroses ."`.
     - `bases-cientificas`: `"amostra consultada nas duas bases: ."`, `"com escuta de docentes: ."`, `"no grupo consultivo previsto ."`.
     - `lupa-digital`: `"Lupa no servidor do NIAUnDF: ."` (apesar de a URL já estar em `config.json`) e `"Parceiro externo: ."`.
     - `patentes`: `"Protótipo navegável no Figma e documentação de requisitos: ."`, `"Não há instrumento formal de parceria registrado ."`, e referência interna `"(roteiro do Prof. Adam, seção 1.1)"`.
     - `observatorio`: `"diagnóstico do território e oficina piloto: ."`.
   - **Ação:** corrigir na origem (vault da coordenação) e regenerar `projetos.json`.

5. **Canais de contato vazios (`site/data/config.json`)**
   - Diversos projetos dizem `"Fale com a coordenação do NIAUnDF (contato abaixo)."`, mas `canais.email`, `canais.youtube` e `canais.instagram` estão todos vazios (`""`), deixando o rodapé sem nenhum meio de contato.
   - **Ação:** preencher pelo menos `canais.email` após confirmação da coordenação.

6. **Branch `design-ciia` não mesclada na `main` + alteração pendente em `index.html`**
   - Todo o redesign visual v3 está na branch `design-ciia`, enquanto `main` ainda está na v1. Há também uma remoção não commitada do `<span class="selo">` em `site/index.html`.
   - **Ação:** decidir se mantém ou restaura o selo no herói, commitar e fazer merge de `design-ciia` → `main`.

---

### 🟡 Médio (Bugs de UI/UX, Acessibilidade e Consistência)

7. **Relatórios `.md` abertos como texto bruto / download (`midia.html` e `projetos.html`)**
   - 8 dos 9 itens em `midia.json -> documentos` apontam para arquivos `.md` (`site/midia/relatorios/T*.md`). Ao clicar em `"Abrir documento ↗"`, o navegador baixa o arquivo ou exibe Markdown puro sem formatação.
   - **Ação recomendada:** converter esses relatórios para PDF ou HTML estilizado (ou criar uma pequena página leitora `documento.html` com parser Markdown leve).

8. **Lightbox promete arraste (`cursor: grab`), mas não implementa drag-to-pan (`site.css` / `site.js`)**
   - `site.css` estiliza `.lightbox-palco` com `cursor: grab` e `.arrastando { cursor: grabbing }`, mas `site.js` não possui listeners de mouse/pointer para arrastar a imagem ampliada.
   - **Ação:** implementar drag-to-scroll no `#lb-palco` em `site.js` ou remover os cursores `grab`/`grabbing`.

9. **Bug potencial com hash inválido em `projetos.html` (`site.js`, linha 302)**
   - `filtros.querySelector('[data-f="' + ini + '"]')` lança `DOMException` se o hash contiver caracteres especiais (ex.: aspas), quebrando a inicialização da página.
   - **Ação:** substituir por busca segura via `Array.from(filtros.querySelectorAll("button")).find((b) => b.dataset.f === ini)`.

10. **Estado de erro em `projeto.html` sem container `.wrap` (`site.js`, linha 309)**
    - Quando `?id=` está ausente ou não existe, o HTML inserido (`<p>Projeto não encontrado...</p>`) fica fora de `<section><div class="wrap">`, colado na margem esquerda da tela.

11. **Menu mobile não fecha ao clicar em "Participe" na Home (`site.js`, linha 25–28)**
    - Em `index.html` no celular (`≤ 820px`), clicar em `Participe` (`index.html#participe`) rola até a seção, mas deixa o menu aberto cobrindo parte da tela.
    - **Ação:** fechar `.menu.aberto` e atualizar `aria-expanded="false"` ao clicar em qualquer link dentro de `#menu`.

12. **Link externo sem `rel="noopener"` (`site.js`, linha 260)**
    - Em `renderMidiaFrente`, `<a ... target="_blank">Abrir relatório</a>` está sem `rel="noopener"`.

13. **Acessibilidade de teclado e foco**
    - Falta estilo explícito de `:focus-visible` em `site.css` para botões, filtros, controles do player de áudio e links.
    - No Lightbox (`site.js`), falta `aria-labelledby="lb-titulo"`, mover foco para o modal ao abrir e restaurar o foco ao elemento de origem ao fechar.
    - `.diagrama-moldura` é um `<div>` clicável sem papel semântico de botão (mitigado pelo botão `"Visualizar em tela cheia"` logo abaixo, mas vale adicionar `role="button" tabindex="0"` ou deixar o clique restrito ao botão/link).

14. **Capitalização inconsistente em títulos de `midia.json`**
    - Áudios iniciando em minúscula: `"o NIAUnDF, o CIIA e a UnDF"`, `"a criação oficial do núcleo na UnDF"`.
    - Documentos iniciando em minúscula: `"abertura do evento de 10/12"`, `"situação institucional do NIAUnDF e parceria com o CIIA"`.
    - Grafias variadas em `projetos.json`: `eLattes` vs `e-Lattes`, `Ibict` vs `IBICT`, `FAP-DF` vs `FAPDF`.

15. **Documentação e prints desatualizados**
    - Os prints em `site/docs/prints/*.png` (usados no `README.md`) e as imagens embutidas em `00_LEIA-ME_Proposta_Site_NIAUnDF.html` refletem o visual antigo (`main`), não o novo design CIIA (`design-ciia`).
    - Em `README.md` (linha 69), o link `../servidor/nginx_niaundf.conf` ainda usa `../` de quando o README ficava dentro de `site/`; agora na raiz deve ser `servidor/nginx_niaundf.conf`.

---

### 🟢 Baixo (Performance, SEO e Higiene do Repositório)

16. **Peso excessivo dos infográficos e mídia no Git (~250 MB)**
    - Os 21 infográficos em `site/midia/infograficos/*.png` têm **3,5 MB a 5,1 MB cada (~90 MB no total)**. Mesmo com `loading="lazy"`, a página `midia.html` transfere dezenas de MB.
    - **Ação recomendada:** gerar versões otimizadas (WebP ou PNG comprimido para exibição na grade + original em alta resolução apenas no Lightbox / download) e migrar os vídeos `.mp4` para o YouTube do núcleo usando o campo `youtube` em `midia.json`.

17. **SEO / Open Graph incompleto**
    - Apenas `index.html` tem tags `og:*`, e `og:image` usa URL relativa (`assets/img/niaundf.jpg`) — redes sociais exigem URL absoluta (`https://dominio/assets/img/niaundf.jpg`) após definição do domínio.
    - `projeto.html` não possui `<meta name="description">`.

18. **Código e arquivos órfãos**
    - `site/assets/img/projetos/acompanhamento-projetos.png` não é referenciado em nenhum lugar (o site usa `acompanhamento-projetos.svg`).
    - Classe `.heroi-local` em `site.css` (linhas 50 e 193) não é utilizada em nenhum HTML.
    - Subtítulo de `midia.html` (linha 50) cita `"dos 17 projetos"` — convém manter coerência com `"19 projetos (18 páginas)"` ou explicar que são 17 diagramas de projetos (os 2 em preparação ainda não possuem diagrama).

---

## 9. Checklist de Pronto para Produção (Definition of Done)

- [ ] Domínio principal do site definido com a coordenação e sem conflito com o Benchmark Hermes.
- [ ] Merge de `design-ciia` na `main` concluído (decidindo sobre o `<span class="selo">` em `index.html`).
- [ ] DNS apontado, Nginx configurado com `servidor/nginx_niaundf.conf` e HTTPS ativo via Certbot.
- [ ] `config.json` revisado com URLs confirmadas (`seia`, `bbsia`, `elattes`, `lupa_digital`, `hermes`, `acompanhamento_projetos`, `datacamp`) e pelo menos `canais.email` preenchido.
- [ ] `projetos.json` regenerado sem placeholders (`: .`) nem notas internas.
- [ ] Nota interna removida de `site/index.html` (linha 142).
- [ ] `midia.json` com `"revisado": true` **apenas** nas peças efetivamente revisadas pela coordenação (e vídeos no YouTube quando o canal for criado).
- [ ] Documentos da seção `Institucional` (`regimento`, `minuta_niasci`, livros) linkados apenas mediante autorização.
- [ ] Teste de acessibilidade (Lighthouse Accessibility sem erros, navegação por teclado) e teste responsivo em `390px`.
- [ ] Prints do `README.md` e de `00_LEIA-ME_Proposta_Site_NIAUnDF.html` atualizados após finalizar o visual.

---

## 10. Guia Rápido de Manutenção (para Agentes e Equipe)

- **Alterar texto de projeto:** editar no vault da coordenação e regenerar `site/data/projetos.json` (evitar edição manual divergente).
- **Adicionar novo projeto:** adicionar entrada em `site/data/projetos.json` **e** criar o ícone correspondente em `site/assets/img/projetos/<id>.svg`.
- **Ativar/alterar link de sistema no ar ou canal:** editar `site/data/config.json`.
- **Publicar/ocultar mídia:** ajustar `"revisado": true/false` em `site/data/midia.json`. Para vídeo do YouTube, preencher `"youtube": "<VIDEO_ID>"`. Para vídeo vertical (9:16), usar `"vertical": true`.
- **Alterar CSS ou JS:** editar `site/assets/css/site.css` ou `site/assets/js/site.js` e incrementar `?v=3` → `?v=4` em todas as 5 páginas (`index.html`, `projetos.html`, `projeto.html`, `institucional.html`, `midia.html`).
- **Atualizar prints da documentação:** subir servidor local (`python -m http.server`) em `site/` e capturar as 5 páginas (`index.html`, `projetos.html`, `projeto.html?id=elattes`, `institucional.html`, `midia.html`).
