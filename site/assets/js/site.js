/* NIAUnDF — script único. Monta topo e rodapé, lê data/*.json e preenche as páginas.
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
  const topo = document.createElement("header");
  topo.className = "topo";
  topo.innerHTML = `<div class="wrap">
      <a class="marca" href="index.html"><img src="assets/img/niaundf.jpg" alt="Logo NIAUnDF"><span>NIAUnDF</span></a>
      <button class="menu-botao" aria-expanded="false" aria-controls="menu">Menu</button>
      <nav class="menu" id="menu">${PAGINAS.map(([h, t]) => `<a href="${h}"${h === atual ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    </div>`;
  document.body.prepend(topo);
  $(".menu-botao", topo).addEventListener("click", (e) => {
    const m = $("#menu"); m.classList.toggle("aberto");
    e.currentTarget.setAttribute("aria-expanded", m.classList.contains("aberto"));
  });
  const rod = document.createElement("footer");
  rod.className = "rodape-site";
  rod.innerHTML = `<div class="wrap">
      <div class="logos"><img src="assets/img/niaundf.jpg" alt="NIAUnDF"><img src="assets/img/undf.png" alt="UnDF"><img src="assets/img/ciia.png" alt="CIIA-DF"></div>
      <p><strong>NIAUnDF</strong> — Núcleo de Inteligência Artificial da Universidade do Distrito Federal Professor Jorge Amaury Maia Nunes.<br>
      Coordenação pro tempore prevista para a instalação: Prof. Ricardo Sampaio e Prof. Adam Gontijo.</p>
      <p id="canais"></p>
    </div>`;
  document.body.append(rod);

  const cfgP = json("data/config.json").catch(() => ({ sistemas: {}, canais: {}, documentos: {} }));

  cfgP.then((cfg) => {
    const c = cfg.canais || {};
    const ls = [];
    if (c.youtube) ls.push(`<a href="${esc(c.youtube)}">YouTube</a>`);
    if (c.instagram) ls.push(`<a href="${esc(c.instagram)}">Instagram</a>`);
    if (c.email) ls.push(`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`);
    $("#canais").innerHTML = ls.join(" · ");
    // documentos institucionais
    document.querySelectorAll("[data-doc]").forEach((el) => {
      const d = (cfg.documentos || {})[el.dataset.doc];
      if (d && d.url) el.innerHTML = `<a class="botao secundario" href="${esc(d.url)}">${esc(d.rotulo)}</a>`;
      else el.innerHTML = `<span class="aviso">${esc(d ? d.rotulo : "")} — publicação em breve.</span>`;
    });
  });

  const etiquetaNucleo = (p) =>
    p.nucleo === "NIASci" ? '<span class="etiqueta niasci">NIASci</span>'
      : p.frente === "saude" ? `<span class="etiqueta saude">${esc(p.nucleo)}</span>`
      : `<span class="etiqueta">${esc(p.nucleo)}</span>`;

  const temMidia = (x) => (x.arquivo || x.youtube) && x.revisado === true;

  const cartao = (p, cfg, m) => {
    const s = p.link && cfg.sistemas[p.link];
    const noar = s && s.url && !s.externo ? `<a class="etiqueta noar" href="${esc(s.url)}" target="_blank" rel="noopener">● no ar</a>` : "";
    const infs = m ? (m.infograficos || []).filter((i) => temMidia(i) && i.projeto === p.id) : [];
    const vids = m ? (m.videos || []).filter((v) => temMidia(v) && v.projeto === p.id) : [];
    const selosMidia = [
      infs.length ? `<span class="etiqueta">Infográfico${infs.length > 1 ? "s" : ""}</span>` : "",
      vids.length ? `<span class="etiqueta">Vídeo</span>` : "",
    ].filter(Boolean).join(" ");
    const capa = infs[0]
      ? `<a href="projeto.html?id=${p.id}"><img loading="lazy" src="${esc(infs[0].arquivo)}" alt="Infográfico: ${esc(p.titulo)}" style="border-radius:10px;border:1px solid var(--azul-borda);max-height:170px;width:100%;object-fit:cover;object-position:top"></a>`
      : "";
    return `<article class="cartao" data-frente="${p.frente}" data-nucleo="${esc(p.nucleo)}">
        ${capa}
        <div>${etiquetaNucleo(p)} ${noar} ${selosMidia}</div>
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
        ${auds.map((a) => `<div><p><strong>Podcast:</strong> ${esc(a.titulo)}</p><audio controls preload="none" src="${esc(a.arquivo)}" style="margin-top:6px"></audio></div>`).join("")}
        ${vids.map((v) => `<div class="${v.vertical ? "vertical" : ""}"><p><strong>Vídeo:</strong> ${esc(v.titulo)}</p><video controls preload="metadata" src="${esc(v.arquivo)}" style="margin-top:6px;max-height:260px"></video></div>`).join("")}
        ${infs.map((i) => `<div class="galeria"><p><strong>Infográfico da frente:</strong></p><a href="${esc(i.arquivo)}" target="_blank"><img loading="lazy" src="${esc(i.arquivo)}" alt="${esc(i.titulo)}" style="margin-top:6px;max-height:220px;object-fit:contain"></a></div>`).join("")}
        ${docs.map((d) => `<div><p><strong>Relatório detalhado:</strong> ${esc(d.titulo)}</p><div style="margin-top:8px"><a class="botao secundario" href="${esc(d.arquivo)}" target="_blank">Abrir relatório</a></div></div>`).join("")}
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
          return `<article class="cartao"><div><span class="etiqueta noar">● no ar</span></div><h3>${esc(p.titulo)}</h3><p>${esc(p.chamada)}</p>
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
          if (midiaFrenteEl) midiaFrenteEl.innerHTML = renderMidiaFrente(f, mapaNomes[f], m);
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
        document.title = `${p.titulo} — NIAUnDF`;
        const s = p.link && cfg.sistemas[p.link];
        const bloco = (t, h) => (h && h.replace(/<[^>]+>/g, "").trim() ? `<h2>${t}</h2>${h}` : "");
        const infsProj = (m.infograficos || []).filter((i) => temMidia(i) && i.projeto === p.id);
        const vidsProj = (m.videos || []).filter((v) => temMidia(v) && v.projeto === p.id);
        const midiaProjHtml = (infsProj.length || vidsProj.length) ? `
          <h2>Mídia e materiais do projeto</h2>
          <div class="midia grade g2" style="margin-bottom:16px">
            ${infsProj.map((i) => `<article class="cartao galeria"><a href="${esc(i.arquivo)}" target="_blank"><img loading="lazy" src="${esc(i.arquivo)}" alt="${esc(i.titulo)}"></a><h3>Infográfico: ${esc(i.titulo)}</h3><p><a href="${esc(i.arquivo)}" target="_blank">Abrir imagem em tamanho original →</a></p></article>`).join("")}
            ${vidsProj.map((v) => `<article class="cartao${v.vertical ? " vertical" : ""}"><video controls preload="metadata" src="${esc(v.arquivo)}"></video><h3>Vídeo: ${esc(v.titulo)}</h3></article>`).join("")}
          </div>` : "";
        const frenteBloco = renderMidiaFrente(p.frente, p.frente_nome, m);
        alvo.innerHTML = `
          <section class="heroi"><div class="wrap">
            <a href="projetos.html#${p.frente}" class="selo">${esc(p.frente_nome)}</a>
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
              ${bloco("Como participar", p.participar_html)}
              ${frenteBloco ? `<div class="midia" style="margin-top:32px">${frenteBloco}</div>` : ""}
            </div>
            <aside><div class="cartao">
              <div>${etiquetaNucleo(p)}</div>
              <p><strong>Frente:</strong> ${esc(p.frente_nome)}</p>
              <p><strong>Modalidade:</strong> ${esc(p.modalidade)}</p>
              ${p.nucleo_html ? `<div>${p.nucleo_html}</div>` : ""}
            </div></aside>
          </div></section>`;
      }
    });
  }

  // Biblioteca de mídia
  const midia = $("#midia");
  if (midia) {
    json("data/midia.json").then((m) => {
      const tem = temMidia; // só o que a coordenação revisou
      const linkProj = (x) => x.projeto ? `<div class="rodape"><a class="mais" href="projeto.html?id=${esc(x.projeto)}">Ver projeto →</a></div>` : "";
      const card = (corpo, x) => `<article class="cartao${x.vertical ? " vertical" : ""}">${corpo}<h3>${esc(x.titulo)}</h3>${x.descricao ? `<p>${esc(x.descricao)}</p>` : ""}${linkProj(x)}</article>`;
      const sec = (id, html) => { const el = $(id); if (el) el.innerHTML = html || '<p class="aviso">Em breve.</p>'; };
      sec("#m-videos", (m.videos || []).filter(tem).map((v) => card(v.youtube
        ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtube)}" title="${esc(v.titulo)}" allowfullscreen loading="lazy"></iframe></div>`
        : `<video controls preload="metadata" src="${esc(v.arquivo)}"></video>`, v)).join(""));
      sec("#m-audios", (m.audios || []).filter(tem).map((a) => card(`<audio controls preload="none" src="${esc(a.arquivo)}"></audio>`, a)).join(""));
      sec("#m-infograficos", (m.infograficos || []).filter(tem).map((i) => card(`<a href="${esc(i.arquivo)}" target="_blank"><img loading="lazy" src="${esc(i.arquivo)}" alt="${esc(i.titulo)}"></a>`, i)).join(""));
      sec("#m-documentos", (m.documentos || []).filter(tem).map((d) => card(`<a class="botao secundario" href="${esc(d.arquivo)}" target="_blank">Abrir</a>`, d)).join(""));
    });
  }
})();
