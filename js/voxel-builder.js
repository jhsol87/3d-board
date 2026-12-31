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

  // palette: ['#rrggbb', ...], voxels: [[x, y, z, paletteIdx], ...]
  function buildHighResVoxelMesh(modelDef, options = {}) {
    const { voxelSize = 0.085, centerXZ = true, castShadow = true, receiveShadow = true } = options;
    const palette = modelDef.palette || [];
    const voxels = modelDef.voxels || [];

    const occupied = new Set();
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;

    for (const [x, y, z] of voxels) {
      occupied.add(`${x},${y},${z}`);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }

    const ox = centerXZ && voxels.length ? -(minX + maxX + 1) * 0.5 : 0;
    const oz = centerXZ && voxels.length ? -(minZ + maxZ + 1) * 0.5 : 0;

    const positions = [];
    const normals = [];
    const colors = [];
    const indices = [];
    const tmpColor = new THREE.Color();
    let vCount = 0;

    for (const [x, y, z, colorIdx] of voxels) {
      const hex = palette[colorIdx] || '#cccccc';
      tmpColor.set(hex);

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
          colors.push(tmpColor.r, tmpColor.g, tmpColor.b);
        }

        indices.push(vCount, vCount + 1, vCount + 2, vCount, vCount + 2, vCount + 3);
        vCount += 4;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeBoundingSphere();

    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.68,
      metalness: 0.08
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    return mesh;
  }

  global.VoxelBuilder = { buildHighResVoxelMesh };
})(window);
