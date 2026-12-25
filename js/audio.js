// Âm thanh 8-bit tổng hợp bằng WebAudio, không cần file.
(function (G) {
  let A, out, noise, live = 0, on = localStorage.getItem('hlw-mute') !== '1', timer, next = 0, n = 0;
  function init() {
    if (A) { if (A.state === 'suspended') A.resume(); return; }
    const X = window.AudioContext || window.webkitAudioContext; if (!X) return;
    A = new X(); out = A.createGain(); out.gain.value = on ? .5 : 0; out.connect(A.destination);
    noise = A.createBuffer(1, A.sampleRate, A.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    next = A.currentTime + .1; timer = setInterval(music, 60);
  }
  function tone(f, f2, d, v, type = 'square', t = A.currentTime) { if (live > 60) return; live++; const o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(out); o.onended = () => { live--; o.disconnect(); g.disconnect(); }; o.start(t); o.stop(t + d); }
  function hiss(d, v, fr, t = A.currentTime) { if (live > 60) return; live++; const s = A.createBufferSource(), g = A.createGain(), f = A.createBiquadFilter(); s.buffer = noise; f.type = 'bandpass'; f.frequency.value = fr; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f).connect(g).connect(out); s.onended = () => { live--; s.disconnect(); f.disconnect(); g.disconnect(); }; s.start(t, Math.random() * .5, d); }
  const S = {
    whoosh: () => hiss(.12, .25, 1400), jump: () => tone(220, 480, .12, .12), land: () => hiss(.06, .2, 300), light: () => { hiss(.1, .9, 900); tone(190, 70, .1, .35); }, heavy: () => { hiss(.2, 1.2, 500); tone(150, 35, .22, .6); }, throw: () => { hiss(.2, 1, 400); tone(300, 50, .25, .4); },
    block: () => { tone(700, 420, .07, .2); hiss(.06, .4, 2500); }, special: () => tone(300, 900, .18, .2, 'sawtooth'), shoot: () => tone(900, 250, .2, .2), boom: () => { hiss(.45, 1.3, 180); tone(110, 25, .4, .5); }, super: () => { for (let i = 0; i < 6; i++) tone(260 * Math.pow(1.26, i), 520 * Math.pow(1.26, i), .16, .2, 'sawtooth', A.currentTime + i * .07); },
    unique: () => { tone(220, 660, .16, .2, 'sawtooth'); tone(440, 1320, .22, .12, 'triangle'); }, quake: () => { hiss(.5, 1.4, 140); tone(80, 24, .45, .6); }, vanish: () => { hiss(.3, .5, 2200); tone(900, 90, .3, .15, 'sine'); }, appear: () => tone(120, 700, .1, .25, 'sawtooth'),
    moonkick: () => { tone(330, 1320, .25, .2, 'triangle'); hiss(.15, .4, 1800); }, splash: () => { hiss(.3, .9, 3200); tone(500, 120, .25, .2, 'sine'); }, bounce: () => tone(240, 520, .08, .3), claw: () => hiss(.09, .8, 2600), bind: () => tone(1100, 280, .22, .2, 'triangle'),
    shield: () => tone(660, 990, .14, .25, 'triangle'), counter: () => { hiss(.35, 1, 4200); tone(1400, 180, .4, .3, 'triangle'); },
    win: () => [392, 523, 659, 784, 659, 784].forEach((f, i) => tone(f, f, i === 5 ? .4 : .12, .2, 'triangle', A.currentTime + i * .1)),
    giftpop: () => { hiss(.2, .8, 3600); tone(520, 1560, .18, .25, 'triangle'); }, boxland: () => { hiss(.45, 1.3, 170); tone(95, 26, .4, .55); }, blanket: () => hiss(.28, .9, 700),
    clash: () => { hiss(.2, .8, 3000); tone(1200, 300, .2, .2); }, reflect: () => tone(500, 1800, .15, .3), thud: () => { hiss(.15, 1, 160); tone(90, 30, .15, .5); }, ko: () => { hiss(.7, 1.4, 250); tone(400, 30, .9, .5, 'sawtooth'); }, fight: () => { tone(440, 440, .1, .25); tone(880, 880, .3, .25, 'square', A.currentTime + .11); }, over: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, f, .22, .22, 'square', A.currentTime + i * .13)), timeup: () => tone(600, 300, .6, .3), click: () => tone(660, 880, .06, .12)
  };
  const BASS = [45, 45, 57, 45, 43, 43, 55, 43, 41, 41, 53, 41, 40, 40, 52, 44], LEAD = [69, 0, 72, 76, 0, 74, 72, 0, 71, 0, 74, 71, 67, 0, 0, 0, 69, 0, 72, 77, 0, 76, 74, 0, 76, 0, 71, 68, 0, 71, 76, 0], hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function music() { if (A.currentTime - next > 1) next = A.currentTime; while (next < A.currentTime + .2) { const b = BASS[(n >> 1) % 16], l = LEAD[n % 32]; if (on && !document.hidden) { tone(hz(b), hz(b), .11, .09, 'triangle', next); if (l && (n >> 6) % 2) tone(hz(l), hz(l), .12, .035, 'square', next); if (n % 4 === 0) tone(120, 40, .09, .16, 'sine', next); if (n % 4 === 2) hiss(.05, .1, 5000, next); } n++; next += .125; } }
  G.Snd = { init, play: k => { if (A && on && S[k]) S[k](); }, toggle: () => { on = !on; localStorage.setItem('hlw-mute', on ? '0' : '1'); if (out) out.gain.value = on ? .5 : 0; return on; }, get on() { return on; } };
})(window);
