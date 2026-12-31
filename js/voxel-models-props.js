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
    return { scale: 0.07, yOffset: 0.18, palette: [wall, roof, '#38bdf8'], voxels: v };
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
