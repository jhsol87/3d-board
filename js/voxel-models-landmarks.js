// js/voxel-models-landmarks.js
window.VOXEL_LANDMARKS = window.VOXEL_LANDMARKS || {};

(function () {
  function box(x0, y0, z0, x1, y1, z1, c, out) {
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        for (let z = z0; z <= z1; z++) out.push([x, y, z, c]);
      }
    }
  }

  // 잠만보 막기 (고밀도 침대 + 몸통 + 배 + 귀 + Zzz)
  const snorlax = [];
  box(0, 0, 1, 13, 1, 8, 0, snorlax);      // 매트
  box(2, 2, 2, 11, 5, 7, 1, snorlax);      // 몸통
  box(4, 2, 6, 9, 4, 8, 2, snorlax);       // 크림 배
  box(3, 5, 5, 10, 8, 8, 1, snorlax);      // 머리
  box(2, 8, 6, 4, 10, 7, 1, snorlax);      // 왼귀
  box(9, 8, 6, 11, 10, 7, 1, snorlax);     // 오른귀
  box(11, 8, 8, 12, 9, 8, 3, snorlax);     // Z 포인트
  box(12, 10, 8, 13, 11, 8, 3, snorlax);

  // 포켓몬센터 (2층 외벽 + 붉은 지붕 + 유리 현관 + 십자 엠블럼)
  const center = [];
  box(0, 0, 0, 11, 0, 7, 4, center);       // 기단
  box(1, 1, 1, 10, 5, 6, 0, center);       // 본관 벽
  box(4, 1, 6, 7, 3, 7, 2, center);        // 유리 현관
  box(0, 6, 0, 11, 7, 7, 1, center);       // 지붕 하단
  box(1, 8, 1, 10, 9, 6, 1, center);       // 지붕 상단
  box(5, 6, 7, 6, 7, 7, 0, center);        // 포켓몬센터 엠블럼

  // 오박사 연구소 (박공지붕 + 실험동 + 옥상 안테나)
  const lab = [];
  box(0, 0, 0, 11, 0, 7, 3, lab);
  box(1, 1, 1, 10, 5, 6, 0, lab);
  box(2, 2, 6, 5, 4, 7, 2, lab);
  box(1, 6, 1, 10, 7, 6, 1, lab);
  box(3, 8, 2, 8, 9, 5, 1, lab);
  box(5, 10, 3, 6, 13, 3, 3, lab);

  // 태초마을 (지붕 집 + 울타리 + 나무)
  const town = [];
  box(0, 0, 0, 10, 0, 7, 4, town);
  box(1, 1, 2, 6, 4, 6, 0, town);
  box(0, 5, 1, 7, 6, 7, 1, town);
  box(8, 1, 3, 9, 2, 4, 3, town);
  box(7, 3, 2, 10, 6, 5, 2, town);

  // 공중날기 비콘 (구름 베이스 + 날개 펼친 비행체)
  const fly = [];
  box(1, 0, 2, 10, 1, 5, 0, fly);
  box(3, 2, 3, 8, 2, 4, 0, fly);
  box(0, 4, 3, 11, 5, 4, 2, fly);
  box(4, 3, 2, 7, 6, 5, 1, fly);

  Object.assign(window.VOXEL_LANDMARKS, {
    start_town: { scale: 0.085, yOffset: 0.2, palette: ['#f8fafc', '#dc2626', '#16a34a', '#78350f', '#475569'], voxels: town },
    snorlax_block: { scale: 0.082, yOffset: 0.2, palette: ['#334155', '#2563eb', '#fef3c7', '#f43f5e'], voxels: snorlax },
    pokemon_center: { scale: 0.085, yOffset: 0.2, palette: ['#f8fafc', '#ef4444', '#38bdf8', '#94a3b8', '#475569'], voxels: center },
    oak_lab: { scale: 0.085, yOffset: 0.2, palette: ['#e2e8f0', '#b91c1c', '#60a5fa', '#64748b'], voxels: lab },
    fly_beacon: { scale: 0.082, yOffset: 0.35, palette: ['#f1f5f9', '#1d4ed8', '#93c5fd'], voxels: fly }
  });

  window.WORLD_FLAGS = {
    ny: ['#002868', '#ffffff', '#bf0a30'],
    paris: ['#0055a4', '#ffffff', '#ef4135'],
    tokyo: ['#ffffff', '#bc002d', '#ffffff'],
    london: ['#012169', '#ffffff', '#c8102e'],
    seoul: ['#ffffff', '#cd2e3a', '#0047a0']
  };
})();
