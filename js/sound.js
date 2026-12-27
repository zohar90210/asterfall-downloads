// ECHOS OF ASTERFALL - all sounds of the website. Every sound is made here from waves and noise; there is no sound file.
// Nothing is created and nothing plays before the visitor has pressed something.
(() => {
  "use strict";
  const D = 73.42, step = n => D * 2 ** (n / 12), SCALE = [24, 26, 28, 31, 33, 36, 38, 40, 43, 45];
  function kit(ctx, out) {
    const rate = ctx.sampleRate, noise = ctx.createBuffer(1, rate * 3, rate), nd = noise.getChannelData(0); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < nd.length; i++) nd[i] = rnd() * 2 - 1;
    const room = ctx.createBuffer(2, rate * 2.8, rate); for (let c = 0; c < 2; c++) { const d = room.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (rnd() * 2 - 1) * (1 - i / d.length) ** 3.2; }
    const dry = ctx.createGain(), wet = ctx.createGain(), hall = ctx.createConvolver(); hall.buffer = room; wet.gain.value = .5; dry.connect(out); wet.connect(hall); hall.connect(out);
    const env = (t, a, peak, d) => { const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); return g; };
    const send = (g, space) => { g.connect(dry); if (space) { const s = ctx.createGain(); s.gain.value = space; g.connect(s); s.connect(wet); } };
    const tone = (t, f, peak, a, d, type = "sine", space = .5, to = 0) => { const o = ctx.createOscillator(), g = env(t, a, peak, d); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + a + d); o.connect(g); send(g, space); o.start(t); o.stop(t + a + d + .05); };
    const bell = (t, f, peak, d = 1.6, space = 1) => { tone(t, f, peak, .004, d, "sine", space); tone(t, f * 2.01, peak * .32, .003, d * .55, "sine", space); tone(t, f * 3.98, peak * .12, .002, d * .25, "sine", space); };
    const air = (t, peak, a, d, f0, f1, q = .8, type = "bandpass", space = .4) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = env(t, a, peak, d); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + a + d); s.connect(f); f.connect(g); send(g, space); s.start(t, rnd() * 2); s.stop(t + a + d + .05); };
    const crack = (t, len, many, peak, f) => { for (let i = 0; i < many; i++) air(t + rnd() * len, peak * (.3 + rnd() * .7), .001, .012 + rnd() * .03, f * (.7 + rnd()), f * .6, 2.5, "bandpass", .12); };
    const play = {
      open(t) { air(t, .05, 1.1, 1.5, 300, 4200, .6); tone(t, step(0), .16, .9, 2.2, "sine", .3); tone(t, step(7), .06, 1.1, 2.0, "triangle", .5); [0, 2, 3, 5, 6, 8].forEach((n, i) => bell(t + .35 + i * .13, step(SCALE[n]), .055, 2.0)); bell(t + 1.25, step(48), .035, 2.4); },
      hover(t) { bell(t, step(43), .034, .24, .5); },
      click(t) { tone(t, 420, .12, .002, .07, "sine", .1, 170); bell(t + .008, step(36), .04, .5, .5); },
      move(t) { air(t, .13, .32, .6, 260, 1500, .9); bell(t + .3, step(31), .03, 1.2); bell(t + .38, step(38), .022, 1.2); },
      blue(t) { air(t, .13, .12, 1.1, 700, 2600, .7); air(t + .05, .035, .25, 1.0, 3800, 6200, 1.2); tone(t, step(24), .035, .15, 1.2, "triangle", .8, step(31)); crack(t, 1.0, 12, .05, 4200); bell(t + .2, step(45), .018, 1.3); },
      red(t) { air(t, .24, .08, 1.2, 520, 180, .6); air(t, .05, .1, .9, 1500, 700, .8); tone(t, 95, .15, .05, .9, "sine", .2, 48); crack(t, 1.2, 20, .09, 2300); },
      ice(t) { air(t, .06, .02, .5, 6500, 3000, 1.4); [45, 40, 48, 43, 52].forEach((n, i) => bell(t + i * .055, step(n), .035, 1.1)); },
      storm(t) { air(t, .2, .004, .35, 5200, 500, .5); crack(t, .5, 16, .16, 3600); tone(t + .05, 70, .22, .02, 1.1, "sine", .5, 34); air(t + .08, .12, .08, 1.4, 260, 90, .7); },
      wind(t) { air(t, .3, .5, .9, 350, 1900, 1.6); air(t + .25, .07, .5, .9, 900, 400, 2.2); },
      stone(t) { tone(t, 120, .3, .004, .6, "sine", .3, 36); air(t, .2, .004, .4, 500, 110, .7, "lowpass"); crack(t + .05, .5, 14, .1, 900); },
      dash(t) { air(t, .15, .1, .35, 500, 3600, 1.4); air(t + .22, .1, .06, .4, 2800, 600, 1.4); bell(t + .3, step(38), .025, .8); },
      warp(t) { tone(t, 180, .09, .25, .3, "sine", .9, 1500); air(t, .05, .25, .3, 900, 5200, 2); tone(t + .5, 1300, .06, .01, .7, "sine", .9, 220); bell(t + .52, step(40), .035, 1.3); },
      beam(t) { [0, 7, 12].forEach((n, i) => tone(t, step(12 + n) * (1 + i * .002), .05, .35, 1.0, "sawtooth", .5, step(17 + n))); air(t + .3, .1, .15, .9, 900, 3000, .8); tone(t + .35, 80, .2, .02, .9, "sine", .3, 40); },
      grand(t) { play.beam(t); play.stone(t + .7); [24, 28, 31, 36, 40].forEach((n, i) => bell(t + .75 + i * .04, step(n + 12), .03, 2)); },
      locked(t) { tone(t, 150, .13, .004, .16, "triangle", .2, 95); tone(t + .13, 120, .12, .004, .22, "triangle", .2, 80); },
      download(t) {
        air(t, .11, .75, .12, 220, 5200, .8); tone(t, step(-12), .07, .7, .2, "sawtooth", .2, step(0));
        const h = t + .82; tone(h, 105, .42, .004, 1.7, "sine", .35, 29); air(h, .24, .003, .55, 1500, 120, .5, "lowpass", .6);
        for (const n of [0, 7, 12, 16, 19]) for (const c of [.997, 1.003]) { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = env(h, .05, .03, 2.3); o.type = "sawtooth"; o.frequency.value = step(n) * c; f.type = "lowpass"; f.frequency.setValueAtTime(320, h); f.frequency.exponentialRampToValueAtTime(2100, h + .25); f.frequency.exponentialRampToValueAtTime(380, h + 2.3); o.connect(f); f.connect(g); send(g, .7); o.start(h); o.stop(h + 2.5); }
        [36, 40, 43, 48, 52].forEach((n, i) => bell(h + .1 + i * .07, step(n), .035, 2.4)); }
    };
    // a slow, warm chord with wind above it; it has no melody and never repeats exactly
    const calm = (t, len = 0) => {
      const g = ctx.createGain(), low = ctx.createBiquadFilter(), all = []; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.46, t + 3); low.type = "lowpass"; low.frequency.value = 620; low.connect(g); send(g, .5);
      const wave = (speed, depth, to) => { const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.value = speed; a.gain.value = depth; o.connect(a); a.connect(to); o.start(t); all.push(o); };
      [[0, .05, "sine"], [7, .034, "triangle"], [12, .026, "triangle"], [14, .014, "triangle"], [19, .014, "sine"], [21, .010, "sine"]].forEach(([n, p, type], i) => { for (const c of [.9975, 1.0025]) { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = step(n) * c; a.gain.value = p; wave(.031 + i * .013, p * .55, a.gain); o.connect(a); a.connect(low); o.start(t); all.push(o); } });
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = noise; s.loop = true; f.type = "bandpass"; f.frequency.value = 430; f.Q.value = .8; a.gain.value = .020; wave(.07, 200, f.frequency); wave(.11, .012, a.gain); s.connect(f); f.connect(a); a.connect(g); s.start(t); all.push(s);
      if (len) for (const x of all) x.stop(t + len);
      return { stop(at) { g.gain.cancelScheduledValues(at); g.gain.setTargetAtTime(.0001, at, .5); for (const x of all) x.stop(at + 3); } };
    };
    const embers = t => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true; f.type = "lowpass"; f.frequency.value = 420; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(dry); s.start(t); return g.gain; };
    return { play, calm, bell, step, SCALE, crack, embers };
  }
  if (typeof window === "undefined") return; window.ASTERFALL_KIT = kit; if (window.ASTERFALL_SOUND) return;

  let ctx = null, k = null, main = null, bed = null, flame = null, timer = 0, near = false, hush = false; const last = {}; const KEY = "asterfall-sound", watch = new Set();
  const say = { on: false, volume: .6 }; try { const s = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (s) { say.on = s.on === true; if (s.volume >= 0 && s.volume <= 1) say.volume = s.volume; } } catch { /* no storage: the choice lasts until the page closes */ }
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(say)); } catch { /* fine */ } for (const f of watch) f(say); };
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const start = () => {
    if (ctx || !Ctx) return; ctx = new Ctx(); main = ctx.createGain(); const c = ctx.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; main.connect(c); c.connect(ctx.destination); main.gain.value = 0; k = kit(ctx, main); flame = k.embers(ctx.currentTime);
    const spark = () => { timer = setTimeout(() => { if (say.on && ctx.state === "running" && !hush && !document.hidden) { const t = ctx.currentTime + .05; if (near) k.crack(t, 1.6, 5, .035, 2600); if (Math.random() < .28) k.bell(t, k.step(k.SCALE[Math.floor(Math.random() * 7)]), .012, 3.2, 1.6); } spark(); }, 1700); }; spark();
  };
  const level = () => { if (!ctx) return; const t = ctx.currentTime; main.gain.setTargetAtTime(say.on && !hush ? say.volume ** 1.5 * 1.7 : 0, t, .18); flame.setTargetAtTime(near ? .035 : 0, t, .5); if (say.on && !bed) bed = k.calm(t + .05); if (!say.on && bed) { bed.stop(t); bed = null; } };
  const A = window.ASTERFALL_SOUND = {
    state: say, works: !!Ctx, listen(f) { watch.add(f); f(say); }, clear() { watch.clear(); },
    get running() { return !!ctx && ctx.state === "running"; }, get made() { return !!ctx; },
    set(on) { say.on = !!on; if (on) { start(); if (!ctx) return; const p = ctx.resume(); level(); if (p) p.then(() => { level(); A.play("open"); }); } else { level(); setTimeout(() => { if (!say.on && ctx) ctx.suspend(); }, 900); } keep(); },
    volume(v) { say.volume = Math.min(1, Math.max(0, v)); level(); keep(); },
    play(n, gap = 60) { if (!say.on || hush || !A.running || !k.play[n]) return false; const now = performance.now(); if (now - (last[n] || -1e9) < gap) return false; last[n] = now; k.play[n](ctx.currentTime + .01); (A.log ||= []).push(n); return true; },
    fire(on) { near = on; level(); }, quiet(on) { hush = on; level(); },
    // called on a real press or key: if sound was left on during this visit, it may continue now
    touched() { if (say.on && !A.running) { start(); if (ctx) ctx.resume().then(level); } }
  };
  document.addEventListener("visibilitychange", () => { if (!ctx || !say.on) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });
})();
