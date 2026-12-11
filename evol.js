// Plano de evolução das Visions por capítulo. Base: guias do ffresonance.wiki
// (Visions para despertar, onde pegar cada Vision, melhor time e habilidades, Tablet Shards) + vkit.json.

const EVOL = {
  regras: [
    ['Use antes de despertar', 'Coloque os primeiros Magicite nas Visions que você realmente usa na luta. Qualquer herói pode usar qualquer Vision, então o despertar vale para quem estiver com ela.'],
    ['MR 4 em todas que usa', 'Todo Mastery Rank 4 dá +8 AP, o espaço para equipar habilidades. É a primeira meta de cada Vision.'],
    ['MR 9 vira Spirit', 'No MR 9 a Vision dá mais +8 AP e o Spirit, que equipa as 5 habilidades de Mastery num slot só, 20 a 50 AP mais barato.'],
    ['Troque depois do MR 9', 'Vision no MR 9 não ganha mais nada com MRP: passe ela para quem precisa e equipe outra para evoluir.'],
  ],
  caps: [
    {
      cap: 'Capítulo 1', novas: ['Clive', 'Cloud', 'Terra', 'Warrior of Light', 'Leah', 'Tronn'],
      despertar: 'O moogle de Grandport Harbor dá o 1º Magicite Shard. Use no Cloud: Braver e Stagger Power +20% são o despertar inicial que mais muda o jogo.',
      mastery: 'Warrior of Light até o MR 3 (Multi-Cover) para o Rain. Leve Cloud/Tronn no Lasswell e Leah/Terra na Fina. Clive já dá Vigorous Staggerer no MR 1.',
      shards: '12 Tablet Shards na ilha: com 9 a princesa do Oblivion Palace dá um Magicite Shard. A Esper Siren dá outro.',
      farm: 'Minituar na ilha de Grandport para MRP (finalize em Stagger).',
    },
    {
      cap: 'Capítulo 2', novas: ['Noctis', 'Onion Knight', 'Zidane'],
      despertar: 'Terra (Awakening 1) para a Lid: Fira, Blizzara, Watera e Magic Counter. Ou Tronn, se ele está no time.',
      mastery: 'Pegue o Zidane já: Steal no MR 1. Ele rouba Magicite Shard dos Cactuars (item raro). Comece a usar o Onion Knight, que no MR 9 dá LB Triple Charge.',
      shards: 'Com 24 Tablet Shards sai o 2º Magicite Shard. Vencer a prova de uma Esper também dá Magicite (veja a aba Farm).',
      farm: 'Metal Minituar perto da Dwarven Forge para nível.',
    },
    {
      cap: 'Capítulo 3', novas: ['Firion', 'Squall', 'Tidus'],
      despertar: 'Com 40 Tablet Shards sai o 1º Magicite: Terra (Awakening 2, magias -ga e Auto-Faith) ou Cloud (Cross-Slash e Physical Attack +20%).',
      mastery: 'Tidus até o MR 3 (First Strike, agir primeiro). Comece a acumular MRP no Firion: Arms Akimbo só vem no MR 9 e é a habilidade mais importante do jogo.',
      shards: 'A Esper Leviathan dá um Magicite Shard.',
      farm: 'Metal Minituar continua sendo o melhor para nível.',
    },
    {
      cap: 'Capítulo 4', novas: ['Cecil', 'Shantotto', 'Y’shtola'],
      despertar: 'Y’shtola merece os próximos despertares dos magos: Manaward, Protectga e as magias II e III.',
      mastery: 'Y’shtola rumo ao MR 9 (Magic Barrage). Cecil MR 5 dá Magic Counter para o Rain. Warrior of Light até o MR 5 (Physical Counter).',
      shards: 'O Colosseum abre: Magicite Shard por 10.000 Gil (com a prova Fledgling) e o Foe Attractor para farmar.',
      farm: 'Cactuar em Zoldaad (perto do Sanctum of Shantotto) e em Dirnado para MRP.',
    },
    {
      cap: 'Capítulo 5', novas: ['Bartz', 'Lightning', 'Vaan', 'Aileen', 'Amelia', 'Camille', 'Victoria', 'Wilhelm'],
      despertar: 'Com 64 Tablet Shards sai o 1º Magicite Cryst: Terra (Awakening 3, Ultima e Ribbon) para a Sakura ou a Fina.',
      mastery: 'Victoria até o MR 7 primeiro (MRP Gain +50%: acelera todo o resto). Wilhelm até o MR 5 (Guard) para fechar o combo do Rain. Aileen MR 5 dá LB Charge Opener para o Nichol.',
      shards: 'As missões de Aileen, Amelia, Camille e Victoria dão Magicite. O Mastery Pendant (dobra MRP) está no tesouro nº 13 do Mysidia Radar.',
      farm: 'Metal Cactuar perto da Jotunn Cave (nível) e Cactuar a oeste do Sanctum of Onion Knight (MRP), voltando de aeronave.',
    },
    {
      cap: 'Capítulo 6', novas: [],
      despertar: 'Zidane Awakening 3 (Treasure Hunter): todo Steal bem-sucedido rouba o item raro. Cactuar dá Magicite Shard e Gigantuar dá Magicite, sem limite.',
      mastery: 'Hora de fechar MR 9: Firion (Arms Akimbo), Y’shtola (Magic Barrage) e Warrior of Light (Grit).',
      shards: 'Gigantuar em Gronoa: 600 MRP por luta e Magicite no roubo.',
      farm: 'Gigantuar perto da Necromonarch Cave. Expert + Pendant + finalizar em Stagger = 2.340 MRP.',
    },
    {
      cap: 'Capítulos 7 e 8', novas: ['Ayaka', 'Charlotte', 'Sephiroth (luta, nível 45)'],
      despertar: 'Navio mercador nas Wandering Lands vende um Magicite Cryst por 50.000 Gil (uma vez). As provas de Odin e Bahamut dão Cryst. Bons alvos: Y’shtola (Foul of the Seventh Dawn), Tidus (Hastega) e Shantotto (Flare e Meteor).',
      mastery: 'Noctis até o MR 9 (Barrage): com Arms Akimbo dá 8 acertos e mata o Metal Gigantuar num turno. Terra MR 9 (Break the Limit, dano até 99.999). Sephiroth MR 1 já dá Perfect Serenity.',
      shards: 'Missões de Ayaka e Charlotte dão Magicite Cryst.',
      farm: 'Ilha de Pharm além da Dragon’s Maw: Metal Gigantuar, Gigantuar e King Gil Snapper.',
    },
  ],
  despertarTop: [
    ['Cloud · Awakening 1', 'Braver e Stagger Power +20%: o melhor uso do primeiro Shard.'],
    ['Terra · Awakening 1 a 3', 'Linha principal dos magos, até Ultima e Ribbon no 3.'],
    ['Zidane · Awakening 1 e 3', 'Discerning Eye e Treasure Hunter: Magicite infinito roubando Cactuar e Gigantuar.'],
    ['Y’shtola · Awakening 3', 'Foul of the Seventh Dawn, magia forte sem elemento.'],
    ['Tidus · Awakening 3', 'Hastega: Haste para o time todo.'],
    ['Shantotto · Awakening 3', 'Flare e Meteor.'],
  ],
  masteryTop: [
    ['Victoria · MR 7', 'MRP Gain +50% (30 AP). Acelera todas as outras.'],
    ['Warrior of Light · MR 3 e 5', 'Multi-Cover e Physical Counter para o Rain.'],
    ['Wilhelm · MR 5', 'Guard: −75% de dano até o próximo turno.'],
    ['Tidus · MR 3', 'First Strike: agir antes do inimigo.'],
    ['Firion · MR 9', 'Arms Akimbo (60 AP): duas ações por turno, base de todos os combos.'],
    ['Y’shtola · MR 9', 'Magic Barrage (40 AP): 4 magias por um custo.'],
    ['Noctis · MR 9', 'Barrage: 4 acertos garantidos, o farm de metais.'],
    ['Onion Knight · MR 9', 'LB Triple Charge para o Nichol usar Mirroring Prism.'],
  ],
};
