// 받아 둔 파일 이름(0001_bulbasaur) ↔ 게임 키 연결
(function () {
  // [첫 도감번호, 1단계, 2단계, 3단계, 메가]
  const LINES = [
    [1,'bulbasaur','ivysaur','venusaur','venusaur-mega'], [4,'charmander','charmeleon','charizard','charizard-mega-x'],
    [7,'squirtle','wartortle','blastoise','blastoise-mega'], [172,'pichu','pikachu','raichu','raichu-mega-y'],
    [92,'gastly','haunter','gengar','gengar-mega'], [147,'dratini','dragonair','dragonite','dragonite-mega'],
    [280,'ralts','kirlia','gardevoir','gardevoir-mega'], [63,'abra','kadabra','alakazam','alakazam-mega'],
    [252,'treecko','grovyle','sceptile','sceptile-mega'], [255,'torchic','combusken','blaziken','blaziken-mega'],
    [258,'mudkip','marshtomp','swampert','swampert-mega'], [371,'bagon','shelgon','salamence','salamence-mega'],
    [304,'aron','lairon','aggron','aggron-mega'], [656,'froakie','frogadier','greninja','greninja-mega'],
    [152,'chikorita','bayleef','meganium','meganium-mega'], [158,'totodile','croconaw','feraligatr','feraligatr-mega'],
    [607,'litwick','lampent','chandelure','chandelure-mega'], [246,'larvitar','pupitar','tyranitar','tyranitar-mega'],
    [374,'beldum','metang','metagross','metagross-mega'], [443,'gible','gabite','garchomp','garchomp-mega']
  ];
  const stem = (no, name) => `${String(no).padStart(4, '0')}_${name}`;
  const files = {};   // 게임 키 → 파일 이름
  const target = {};  // 파일 이름 → [모델 묶음, 게임 키]
  const link = (group, key, file) => { files[key] = file; target[file] = [group, key]; };

  for (const [no, ...names] of LINES) {
    const line = names[0] === 'pichu' ? 'pikachu' : names[0];
    names.forEach((name, tier) => {
      // 피카츄 줄은 172(피츄) → 25 → 26
      const num = line === 'pikachu' ? [172, 25, 26, 26][tier] : no + Math.min(tier, 2);
      link('pokemon', `${line}_${tier}`, stem(num, name));
    });
  }
  for (const [no, key, form] of [[383,'groudon','primal'], [382,'kyogre','primal'], [384,'rayquaza','mega'], [150,'mewtwo','mega']]) {
    const suffix = key === 'mewtwo' ? 'mega-y' : form;
    link('legendaries', `${key}_base`, stem(no, key));
    link('legendaries', `${key}_${form}`, stem(no, `${key}-${suffix}`));
  }

  window.pokeVoxTarget = file => target[file];

  const cache = {};
  window.pokeSprite = function (tile, onLoad) {
    const mega = tile.tier >= 3;
    const key = tile.isLegendary
      ? (!mega ? `${tile.legKey}_base` : (files[`${tile.legKey}_primal`] ? `${tile.legKey}_primal` : `${tile.legKey}_mega`))
      : `${tile.pokeKey}_${tile.tier}`;
    let img = cache[key];
    if (!img && files[key]) {
      img = cache[key] = new Image();
      img.onload = onLoad;
      img.src = `./assets/cards/${files[key]}.png`;
    }
    return img && img.complete && img.naturalWidth ? img : null;
  };
})();
