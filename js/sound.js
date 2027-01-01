// 효과음·배경음악 (파일 없이 Web Audio로 합성)
(function () {
  let ac, out, noise, timer, step = 0, muted = false, tense = false;
  function init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ac) {
      ac = new AC();
      out = ac.createGain(); out.connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    ac.resume();
    if (!timer) timer = setInterval(beat, 260);
  }
  function env(node, at, vol, len) {
    const g = ac.createGain();
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.001, at + len);
    node.connect(g); g.connect(out);
    node.start(at); node.stop(at + len);
  }
  function tone(freq, len, vol, type = 'square', delay = 0, to) {
    const o = ac.createOscillator(), at = ac.currentTime + delay;
    o.type = type; o.frequency.setValueAtTime(freq, at);
    if (to) o.frequency.exponentialRampToValueAtTime(to, at + len);
    env(o, at, vol, len);
  }
  function hiss(len, vol, from, to, delay = 0) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), at = ac.currentTime + delay;
    s.buffer = noise; f.type = 'bandpass';
    f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + len);
    s.connect(f);
    const g = ac.createGain();
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.001, at + len);
    f.connect(g); g.connect(out); s.start(at); s.stop(at + len);
  }
  // 낮은 단조 베이스 + 초침 소리. 독점이 생기면 음이 더해짐
  function beat() {
    if (muted || ac.state !== 'running' || document.hidden) return;
    const bass = [110, 110, 130.8, 110, 103.8, 103.8, 123.5, 103.8];
    tone(bass[step % 8], 0.22, 0.07, 'triangle');
    if (step % 2) hiss(0.04, 0.04, 6000, 5000);
    if (tense && step % 4 === 2) tone(bass[step % 8] * 4, 0.12, 0.025);
    step++;
  }
  const FX = {
    dice: () => { for (let i = 0; i < 9; i++) hiss(0.06, 0.35 - i * 0.025, 2500, 900, i * 0.11); },
    hop: () => tone(300, 0.12, 0.12, 'square', 0, 620),
    card: () => { hiss(0.35, 0.25, 600, 4000); tone(880, 0.25, 0.1, 'triangle', 0.6); tone(1320, 0.4, 0.1, 'triangle', 0.72); },
    flight: () => { hiss(1.1, 0.35, 300, 3500); tone(200, 1.1, 0.06, 'sawtooth', 0, 900); },
    turn: () => { tone(660, 0.12, 0.12, 'triangle'); tone(990, 0.22, 0.12, 'triangle', 0.12); },
    monopoly: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 0.12, 'square', i * 0.13))
  };
  window.Sound = {
    init,
    play(name) { if (ac && !muted) FX[name](); },
    setTense(v) { tense = v; },
    toggle() { muted = !muted; return muted; }
  };
})();
