// 볼·건물 기본 모델 (assets/vox 파일이 있으면 대체됨)
(function () {
  const L = (window.VOXEL_LANDMARKS = window.VOXEL_LANDMARKS || {});
  function ball(top) {
    const v = [], R = 7;
    for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) for (let z = -R; z <= R; z++) {
      if (Math.hypot(x, y, z) > R + 0.3) continue;
      let c = y > 0 ? 0 : 1;
      if (y === 0) c = 2;
      if (z >= R - 1 && Math.hypot(x, y) <= 2.3) c = Math.hypot(x, y) <= 1.2 ? 1 : 2;
      v.push([x, y + R, z, c]);
    }
    return { scale: 0.05, yOffset: 0.18, palette: [top, '#f8fafc', '#18181b'], voxels: v };
  }
  function tower(w, h, wall, roof) {
    const v = [];
    for (let x = 0; x < w; x++) for (let z = 0; z < w; z++) {
      for (let y = 0; y < h; y++) v.push([x, y, z, (y % 3 === 1 && (x + z) % 2) ? 2 : 0]);
      v.push([x, h, z, 1]);
      if (x > 0 && x < w - 1 && z > 0 && z < w - 1) v.push([x, h + 1, z, 1]);
    }
    return { scale: 0.07, yOffset: 0.18, tint: true, palette: [wall, roof, '#38bdf8'], voxels: v };
  }
  L.monster_ball = ball('#ef4444');
  L.master_ball = ball('#7c3aed');
  L.house = tower(6, 4, '#fef3c7', '#dc2626');
  L.building = tower(6, 9, '#cbd5e1', '#475569');
  L.hotel = tower(7, 12, '#fecaca', '#b91c1c');
  L.landmark = tower(5, 18, '#fde68a', '#f59e0b');
})();

// 포켓몬 테마 중앙: 챔피언 트로피
(function () {
  // 높이별 반지름: 받침 → 기둥 → 컵
  const R = [7, 7, 7, 5, 5, 3, 2, 2, 2, 2, 2, 3, 4, 6, 7, 8, 8, 9, 9, 9, 9, 10, 10, 10];
  const v = [];
  R.forEach((r, y) => {
    for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) {
      const d = Math.hypot(x, z);
      if (d > r + 0.3 || (y > 15 && d < r - 1.5)) continue;
      v.push([x, y, z, y < 3 ? 1 : (y === 20 ? 2 : 0)]);
    }
  });
  for (let y = 14; y <= 21; y++) for (const x of [10, 11, 12]) {
    if (x === 12 || y === 14 || y === 21) v.push([x, y, 0, 0], [-x, y, 0, 0]);
  }
  window.VOXEL_LANDMARKS.center_trophy = { scale: 0.095, palette: ['#facc15', '#7f1d1d', '#fef08a'], voxels: v };
})();

// 세계여행 테마 중앙: 에펠탑
(function () {
  const seen = new Map();
  const put = (x, y, z, c) => seen.set(`${x},${y},${z}`, [x, y, z, c]);
  const half = y => Math.round(1 + 10 * Math.pow(1 - y / 38, 2.2));
  for (let y = 0; y < 38; y++) {
    const w = half(y);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      // 네 다리(모서리 기둥)
      for (let a = 0; a < (y < 22 ? 2 : 1); a++) for (let b = 0; b < (y < 22 ? 2 : 1); b++) put(sx * (w - a), y, sz * (w - b), 0);
    }
    // 위쪽은 X자 격자
    if (y > 11) for (let i = -w; i <= w; i++) {
      if ((i + y) % 4 && (i - y) % 4) continue;
      put(i, y, w, 1); put(i, y, -w, 1); put(w, y, i, 1); put(-w, y, i, 1);
    }
    // 1층 아래 아치
    if (y >= 4 && y <= 9) {
      const gap = [6, 5, 4, 3, 2, 0][y - 4];
      for (let i = -w; i <= w; i++) if (Math.abs(i) >= gap && Math.abs(i) <= gap + 2) {
        put(i, y, w, 1); put(i, y, -w, 1); put(w, y, i, 1); put(-w, y, i, 1);
      }
    }
  }
  // 전망대 3개 층
  for (const y of [10, 20, 32]) {
    const r = half(y) + 1;
    for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) {
      put(x, y, z, 2);
      if (Math.max(Math.abs(x), Math.abs(z)) === r) put(x, y + 1, z, 0);
    }
  }
  for (let y = 38; y < 46; y++) put(0, y, 0, y === 45 ? 3 : 0);
  window.VOXEL_LANDMARKS.center_landmark = { scale: 0.095, palette: ['#b08d57', '#8b6b3d', '#e7d3a1', '#ef4444'], voxels: [...seen.values()] };
})();

// 세계여행 모서리·황금열쇠: [x0,y0,z0, x1,y1,z1, 색]
(function () {
  const make = (boxes, palette) => {
    const m = new Map();
    for (const [x0, y0, z0, x1, y1, z1, c] of boxes)
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) m.set(`${x},${y},${z}`, [x, y, z, c]);
    return { scale: 0.085, yOffset: 0.18, palette, voxels: [...m.values()] };
  };
  Object.assign(window.VOXEL_LANDMARKS, {
    // 출발 아치 + 체크무늬 바닥
    w_start: make([[0,0,1,1,9,2,0],[11,0,1,12,9,2,0],[0,10,1,12,12,2,1],[3,11,3,4,11,3,2],[6,11,3,7,11,3,2],[9,11,3,10,11,3,2],[2,0,0,3,0,1,2],[6,0,0,7,0,1,2],[4,0,2,5,0,3,2],[8,0,2,9,0,3,2]], ['#dc2626', '#facc15', '#f8fafc']),
    // 무인도: 바다, 모래섬, 야자수
    w_island: make([[0,0,0,12,0,10,0],[2,1,2,10,1,8,1],[3,2,3,9,2,7,1],[6,3,5,6,10,5,2],[3,11,5,9,11,5,3],[6,11,2,6,11,8,3],[5,12,4,7,12,6,3],[5,10,5,7,10,5,2]], ['#0ea5e9', '#fde68a', '#92400e', '#16a34a']),
    // 휴식처: 파라솔 + 벤치
    w_rest: make([[0,0,0,12,0,10,0],[4,1,4,4,9,4,1],[1,9,1,7,9,7,2],[2,10,2,6,10,6,3],[3,11,3,5,11,5,2],[8,1,5,12,2,7,1],[8,3,5,12,5,5,1]], ['#22c55e', '#78350f', '#ef4444', '#f8fafc']),
    // 세계여행: 비행기
    w_plane: make([[5,0,4,7,0,6,3],[6,1,5,6,4,5,3],[5,5,1,7,7,10,0],[0,6,6,12,6,7,1],[3,6,1,9,6,2,1],[6,8,1,6,10,2,2],[5,7,9,7,7,10,2]], ['#f8fafc', '#38bdf8', '#dc2626', '#94a3b8']),
    // 황금열쇠
    w_key: make([[2,8,4,8,9,5,0],[2,13,4,8,14,5,0],[2,9,4,3,13,5,0],[7,9,4,8,13,5,0],[4,0,4,6,8,5,0],[7,1,4,9,2,5,0],[7,4,4,8,5,5,0]], ['#facc15'])
  });
})();

// 도시 전용 랜드마크 (키: landmark_도시이름)
(function () {
  const L = window.VOXEL_LANDMARKS;
  const solid = (scale, palette, fill) => {
    const m = new Map();
    const box = (x0, y0, z0, x1, y1, z1, c) => {
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) m.set(`${x},${y},${z}`, [x, y, z, c]);
    };
    fill(box);
    return { scale, yOffset: 0.18, palette, voxels: [...m.values()] };
  };
  const tower = L.center_landmark;
  L.landmark_파리 = { ...tower, scale: 0.038, yOffset: 0.18 };
  L.landmark_도쿄 = { ...tower, scale: 0.038, yOffset: 0.18, palette: ['#ea580c', '#f8fafc', '#f8fafc', '#dc2626'] };
  L.landmark_카이로 = solid(0.07, ['#e0b45c', '#c9973f', '#facc15'], box => {
    for (let y = 0; y <= 9; y++) box(y - 9, y, y - 9, 9 - y, y, 9 - y, y === 9 ? 2 : y % 2);
  });
  L.landmark_서울 = solid(0.06, ['#4d7c0f', '#e2e8f0', '#38bdf8', '#dc2626'], box => {
    for (let y = 0; y < 5; y++) box(y - 7, y, y - 7, 7 - y, y, 7 - y, 0); // 남산
    box(-1, 5, -1, 1, 15, 1, 1);
    box(-3, 16, -3, 3, 16, 3, 1); box(-3, 17, -3, 3, 18, 3, 2); box(-2, 19, -2, 2, 19, 2, 1);
    for (let y = 20; y < 27; y++) box(0, y, 0, 0, y, 0, y % 2 ? 3 : 1);
  });
})();
