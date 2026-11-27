# Site do NIAUnDF — código

Site estático: HTML, CSS e JavaScript puros, sem build e sem framework. O conteúdo fica em `data/*.json`;
as páginas só leem esses arquivos. Para mudar um texto de projeto ou um link, mexa no JSON, não no HTML.

## Rodar localmente

```bash
cd site
python3 -m http.server 8000
# abrir http://localhost:8000
```

Abrir o `index.html` direto do disco não funciona: o navegador bloqueia a leitura dos JSON fora de HTTP.

## Estrutura

```
site/
├── index.html          início: o que é, objetivos, onde quer chegar, números, frentes, sistemas no ar, NIASci, CIIA, evento, participe
├── projetos.html       catálogo com filtro por frente e por núcleo
├── projeto.html        página de um projeto (projeto.html?id=elattes)
├── institucional.html  criação oficial, documentos, coordenação, funcionamento, NIASci, parcerias, publicações
├── midia.html          vídeos, podcasts, infográficos e documentos
├── assets/css/site.css estilo único (paleta azul institucional, variáveis no :root)
├── assets/js/site.js   monta topo, rodapé e preenche as páginas a partir dos JSON
├── assets/img/         logos NIAUnDF (2026), UnDF e CIIA, sempre sobre fundo branco
├── data/projetos.json  os projetos (gerado pela coordenação a partir do vault; não editar à mão sem avisar)
├── data/config.json    endereços dos sistemas no ar, canais e documentos institucionais
├── data/midia.json     biblioteca de mídia
└── midia/              vídeos, áudios, infográficos, relatórios e slides do NotebookLM (lista em midia/LEIA-ME_midia.md)
```

## Prévia das páginas

### Início (`index.html`)

![Página inicial do NIAUnDF](site/docs/prints/01_inicio.png)

### Projetos (`projetos.html`)

![Catálogo de projetos do NIAUnDF](site/docs/prints/02_projetos.png)

### Projeto (`projeto.html?id=elattes`)

![Página individual de projeto — e-Lattes](site/docs/prints/03_projeto.png)

### Institucional (`institucional.html`)

![Página institucional do NIAUnDF](site/docs/prints/04_institucional.png)

### Mídia (`midia.html`)

![Biblioteca de mídia do NIAUnDF](site/docs/prints/05_midia.png)

## Regras que não mudam

- **Logos sempre sobre fundo branco.** O nome é **NIAUnDF**, sem hífen.
- **Sem nome de pessoas** além dos coordenadores (Prof. Ricardo Sampaio e Prof. Adam Gontijo). Alunos e
  professores aparecem por papel.
- **Não diga que o núcleo foi aprovado.** A criação está em vias de ir ao CONSEPE; o texto institucional
  diz isso e só muda quando a coordenação avisar.
- **Endereço só confirmado.** Link vazio em `config.json` some sozinho; não invente subdomínio.
- **Mídia só revisada.** Item em `midia.json` só aparece com `"revisado": true`.
- Acessibilidade: `alt` em toda imagem, contraste do azul sobre branco, navegação por teclado.

## Publicar

Ver `../servidor/nginx_niaundf.conf`. Copie a pasta `site/` para `/var/www/niaundf/site` e recarregue o
nginx. Mídia pesada (vídeo) vai em `site/midia/`; se passar de alguns GB, prefira subir os vídeos no YouTube
do núcleo e colocar o ID em `midia.json` (campo `youtube`).
