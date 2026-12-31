// js/voxel-builder.js
(function (global) {
  const FACES = [
    { dir: [ 1,  0,  0], corners: [[1,0,1],[1,0,0],[1,1,0],[1,1,1]], normal: [ 1,  0,  0] },
    { dir: [-1,  0,  0], corners: [[0,0,0],[0,0,1],[0,1,1],[0,1,0]], normal: [-1,  0,  0] },
    { dir: [ 0,  1,  0], corners: [[0,1,1],[1,1,1],[1,1,0],[0,1,0]], normal: [ 0,  1,  0] },
    { dir: [ 0, -1,  0], corners: [[0,0,0],[1,0,0],[1,0,1],[0,0,1]], normal: [ 0, -1,  0] },
    { dir: [ 0,  0,  1], corners: [[0,0,1],[1,0,1],[1,1,1],[0,1,1]], normal: [ 0,  0,  1] },
    { dir: [ 0,  0, -1], corners: [[1,0,0],[0,0,0],[0,1,0],[1,1,0]], normal: [ 0,  0, -1] }
  ];

  function expandRleVoxels(def) {
    if (Array.isArray(def.voxels)) return def.voxels;
    if (!Array.isArray(def.rle)) return [];
    const out = [];
    for (const [x, y, z, len, colorIdx] of def.rle) {
      for (let i = 0; i < len; i++) out.push([x + i, y, z, colorIdx]);
    }
    return out;
  }

  const geometryCache = new WeakMap();

  function buildHighResVoxelMesh(modelDef, options = {}) {
    if (!modelDef) return null;
    const voxels = expandRleVoxels(modelDef);
    if (!voxels.length) return null;

    const palette = modelDef.palette || ['#cbd5e1'];
    const voxelSize = options.voxelSize ?? modelDef.scale ?? 0.085;
    const yOffset = options.yOffset ?? modelDef.yOffset ?? 0;
    const centerXZ = options.centerXZ ?? true;

    const key = `${voxelSize}|${centerXZ}|${palette.join()}`;
    let byKey = geometryCache.get(voxels);
    if (!byKey) geometryCache.set(voxels, (byKey = new Map()));
    let geo = byKey.get(key);
    if (!geo) {
    const occupied = new Set();
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;

    for (const [x, y, z] of voxels) {
      occupied.add(`${x},${y},${z}`);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }

    const ox = centerXZ ? -(minX + maxX + 1) * 0.5 : 0;
    const oz = centerXZ ? -(minZ + maxZ + 1) * 0.5 : 0;

    const positions = [];
    const normals = [];
    const colors = [];
    const indices = [];
    const tmp = new THREE.Color();
    let vCount = 0;

    for (const [x, y, z, cIdx] of voxels) {
      tmp.set(palette[cIdx] || '#cbd5e1');
      for (const face of FACES) {
        const nx = x + face.dir[0];
        const ny = y + face.dir[1];
        const nz = z + face.dir[2];
        if (occupied.has(`${nx},${ny},${nz}`)) continue;

        for (const [cx, cy, cz] of face.corners) {
          positions.push(
            (x + cx + ox) * voxelSize,
            (y + cy) * voxelSize,
            (z + cz + oz) * voxelSize
          );
          normals.push(face.normal[0], face.normal[1], face.normal[2]);
          colors.push(tmp.r, tmp.g, tmp.b);
        }
        indices.push(vCount, vCount + 1, vCount + 2, vCount, vCount + 2, vCount + 3);
        vCount += 4;
      }
    }

    geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeBoundingSphere();
    byKey.set(key, geo);
    }


    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: options.roughness ?? 0.65,
      metalness: options.metalness ?? 0.08
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = options.castShadow ?? true;
    mesh.receiveShadow = options.receiveShadow ?? true;
    mesh.position.y = yOffset;
    return mesh;
  }

  function createVoxelFlagGroup(colors, options = {}) {
    const group = new THREE.Group();
    const poleH = options.poleHeight ?? 1.45;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.055, poleH, 8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.5, roughness: 0.3 })
    );
    pole.position.y = poleH * 0.5;
    pole.castShadow = true;
    group.add(pole);

    const cols = 8;
    const rows = 5;
    const cell = options.cellSize ?? 0.11;
    const stripeCount = colors.length;
    const flagGroup = new THREE.Group();
    flagGroup.position.set(0.05, poleH - 0.12, 0);

    for (let r = 0; r < rows; r++) {
      const hex = colors[Math.floor((r / rows) * stripeCount) % stripeCount];
      const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.72 });
      for (let c = 0; c < cols; c++) {
        const block = new THREE.Mesh(new THREE.BoxGeometry(cell, cell * 0.92, cell * 0.55), mat);
        block.position.set(c * cell + cell * 0.5, -(r * cell), 0);
        block.userData.flagCol = c;
        block.userData.flagRow = r;
        block.castShadow = true;
        flagGroup.add(block);
      }
    }

    group.add(flagGroup);
    group.userData.flagGroup = flagGroup;
    return group;
  }

  global.VoxelBuilder = { buildHighResVoxelMesh, createVoxelFlagGroup };
})(window);
