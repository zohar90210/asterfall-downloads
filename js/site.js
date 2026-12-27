// ECHOS OF ASTERFALL - everything that moves, and the parts that read the files in /data.
(() => {
  "use strict";
  const ONE = window.ASTERFALL_ONE; // only set in the version that is one single file
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const S = window.ASTERFALL_SOUND, play = (n, gap) => S ? S.play(n, gap) : false;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = matchMedia("(max-width: 42rem)");

  // Text goes in with textContent, never as HTML, so a news text can never run code.
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k of kids) if (k != null) e.append(k); return e; };
  const safe = (name, job) => { try { job(); } catch (err) { console.error(name, err); } };

  // ------------------------------------------------------------ header
  safe("header", () => {
    const top = $(".top"), menu = $(".menu"), nav = $(".nav"); if (!top) return;
    const down = () => top.classList.toggle("is-down", scrollY > 40); down(); addEventListener("scroll", down, { passive: true });
    const wide = matchMedia("(min-width: 62.01rem)");
    const open = on => { nav.classList.toggle("is-open", on); menu.setAttribute("aria-expanded", on); menu.setAttribute("aria-label", on ? "Close menu" : "Open menu"); document.body.style.overflow = on ? "hidden" : ""; for (const x of $$("main, .foot")) x.inert = on; };
    menu.addEventListener("click", () => open(menu.getAttribute("aria-expanded") !== "true"));
    addEventListener("keydown", e => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { open(false); menu.focus(); } });
    nav.addEventListener("click", e => { if (e.target.closest("a") && !wide.matches) open(false); });
    wide.addEventListener("change", () => open(false));
  });

  // ------------------------------------------------------------ depth while scrolling
  const drawDepth = (() => {
    const layers = $$("[data-depth]"), plates = $$("[data-plate]"); let asked = false;
    const draw = () => {
      asked = false; const y = scrollY, h = innerHeight;
      if (y < h * 1.1) for (const l of layers) l.style.transform = `translate3d(0,${(y * l.dataset.depth).toFixed(1)}px,0)`;
      for (const p of plates) {
        const r = p.parentElement.getBoundingClientRect(); if (r.bottom < -h || r.top > h * 1.2) continue;
        if (p.dataset.plate === "zoom") p.style.transform = `scale(${(1.16 - .16 * Math.min(1, Math.max(0, 1 - r.top / h))).toFixed(4)})`;
        else p.style.transform = `translate3d(0,${((r.top + r.height / 2 - h / 2) / h * -7).toFixed(2)}%,0)`;
      }
    };
    const ask = () => { if (!asked) { asked = true; requestAnimationFrame(draw); } };
    if (!calm) { addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); draw(); }
    return ask;
  })();

  // ------------------------------------------------------------ parts that arrive
  const seen = "IntersectionObserver" in window ? new IntersectionObserver(list => { for (const x of list) if (x.isIntersecting) { x.target.classList.add("is-in"); seen.unobserve(x.target); } }, { rootMargin: "0px 0px -12% 0px" }) : null;
  const arrive = (root = document) => $$("[data-in]", root).forEach(e => seen ? seen.observe(e) : e.classList.add("is-in"));

  // ------------------------------------------------------------ embers: blue on the left, red on the right, gold between
  safe("embers", () => {
    const c = $("#embers"); if (!c || calm) return; const g = c.getContext("2d"); if (!g) return;
    const dot = rgb => { const s = document.createElement("canvas"); s.width = s.height = 32; const x = s.getContext("2d"), a = x.createRadialGradient(16, 16, 0, 16, 16, 16); a.addColorStop(0, "#fff"); a.addColorStop(.18, `rgba(${rgb},.95)`); a.addColorStop(.5, `rgba(${rgb},.22)`); a.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = a; x.fillRect(0, 0, 32, 32); return s; };
    const blue = dot("70,165,255"), red = dot("255,84,48"), gold = dot("255,200,105"); let w, h, list = [], last = 0, lift = 0, was = scrollY;
    const make = first => { const x = Math.random(), pick = Math.random(); return { x: x * w, y: first ? Math.random() * h : h + 12, r: 2 + Math.random() ** 3 * 9, v: 14 + Math.random() * 38, s: Math.random() * 6.3, k: .5 + Math.random(), a: .25 + Math.random() * .65, i: pick < .24 ? gold : x < .5 ? blue : red }; };
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; list = Array.from({ length: Math.min(64, Math.round(w * h / 21000) + 8) }, () => make(true)); };
    size(); let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(size, 200); });
    const draw = now => {
      if (!c.isConnected) return; requestAnimationFrame(draw); if (document.hidden || now - last < 30) return; const d = Math.min(.08, (now - last) / 1000); last = now;
      lift += (scrollY - was) * .25; was = scrollY; const step = lift * .2; lift -= step; g.clearRect(0, 0, w, h);
      for (let i = 0; i < list.length; i++) { const p = list[i]; p.s += d * p.k; p.y -= p.v * d + step * p.r * .1; p.x += Math.sin(p.s * 1.7) * 14 * d; if (p.y < -14) { list[i] = make(false); continue; } if (p.y > h + 30) p.y = -8; g.globalAlpha = p.a * (.6 + .4 * Math.sin(p.s * 3)) * Math.min(1, p.y / h * 2.4 + .1); g.drawImage(p.i, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
    };
    requestAnimationFrame(draw);
  });

  // ------------------------------------------------------------ the burning O and T
  function fire(logo) {
    const c = $(".logo__fire", logo), gl = c && c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return;
    const VS = "attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
    const FS = `precision highp float;varying vec2 u;uniform sampler2D m;uniform float t,L;uniform vec2 r;
      float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float b(vec2 p){return n(p)*.55+n(p*2.1+7.)*.29+n(p*4.3+3.)*.16;}
      void main(){
        vec2 q=vec2(u.x*r.x/r.y,u.y)/L;float a=b(vec2(q.x*4.2,q.y*3.0-t*2.1)),e=b(vec2(q.x*8.5+9.,q.y*5.2-t*3.3));vec2 heat=vec2(0.);
        float j=h(gl_FragCoord.xy);for(int i=0;i<26;i++){float s=(float(i)+j)/26.;vec2 o=vec2(((a-.5)*.9+(e-.5)*.35)*s*L*r.y/r.x,-s*L*1.25);vec2 k=texture2D(m,u+o).rg;heat=max(heat,k*pow(1.-s,1.25));}
        vec2 v=heat*(.18+a*1.05+e*.55);v=smoothstep(vec2(.16),vec2(.98),v);
        vec3 cb=mix(vec3(.0,.10,.75),vec3(.12,.55,1.),smoothstep(.1,.55,v.x));cb=mix(cb,vec3(.80,.97,1.),smoothstep(.72,1.15,v.x));
        vec3 cr=mix(vec3(.62,.02,.0),vec3(1.,.22,.05),smoothstep(.1,.55,v.y));cr=mix(cr,vec3(1.,.80,.42),smoothstep(.74,1.2,v.y));
        vec3 col=cb*v.x+cr*v.y;gl_FragColor=vec4(col,max(v.x,v.y)*.5);}`;
    const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error("fire"); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const at = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const un = k => gl.getUniformLocation(pr, k), uT = un("t"), uL = un("L"), uR = un("r");
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    // the shapes of the two letters, exactly where they stand in the title
    const shape = () => {
      const box = c.getBoundingClientRect(); if (box.width < 4) return; const k = Math.min(1, 760 / box.width); c.width = Math.round(box.width * k); c.height = Math.round(box.height * k);
      const s = document.createElement("canvas"); s.width = c.width; s.height = c.height; const g = s.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, s.width, s.height); g.globalCompositeOperation = "lighter"; let L = .2;
      for (const i of $$("[data-fire]", logo)) { const b = i.getBoundingClientRect(), px = parseFloat(getComputedStyle(i).fontSize) * k; g.font = `${px}px Asterfall`; const f = g.measureText(i.textContent); g.fillStyle = i.dataset.fire === "blue" ? "#f00" : "#0f0"; const mid = (b.top - box.top) * k + b.height * k / 2; const base = mid + (f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2; g.filter = `blur(${(px * .018).toFixed(1)}px)`; g.fillText(i.textContent, (b.left - box.left) * k, base); L = px * .72 / s.height; }
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); gl.viewport(0, 0, c.width, c.height); gl.uniform2f(uR, c.width, c.height); gl.uniform1f(uL, L);
    };
    const paint = s => { gl.uniform1f(uT, s % 600); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    shape(); paint(3); logo.classList.add("has-fire"); let last = 0, on = true, dead = false, t;
    c.addEventListener("webglcontextlost", e => { e.preventDefault(); dead = true; logo.classList.remove("has-fire"); c.hidden = true; });
    addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (!dead) { shape(); paint(3); } }, 150); });
    if (calm) return; if ("IntersectionObserver" in window) new IntersectionObserver(l => { on = l[0].isIntersecting; }).observe(c);
    const run = now => { if (dead || !c.isConnected) return; requestAnimationFrame(run); if (!on || document.hidden || now - last < 30) return; last = now; paint(now / 1000); }; requestAnimationFrame(run);
  }
  safe("title", () => {
    const hero = $(".hero"); if (!hero) return; let done = false;
    const go = () => { if (done) return; done = true; safe("fire", () => fire($(".logo", hero))); hero.classList.add("lit"); };
    const font = document.fonts ? document.fonts.load("40px Asterfall", "ECHOSAT") : Promise.resolve(); font.then(go, go); setTimeout(go, 2500);
  });

  // ------------------------------------------------------------ dates, sizes, problems
  const day = s => { const d = new Date(s + "T12:00:00"); return isNaN(d) ? s : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); };
  const problem = (box, text) => box.replaceChildren(el("p", "problem", text));
  const picture = (src, alt, cls) => { const i = el("img", cls); i.src = src; i.alt = alt || ""; i.loading = "lazy"; i.decoding = "async"; i.width = 1600; i.height = 900; i.addEventListener("error", () => { i.hidden = true; }); return i; };

  // ------------------------------------------------------------ news: big pictures, short words, and the whole text opens inside the card
  const TONE = { "Multiplayer": "#4fb0ff", "Game updates": "#ffb43c", "New features": "#58dd8c", "Patch notes": "#c08cff", "Development": "#ff7a4d", "Release": "#ff5470" };
  const tone = t => TONE[t] || "#ffcf6b";
  const news = () => Array.isArray(window.ASTERFALL_NEWS) ? window.ASTERFALL_NEWS.filter(n => n && n.id && n.title && /^\d{4}-\d\d-\d\d$/.test(n.date)).sort((a, b) => (b.first === true) - (a.first === true) || (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)) : null;
  const meta = n => { const t = el("time", "", day(n.date)); t.dateTime = n.date; return el("p", "meta", el("span", "tag", n.topic || "News"), t); };
  const card = (n, i, whole) => {
    const c = el("article", "card"); c.id = "news-" + n.id; c.dataset.in = i ? "up" : "near"; c.style.setProperty("--t", tone(n.topic)); if (n.picture) c.append(el("div", "zoom", picture(n.picture, n.pictureText)));
    const w = el("div", "card__words", meta(n), el("h3", "", n.title), el("p", "", n.short || "")); c.append(w);
    if (!whole) { const a = el("a", "btn btn--small", "Read more"); a.href = "news.html#" + encodeURIComponent(n.id); a.setAttribute("aria-label", "Read more: " + n.title); w.append(a); return c; }
    const inner = el("div"), more = el("div", "more", inner), b = el("button", "btn btn--small", "Read more"); b.type = "button"; more.id = "more-" + n.id; b.setAttribute("aria-controls", more.id);
    for (const p of n.text || []) if (Array.isArray(p)) { const u = el("ul"); for (const x of p) u.append(el("li", "", x)); inner.append(u); } else if (String(p).startsWith("# ")) inner.append(el("h4", "", p.slice(2))); else inner.append(el("p", "", p));
    const open = on => { more.classList.toggle("is-open", on); b.setAttribute("aria-expanded", on); b.textContent = on ? "Close" : "Read more"; b.setAttribute("aria-label", (on ? "Close: " : "Read more: ") + n.title); };
    open(false); b.addEventListener("click", () => { open(b.getAttribute("aria-expanded") !== "true"); play("move"); }); c.openUp = () => open(true); w.append(more, b); return c;
  };
  safe("news", () => {
    const some = $("[data-news=latest]"), page = $("[data-news=all]"); if (!some && !page) return; const list = news();
    if (!list) return problem(some || page, "The news could not be loaded. Reload the page. If you just edited data/news.js, check the last thing you changed: a comma or a quote mark is probably missing.");
    if (some) { some.replaceChildren(...list.slice(0, 3).map((n, i) => card(n, i))); return arrive(some); }
    const filters = $(".filters"); let topic = "All";
    const show = () => { const l = topic === "All" ? list : list.filter(n => n.topic === topic); page.replaceChildren(...l.map((n, i) => card(n, i, true))); arrive(page); for (const b of filters.children) b.setAttribute("aria-pressed", b.textContent === topic); };
    for (const t of ["All", ...new Set(list.map(n => n.topic || "News"))]) { const b = el("button", "", t); b.type = "button"; b.style.setProperty("--t", tone(t)); b.addEventListener("click", () => { topic = t; show(); }); filters.append(b); } show();
    const route = () => { let id = ""; try { id = ONE ? ONE.place : decodeURIComponent(location.hash.slice(1)); } catch { /* a broken address shows the list */ } const c = id && document.getElementById("news-" + id); if (!c) return; c.classList.add("is-in"); c.openUp(); requestAnimationFrame(() => c.scrollIntoView({ behavior: "instant", block: "start" })); };
    addEventListener("hashchange", route); route();
  });

  // ------------------------------------------------------------ downloads: a button only works when every fact about a real file is there
  const ready = d => !!d && d.ready === true && (/^(https:\/\/\S+|downloads\/[\w.-]+)$/.test(d.link || "") || (Array.isArray(d.parts) && d.parts.length > 0 && !!d.file)) && !!d.version && !!d.released && d.sizeMB > 0 && /^[a-f0-9]{64}$/i.test(d.sha256 || "");
  window.ASTERFALL_IS_READY = ready;
  // The game is stored in pieces, because the free host takes only files under 100 MB. Five requests run at the same time, each for a small block.
  // Every block is checked and kept in the browser's cache (on disk), so a stopped download goes on later. At the end each piece is checked again and all become one normal ZIP.
  const LINES = 5, STALL = 15000, TRIES = 7, STORE = "asterfall-game-";
  const fetchGame = (d, button, text) => {
    const name = STORE + d.version, total = d.parts.reduce((n, p) => n + p.size, 0), list = [], mb = n => (n / 1e6).toFixed(n < 1e7 ? 1 : 0), wait = ms => new Promise(f => setTimeout(f, ms));
    const deep = Math.max(...d.parts.map(p => p.blocks.length));
    for (let k = 0; k < deep; k++) d.parts.forEach((p, i) => { if (k < p.blocks.length) list.push({ i, k, p, from: k * d.block, size: Math.min(d.block, p.size - k * d.block), sha: p.blocks[k], got: 0, blob: null }); });
    const key = b => new URL(b.p.file + "?block=" + b.k + "&check=" + b.sha.slice(0, 16), location.href).href;
    const sha = async x => [...new Uint8Array(await crypto.subtle.digest("SHA-256", x))].map(v => v.toString(16).padStart(2, "0")).join("");
    let store = null, busy = false, keepOpen = null, lastUrl = "";
    const have = () => list.reduce((n, b) => n + b.got, 0);
    const opened = (async () => {
      try {
        if (!self.caches) return; for (const n of await caches.keys()) if (n.startsWith(STORE) && (n !== name || localStorage.getItem(STORE + "saved") === "1")) await caches.delete(n);
        localStorage.removeItem(STORE + "saved"); store = await caches.open(name); const kept = new Set((await store.keys()).map(r => r.url)); for (const b of list) if (kept.has(key(b))) b.got = b.size;
        const n = have(); if (n && !busy) { button.textContent = "Continue the download"; text.textContent = mb(n) + " of " + mb(total) + " MB are already on this computer."; }
      } catch { store = null; }
    })();
    const load = async (b, line, stop) => {
      const bits = []; let n = 0;
      for (let go = 0; ; go++) {
        if (stop.signal.aborted) throw Error("stopped");
        // the last two lines use the host's second address, which is a connection of its own; after a failure the other address is tried
        const second = d.mirror && (line >= LINES - 2) !== (go % 2 === 1), c = new AbortController(), end = () => c.abort(); stop.signal.addEventListener("abort", end); let t = setTimeout(end, STALL);
        try {
          const at = b.from + n, r = await fetch((second ? d.mirror : "") + b.p.file, { headers: { Range: "bytes=" + at + "-" + (b.from + b.size - 1) }, cache: "no-store", signal: c.signal });
          if (!r.ok || !r.body) throw Error("answer " + r.status); let skip = r.status === 206 ? 0 : at; const rd = r.body.getReader();
          while (n < b.size) {
            const x = await rd.read(); if (x.done) break; clearTimeout(t); t = setTimeout(end, STALL); let v = x.value;
            if (skip) { const s = Math.min(skip, v.length); skip -= s; v = v.subarray(s); } if (v.length > b.size - n) v = v.slice(0, b.size - n);
            if (v.length) { bits.push(v); n += v.length; b.got = n; moved(v.length); }
          }
          c.abort(); if (n < b.size) throw Error("short");
          const blob = new Blob(bits); if (await sha(await blob.arrayBuffer()) !== b.sha) { bits.length = 0; n = b.got = 0; throw Error("check"); }
          bits.length = 0; if (store) try { await store.put(key(b), new Response(blob)); return; } catch { /* no room in the cache: keep it here */ } b.blob = blob; return;
        } catch (e) { if (stop.signal.aborted || go + 1 >= TRIES) { b.got = 0; throw e; } await wait(Math.min(8000, 500 * 2 ** go)); }
        finally { clearTimeout(t); stop.signal.removeEventListener("abort", end); }
      }
    };
    const piece = async b => b.blob || (store && await store.match(key(b)).then(r => r && r.blob())) || null;
    let marks = [], sum = 0; const moved = n => { sum += n; };
    const show = () => {
      const now = performance.now(), n = have(); marks.push([now, sum]); while (marks.length > 2 && now - marks[0][0] > 5000) marks.shift();
      const s = (now - marks[0][0]) / 1000, speed = s > .4 ? (sum - marks[0][1]) / s / 1e6 : 0, c = Math.min(99, Math.floor(n / total * 100));
      button.textContent = "Loading " + c + "%"; text.textContent = mb(n) + " of " + mb(total) + " MB, " + (speed < 10 ? speed.toFixed(1) : speed.toFixed(0)) + " MB/s. Keep this page open.";
    };
    button.addEventListener("click", async () => {
      if (busy) return; busy = true; button.setAttribute("aria-disabled", "true"); text.setAttribute("aria-live", "off"); button.textContent = "Loading"; await opened;
      const leave = e => { e.preventDefault(); }; window.addEventListener("beforeunload", leave); marks = []; sum = 0; const clock = setInterval(show, 500); show(); let ended = "";
      try {
        for (let round = 0; ; round++) {
          const todo = list.filter(b => b.got < b.size), stop = new AbortController(); let bad = null;
          await Promise.all(Array.from({ length: LINES }, async (_, line) => { while (todo.length && !bad) { try { await load(todo.shift(), line, stop); } catch (e) { bad = bad || e; stop.abort(); } } })); if (bad) throw bad;
          const whole = []; let again = false;
          for (let i = 0; i < d.parts.length; i++) {
            const mine = list.filter(b => b.i === i), blobs = []; for (const b of mine) blobs.push(await piece(b)); const one = blobs.every(Boolean) ? new Blob(blobs) : null;
            if (one && one.size === d.parts[i].size && await sha(await one.arrayBuffer()) === d.parts[i].sha256) { whole.push(one); continue; }
            again = true; for (const b of mine) { b.got = 0; b.blob = null; if (store) await store.delete(key(b)); }
          }
          if (again) { if (round) throw Error("check"); continue; }
          if (lastUrl) URL.revokeObjectURL(lastUrl); lastUrl = URL.createObjectURL(new Blob(whole, { type: "application/zip" })); const a = el("a"); a.href = lastUrl; a.download = d.file; document.body.append(a); a.click(); a.remove(); break;
        }
        try { localStorage.setItem(STORE + "saved", "1"); } catch { /* fine */ } // the kept blocks are thrown away at the next visit
        ended = "Complete and checked. " + d.file + " is in your Downloads folder."; button.textContent = "Save it again";
      } catch (e) { console.warn("download", e); ended = "The download stopped at " + mb(have()) + " of " + mb(total) + " MB. " + (store ? "Finished blocks are kept. " : "") + "Check your internet connection and press the button."; button.textContent = "Continue the download"; }
      clearInterval(clock); text.setAttribute("aria-live", "polite"); text.textContent = ended; window.removeEventListener("beforeunload", leave); button.removeAttribute("aria-disabled"); busy = false;
    });
  };
  safe("downloads", () => {
    const all = window.ASTERFALL_DOWNLOADS;
    for (const box of $$("[data-platform]")) {
      const d = all && all[box.dataset.platform], b = $(".btn", box), state = $(".state", box), data = $(".data", box), note = $(".note", box);
      if (!d) { note.textContent = "The download details could not be loaded. Reload the page."; continue; } const ok = ready(d);
      const rows = [["Works on", d.system], ["Game version", ok ? d.version : ""], ["Released", ok ? day(d.released) : ""], ["File size", ok ? (d.sizeMB >= 1000 ? (d.sizeMB / 1000).toFixed(2) + " GB" : d.sizeMB + " MB") : ""]]; if (ok) rows.push(["Check code (SHA-256)", d.sha256]);
      data.replaceChildren(...rows.flatMap(([k, v]) => [el("dt", "", k), el("dd", "", v || "To be announced")])); note.textContent = d.note || "";
      state.textContent = ok ? "Available now" : "Not released yet"; state.classList.toggle("state--open", ok); state.classList.toggle("state--later", !ok);
      if (ok && !d.link) { const l = el("button", b.className, "Download for " + d.name), t = el("p", "small"); l.type = "button"; l.dataset.sound = "download"; t.setAttribute("role", "status"); b.replaceWith(l); l.after(t); fetchGame(d, l, t); }
      else if (ok) { const l = el("a", b.className, "Download for " + d.name); l.href = d.link; l.dataset.sound = "download"; b.replaceWith(l); }
      else { b.textContent = d.name + ": coming later"; b.addEventListener("click", () => { play("locked"); box.classList.remove("is-shut"); void box.offsetWidth; box.classList.add("is-shut"); note.textContent = "Still locked. " + (d.note || ""); note.setAttribute("role", "status"); }); }
    }
    for (const x of $$("[data-if-released]")) x.hidden = (x.dataset.ifReleased === "yes") !== (!!all && Object.values(all).some(ready));
  });

  // ------------------------------------------------------------ community and trailer
  safe("community", () => {
    const box = $("[data-community]"); if (!box) return; const list = (window.ASTERFALL_SETTINGS || {}).community; if (!Array.isArray(list)) return problem(box, "This list could not be loaded. Reload the page.");
    box.replaceChildren(...list.map(c => { const ok = /^(https:\/\/|mailto:)\S+$/.test(c.link || ""); let end = el("span", "state state--later", "Not open yet"); if (ok) { end = el("a", "btn btn--small", "Open " + c.name); end.href = c.link; end.rel = "noopener noreferrer"; } return el("li", "", el("h3", "", c.name), el("p", "", c.text), end); }));
  });
  safe("trailer", () => {
    const box = $("[data-trailer]"), t = (window.ASTERFALL_SETTINGS || {}).trailer; if (!box) return; const b = $("button", box);
    if (!t || !t.file) { box.replaceWith(el("div", "waiting trailer", el("h3", "", "There is no trailer yet"), el("p", "", "It will appear here."))); return; }
    b.addEventListener("click", () => {
      const v = el("video"); v.controls = true; v.playsInline = true; v.src = t.file; if (t.picture) v.poster = t.picture; v.volume = S && S.state.on ? Math.max(.1, S.state.volume) : .7;
      if (t.subtitles) { const c = el("track"); c.kind = "captions"; c.srclang = "en"; c.label = "English"; c.src = t.subtitles; v.append(c); }
      for (const k of ["play", "playing"]) v.addEventListener(k, () => S && S.quiet(true)); for (const k of ["pause", "ended"]) v.addEventListener(k, () => S && S.quiet(false));
      v.addEventListener("error", () => { v.replaceWith(el("p", "problem", "The trailer could not be loaded. Reload the page and try again.")); if (S) S.quiet(false); }); b.replaceWith(v); const p = v.play(); if (p) p.catch(() => {}); v.focus();
      if ("IntersectionObserver" in window) new IntersectionObserver(l => { if (!l[0].isIntersecting) v.pause(); }).observe(v);
    });
  });

  // ------------------------------------------------------------ powers: a short film from the game for each one
  safe("powers", () => {
    const tabs = $$(".powers__list button"), stage = $(".might__stage"); if (!tabs.length) return; let seen = false;
    const film = () => { for (const p of $$(".power", stage)) { const v = $("video", p), on = p.classList.contains("is-on"); if (on && seen && !document.hidden) { if (!v.getAttribute("src")) v.src = v.dataset.film; if (!calm) { const q = v.play(); if (q) q.catch(() => {}); } else v.controls = true; } else v.pause(); } };
    const NOISE = { fire: "red", ice: "ice", lightning: "storm", wind: "wind", earth: "stone", speed: "dash", strength: "stone", teleport: "warp", energy: "beam", ultimate: "grand" };
    const pick = (b, focus) => { for (const t of tabs) { const on = t === b; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; const p = $("#" + t.getAttribute("aria-controls")); p.classList.toggle("is-on", on); if (on) { const v = $("video", p); if (v.getAttribute("src")) v.currentTime = 0; } } if (focus) b.focus(); const row = b.parentElement; if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" }); film(); play(NOISE[b.dataset.power] || "move"); };
    tabs.forEach((b, i) => { b.addEventListener("click", () => pick(b)); b.addEventListener("keydown", e => { const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); pick(tabs[(i + k + tabs.length) % tabs.length], true); } else if (e.key === "Home" || e.key === "End") { e.preventDefault(); pick(tabs[e.key === "Home" ? 0 : tabs.length - 1], true); } }); });
    if ("IntersectionObserver" in window) new IntersectionObserver(l => { seen = l[l.length - 1].isIntersecting; film(); }, { rootMargin: "10%" }).observe(stage); else { seen = true; film(); }
  });

  // ------------------------------------------------------------ characters: lean towards the mouse, turn around when pressed
  safe("characters", () => {
    const row = $(".folk__row"); if (!row) return; const all = $$(".who", row), fine = matchMedia("(hover: hover)").matches;
    for (const w of all) {
      w.style.setProperty("--p", w.dataset.color); w.addEventListener("click", () => { const on = w.getAttribute("aria-pressed") !== "true"; for (const o of all) o.setAttribute("aria-pressed", o === w && on); play("move", 200); });
      if (fine && !calm) { w.addEventListener("pointermove", e => { const r = w.getBoundingClientRect(); w.style.setProperty("--rx", (((e.clientX - r.left) / r.width - .5) * 22).toFixed(1)); w.style.setProperty("--ry", ((.5 - (e.clientY - r.top) / r.height) * 14).toFixed(1)); }); w.addEventListener("pointerleave", () => { w.style.setProperty("--rx", 0); w.style.setProperty("--ry", 0); }); }
    }
    for (const b of $$("[data-slide]")) b.addEventListener("click", () => row.scrollBy({ left: b.dataset.slide * row.clientWidth * .7, behavior: calm ? "auto" : "smooth" }));
  });

  // ------------------------------------------------------------ the map: a place opens from its pin
  safe("map", () => {
    const map = $(".map"); if (!map) return; const pins = $$(".pin", map), bar = $(".map__bar", map), roll = $(".map__scroll", map); let at = -1; roll.scrollLeft = roll.clientWidth * .12;
    for (const p of pins) { p.style.left = p.dataset.x + "%"; p.style.top = p.dataset.y + "%"; }
    const view = i => $(`[data-view="${pins[i].dataset.spot}"]`, map);
    const close = back => { if (at < 0) return; const v = view(at), p = pins[at]; v.classList.remove("is-open"); v.hidden = true; bar.hidden = true; roll.inert = false; at = -1; if (back) p.focus({ preventScroll: true }); };
    const open = i => { const old = at, v = view(i), r = pins[i].getBoundingClientRect(), m = map.getBoundingClientRect(); for (const f of $$(".spot", map)) f.style.zIndex = ""; v.style.setProperty("--x", (old < 0 ? r.left + r.width / 2 - m.left : m.width) + "px"); v.style.setProperty("--y", (old < 0 ? r.top + r.height / 2 - m.top : m.height) + "px"); v.hidden = false; v.classList.remove("is-open"); v.style.zIndex = 2; void v.offsetWidth; v.classList.add("is-open");
      if (old >= 0 && old !== i) { const o = view(old); o.style.zIndex = 1; setTimeout(() => { if (at !== old) { o.hidden = true; o.classList.remove("is-open"); } }, calm ? 0 : 1000); } at = i; bar.hidden = false; roll.inert = true; if (old < 0) $("button", bar).focus({ preventScroll: true }); play("move", 200); };
    pins.forEach((p, i) => p.addEventListener("click", () => open(i))); $("[data-map=back]", map).addEventListener("click", () => { close(true); play("move", 200); }); $("[data-map=next]", map).addEventListener("click", () => open((at + 1) % pins.length)); map.addEventListener("keydown", e => { if (e.key === "Escape") close(true); });
  });

  // ------------------------------------------------------------ the story: three lines that light up while scrolling
  safe("story", () => {
    const lines = $$("[data-line]"); if (!lines.length || calm) return; let asked = false;
    const light = () => { asked = false; for (const l of lines) { const r = l.getBoundingClientRect(); l.style.setProperty("--lit", Math.min(1, Math.max(0, (innerHeight * .98 - r.top) / (innerHeight * .42))).toFixed(3)); } };
    const ask = () => { if (!asked) { asked = true; requestAnimationFrame(light); } }; addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); light();
  });

  // ------------------------------------------------------------ screenshots, large
  safe("pictures", () => {
    const list = $$(".shots button"), box = $("#look"); if (!list.length || !box || !box.showModal) return; const img = $("img", box), text = $("p", box); let at = 0;
    const show = i => { at = (i + list.length) % list.length; const s = $("img", list[at]); img.src = list[at].dataset.big; img.alt = s.alt; text.textContent = s.alt; };
    list.forEach((b, i) => b.addEventListener("click", () => { show(i); box.showModal(); })); $("[data-go=back]", box).addEventListener("click", () => show(at - 1)); $("[data-go=next]", box).addEventListener("click", () => show(at + 1)); $("[data-go=close]", box).addEventListener("click", () => box.close());
    box.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); }); box.addEventListener("click", e => { if (e.target === e.currentTarget || e.target.classList.contains("look") || e.target.tagName === "FIGURE") box.close(); });
  });

  // ------------------------------------------------------------ sound: off until the visitor switches it on
  safe("sound", () => {
    const box = $(".sound"); if (!box) return; if (!S || !S.works) { box.hidden = true; return; } const b = $(".sound__switch", box), w = $(".sound__word", box), vol = $(".sound__volume", box), r = $("input", vol);
    S.clear(); S.listen(s => { b.setAttribute("aria-pressed", s.on); w.textContent = s.on ? "Sound on" : "Sound off"; vol.hidden = !s.on; r.value = Math.round(s.volume * 100); document.body.classList.toggle("is-loud", s.on); });
    b.addEventListener("click", () => S.set(!S.state.on)); r.addEventListener("input", () => S.volume(r.value / 100)); r.addEventListener("change", () => play("click"));
    document.addEventListener("pointerdown", e => { if (!e.target.closest(".sound__switch")) S.touched(); }, { capture: true }); document.addEventListener("keydown", e => { if (!e.target.closest(".sound__switch")) S.touched(); }, { capture: true });
    const HOT = ".btn, .nav a, .pin, .who, .powers__list button, .shots button, .filters button, .cinema__play, .split__side, summary, .top__name, .foot a";
    document.addEventListener("pointerover", e => { if (e.pointerType !== "mouse") return; const h = e.target.closest(HOT); if (h && !h.contains(e.relatedTarget)) play("hover", 90); });
    document.addEventListener("click", e => { const h = e.target.closest(HOT); if (!h) return; if (h.dataset.sound === "download") { play("download", 500); if (!ONE) try { sessionStorage.setItem("asterfall-arrive", "1"); } catch { /* fine */ } } else if (h.getAttribute("aria-disabled") !== "true") play("click"); });
    for (const f of $$("[data-fire]")) { const n = f.dataset.fire; f.addEventListener("pointerenter", () => play(n, 900)); f.addEventListener("click", () => play(n, 300)); }
    const parts = $$("main > section, #news-list > section"), was = new Set(), hero = $(".hero"); S.fire(false);
    if ("IntersectionObserver" in window) {
      if (hero) new IntersectionObserver(l => S.fire(l[l.length - 1].isIntersecting)).observe(hero);
      const io = new IntersectionObserver(l => { for (const x of l) if (x.isIntersecting && S.state.on && !was.has(x.target)) { was.add(x.target); if (x.target !== parts[0]) play("move", 1800); } }, { rootMargin: "-45% 0px -45% 0px" }); for (const p of parts) io.observe(p);
    }
  });

  for (const i of $$("img")) i.addEventListener("error", () => { i.style.visibility = "hidden"; });
  arrive(); drawDepth();
})();
