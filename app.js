(() => {
  const S = window.SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const body = document.body;
  // "Reduce motion" (system setting) keeps fades and blur but drops movement;
  // add ?motion=1 to the address to see the full effects anyway
  const forceMotion = new URLSearchParams(location.search).has("motion");
  if (forceMotion) body.classList.add("force-motion");
  const reduced = !forceMotion && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- "crazy" lettering: every letter slightly off ---------- */
  function crazy(root = document) {
    $$(".crazy", root).forEach(el => {
      if (el.dataset.done) return;
      el.dataset.done = 1;
      const text = el.textContent;
      el.setAttribute("aria-label", text);
      el.innerHTML = [...text].map(ch => ch === " " ? " " :
        `<span class="ch" aria-hidden="true" style="--ty:${(Math.random() * 8 - 4).toFixed(1)}px;--rt:${(Math.random() * 14 - 7).toFixed(1)}deg">${esc(ch)}</span>`).join("");
    });
  }
  const D = t => `<span class="d crazy">${esc(t)}</span>`;
  // width/height attributes reserve space before an image loads, so nothing jumps
  const wh = src => { const d = (window.IMG_SIZES || {})[src]; return d ? `width="${d[0]}" height="${d[1]}"` : ""; };
  crazy();

  /* ---------- background: slow "trains of thought" ---------- */
  (function lines() {
    const cv = $(".lines"), ctx = cv.getContext("2d");
    const L = [
      { c: "rgba(35,70,214,.55)",  y: .22, a1: 70, f1: .0042, s1: .00022, a2: 26, f2: .011, s2: .0005, p: 0 },
      { c: "rgba(255,79,139,.5)",  y: .58, a1: 90, f1: .0031, s1: .00018, a2: 30, f2: .009, s2: .00042, p: 2 },
      { c: "rgba(34,168,107,.5)",  y: .84, a1: 60, f1: .0050, s1: .00026, a2: 20, f2: .013, s2: .00035, p: 4 },
    ];
    let w, h, dpr;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = t => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1.3;
      L.forEach(l => {
        const drift = Math.sin(t * l.s1 * .7 + l.p) * h * .06;
        ctx.strokeStyle = l.c;
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 10) {
          const y = l.y * h + drift
            + Math.sin(x * l.f1 + t * l.s1 * 6 + l.p) * l.a1
            + Math.sin(x * l.f2 - t * l.s2 * 4 + l.p * 1.7) * l.a2;
          x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    };
    size();
    addEventListener("resize", () => { size(); if (reduced) draw(0); });
    if (reduced) { draw(0); return; }
    let last = 0;
    const loop = t => {
      if (!document.hidden && t - last > 33) { draw(t); last = t; }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  })();

  /* ---------- sections ---------- */
  const SECTIONS = [
    { id: "writing",     label: "Articles, blog & reviews", c: "#e83e7d", title: () => `Articles, blog &amp; ${D("reviews")}`, render: renderWriting },
    { id: "performance", label: "Performance",              c: "#e8590c", title: () => D("Performance"), render: renderPerformance },
    { id: "portfolio",   label: "Comms portfolio",          c: "#2346d6", title: () => `Comms ${D("portfolio")}`, render: renderPortfolio },
    { id: "books",       label: "Books collection",         c: "#1f9a62", title: () => `${D("Books")} collection`, render: renderBooks },
    { id: "about",       label: "About me",                 c: "#7b4dff", title: () => `About ${D("me")}`, render: renderAbout },
  ];

  /* ---------- static bits ---------- */
  $(".socials").innerHTML = S.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");
  const mail = $(".mail"); mail.href = "mailto:" + S.email; mail.textContent = S.email;

  /* ---------- thought bubbles ---------- */
  const thoughts = $(".thoughts");
  const ROT = [-4, 3, -2, 4, -3];
  thoughts.innerHTML = SECTIONS.map((s, i) =>
    `<i class="trail" data-i="${i}" data-k="0"></i><i class="trail" data-i="${i}" data-k="1"></i>` +
    `<a class="thought pill" href="#/${s.id}" data-i="${i}" style="--i:${i};--c:${s.c};--rot:${ROT[i % ROT.length]}deg"><span>${esc(s.label)}</span></a>`).join("");

  function placeThoughts() {
    const w = innerWidth, h = innerHeight;
    const rx = Math.min(w * 0.31, 410), ry = Math.min(h * 0.32, 255);
    SECTIONS.forEach((s, i) => {
      const ang = (-90 + (360 / SECTIONS.length) * i + 18) * Math.PI / 180;
      const x = Math.cos(ang) * rx, y = Math.sin(ang) * ry;
      const a = $(`.thought[data-i="${i}"]`, thoughts);
      a.style.setProperty("--x", x + "px"); a.style.setProperty("--y", y + "px");
      a.style.setProperty("--d", 160 + i * 70);
      [[0.5, 9], [0.64, 14]].forEach(([f, size], k) => {
        const t = $(`.trail[data-i="${i}"][data-k="${k}"]`, thoughts);
        t.style.setProperty("--x", x * f + "px"); t.style.setProperty("--y", y * f + "px");
        t.style.setProperty("--s", size + "px"); t.style.setProperty("--c", s.c);
        t.style.setProperty("--d", i * 70 + k * 60);
      });
    });
  }
  placeThoughts();
  addEventListener("resize", placeThoughts);

  /* ---------- draggable objects ---------- */
  $$(".obj").forEach(el => {
    let sx, sy, ox = 0, oy = 0;
    el.addEventListener("pointerdown", e => {
      el.setPointerCapture(e.pointerId);
      el.classList.add("dragging");
      sx = e.clientX - ox; sy = e.clientY - oy;
    });
    el.addEventListener("pointermove", e => {
      if (!el.classList.contains("dragging")) return;
      ox = e.clientX - sx; oy = e.clientY - sy;
      el.style.setProperty("--dx", ox + "px");
      el.style.setProperty("--dy", oy + "px");
    });
    const up = () => el.classList.remove("dragging");
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  });

  /* ---------- panel + routing ---------- */
  const panel = $(".panel"), pBody = $(".panel-body"), pScroll = $(".panel-scroll"), pFoot = $(".panel-foot");
  let current = null, currentSub = null;

  function route() {
    const [id, sub] = location.hash.replace(/^#\/?/, "").split("/");
    const idx = SECTIONS.findIndex(s => s.id === id);
    if (idx >= 0) {
      body.dataset.view = "explore";
      openPanel(idx, sub || null);
    } else {
      closePanel();
      body.dataset.view = id === "explore" ? "explore" : "home";
      document.title = "Diogo Moreira · what's been on my mind lately";
    }
  }

  // reveal boxes and images when they actually come into view (checked against
  // real positions on every scroll, so images still loading above can't fool it)
  function watch() {
    const els = $$(".box:not(.in), .reveal:not(.in)", pBody);
    const vh = pScroll.clientHeight;
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.top < vh * 0.9) el.classList.add("in");
    });
  }
  let ticking = false;
  pScroll.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    setTimeout(() => { ticking = false; watch(); }, 40);
  }, { passive: true });
  pScroll.addEventListener("load", () => setTimeout(watch, 30), true);
  addEventListener("resize", () => current !== null && watch());

  function openPanel(i, sub) {
    const s = SECTIONS[i];
    current = i; currentSub = sub;
    pBody.style.setProperty("--c", s.c);
    pBody.innerHTML = "";
    const title = s.render(pBody, sub);
    document.title = `${title || s.label} · Diogo Moreira`;
    crazy(pBody);
    const back = $(".panel-back");
    if (sub) { back.href = `#/${s.id}`; back.textContent = `‹ ${s.label.toLowerCase()}`; }
    else { back.href = "#/explore"; back.textContent = "‹ all sections"; }
    const p = SECTIONS[(i + SECTIONS.length - 1) % SECTIONS.length], n = SECTIONS[(i + 1) % SECTIONS.length];
    pFoot.innerHTML = sub ? "" : `
      <a class="prev pill" href="#/${p.id}" style="--c:${p.c}">‹ ${esc(p.label)}</a>
      <a class="next pill" href="#/${n.id}" style="--c:${n.c}">${esc(n.label)} ›</a>`;
    pScroll.scrollTop = 0;
    if (panel.hidden) {
      panel.hidden = false;
      body.classList.add("paneled");
      requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add("show")));
      body.style.overflow = "hidden";
      setTimeout(() => back.focus({ preventScroll: true }), 50);
    }
    setTimeout(watch, 60);
  }
  function closePanel() {
    if (panel.hidden) return;
    current = null; currentSub = null;
    panel.classList.remove("show");
    body.classList.remove("paneled");
    body.style.overflow = "";
    setTimeout(() => { if (current === null) panel.hidden = true; }, 400);
  }
  const go = d => { location.hash = "#/" + SECTIONS[(current + d + SECTIONS.length) % SECTIONS.length].id; };
  const upOne = () => { location.hash = currentSub ? `#/${SECTIONS[current].id}` : "#/explore"; };
  addEventListener("keydown", e => {
    if (current === null) { if (e.key === "Escape" && body.dataset.view === "explore") location.hash = "#/"; return; }
    if (e.key === "Escape") upOne();
    if (e.target.closest("input, textarea") || currentSub) return;
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  });
  // bubbles view: a click anywhere that isn't a bubble, an object or a link goes home
  document.addEventListener("click", e => {
    if (body.dataset.view !== "explore" || current !== null) return;
    if (e.target.closest(".me")) { e.preventDefault(); location.hash = "#/"; return; }
    if (e.target.closest(".thought, .obj, a, button, .panel")) return;
    location.hash = "#/";
  });
  // section pages: a click on empty space goes one level up
  panel.addEventListener("click", e => {
    if (current === null || String(getSelection())) return;
    if (e.target.matches(".panel-scroll, .panel-body, .panel-foot, .panel-bar, .panel-hint, .boxes, .sec-hero, .proj, .blk")) upOne();
  });
  /* ---------- building blocks ---------- */
  const pic = (src, cls = "pic") =>
    `<span class="${cls} fx"><img src="${esc(src)}" alt="" loading="lazy"><img class="fc" src="${esc(src)}" alt="" aria-hidden="true" loading="lazy"></span>`;
  function box({ href, img, title, sup, text, tag, ext, c }) {
    const tagName = href ? "a" : "div";
    const attrs = href ? `href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}` : "";
    return `<${tagName} class="box" ${attrs} ${c ? `style="--c:${c}"` : ""}>
      ${img ? pic(img) : ""}
      <span class="meta">
        <h4>${esc(title)}${sup ? `<sup>${esc(sup)}</sup>` : ""}</h4>
        ${text ? `<p>${esc(text)}</p>` : ""}
        ${tag ? `<span class="tag">${esc(tag)}</span>` : ""}
      </span></${tagName}>`;
  }
  const emptyBox = text => `<div class="boxes solo"><div class="box empty"><p>${esc(text)}</p><span class="tag">coming soon</span></div></div>`;
  function hero(el, s, eyebrow, lede) {
    el.insertAdjacentHTML("beforeend", `
      <header class="sec-hero">
        ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
        <h2 class="sec-title">${s.title()}</h2>
        ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
      </header>`);
  }
  function chips(el, options, onPick) {
    el.innerHTML = options.map((o, i) =>
      `<button class="chip pill" aria-pressed="${i === 0}" data-k="${esc(o.key)}">${esc(o.label)}<b>${o.count}</b></button>`).join("");
    el.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", el).forEach(c => c.setAttribute("aria-pressed", c === b));
      onPick(b.dataset.k);
      setTimeout(watch, 60);
    });
  }
  const fmtDate = d => {
    if (!d) return "";
    const ym = /^(\d{4})-(\d{2})$/.exec(d);
    if (ym) return new Date(+ym[1], ym[2] - 1, 1).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
    if (/^\d{4}$/.test(d)) return d;
    const t = new Date(d);
    return isNaN(t) ? d : t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  /* ---------- writing ---------- */
  function renderWriting(el) {
    const s = SECTIONS[0];
    hero(el, s, "notes, essays and opinions", "Things I’ve written about what I’ve been watching, reading and thinking about — from politics and philosophy to cinema, theatre and music.");
    const items = [...S.articles].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    if (!items.length) { el.insertAdjacentHTML("beforeend", emptyBox("The first pieces are being written — reviews, essays and a few loose thoughts.")); return; }
    $(".sec-hero", el).insertAdjacentHTML("beforeend", `<div class="chips"></div>`);
    el.insertAdjacentHTML("beforeend", `<div class="list-wrap"></div>`);
    const wrap = $(".list-wrap", el);
    const draw = k => {
      const list = k === "all" ? items : items.filter(a => a.type === k);
      wrap.innerHTML = `<div class="boxes">${list.map(a => box({
        href: a.url, ext: true, img: a.image, title: a.title,
        text: a.excerpt, tag: [a.type, fmtDate(a.date), a.subject].filter(Boolean).join(" · "),
      })).join("")}</div>`;
    };
    const types = ["Article", "Review", "Blog"].filter(t => items.some(a => a.type === t));
    chips($(".chips", el), [{ key: "all", label: "All", count: items.length }, ...types.map(t => ({ key: t, label: t + "s", count: items.filter(a => a.type === t).length }))], draw);
    draw("all");
  }

  /* ---------- performance ---------- */
  function renderPerformance(el) {
    const s = SECTIONS[1];
    hero(el, s, "on stage and in the studio", "Theatre and contemporary dance have a big place in my life — as an audience member, a student and, sometimes, on stage.");
    const items = S.performances;
    el.insertAdjacentHTML("beforeend", items.length
      ? `<div class="boxes">${items.map(p => box({
          href: p.url, ext: true, img: p.image, title: p.title, text: p.description,
          tag: [p.date, p.venue, p.role].filter(Boolean).join(" · "),
        })).join("")}</div>`
      : emptyBox("Performances, rehearsals and studio work will live here."));
  }

  /* ---------- books ---------- */
  function renderBooks(el) {
    const s = SECTIONS[3], G = window.GOODREADS || {};
    const B = { reading: [...(G.reading || []), ...S.books.reading], read: [...(G.read || []), ...S.books.read], favorites: [...(G.favorites || []), ...S.books.favorites] };
    hero(el, s, "my personal library, always growing", "What I’m reading right now, what I’ve already read, and the ones I keep coming back to.");
    $(".sec-hero", el).insertAdjacentHTML("beforeend", `<div class="chips"></div>`);
    el.insertAdjacentHTML("beforeend", `<div class="shelf"></div>`);
    const shelf = $(".shelf", el);
    const msg = { reading: "Nothing on the bedside table yet.", read: "The reading log is being put together.", favorites: "The favourites are being picked, carefully." };
    const n = G.counts || {};
    if (!B.read.length && n.read) msg.read = `${n.read} books read so far — the full list lives on Goodreads.`;
    if (!B.favorites.length && n.favorites) msg.favorites = `${n.favorites} favourites so far — the list lives on Goodreads.`;
    if (G.profile) $(".sec-hero", el).insertAdjacentHTML("beforeend", `<p class="gr-note">synced from <a href="${esc(G.profile)}" target="_blank" rel="noopener">Goodreads ↗</a></p>`);
    const draw = k => {
      const list = B[k];
      const tag = b => b.url ? "a" : "div";
      shelf.innerHTML = list.length ? `<div class="boxes books">${list.map(b => `
        <${tag(b)} class="box"${b.url ? ` href="${esc(b.url)}" target="_blank" rel="noopener"` : ""}>
          ${b.cover ? pic(b.cover) : `<span class="pic">${esc(b.title)}</span>`}
          <span class="meta"><h4>${esc(b.title)}</h4><p>${esc(b.author || "")}${b.year ? " · " + esc(b.year) : ""}</p>
          ${b.rating ? `<p class="stars" aria-label="${b.rating} out of 5">${"★".repeat(b.rating)}${"☆".repeat(5 - b.rating)}</p>` : ""}
          ${b.note ? `<p>${esc(b.note)}</p>` : ""}</span>
        </${tag(b)}>`).join("")}</div>` : emptyBox(msg[k]);
    };
    chips($(".chips", el), [
      { key: "reading", label: "Reading now", count: B.reading.length },
      { key: "read", label: "Read", count: Math.max(B.read.length, n.read || 0) },
      { key: "favorites", label: "Favorites", count: Math.max(B.favorites.length, n.favorites || 0) },
    ], draw);
    draw("reading");
  }

  /* ---------- portfolio: index of projects ---------- */
  function renderPortfolio(el, sub) {
    const P = S.portfolio;
    if (sub) {
      const proj = P.projects.find(p => p.id === sub);
      if (proj) return renderProject(el, proj);
    }
    const s = SECTIONS[2];
    hero(el, s, "communication · creative strategy", P.intro);
    const colors = SECTIONS.map(x => x.c);
    let n = 0;
    P.chapters.forEach((ch, ci) => {
      const list = P.projects.filter(p => p.chapter === ch.id);
      if (!list.length) return;
      el.insertAdjacentHTML("beforeend", `
        <div class="chapter"><span class="n">0${ci + 1}</span><div><h3>${esc(ch.label)}</h3><p>${esc(ch.text)}</p></div></div>
        <div class="boxes">${list.map(p => box({
          href: `#/portfolio/${p.id}`, img: p.cover, title: p.client, sup: p.year,
          text: p.role, tag: p.tags.slice(0, 2).join(" · "), c: colors[n++ % colors.length],
        })).join("")}</div>`);
    });
    if (P.testimonials.length) {
      el.insertAdjacentHTML("beforeend", `
        <div class="chapter"><span class="n">0${P.chapters.length + 1}</span><div><h3>Through the eyes of others</h3><p>A few kind words from people I’ve worked with.</p></div></div>
        <div class="boxes">${P.testimonials.map((t, i) => `
          <figure class="box quote" style="--c:${colors[(i + 2) % colors.length]}">
            <blockquote>“${esc(t.quote)}”</blockquote>
            <figcaption><cite>${esc(t.name)}</cite><small>${esc(t.role)}</small></figcaption>
          </figure>`).join("")}</div>`);
    }
    el.insertAdjacentHTML("beforeend", `<div class="lets-talk"><p>Let’s ${D("talk?")}</p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></div>`);
  }

  /* ---------- portfolio: one project, editorial layout ---------- */
  function renderProject(el, p) {
    const P = S.portfolio;
    const ch = P.chapters.find(c => c.id === p.chapter);
    const words = p.client.split(" ");
    const last = words.pop();
    const idx = P.projects.indexOf(p);
    const next = P.projects[(idx + 1) % P.projects.length];
    el.insertAdjacentHTML("beforeend", `
      <div class="proj">
        <header class="proj-head">
          <p class="eyebrow">${esc(ch ? ch.label : "")}${p.year ? " · " + esc(p.year) : ""}</p>
          <h2 class="proj-title">${words.length ? esc(words.join(" ")) + " " : ""}${D(last)}</h2>
          <div class="proj-meta"><span class="role">${esc(p.role)}</span>${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        </header>
        <figure class="proj-cover reveal" style="margin-left:0;margin-right:0"><img src="${esc(p.cover)}" ${wh(p.cover)} alt="${esc(p.client)}"></figure>
        <p class="proj-lead">${esc(p.lead)}</p>
        ${p.blocks.map(b => {
          const imgs = b.images || [], links = b.links || [], stats = b.stats || [];
          const side = stats.length || links.length;
          const cls = !imgs.length ? (b.text ? "textonly" : "nomedia") : "";
          return `<section class="blk ${cls}">
            <div class="blk-text"><h3>${esc(b.title)}</h3>${b.text ? `<p>${esc(b.text)}</p>` : ""}</div>
            ${imgs.length ? `<div class="blk-media">${imgs.map(src => `<img class="reveal" src="${esc(src)}" ${wh(src)} alt="${esc(p.client)} — ${esc(b.title)}" loading="lazy">`).join("")}</div>` : ""}
            ${side ? `<div class="blk-side">
              ${stats.map(st => `<div class="stat"><div class="n">${esc(st.n)}</div><div class="t">${esc(st.t)}</div></div>`).join("")}
              ${links.length ? `<div><p class="linklist-h">see it live</p><ul class="linklist">${links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul></div>` : ""}
            </div>` : ""}
          </section>`;
        }).join("")}
        <a class="proj-next" href="#/portfolio/${next.id}"><small>next project →</small><span>${esc(next.client)}</span></a>
      </div>`);
    return p.client;
  }

  /* ---------- about ---------- */
  function renderAbout(el) {
    const s = SECTIONS[4];
    hero(el, s, "");
    el.insertAdjacentHTML("beforeend", `
      <div class="about">
        <img class="about-photo reveal" src="img/me2.png" ${wh("img/me2.png")} alt="Portrait of Diogo Moreira">
        <div class="about-text">
          <p class="big">I’m a Communication Specialist (working mainly as Social Media Manager and Copywriter as of late) by trade.</p>
          <p>I have several years of experience developing communication strategies, creating engaging content and managing digital communities across different sectors.</p>
          <p>When I’m not writing for myself, I enjoy telling stories, doing research and learning new things. I am passionate about translating complex information into accessible content for projects that have great meaning to a collective.</p>
          <p>I hold a BA in International Relations from ISCSP-UL and an MA in Communication Sciences from NOVA FCSH, where I researched queer representations in entertainment media. That academic background strengthened my understanding of culture, media and the social impact of storytelling.</p>
          <p>My personal interests are deeply rooted in the cultural sector, particularly theatre and dance. I’m passionate about the role the performing arts play in shaping public conversations, fostering community and reflecting social and political realities — and I believe communication is a powerful tool for connecting audiences with artistic projects and creating meaningful engagement around cultural work.</p>
          <div class="tags"><span>politics</span><span>philosophy</span><span>cinema</span><span>theatre</span><span>contemporary dance</span><span>music</span></div>
          <dl class="facts">
            <div><dt>NOW</dt><dd>Communication Manager at Volkswagen Group Services<br>Freelance writer</dd></div>
            <div><dt>BEFORE</dt><dd>Equal Food, 42 Portugal, Gigantic Digital Growth, Gota D’Água</dd></div>
            <div><dt>STUDIES</dt><dd>MA Communication Sciences, NOVA FCSH<br>BA International Relations, ISCSP-UL</dd></div>
            <div><dt>SAY HI</dt><dd><a href="mailto:${esc(S.email)}">${esc(S.email)}</a>${S.links.map(l => ` · <a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</dd></div>
          </dl>
        </div>
      </div>`);
  }

  addEventListener("hashchange", route);
  route();
})();
