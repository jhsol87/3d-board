// 도시별 국기 (30x20 도트) + 펄럭이는 깃대
(function () {
  const cache = {};
  function draw(city) {
    const cv = document.createElement('canvas'); cv.width = 30; cv.height = 20;
    const g = cv.getContext('2d');
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const o = (c, x, y, rad) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); };
    const star = (c, x, y, s) => { g.fillStyle = c; g.beginPath();
      for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? s * 0.45 : s; g.lineTo(x + d * Math.cos(a), y + d * Math.sin(a)); }
      g.fill(); };
    const bands = (cols, vertical) => cols.forEach((c, i) => vertical ? r(c, i * 30 / cols.length, 0, 30 / cols.length, 20) : r(c, 0, i * 20 / cols.length, 30, 20 / cols.length));
    const uk = (w, h) => {
      r('#012169', 0, 0, w, h);
      for (const [c, t] of [['#fff', h / 4], ['#c8102e', h / 10]]) { g.strokeStyle = c; g.lineWidth = t; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); }
      r('#fff', 0, h * 0.33, w, h * 0.34); r('#fff', w * 0.39, 0, w * 0.22, h);
      r('#c8102e', 0, h * 0.4, w, h * 0.2); r('#c8102e', w * 0.43, 0, w * 0.14, h);
    };
    const W = '#fff', R = '#d81e05';
    const F = {
      서울: () => { r(W, 0, 0, 30, 20); o('#0047a0', 15, 10, 5); g.fillStyle = '#cd2e3a'; g.beginPath(); g.arc(15, 10, 5, Math.PI, 0); g.fill();
        for (const [x, y] of [[4, 3], [22, 3], [4, 14], [22, 14]]) for (let i = 0; i < 3; i++) r('#111', x, y + i * 1.5, 4, 1); },
      제주: () => F.서울(),
      타이베이: () => { r('#d0021b', 0, 0, 30, 20); r('#000095', 0, 0, 15, 10); star(W, 7.5, 5, 4.5); },
      마닐라: () => { r('#0038a8', 0, 0, 30, 10); r('#ce1126', 0, 10, 30, 10); g.fillStyle = W; g.beginPath(); g.moveTo(0, 0); g.lineTo(14, 10); g.lineTo(0, 20); g.fill(); o('#fcd116', 5, 10, 2.5); },
      코펜하겐: () => { r('#c8102e', 0, 0, 30, 20); r(W, 0, 8.5, 30, 3); r(W, 9, 0, 3, 20); },
      스톡홀름: () => { r('#006aa7', 0, 0, 30, 20); r('#fecc00', 0, 8, 30, 4); r('#fecc00', 9, 0, 4, 20); },
      베른: () => F.취리히(), 몬트리올: () => F.토론토(), 상파울루: () => F.리우(),
      리스본: () => { r('#046a38', 0, 0, 12, 20); r('#da291c', 12, 0, 18, 20); o('#ffe900', 12, 10, 4); o(R, 12, 10, 2); },
      베이징: () => { r('#de2910', 0, 0, 30, 20); star('#ffde00', 6, 6, 4); [[12, 2], [14, 5], [14, 8], [12, 11]].forEach(([x, y]) => star('#ffde00', x, y, 1.4)); },
      도쿄: () => { r(W, 0, 0, 30, 20); o('#bc002d', 15, 10, 6); },
      방콕: () => { r('#a51931', 0, 0, 30, 20); r(W, 0, 3, 30, 14); r('#2d2a4a', 0, 7, 30, 6); },
      싱가포르: () => { r(W, 0, 0, 30, 20); r('#ee2536', 0, 0, 30, 10); o(W, 7, 5, 3.5); o('#ee2536', 8.5, 5, 3.3); [[11, 3], [9, 5], [13, 5], [10, 7], [12, 7]].forEach(([x, y]) => star(W, x, y, 1)); },
      시드니: () => { r('#012169', 0, 0, 30, 20); uk(15, 10); star(W, 7, 15, 3); [[22, 3], [19, 9], [26, 8], [22, 16]].forEach(([x, y]) => star(W, x, y, 1.7)); },
      두바이: () => { bands(['#00732f', W, '#111']); r('#ff0000', 0, 0, 8, 20); },
      카이로: () => { bands(['#ce1126', W, '#111']); o('#c09300', 15, 10, 2.5); },
      이스탄불: () => { r('#e30a17', 0, 0, 30, 20); o(W, 11, 10, 5); o('#e30a17', 12.5, 10, 4); star(W, 18, 10, 2.5); },
      아테네: () => { for (let i = 0; i < 9; i++) r(i % 2 ? W : '#0d5eaf', 0, i * 20 / 9, 30, 2.3); r('#0d5eaf', 0, 0, 11, 11); r(W, 0, 4.4, 11, 2.2); r(W, 4.4, 0, 2.2, 11); },
      로마: () => bands(['#009246', W, '#ce2b37'], true),
      마드리드: () => { r('#aa151b', 0, 0, 30, 20); r('#f1bf00', 0, 5, 30, 10); r('#aa151b', 7, 8, 3, 4); },
      암스테르담: () => bands(['#ae1c28', W, '#21468b']),
      베를린: () => bands(['#111', '#dd0000', '#ffce00']),
      모스크바: () => bands([W, '#0039a6', '#d52b1e']),
      취리히: () => { r(R, 0, 0, 30, 20); r(W, 13, 4, 4, 12); r(W, 9, 8, 12, 4); },
      파리: () => bands(['#0055a4', W, '#ef4135'], true),
      런던: () => uk(30, 20),
      멕시코시티: () => { bands(['#006847', W, '#ce1126'], true); o('#8c6a2f', 15, 10, 2.5); },
      리우: () => { r('#009c3b', 0, 0, 30, 20); g.fillStyle = '#ffdf00'; g.beginPath(); g.moveTo(15, 2); g.lineTo(28, 10); g.lineTo(15, 18); g.lineTo(2, 10); g.fill(); o('#002776', 15, 10, 4.5); },
      부에노스아이레스: () => { bands(['#74acdf', W, '#74acdf']); o('#f6b40e', 15, 10, 2.5); },
      토론토: () => { r(W, 0, 0, 30, 20); r(R, 0, 0, 7, 20); r(R, 23, 0, 7, 20); star(R, 15, 10, 6); r(R, 14.5, 12, 1, 5); },
      샌프란시스코: () => F.뉴욕(),
      뉴욕: () => { for (let i = 0; i < 13; i++) r(i % 2 ? W : '#b22234', 0, i * 20 / 13, 30, 1.7); r('#3c3b6e', 0, 0, 13, 11); for (let x = 2; x < 13; x += 3) for (let y = 2; y < 11; y += 3) r(W, x, y, 1, 1); }
    };
    F[city]?.();
    const tex = new THREE.CanvasTexture(cv); tex.magFilter = THREE.NearestFilter;
    return tex;
  }

  window.cityFlagCanvas = city => (cache[city] ||= draw(city)).image;

  window.makeCityFlag = function (city) {
    const group = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.35, 8), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }));
    pole.position.y = 0.67;
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.48, 12, 1),
      new THREE.MeshBasicMaterial({ map: (cache[city] ||= draw(city)), side: THREE.DoubleSide }));
    cloth.position.set(0.39, 1.08, 0);
    group.add(pole, cloth);
    group.userData.cloth = cloth;
    return group;
  };
})();
