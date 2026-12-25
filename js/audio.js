// Âm thanh 8-bit tổng hợp bằng WebAudio, không cần file.
(function (G) {
  let A,
    out,
    noise,
    live = 0,
    on = localStorage.getItem('hlw-mute') !== '1',
    timer,
    next = 0,
    n = 0;
  function init() {
    if (A) {
      if (A.state === 'suspended') A.resume();
      return;
    }
    const X = window.AudioContext || window.webkitAudioContext;
    if (!X) return;
    A = new X();
    out = A.createGain();
    out.gain.value = on ? 0.5 : 0;
    out.connect(A.destination);
    noise = A.createBuffer(1, A.sampleRate, A.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    next = A.currentTime + 0.1;
    timer = setInterval(music, 60);
  }
  function tone(f, f2, d, v, type = 'square', t = A.currentTime) {
    if (live > 60) return;
    live++;
    const o = A.createOscillator(),
      g = A.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + d);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g).connect(out);
    o.onended = () => {
      live--;
      o.disconnect();
      g.disconnect();
    };
    o.start(t);
    o.stop(t + d);
  }
  function hiss(d, v, fr, t = A.currentTime) {
    if (live > 60) return;
    live++;
    const s = A.createBufferSource(),
      g = A.createGain(),
      f = A.createBiquadFilter();
    s.buffer = noise;
    f.type = 'bandpass';
    f.frequency.value = fr;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    s.connect(f).connect(g).connect(out);
    s.onended = () => {
      live--;
      s.disconnect();
      f.disconnect();
      g.disconnect();
    };
    s.start(t, Math.random() * 0.5, d);
  }
  const S = {
    whoosh: () => hiss(0.12, 0.25, 1400),
    noi: () => tone(520, 470, 0.03, 0.05), // gõ chữ lời thoại
    jump: () => tone(220, 480, 0.12, 0.12),
    land: () => hiss(0.06, 0.2, 300),
    light: () => {
      hiss(0.1, 0.9, 900);
      tone(190, 70, 0.1, 0.35);
    },
    heavy: () => {
      hiss(0.2, 1.2, 500);
      tone(150, 35, 0.22, 0.6);
    },
    throw: () => {
      hiss(0.2, 1, 400);
      tone(300, 50, 0.25, 0.4);
    },
    block: () => {
      tone(700, 420, 0.07, 0.2);
      hiss(0.06, 0.4, 2500);
    },
    parry: () => {
      tone(1200, 2400, 0.16, 0.3);
      tone(600, 1200, 0.1, 0.25);
      hiss(0.08, 0.6, 4000);
    },
    grab: () => tone(220, 160, 0.09, 0.3),
    tech: () => {
      tone(500, 1000, 0.09, 0.25);
      hiss(0.12, 0.9, 1200);
    },
    special: () => tone(300, 900, 0.18, 0.2, 'sawtooth'),
    shoot: () => tone(900, 250, 0.2, 0.2),
    boom: () => {
      hiss(0.45, 1.3, 180);
      tone(110, 25, 0.4, 0.5);
    },
    super: () => {
      for (let i = 0; i < 6; i++)
        tone(
          260 * Math.pow(1.26, i),
          520 * Math.pow(1.26, i),
          0.16,
          0.2,
          'sawtooth',
          A.currentTime + i * 0.07
        );
    },
    unique: () => {
      tone(220, 660, 0.16, 0.2, 'sawtooth');
      tone(440, 1320, 0.22, 0.12, 'triangle');
    },
    quake: () => {
      hiss(0.5, 1.4, 140);
      tone(80, 24, 0.45, 0.6);
    },
    vanish: () => {
      hiss(0.3, 0.5, 2200);
      tone(900, 90, 0.3, 0.15, 'sine');
    },
    appear: () => tone(120, 700, 0.1, 0.25, 'sawtooth'),
    moonkick: () => {
      tone(330, 1320, 0.25, 0.2, 'triangle');
      hiss(0.15, 0.4, 1800);
    },
    splash: () => {
      hiss(0.3, 0.9, 3200);
      tone(500, 120, 0.25, 0.2, 'sine');
    },
    bounce: () => tone(240, 520, 0.08, 0.3),
    claw: () => hiss(0.09, 0.8, 2600),
    bind: () => tone(1100, 280, 0.22, 0.2, 'triangle'),
    shield: () => tone(660, 990, 0.14, 0.25, 'triangle'),
    counter: () => {
      hiss(0.35, 1, 4200);
      tone(1400, 180, 0.4, 0.3, 'triangle');
    },
    win: () =>
      [392, 523, 659, 784, 659, 784].forEach((f, i) =>
        tone(f, f, i === 5 ? 0.4 : 0.12, 0.2, 'triangle', A.currentTime + i * 0.1)
      ),
    giftpop: () => {
      hiss(0.2, 0.8, 3600);
      tone(520, 1560, 0.18, 0.25, 'triangle');
    },
    boxland: () => {
      hiss(0.45, 1.3, 170);
      tone(95, 26, 0.4, 0.55);
    },
    blanket: () => hiss(0.28, 0.9, 700),
    clash: () => {
      hiss(0.2, 0.8, 3000);
      tone(1200, 300, 0.2, 0.2);
    },
    reflect: () => tone(500, 1800, 0.15, 0.3),
    thud: () => {
      hiss(0.15, 1, 160);
      tone(90, 30, 0.15, 0.5);
    },
    ko: () => {
      hiss(0.7, 1.4, 250);
      tone(400, 30, 0.9, 0.5, 'sawtooth');
    },
    fight: () => {
      tone(440, 440, 0.1, 0.25);
      tone(880, 880, 0.3, 0.25, 'square', A.currentTime + 0.11);
    },
    over: () =>
      [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.22, 0.22, 'square', A.currentTime + i * 0.13)),
    timeup: () => tone(600, 300, 0.6, 0.3),
    click: () => tone(660, 880, 0.06, 0.12)
  };
  const BASS = [45, 45, 57, 45, 43, 43, 55, 43, 41, 41, 53, 41, 40, 40, 52, 44],
    LEAD = [
      69, 0, 72, 76, 0, 74, 72, 0, 71, 0, 74, 71, 67, 0, 0, 0, 69, 0, 72, 77, 0, 76, 74, 0, 76, 0, 71, 68, 0,
      71, 76, 0
    ],
    hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function music() {
    if (A.currentTime - next > 1) next = A.currentTime;
    while (next < A.currentTime + 0.2) {
      const b = BASS[(n >> 1) % 16],
        l = LEAD[n % 32];
      if (on && !document.hidden) {
        tone(hz(b), hz(b), 0.11, 0.09, 'triangle', next);
        if (l && (n >> 6) % 2) tone(hz(l), hz(l), 0.12, 0.035, 'square', next);
        if (n % 4 === 0) tone(120, 40, 0.09, 0.16, 'sine', next);
        if (n % 4 === 2) hiss(0.05, 0.1, 5000, next);
      }
      n++;
      next += 0.125;
    }
  }
  G.Snd = {
    init,
    play: k => {
      if (A && on && S[k]) S[k]();
    },
    toggle: () => {
      on = !on;
      localStorage.setItem('hlw-mute', on ? '0' : '1');
      if (out) out.gain.value = on ? 0.5 : 0;
      return on;
    },
    get on() {
      return on;
    }
  };
})(window);
