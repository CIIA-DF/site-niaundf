/* NIAUnDF: script único. Monta topo e rodapé, lê data/*.json e preenche as páginas.
   Precisa ser servido por HTTP (nginx, ou "python3 -m http.server" para testar). */
(function () {
  const PAGINAS = [
    ["index.html", "Início"],
    ["projetos.html", "Projetos"],
    ["institucional.html", "Institucional"],
    ["midia.html", "Mídia"],
    ["index.html#participe", "Participe"],
  ];
  const atual = location.pathname.split("/").pop() || "index.html";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const json = (u) => fetch(u, { cache: "no-cache" }).then((r) => r.json());

  // Topo e rodapé
  const ICONE_MENU = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  const topo = document.createElement("header");
  topo.className = "topo";
  topo.innerHTML = `<div class="wrap">
      <a class="marca" href="index.html"><img src="assets/img/niaundf.jpg" alt="Logo NIAUnDF"><span>NIAUnDF</span></a>
      <button class="menu-botao" aria-expanded="false" aria-controls="menu">${ICONE_MENU}<span>Menu</span></button>
      <nav class="menu" id="menu">${PAGINAS.map(([h, t]) => `<a href="${h}"${h === atual ? ' aria-current="page"' : ""}${h === "index.html#participe" ? ' class="cta-topo"' : ""}>${t}</a>`).join("")}</nav>
    </div>`;
  document.body.prepend(topo);
  const btnMenu = $(".menu-botao", topo);
  const navMenu = $("#menu", topo);
  const alternarMenu = (forcar) => {
    const aberto = typeof forcar === "boolean" ? forcar : !navMenu.classList.contains("aberto");
    navMenu.classList.toggle("aberto", aberto);
    btnMenu.setAttribute("aria-expanded", String(aberto));
    $("span", btnMenu).textContent = aberto ? "Fechar" : "Menu";
  };
  btnMenu.addEventListener("click", () => alternarMenu());
  navMenu.addEventListener("click", (e) => {
    if (e.target.closest("a") && navMenu.classList.contains("aberto")) alternarMenu(false);
  });
  const rod = document.createElement("footer");
  rod.className = "rodape-site";
  rod.innerHTML = `<div class="wrap">
      <div class="logos"><img src="assets/img/niaundf.jpg" alt="NIAUnDF"><img src="assets/img/undf.png" alt="UnDF"><img src="assets/img/ciia.png" alt="CIIA-DF"></div>
      <p><strong>NIAUnDF</strong>: Núcleo de Inteligência Artificial da Universidade do Distrito Federal Professor Jorge Amaury Maia Nunes.<br>
      Coordenação pro tempore prevista para a instalação: Prof. Ricardo Sampaio e Prof. Adam Gontijo.</p>
      <p id="canais"></p>
    </div>`;
  document.body.append(rod);

  // Lightbox global para diagramas e infográficos
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = `
    <div class="lightbox-topo">
      <p class="lightbox-titulo" id="lb-titulo"></p>
      <div class="lightbox-controles">
        <button type="button" data-zoom="menos" title="Diminuir zoom">− Zoom</button>
        <button type="button" data-zoom="reset" id="lb-nivel">100%</button>
        <button type="button" data-zoom="mais" title="Aumentar zoom">+ Zoom</button>
        <a id="lb-proj" href="#" hidden>Ver projeto →</a>
        <a id="lb-orig" href="#" target="_blank" rel="noopener">Abrir arquivo original ↗</a>
        <button type="button" class="lb-fechar" data-zoom="fechar">Fechar</button>
      </div>
    </div>
    <div class="lightbox-palco" id="lb-palco">
      <img id="lb-img" src="" alt="">
    </div>`;
  document.body.append(lb);

  let zoomAtual = 100;
  const imgLb = $("#lb-img", lb);
  const nivelLb = $("#lb-nivel", lb);
  const aplicaZoom = (z) => {
    zoomAtual = Math.max(50, Math.min(250, z));
    imgLb.style.width = `${zoomAtual}%`;
    nivelLb.textContent = `${zoomAtual}%`;
  };
  const abrirLightbox = (src, titulo, projId) => {
    imgLb.src = src;
    imgLb.alt = titulo || "Diagrama";
    $("#lb-titulo", lb).textContent = titulo || "Diagrama";
    $("#lb-orig", lb).href = src;
    const lp = $("#lb-proj", lb);
    if (projId) { lp.href = `projeto.html?id=${encodeURIComponent(projId)}`; lp.hidden = false; }
    else { lp.hidden = true; }
    aplicaZoom(100);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  };
  const fecharLightbox = () => {
    lb.hidden = true;
    imgLb.src = "";
    document.body.style.overflow = "";
  };
  lb.addEventListener("click", (e) => {
    const b = e.target.closest("[data-zoom]");
    if (b) {
      const acao = b.dataset.zoom;
      if (acao === "mais") aplicaZoom(zoomAtual + 25);
      else if (acao === "menos") aplicaZoom(zoomAtual - 25);
      else if (acao === "reset") aplicaZoom(zoomAtual === 100 ? 150 : 100);
      else if (acao === "fechar") fecharLightbox();
      return;
    }
    if (e.target === $("#lb-palco", lb)) fecharLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden && e.key === "Escape") fecharLightbox();
  });
  document.addEventListener("click", (e) => {
    const gatilho = e.target.closest("[data-lightbox]");
    if (!gatilho) return;
    e.preventDefault();
    abrirLightbox(gatilho.dataset.lightbox, gatilho.dataset.titulo, gatilho.dataset.projeto);
  });

  // Player de áudio customizado (delegação global)
  const fmtTempo = (seg) => {
    if (!isFinite(seg) || seg < 0) return "0:00";
    const m = Math.floor(seg / 60);
    const s = Math.floor(seg % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };
  const ICONE_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
  const ICONE_PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
  const ICONE_MIC = '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>';

  const renderAudioCard = (a, rotuloExtra = "Podcast NIAUnDF") => `
    <article class="cartao cartao-audio">
      <div class="audio-topo">
        <div class="audio-icone" aria-hidden="true">${ICONE_MIC}</div>
        <div class="audio-info">
          <span class="etiqueta">${esc(rotuloExtra)}</span>
          <h3>${esc(a.titulo)}</h3>
        </div>
      </div>
      <div class="player-audio" data-src="${esc(a.arquivo)}">
        <audio preload="metadata" src="${esc(a.arquivo)}"></audio>
        <button type="button" class="audio-btn-play" aria-label="Reproduzir ou pausar">${ICONE_PLAY}</button>
        <div class="audio-trilha">
          <input type="range" class="audio-barra" min="0" max="100" value="0" step="0.1" aria-label="Posição do áudio">
          <div class="audio-tempos"><span class="t-atual">0:00</span><span class="t-total">--:--</span></div>
        </div>
        <button type="button" class="audio-vel" title="Velocidade de reprodução">1x</button>
        <a class="audio-dl" href="${esc(a.arquivo)}" download title="Baixar áudio">⬇</a>
      </div>
    </article>`;

  const inicializarPlayersAudio = (raiz = document) => {
    raiz.querySelectorAll(".player-audio:not([data-init])").forEach((box) => {
      box.dataset.init = "1";
      const aud = $("audio", box);
      const btn = $(".audio-btn-play", box);
      const barra = $(".audio-barra", box);
      const tAtual = $(".t-atual", box);
      const tTotal = $(".t-total", box);
      const btnVel = $(".audio-vel", box);
      const vels = [1, 1.25, 1.5, 2];
      let idxVel = 0;

      aud.addEventListener("loadedmetadata", () => { tTotal.textContent = fmtTempo(aud.duration); });
      aud.addEventListener("timeupdate", () => {
        tAtual.textContent = fmtTempo(aud.currentTime);
        if (aud.duration) barra.value = ((aud.currentTime / aud.duration) * 100).toFixed(2);
      });
      aud.addEventListener("play", () => {
        document.querySelectorAll(".player-audio audio").forEach((outro) => { if (outro !== aud) outro.pause(); });
        btn.innerHTML = ICONE_PAUSE;
        box.classList.add("tocando");
      });
      aud.addEventListener("pause", () => {
        btn.innerHTML = ICONE_PLAY;
        box.classList.remove("tocando");
      });
      aud.addEventListener("ended", () => {
        btn.innerHTML = ICONE_PLAY;
        box.classList.remove("tocando");
        barra.value = 0;
      });
      btn.addEventListener("click", () => {
        if (aud.paused) aud.play(); else aud.pause();
      });
      barra.addEventListener("input", () => {
        if (aud.duration) aud.currentTime = (barra.value / 100) * aud.duration;
      });
      btnVel.addEventListener("click", () => {
        idxVel = (idxVel + 1) % vels.length;
        aud.playbackRate = vels[idxVel];
        btnVel.textContent = `${vels[idxVel]}x`;
      });
    });
  };

  // Cartão de Diagrama / Infográfico com visualização ampliada
  const renderDiagramaCard = (i, mostrarLinkProj = true) => `
    <article class="cartao cartao-diagrama">
      <div class="diagrama-moldura" data-lightbox="${esc(i.arquivo)}" data-titulo="${esc(i.titulo)}" data-projeto="${esc(i.projeto || "")}">
        <img loading="lazy" src="${esc(i.arquivo)}" alt="Diagrama: ${esc(i.titulo)}">
        <span class="diagrama-lupa">Ampliar diagrama</span>
      </div>
      <h3>${esc(i.titulo)}</h3>
      <div class="diagrama-acoes">
        <button type="button" class="btn-ampliar" data-lightbox="${esc(i.arquivo)}" data-titulo="${esc(i.titulo)}" data-projeto="${esc(i.projeto || "")}">Visualizar em tela cheia</button>
        ${mostrarLinkProj && i.projeto ? `<a class="mais" href="projeto.html?id=${esc(i.projeto)}">Ver projeto →</a>` : `<a class="mais" href="${esc(i.arquivo)}" target="_blank" rel="noopener">Abrir original ↗</a>`}
      </div>
    </article>`;

  const cfgP = json("data/config.json").catch(() => ({ sistemas: {}, canais: {}, documentos: {} }));

  cfgP.then((cfg) => {
    const c = cfg.canais || {};
    const ls = [];
    if (c.youtube) ls.push(`<a href="${esc(c.youtube)}">YouTube</a>`);
    if (c.instagram) ls.push(`<a href="${esc(c.instagram)}">Instagram</a>`);
    if (c.email) ls.push(`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`);
    $("#canais").innerHTML = ls.join(" · ");
    document.querySelectorAll("[data-doc]").forEach((el) => {
      const d = (cfg.documentos || {})[el.dataset.doc];
      if (d && d.url) el.innerHTML = `<a class="botao secundario" href="${esc(d.url)}">${esc(d.rotulo)}</a>`;
      else el.innerHTML = `<span class="aviso">${esc(d ? d.rotulo : "")}: publicação em breve.</span>`;
    });
  });

  const etiquetaNucleo = (p) =>
    p.nucleo === "NIASci" ? '<span class="etiqueta niasci">NIASci</span>'
      : p.frente === "saude" ? `<span class="etiqueta saude">${esc(p.nucleo)}</span>`
      : `<span class="etiqueta">${esc(p.nucleo)}</span>`;

  const logoProjeto = (p, classe = "proj-logo") =>
    `<img class="${classe}" src="assets/img/projetos/${esc(p.id)}.svg" alt="Logo ${esc(p.titulo)}" loading="lazy">`;

  const temMidia = (x) => (x.arquivo || x.youtube) && x.revisado === true;

  const cartao = (p, cfg, m) => {
    const s = p.link && cfg.sistemas[p.link];
    const noar = s && s.url && !s.externo ? `<a class="etiqueta noar" href="${esc(s.url)}" target="_blank" rel="noopener">● no ar</a>` : "";
    const infs = m ? (m.infograficos || []).filter((i) => temMidia(i) && i.projeto === p.id) : [];
    const vids = m ? (m.videos || []).filter((v) => temMidia(v) && v.projeto === p.id) : [];
    const selosMidia = [
      infs.length ? `<span class="etiqueta">Diagrama${infs.length > 1 ? "s" : ""}</span>` : "",
      vids.length ? `<span class="etiqueta">Vídeo</span>` : "",
    ].filter(Boolean).join(" ");
    return `<article class="cartao" data-frente="${p.frente}" data-nucleo="${esc(p.nucleo)}">
        <div class="proj-topo">
          ${logoProjeto(p)}
          <div class="proj-tags">${etiquetaNucleo(p)} ${noar} ${selosMidia}</div>
        </div>
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.chamada)}</p>
        <div class="rodape"><a class="mais" href="projeto.html?id=${p.id}">${p.em_preparacao ? "Em preparação" : "Conhecer o projeto →"}</a></div>
      </article>`;
  };

  const renderMidiaFrente = (fKey, nomeFrente, m) => {
    if (!m || !fKey || fKey === "todos") return "";
    const fk = fKey === "NIASci" ? "ciencia" : fKey;
    const auds = (m.audios || []).filter((x) => temMidia(x) && x.frente === fk && !x.projeto);
    const infs = (m.infograficos || []).filter((x) => temMidia(x) && x.frente === fk && !x.projeto);
    const vids = (m.videos || []).filter((x) => temMidia(x) && x.frente === fk && !x.projeto);
    const docs = (m.documentos || []).filter((x) => temMidia(x) && x.frente === fk && !x.projeto);
    if (!auds.length && !infs.length && !vids.length && !docs.length) return "";
    return `<div class="cartao" style="background:var(--fundo-alt)">
      <h3>Materiais da frente: ${esc(nomeFrente || fk)}</h3>
      <div class="grade g2" style="align-items:start">
        ${auds.map((a) => renderAudioCard(a, `Podcast da frente`)).join("")}
        ${infs.map((i) => renderDiagramaCard(i, false)).join("")}
        ${vids.map((v) => `<article class="cartao ${v.vertical ? "cartao-reel" : ""}"><span class="etiqueta ${v.vertical ? "reel" : ""}">${v.vertical ? "Reel · 60s" : "Vídeo"}</span><div class="${v.vertical ? "palco-reel" : "palco-video"}" style="max-height:280px"><video controls preload="none"${v.capa ? ` poster="${esc(v.capa)}"` : ""} src="${esc(v.arquivo)}"></video></div><h3>${esc(v.titulo)}</h3></article>`).join("")}
        ${docs.map((d) => `<article class="cartao"><span class="etiqueta">Relatório da frente</span><h3>${esc(d.titulo)}</h3><div class="rodape"><a class="botao secundario" href="${esc(d.arquivo)}" target="_blank">Abrir relatório</a></div></article>`).join("")}
      </div>
    </div>`;
  };

  // Listas de projetos (início e catálogo)
  const lista = $("#lista-projetos");
  const destaque = $("#destaque-noar");
  if (lista || destaque || $("#projeto")) {
    Promise.all([json("data/projetos.json"), cfgP, json("data/midia.json").catch(() => ({}))]).then(([dados, cfg, m]) => {
      const ps = dados.projetos;
      if (destaque) {
        const noar = ps.filter((p) => p.link && cfg.sistemas[p.link] && cfg.sistemas[p.link].url && !cfg.sistemas[p.link].externo);
        destaque.innerHTML = noar.map((p) => {
          const s = cfg.sistemas[p.link];
          return `<article class="cartao">
            <div class="proj-topo">${logoProjeto(p)}<div class="proj-tags"><span class="etiqueta noar">● no ar</span>${etiquetaNucleo(p)}</div></div>
            <h3>${esc(p.titulo)}</h3><p>${esc(p.chamada)}</p>
            <div class="rodape"><a class="botao primario" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.rotulo)}</a><a class="mais" href="projeto.html?id=${p.id}">Sobre o projeto</a></div></article>`;
        }).join("") || '<p class="aviso">Os sistemas no ar aparecem aqui quando o endereço for cadastrado em data/config.json.</p>';
      }
      if (lista) {
        const filtros = $("#filtros");
        const midiaFrenteEl = $("#midia-frente");
        const opcoes = [["todos", "Todos"], ...Object.entries(dados.frentes), ["NIASci", "Só NIASci"]];
        const mapaNomes = Object.fromEntries(opcoes);
        filtros.innerHTML = opcoes.map(([k, t], i) => `<button data-f="${k}" aria-pressed="${i === 0}">${esc(t)}</button>`).join("");
        const pinta = (f) => {
          const sel = ps.filter((p) => f === "todos" || p.frente === f || p.nucleo === f);
          lista.innerHTML = sel.map((p) => cartao(p, cfg, m)).join("");
          $("#contagem").textContent = `${sel.length} projeto${sel.length > 1 ? "s" : ""}`;
          if (midiaFrenteEl) {
            midiaFrenteEl.innerHTML = renderMidiaFrente(f, mapaNomes[f], m);
            inicializarPlayersAudio(midiaFrenteEl);
          }
        };
        filtros.addEventListener("click", (e) => {
          const b = e.target.closest("button"); if (!b) return;
          filtros.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
          pinta(b.dataset.f); history.replaceState(null, "", "#" + b.dataset.f);
        });
        const ini = decodeURIComponent(location.hash.slice(1)) || "todos";
        const b0 = filtros.querySelector(`[data-f="${ini}"]`) || filtros.firstElementChild;
        b0.click();
      }
      const alvo = $("#projeto");
      if (alvo) {
        const id = new URLSearchParams(location.search).get("id");
        const p = ps.find((x) => x.id === id);
        if (!p) { alvo.innerHTML = '<p>Projeto não encontrado. <a href="projetos.html">Ver todos os projetos</a>.</p>'; return; }
        document.title = `${p.titulo} | NIAUnDF`;
        const s = p.link && cfg.sistemas[p.link];
        const bloco = (t, h) => (h && h.replace(/<[^>]+>/g, "").trim() ? `<h2>${t}</h2>${h}` : "");
        const infsProj = (m.infograficos || []).filter((i) => temMidia(i) && i.projeto === p.id);
        const vidsProj = (m.videos || []).filter((v) => temMidia(v) && v.projeto === p.id);
        const midiaProjHtml = (infsProj.length || vidsProj.length) ? `
          <h2>Diagramas e vídeos do projeto</h2>
          <div class="midia grade g2" style="margin-bottom:16px">
            ${infsProj.map((i) => renderDiagramaCard(i, false)).join("")}
            ${vidsProj.map((v) => `<article class="cartao ${v.vertical ? "cartao-reel" : ""}"><span class="etiqueta ${v.vertical ? "reel" : ""}">${v.vertical ? "Reel · 60s" : "Vídeo do projeto"}</span><div class="${v.vertical ? "palco-reel" : "palco-video"}"><video controls preload="none"${v.capa ? ` poster="${esc(v.capa)}"` : ""} src="${esc(v.arquivo)}"></video></div><h3>${esc(v.titulo)}</h3></article>`).join("")}
          </div>` : "";
        const frenteBloco = renderMidiaFrente(p.frente, p.frente_nome, m);
        alvo.innerHTML = `
          <section class="heroi"><div class="wrap">
            <div class="projeto-heroi-topo">
              ${logoProjeto(p, "projeto-heroi-logo")}
              <a href="projetos.html#${p.frente}" class="selo" style="margin-bottom:0">${esc(p.frente_nome)}</a>
            </div>
            <h1>${esc(p.titulo)}</h1><p class="lead">${esc(p.chamada)}</p>
            <div class="botoes">${s && s.url ? `<a class="botao primario" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.rotulo)}</a>` : ""}
            <a class="botao secundario" href="projetos.html">Todos os projetos</a></div>
          </div></section>
          <section><div class="wrap projeto-corpo">
            <div>
              ${p.em_preparacao ? '<p class="aviso">A página deste projeto está em preparação.</p>' : ""}
              ${midiaProjHtml}
              ${bloco("O problema", p.problema_html)}
              ${bloco("O que fazemos", p.fazemos_html)}
              ${bloco("Resultados e produtos", p.resultados_html)}
              ${bloco("Parceiros", p.parceiros_html)}
              ${bloco("Equipe", p.equipe_html)}
              ${bloco("Como participar", p.participar_html)}
              ${frenteBloco ? `<div class="midia" style="margin-top:32px">${frenteBloco}</div>` : ""}
            </div>
            <aside><div class="cartao">
              <div class="proj-topo">${logoProjeto(p)}<div class="proj-tags">${etiquetaNucleo(p)}</div></div>
              <p><strong>Frente:</strong> ${esc(p.frente_nome)}</p>
              <p><strong>Modalidade:</strong> ${esc(p.modalidade)}</p>
              ${p.nucleo_html ? `<div>${p.nucleo_html}</div>` : ""}
            </div></aside>
          </div></section>`;
        inicializarPlayersAudio(alvo);
      }
    });
  }

  // Biblioteca de mídia
  const midia = $("#midia");
  if (midia) {
    json("data/midia.json").then((m) => {
      const tem = temMidia;
      const linkProj = (x) => x.projeto ? `<div class="rodape"><a class="mais" href="projeto.html?id=${esc(x.projeto)}">Ver projeto →</a></div>` : "";
      const sec = (id, html) => { const el = $(id); if (el) el.innerHTML = html || '<p class="aviso">Em breve.</p>'; };

      const videosHoriz = (m.videos || []).filter((v) => tem(v) && !v.vertical);
      const videosReels = (m.videos || []).filter((v) => tem(v) && v.vertical);

      sec("#m-videos", videosHoriz.map((v) => `
        <article class="cartao">
          <div class="proj-tags"><span class="etiqueta">Vídeo · 16:9</span>${v.projeto ? '<span class="etiqueta niasci">Projeto</span>' : ""}</div>
          ${v.youtube
            ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtube)}" title="${esc(v.titulo)}" allowfullscreen loading="lazy"></iframe></div>`
            : `<div class="palco-video"><video controls preload="none"${v.capa ? ` poster="${esc(v.capa)}"` : ""} src="${esc(v.arquivo)}"></video></div>`}
          <h3>${esc(v.titulo)}</h3>
          ${v.descricao ? `<p>${esc(v.descricao)}</p>` : ""}
          ${linkProj(v)}
        </article>`).join(""));

      sec("#m-reels", videosReels.map((v) => `
        <article class="cartao cartao-reel">
          <div class="proj-tags"><span class="etiqueta reel">Reel · 60s</span></div>
          <div class="palco-reel"><video controls preload="none"${v.capa ? ` poster="${esc(v.capa)}"` : ""} src="${esc(v.arquivo)}"></video></div>
          <h3>${esc(v.titulo)}</h3>
          ${v.descricao ? `<p>${esc(v.descricao)}</p>` : ""}
          ${linkProj(v)}
        </article>`).join(""));

      sec("#m-audios", (m.audios || []).filter(tem).map((a) => renderAudioCard(a, a.frente ? `Podcast · Frente` : "Podcast · Institucional")).join(""));
      inicializarPlayersAudio(midia);

      sec("#m-infograficos", (m.infograficos || []).filter(tem).map((i) => renderDiagramaCard(i, true)).join(""));

      sec("#m-documentos", (m.documentos || []).filter(tem).map((d) => `
        <article class="cartao">
          <div><span class="etiqueta">${d.arquivo && d.arquivo.endsWith(".pdf") ? "Slides / PDF" : "Relatório"}</span></div>
          <h3>${esc(d.titulo)}</h3>
          ${d.descricao ? `<p>${esc(d.descricao)}</p>` : ""}
          <div class="rodape"><a class="botao secundario" href="${esc(d.arquivo)}" target="_blank" rel="noopener">Abrir documento ↗</a></div>
        </article>`).join(""));
    });
  }

  // Componentes interativos: vitrines com abas/passos, carrossel horizontal e slider das frentes
  const vincularSwipe = (el, onDir) => {
    let x0 = null;
    el.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 42) onDir(dx < 0 ? 1 : -1);
    }, { passive: true });
  };

  document.querySelectorAll("[data-vitrine]").forEach((box) => {
    const paineis = [...box.querySelectorAll("[data-painel]")];
    const gatilhos = [...box.querySelectorAll("[data-indice]")];
    const contador = box.querySelector("[data-contador]");
    if (!paineis.length) return;
    let atualIdx = 0;

    const irPara = (n) => {
      atualIdx = (n + paineis.length) % paineis.length;
      paineis.forEach((p, i) => p.classList.toggle("ativo", i === atualIdx));
      gatilhos.forEach((g) => g.setAttribute("aria-selected", String(Number(g.dataset.indice) === atualIdx)));
      if (contador) contador.textContent = `${atualIdx + 1} / ${paineis.length}`;
    };

    box.addEventListener("click", (e) => {
      const g = e.target.closest("[data-indice]");
      if (g) { irPara(Number(g.dataset.indice)); return; }
      const d = e.target.closest("[data-dir]");
      if (d) irPara(atualIdx + Number(d.dataset.dir));
    });
    vincularSwipe(box, (dir) => irPara(atualIdx + dir));
    irPara(0);
  });

  document.querySelectorAll("[data-carrossel]").forEach((box) => {
    const faixa = box.querySelector("[data-faixa]");
    const slides = faixa ? [...faixa.children] : [];
    const btnPrev = box.querySelector("[data-prev]");
    const btnNext = box.querySelector("[data-next]");
    const contador = box.querySelector("[data-contador]");
    const pontosBox = box.querySelector("[data-pontos]");
    if (!faixa || !slides.length) return;

    let atualIdx = 0;
    if (pontosBox) {
      pontosBox.innerHTML = slides.map((_, i) => `<button type="button" class="slide-ponto" aria-selected="${i === 0}" data-p="${i}" aria-label="Item ${i + 1}"></button>`).join("");
    }
    const pontos = pontosBox ? [...pontosBox.querySelectorAll("[data-p]")] : [];

    const atualizarUI = (idx) => {
      atualIdx = Math.max(0, Math.min(slides.length - 1, idx));
      if (contador) contador.textContent = `${atualIdx + 1} / ${slides.length}`;
      pontos.forEach((p, i) => p.setAttribute("aria-selected", String(i === atualIdx)));
      if (btnPrev) btnPrev.disabled = atualIdx === 0;
      if (btnNext) btnNext.disabled = faixa.scrollLeft + faixa.clientWidth >= faixa.scrollWidth - 8;
    };

    const rolarPara = (idx) => {
      const alvoIdx = Math.max(0, Math.min(slides.length - 1, idx));
      const slide = slides[alvoIdx];
      faixa.scrollTo({ left: slide.offsetLeft - faixa.offsetLeft, behavior: "smooth" });
      atualizarUI(alvoIdx);
    };

    if (btnPrev) btnPrev.addEventListener("click", () => rolarPara(atualIdx - 1));
    if (btnNext) btnNext.addEventListener("click", () => rolarPara(atualIdx + 1));
    if (pontosBox) {
      pontosBox.addEventListener("click", (e) => {
        const b = e.target.closest("[data-p]");
        if (b) rolarPara(Number(b.dataset.p));
      });
    }
    let timerScroll = null;
    faixa.addEventListener("scroll", () => {
      clearTimeout(timerScroll);
      timerScroll = setTimeout(() => {
        const left = faixa.scrollLeft + faixa.offsetLeft;
        let melhor = 0;
        let menorDist = Infinity;
        slides.forEach((s, i) => {
          const dist = Math.abs(s.offsetLeft - left);
          if (dist < menorDist) { menorDist = dist; melhor = i; }
        });
        atualizarUI(melhor);
      }, 60);
    }, { passive: true });
    atualizarUI(0);
  });

  document.querySelectorAll("[data-frentes]").forEach((box) => {
    const trilha = box.querySelector("[data-trilha]");
    const slides = trilha ? [...trilha.children] : [];
    const gatilhos = [...box.querySelectorAll("[data-indice]")];
    const contador = box.querySelector("[data-contador]");
    if (!trilha || !slides.length) return;
    let atualIdx = 0;

    const irPara = (n) => {
      atualIdx = (n + slides.length) % slides.length;
      trilha.style.transform = `translateX(-${atualIdx * 100}%)`;
      gatilhos.forEach((g) => g.setAttribute("aria-selected", String(Number(g.dataset.indice) === atualIdx)));
      if (contador) contador.textContent = `${atualIdx + 1} / ${slides.length}`;
    };

    box.addEventListener("click", (e) => {
      const g = e.target.closest("[data-indice]");
      if (g) { irPara(Number(g.dataset.indice)); return; }
      const d = e.target.closest("[data-dir]");
      if (d) irPara(atualIdx + Number(d.dataset.dir));
    });
    vincularSwipe(trilha, (dir) => irPara(atualIdx + dir));
    irPara(0);
  });
})();
