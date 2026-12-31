// js/voxel-models-pokemon.js
window.VOXEL_POKEMON = window.VOXEL_POKEMON || {};

(function () {
  const LINES = [
    ['bulbasaur', '#22c55e', '#16a34a'], ['charmander', '#f97316', '#ef4444'],
    ['squirtle', '#38bdf8', '#92400e'], ['pikachu', '#facc15', '#ef4444'],
    ['gastly', '#581c87', '#a855f7'], ['dratini', '#60a5fa', '#f8fafc'],
    ['eevee', '#d97706', '#fef3c7'], ['machop', '#64748b', '#eab308'],
    ['abra', '#eab308', '#78350f'], ['geodude', '#9ca3af', '#4b5563'],
    ['onix', '#71717a', '#27272a'], ['magnemite', '#cbd5e1', '#ef4444'],
    ['lapras', '#0284c7', '#fde68a'], ['snorlax_mini', '#1e3a8a', '#fef3c7'],
    ['scizor', '#dc2626', '#facc15'], ['togepi', '#f8fafc', '#ef4444'],
    ['larvitar', '#4d7c0f', '#dc2626'], ['beldum', '#2563eb', '#e2e8f0'],
    ['gible', '#1d4ed8', '#ef4444'], ['riolu', '#0ea5e9', '#1e293b']
  ];

  for (const [key, main, sub] of LINES) {
    for (let stage = 0; stage <= 3; stage++) {
      const h = 4 + stage * 2;
      const voxels = [];
      for (let x = 2; x <= 7; x++) {
        for (let y = 0; y <= h; y++) {
          for (let z = 3; z <= 6; z++) voxels.push([x, y, z, 0]);
        }
      }
      if (stage >= 2) voxels.push([1, h - 1, 4, 1], [8, h - 1, 4, 1]);
      if (stage === 3) voxels.push([0, h, 4, 1], [9, h, 4, 1], [4, h + 1, 4, 1], [5, h + 1, 4, 1]);

      window.VOXEL_POKEMON[`${key}_${stage}`] = {
        scale: 0.075,
        yOffset: 0.2,
        palette: [main, sub],
        voxels
      };
    }
  }
})();
