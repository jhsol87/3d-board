// MagicaVoxel .vox → VoxelBuilder 모델 (파일당 모델 1개, 첫 번째 SIZE/XYZI만 사용)
(function (global) {
  function parseVox(buf) {
    const d = new DataView(buf);
    const id = p => String.fromCharCode(...new Uint8Array(buf, p, 4));
    if (id(0) !== 'VOX ') throw new Error('not a vox file');
    let xyzi = null, palette = null;
    for (let p = 8; p + 12 <= buf.byteLength;) {
      const name = id(p), size = d.getUint32(p + 4, true), body = p + 12;
      if (name === 'XYZI' && !xyzi) {
        xyzi = [];
        for (let i = 0; i < d.getUint32(body, true); i++) xyzi.push(new Uint8Array(buf, body + 4 + i * 4, 4));
      }
      if (name === 'RGBA') {
        palette = ['#000000'];
        for (let i = 0; i < 255; i++) {
          palette.push('#' + [0, 1, 2].map(k => d.getUint8(body + i * 4 + k).toString(16).padStart(2, '0')).join(''));
        }
      }
      p = body + size;
    }
    if (!xyzi || !xyzi.length) throw new Error('empty model');
    const minZ = Math.min(...xyzi.map(v => v[2]));
    // vox는 Z가 위, three.js는 Y가 위
    const voxels = xyzi.map(([x, y, z, c]) => [x, z - minZ, -y, c]);
    const span = i => Math.max(...voxels.map(v => v[i])) - Math.min(...voxels.map(v => v[i])) + 1;
    return { palette: palette || Array(256).fill('#cbd5e1'), voxels, width: Math.max(span(0), span(2)) };
  }

  function targetWidth(group, key) {
    if (group === 'pokemon') return 0.75 + 0.12 * (Number(key.split('_').pop()) || 0);
    if (group === 'legendaries') return key.endsWith('_base') ? 0.95 : 1.2;
    if (key === 'center_trophy') return 2.4;
    if (key === 'center_landmark') return 2.4;
    return ['house', 'building', 'hotel', 'landmark'].includes(key) ? 0.55 : 1.0;
  }

  async function loadAll() {
    await Promise.all((global.VOX_FILES || []).map(async entry => {
      try {
        const [group, key] = entry.split('/');
        const res = await fetch(`./assets/vox/${entry}.vox`);
        if (!res.ok) throw new Error(res.status);
        const m = parseVox(await res.arrayBuffer());
        // 이미지와 같은 이름(0001_bulbasaur)이면 게임 키로 바꿔 등록
        const [toGroup, toKey] = global.pokeVoxTarget?.(key) || [group, key];
        const dict = (global[`VOXEL_${toGroup.toUpperCase()}`] ||= {});
        dict[toKey] = { palette: m.palette, voxels: m.voxels, scale: targetWidth(toGroup, toKey) / m.width, yOffset: 0.18 };
      } catch (err) {
        console.warn(`vox 로드 실패(${entry}), 기본 모델 사용`, err);
      }
    }));
  }

  global.VoxLoader = { parseVox, ready: loadAll() };
})(window);
