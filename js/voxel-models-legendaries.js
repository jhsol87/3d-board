// js/voxel-models-legendaries.js
window.VOXEL_LEGENDARIES = window.VOXEL_LEGENDARIES || {};

(function () {
  function makeBeast(bodyC, accentC, hornC, bulk = 0) {
    const v = [];
    for (let x = 2 - bulk; x <= 9 + bulk; x++) {
      for (let y = 0; y <= 7 + bulk; y++) {
        for (let z = 2; z <= 6; z++) v.push([x, y, z, bodyC]);
      }
    }
    for (let x = 3; x <= 8; x++) {
      for (let y = 8; y <= 11; y++) {
        for (let z = 3; z <= 7; z++) v.push([x, y, z, bodyC]);
      }
    }
    // 뿔/등지느러미/아머 포인트
    v.push([3, 12, 5, hornC], [8, 12, 5, hornC], [5, 6, 7, accentC], [6, 6, 7, accentC]);
    if (bulk > 0) {
      for (let y = 3; y <= 9; y++) v.push([0, y, 4, accentC], [11, y, 4, accentC]);
    }
    return v;
  }

  Object.assign(window.VOXEL_LEGENDARIES, {
    groudon_base: { scale: 0.08, yOffset: 0.2, palette: ['#b91c1c', '#f59e0b', '#fef08a'], voxels: makeBeast(0, 1, 2, 0) },
    groudon_primal: { scale: 0.085, yOffset: 0.2, palette: ['#18181b', '#ff5500', '#fde047'], voxels: makeBeast(0, 1, 2, 1) },
    kyogre_base: { scale: 0.08, yOffset: 0.2, palette: ['#1d4ed8', '#e0f2fe', '#facc15'], voxels: makeBeast(0, 1, 2, 0) },
    kyogre_primal: { scale: 0.085, yOffset: 0.2, palette: ['#0f172a', '#0ea5e9', '#facc15'], voxels: makeBeast(0, 1, 2, 1) },
    rayquaza_base: { scale: 0.08, yOffset: 0.2, palette: ['#15803d', '#fde047', '#ef4444'], voxels: makeBeast(0, 1, 2, 0) },
    rayquaza_mega: { scale: 0.085, yOffset: 0.2, palette: ['#064e3b', '#facc15', '#34d399'], voxels: makeBeast(0, 1, 2, 1) },
    mewtwo_base: { scale: 0.08, yOffset: 0.2, palette: ['#ddd6fe', '#6d28d9', '#f3e8ff'], voxels: makeBeast(0, 1, 2, 0) },
    mewtwo_mega: { scale: 0.085, yOffset: 0.2, palette: ['#f5f3ff', '#7c3aed', '#e879f9'], voxels: makeBeast(0, 1, 2, 1) }
  });
})();
