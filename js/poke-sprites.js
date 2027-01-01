// 보유 카드용 이미지를 PokeAPI에서 이름으로 조회 (개인 플레이용, 파일로 저장하지 않음)
(function () {
  const LINES = {
    bulbasaur: 'bulbasaur ivysaur venusaur venusaur-mega', charmander: 'charmander charmeleon charizard charizard-mega-x',
    squirtle: 'squirtle wartortle blastoise blastoise-mega', pikachu: 'pichu pikachu raichu raichu-mega-x',
    gastly: 'gastly haunter gengar gengar-mega', dratini: 'dratini dragonair dragonite dragonite-mega',
    ralts: 'ralts kirlia gardevoir gardevoir-mega', abra: 'abra kadabra alakazam alakazam-mega',
    treecko: 'treecko grovyle sceptile sceptile-mega', torchic: 'torchic combusken blaziken blaziken-mega',
    mudkip: 'mudkip marshtomp swampert swampert-mega', bagon: 'bagon shelgon salamence salamence-mega',
    aron: 'aron lairon aggron aggron-mega', froakie: 'froakie frogadier greninja greninja-mega',
    chikorita: 'chikorita bayleef meganium meganium-mega', totodile: 'totodile croconaw feraligatr feraligatr-mega',
    litwick: 'litwick lampent chandelure chandelure-mega', larvitar: 'larvitar pupitar tyranitar tyranitar-mega',
    beldum: 'beldum metang metagross metagross-mega', gible: 'gible gabite garchomp garchomp-mega'
  };
  const LEGENDS = { groudon: 'groudon-primal', kyogre: 'kyogre-primal', rayquaza: 'rayquaza-mega', mewtwo: 'mewtwo-mega-x' };
  const cache = {};

  async function find(names) {
    for (const name of names) {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!res.ok) continue;
        const url = (await res.json()).sprites.front_default;
        if (url) return url;
      } catch (err) { console.warn('PokeAPI 조회 실패', name, err); }
    }
    return null;
  }

  // 준비됐으면 이미지, 아니면 null을 돌려주고 불러온 뒤 onLoad 호출
  window.pokeSprite = function (tile, onLoad) {
    const mega = tile.tier >= 3;
    const names = tile.isLegendary
      ? (mega ? [LEGENDS[tile.legKey], tile.legKey] : [tile.legKey])
      : (() => { const n = LINES[tile.pokeKey].split(' '); return mega ? [n[3], n[2]] : [n[tile.tier]]; })();
    const key = names[0];
    if (!(key in cache)) {
      cache[key] = null;
      find(names).then(url => {
        if (!url) return;
        const img = new Image();
        img.crossOrigin = 'anonymous'; // 3D 텍스처에 쓰려면 필요
        img.onload = () => { cache[key] = img; onLoad(); };
        img.src = url;
      });
    }
    return cache[key];
  };
})();
