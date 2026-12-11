// Dados do guia, traduzidos dos guias que o Eric juntou (party setup, Visions por personagem, tier list, diálogos).
// Nomes de Visions e habilidades ficam em inglês, como aparecem no jogo.


const CHARS = {
  rain: {
    nome: 'Rain', papel: 'Tanque / Atacante', entra: 'Desde o início',
    destaque: 'Maior HP base e Força entre os três iniciais: nasceu para a linha de frente.',
    resumo: 'Do meio para o fim do jogo, Rain segura todos os golpes do time com Multi-Cover e Guard e devolve dano com contra-ataques. Nos capítulos 4 e 5 ele pode virar atacante para explorar fraquezas de Água, Fogo e Vento.',
    combo: { nome: 'Arms Akimbo + Multi-Cover + Guard', texto: 'Com Arms Akimbo (Firion) ele usa Multi-Cover (Warrior of Light) e Guard (Wilhelm, −75% de dano até o próximo turno) no mesmo turno e protege o time inteiro.' },
    visions: [
      ['Warrior of Light', 'Multi-Cover faz Rain receber todos os ataques; Physical Counter dá dano passivo. Serve o jogo inteiro.'],
      ['Wilhelm', 'Guard reduz o dano em 75% até o próximo turno. Riposte aplica status em quem bate nele.'],
      ['Firion', 'Arms Akimbo libera duas ações por turno: Multi-Cover e Guard juntos.'],
      ['Cecil', 'Magic Counter: dano passivo contra inimigos que usam magia. É a Vision do fim de jogo.'],
      ['Squall', 'Double Action para causar dano quando ele não precisa tankar.'],
      ['Clive', 'Capítulo 5: fraqueza a Fogo, Vigorous Staggerer e Power Stagger. Fire Immunity no Awakening 3.'],
      ['Bartz', 'Capítulo 5: fraqueza a Vento e redução da Stagger Defense do inimigo.'],
      ['Noctis', 'Reflex dá chance de esquivar golpes físicos. Use enquanto não tiver Wilhelm.'],
      ['Onion Knight', 'Spry Steps dá chance de esquivar magias. Mesma ideia do Reflex.'],
    ],
    final: { vision: 'Cecil', habs: ['Multi-Cover', 'Physical Counter', 'Guard', 'Observe and Attack', 'Arms Akimbo', 'Riposte'] },
    dialogo: 'Earth Shrine: “We’re only here to check…” (+3 Stamina) para quem vai tankar; +3 Strength se preferir dano.',
    extra: 'No capítulo 6 dá para forjar armas de Adamantite com a Aileen, que também reforçam o Rain.',
  },
  lasswell: {
    nome: 'Lasswell', papel: 'Atacante / Quebrador', entra: 'Desde o início',
    destaque: 'Maior Velocidade base entre os três iniciais: combina com estilo agressivo.',
    resumo: 'Atacante físico que derruba o Stagger dos inimigos e enche a barra de LB. Fica forte com Visions que multiplicam ações. Do capítulo 4 em diante costuma ir para a reserva, trocando com a Fina quando o time precisa de mais dano.',
    combo: { nome: 'Arms Akimbo + Double Action + Dual Spellblade', texto: 'Firion + Squall + Bartz: até oito ataques em um único turno.' },
    visions: [
      ['Cloud', 'Início do jogo: dano, quebra de Stagger e recarga de LB. Críticos devolvem MP.'],
      ['Firion', 'Arms Akimbo dá duas ações por turno. Bladeblitz acerta todos os inimigos por 0 MP. Fill LB when Taking Damage.'],
      ['Squall', 'Double Action: dois ataques por turno. Trigger e Improvement aceleram o Stagger.'],
      ['Bartz', 'Dual Spellblade usa Spellblade duas vezes.'],
      ['Tidus', 'Reckless Abandonment facilita o Stagger para seguir com golpes físicos.'],
      ['Sephiroth', 'Passivas de dano e até +40% de chance de crítico.'],
      ['Camille', 'No Awakening 3 vira atacante forte de Água e sem elemento. Mais dano se agir antes do alvo.'],
    ],
    final: { vision: 'Camille', habs: ['Perfect Serenity', 'Gut Rip', 'Aim', 'Half MP Cost', 'Critical Boost', 'Break the Limit', 'Arms Akimbo', 'Double Action'], nota: 'Fica na reserva: quebra fácil, mas precisa de alguns turnos de preparo, enquanto os magos atacam logo de cara.' },
    dialogo: 'Rebel Hideout (cap. 4): “That battle with Ignis…” (+3 Strength).',
  },
  fina: {
    nome: 'Fina', papel: 'Curandeira / Atacante mágica', entra: 'Desde o início',
    destaque: 'Maior MP e Espírito entre os três iniciais: cura e suporte naturais.',
    resumo: 'Cura o time na história e vira atacante mágica nos chefes. Escolha a Vision pelo que falta no time: cura, dano mágico secundário ou debuff. A partir do capítulo 6 a Archwitch Fina assume a vaga de ataque e ela fica na reserva.',
    combo: { nome: 'Arms Akimbo + Magic Barrage', texto: 'Magic Barrage (Y’shtola) lança quatro magias por um custo de MP; com Arms Akimbo (Firion) são oito.' },
    visions: [
      ['Leah', 'Início do jogo: cura confiável durante a história.'],
      ['Terra', 'Magic Boost transforma a Fina em atacante (gasta mais MP). Sharp Mind aumenta o dano de magia em área usada num alvo só.'],
      ['Tronn', 'Cure, Esper, Poison e Blind em chefes vulneráveis. Half MP Cost economiza MP.'],
      ['Onion Knight', 'Dá elementos que ela não aprende. Vigorous Attacks: mais dano com HP cheio.'],
      ['Y’shtola', 'Magic Barrage e a magia Foul of the Seventh Dawn.'],
      ['Firion', 'Arms Akimbo: dois ataques por turno. Decimating Attacks ajuda nas magias em área.'],
      ['Shantotto', 'Meteor e Flare (sem elemento). Area Effect Adept tira a redução de dano em área.'],
      ['Ayaka', 'Se quiser manter a Fina como curandeira: LB Charge on Heal, Esunaga e Reraise.'],
    ],
    dialogo: 'Siren’s Tower: “Don’t sell yourself short…” (+3 Spirit).',
  },
  lid: {
    nome: 'Lid', papel: 'Atacante mágica / Quebradora', entra: 'Capítulo 2',
    destaque: 'Escala bem com dano físico e mágico: dá para montar do jeito que o time precisa.',
    resumo: 'Na história, é a principal atacante mágica com a Dreadwing Mallet (obtida juntando Tablet Shards). Quando liberar as habilidades de MR alto, a build física com o Overclock do Mechabo fica muito forte.',
    combo: { nome: 'Overclock + Arms Akimbo / Double Action', texto: 'O Overclock do Mechabo somado a ações extras rende combos enormes em um turno (build física).' },
    visions: [
      ['Terra', 'Bônus de ataque mágico e Magic Boost. Melhor escolha contra chefes.'],
      ['Shantotto', 'Contra grupos de inimigos, para limpar mais rápido.'],
      ['Tronn', 'Capítulo 3: magias e bônus de Stagger, depois de evoluir a Vision.'],
      ['Onion Knight', 'Capítulo 5: inimigos fracos a Vento.'],
      ['Y’shtola', 'Magic Barrage: prioridade a partir do capítulo 6.'],
      ['Firion', 'Build física: Arms Akimbo e Bladeblitz (0 MP) para limpar mobs.'],
      ['Squall', 'Build física: Double Action, Improvement e Trigger.'],
      ['Tidus', 'Build física: First Strike para quebrar cedo e acumular os bônus das skills.'],
      ['Bartz', 'Build física: Spellblade fortíssimo com Arms Akimbo e Double Action.'],
      ['Sephiroth', 'Build física: as melhores passivas e +40% de crítico.'],
    ],
    dialogo: 'Dilmagia (cap. 3): “There might be a reason behind your brother’s change.” (+3 Magic).',
  },
  nichol: {
    nome: 'Nichol', papel: 'Suporte / Debuffer', entra: 'Capítulo 3',
    destaque: 'Maior Velocidade de todos os jogáveis: age antes e buffa o time.',
    resumo: 'Membro fixo do capítulo 4 em diante. As Formations fortalecem o time inteiro, e o buff de ataque em grupo do nível 34 é um dos melhores. O Limit Burst Mirroring Prism faz o time agir duas vezes, então tudo que enche a barra de LB vale ouro. HP e defesa física são baixos: dê a ele a melhor armadura e acessórios.',
    combo: { nome: 'Arms Akimbo + Formations', texto: 'Duas Formations por turno, ou uma Formation e uma cura. Power Stone + habilidades de LB para soltar Mirroring Prism sempre.' },
    visions: [
      ['Terra', 'Capítulos 3 e 4: reforça o lado mágico dele.'],
      ['Zidane', 'Capítulos 3 e 4: debuffs.'],
      ['Firion', 'Arms Akimbo: duas Formations no mesmo turno.'],
      ['Onion Knight', 'LB Triple Charge enche a barra rápido e libera magias elementais.'],
      ['Aileen', 'Observe and Charge LB e LB Charge Opener: LB cedo na luta.'],
      ['Tidus', 'First Strike: buffa o time antes de todo mundo atacar.'],
      ['Victoria', 'MRP Gain +50% para farmar Mastery Rank.'],
      ['Ayaka', 'Se quiser misturar suporte e cura: LB Charge on Heal.'],
      ['Amelia', 'É a Vision do fim de jogo.'],
    ],
    final: { vision: 'Amelia', habs: ['Angelic Advocate', 'LB Double Charge', 'Pharmacology', 'Observe and Charge LB', 'Half MP Cost', 'Arms Akimbo', 'LB Triple Charge'] },
    dialogo: 'Olderion (fim do cap. 3): “You be you, Nichol…” (+3 Speed).',
    extra: 'Arma de Adamantite Codex Providentiae (cap. 6): começa a luta com Tactic: Fluid Warfare.',
  },
  jake: {
    nome: 'Jake', papel: 'Atacante físico', entra: 'Fim do capítulo 4',
    destaque: 'Maior Força de todos os jogáveis. Usa a mecânica de Sorte (Luck) e Gamble Shot.',
    resumo: 'Chega tarde e sem chefes fracos a Vento no capítulo 4, então fica na reserva enquanto você farma EXP e Mastery Rank fora das missões principais. Depois vira um atacante físico pesado.',
    combo: { nome: 'Aim + Gamble Shot', texto: 'Aim (Amelia) garante acertos por um tempo e casa com Gamble Shot.' },
    visions: [
      ['Cloud', 'Explora fraquezas a Vento e trabalha com crítico.'],
      ['Clive', 'Capítulo 5: inimigos fracos a Fogo.'],
      ['Amelia', 'Aim garante acertos por tempo limitado.'],
      ['Squall', 'Double Action, Improvement e Trigger.'],
      ['Firion', 'Arms Akimbo e Bladeblitz (0 MP).'],
      ['Tidus', 'First Strike: age primeiro e acumula Sorte rápido.'],
      ['Bartz', 'Spellblade com Arms Akimbo e Double Action.'],
      ['Sephiroth', 'As melhores passivas e +40% de crítico.'],
    ],
    dialogo: 'Zoldaad (início do cap. 5): “Your rifles will definitely come in handy.” (+3 Strength).',
  },
  sakura: {
    nome: 'Sakura', papel: 'Atacante mágica', entra: 'Capítulo 5',
    destaque: 'Maior Magia do jogo, mas defesa física baixa.',
    resumo: 'Uma das melhores atacantes mágicas. Use contra chefes que batem com magia e deixe o Rain protegê-la com o combo defensivo. Contra chefes, troque para a Vision do elemento fraco do inimigo.',
    combo: { nome: 'Arms Akimbo + Magic Barrage', texto: 'Oito magias em um turno. Com Ultima (Terra) a quantidade de dano fica absurda.' },
    visions: [
      ['Terra', 'Ultima e passivas que aumentam o dano mágico. É a Vision do fim de jogo.'],
      ['Y’shtola', 'Magic Barrage e passivas que facilitam jogar de mago.'],
      ['Firion', 'Arms Akimbo para estourar inimigos com magia.'],
      ['Onion Knight', 'Mais LB e dano mágico. Boa contra chefes fracos a Vento.'],
      ['Tronn', 'Redução de custo de MP.'],
      ['Shantotto', 'Magias sem elemento.'],
      ['Victoria', 'MRP Gain +50% enquanto evolui as Visions.'],
    ],
    final: { vision: 'Terra', habs: ['Preemptive Strike', 'Critical Hit Rate +20%', 'Stealth Specialist', 'Vigorous Attacks', 'Half MP Cost', 'Arms Akimbo', 'Magic Barrage'] },
    dialogo: 'Village of Sunioo (cap. 5): “And you’re a wise person, Sakura…” (+3 Magic).',
    extra: 'Arma de Adamantite Roselia: Concentrate e Sage’s Eye no começo do turno.',
  },
  archwitch: {
    nome: 'Archwitch Fina', papel: 'Atacante mágica', entra: 'Capítulo 6',
    destaque: 'Witching Hour aumenta o dano; aplica debuffs que multiplicam o dano do time.',
    resumo: 'Joga como a Sakura: atacante mágica protegida pelo Rain, sem precisar de cura enquanto ele segura os golpes. Debuffs + Aggravation (Zidane) deixam o dano 1,6× maior.',
    combo: { nome: 'Arms Akimbo + Ultima', texto: 'Terra + Firion trivializam os encontros aleatórios. No fim de jogo, Magic Barrage + Spirit of Terra.' },
    visions: [
      ['Terra', 'Ultima e passivas de dano mágico.'],
      ['Y’shtola', 'Magic Barrage: prioridade para aprender.'],
      ['Firion', 'Arms Akimbo para estourar inimigos com magia.'],
      ['Sephiroth', 'É a Vision do fim de jogo.'],
      ['Victoria', 'Mana Overload: +35% de dano mágico com MP em 75% ou mais.'],
      ['Zidane', 'Aggravation: dano 1,6× contra inimigos com debuff.'],
      ['Amelia', 'Amplia os debuffs e estende a duração com Skilled Disruptor.'],
      ['Tronn', 'Redução de custo de MP.'],
      ['Shantotto', 'Magias que não são de Trevas.'],
    ],
    final: { vision: 'Sephiroth', habs: ['Preemptive Strike', 'Stealth Specialist', 'Vigorous Attacks', 'Half MP Cost', 'Arms Akimbo', 'Magic Barrage', 'Spirit of Terra'] },
    dialogo: 'Research Center Ruins (cap. 6): “Of course I’m worrying about you…” (+3 Magic).',
  },
};

// Times por capítulo: [personagem, [Visions], papel, dica]
const CHAPTERS = [
  {
    id: '1', nome: 'Capítulo 1',
    time: [
      ['rain', ['Warrior of Light'], 'Tanque / Atacante', 'Provoke atrai os inimigos e os contra-ataques físicos devolvem o dano.'],
      ['lasswell', ['Cloud'], 'Atacante / Quebrador', 'Cause dano, derrube o Stagger e encha a barra de LB.'],
      ['fina', ['Leah', 'Terra'], 'Curandeira / Atacante mágica', 'Leah na história; Terra nos chefes para focar em dano mágico.'],
    ],
    reserva: [],
    notas: ['No começo o time tem três pessoas. Terra aumenta o dano da Fina, mas gasta mais MP.'],
  },
  {
    id: '2', nome: 'Capítulo 2',
    time: [
      ['rain', ['Warrior of Light', 'Noctis'], 'Tanque / Atacante', 'Tankar os chefes com Provoke e contra-ataques; Flame Sword para contribuir com dano.'],
      ['lasswell', ['Cloud'], 'Atacante / Quebrador', 'Continue com Cloud. Priorize habilidades que recarregam LB.'],
      ['fina', ['Tronn'], 'Curandeira / Atacante mágica', 'Cure, Espers quando der, e Poison/Blind em chefes vulneráveis.'],
      ['lid', ['Terra'], 'Atacante mágica', 'Equipe a Dreadwing Mallet. Terra soma bônus de ataque mágico e Magic Boost.'],
    ],
    reserva: [],
    notas: ['Lid entra aqui. A Dreadwing Mallet vem da coleta de Tablet Shards.', 'Continue subindo o Mastery Rank das Visions que já tem para liberar habilidades e bônus.'],
  },
  {
    id: '3', nome: 'Capítulo 3',
    time: [
      ['rain', ['Warrior of Light', 'Squall'], 'Tanque / Atacante', 'Warrior of Light para tankar; aprenda as maestrias ofensivas do Squall.'],
      ['lasswell', ['Cloud', 'Firion'], 'Atacante / Quebrador', 'Cloud nos chefes. Firion contra inimigos fracos a Raio e para ter LB mais vezes.'],
      ['fina', ['Tronn', 'Onion Knight', 'Leah'], 'Curandeira / Atacante mágica', 'Cure e cura em geral. Onion Knight dá utilidade; Leah se precisar de mais cura.'],
      ['lid', ['Terra', 'Tronn'], 'Atacante mágica', 'Continue com Terra; troque para Tronn quando estiver evoluída.'],
    ],
    reserva: [
      ['nichol', ['Terra', 'Zidane', 'Leah'], 'Suporte / Debuffer', 'Deixe na reserva enquanto desenvolve as habilidades: HP e defesa física baixos.'],
    ],
    notas: ['Nichol entra no capítulo 3. As Formations dele ajudam o time todo, mas ele morre fácil no começo.'],
  },
  {
    id: '4', nome: 'Capítulo 4',
    time: [
      ['rain', ['Cloud', 'Tidus'], 'Tanque / Atacante', 'Muitos inimigos fracos a Água: Cloud ou Tidus. Ainda tanka com Formations do Nichol e Protectga.'],
      ['lid', ['Terra', 'Shantotto'], 'Atacante / Quebradora', 'Principal atacante mágica: Terra nos chefes, Shantotto nos grupos.'],
      ['nichol', ['Terra', 'Zidane'], 'Suporte / Debuffer', 'Formations para ataque ou defesa. Com Y’shtola também cura.'],
      ['fina', ['Terra', 'Shantotto'], 'Curandeira / Atacante mágica', 'Cura e segunda atacante, debuffer ou curandeira, conforme o que faltar.'],
    ],
    reserva: [
      ['jake', ['Cloud', 'Squall'], 'Atacante', 'Sem chefes fracos a Vento aqui. Suba o Mastery Rank antes de colocar no time.'],
      ['lasswell', ['Cloud', 'Squall'], 'Atacante / Quebrador', 'Troque pela Fina se quiser um time mais ofensivo ou mais quebra.'],
    ],
    notas: ['Time principal: Rain, Lid, Nichol e Fina.', 'Sem Sentinel no time, compense com Formations e Protectga no Rain. Dê armadura e acessórios melhores ao Nichol.'],
  },
  {
    id: '5', nome: 'Capítulo 5',
    time: [
      ['rain', ['Clive', 'Bartz'], 'Atacante / Quebrador', 'Fogo na primeira metade (Clive), Vento na segunda (Bartz). Fire Immunity do Clive ajuda contra chefes de fogo.'],
      ['nichol', ['Onion Knight', 'Y’shtola', 'Victoria'], 'Suporte / Atacante mágico', 'Formations para o time. O buff de ataque do nível 34 é muito forte. Victoria acelera o MRP.'],
      ['sakura', ['Terra', 'Onion Knight', 'Shantotto'], 'Atacante mágica', 'Terra nos chefes, Onion Knight contra fracos a Vento. Prefira chefes que usam magia.'],
      ['fina', ['Terra', 'Onion Knight', 'Victoria'], 'Curandeira / Atacante mágica', 'Complete o time em vez de repetir o papel da Sakura e da Lid.'],
      ['lid', ['Terra', 'Onion Knight', 'Y’shtola'], 'Atacante mágica / Quebradora', 'Terra nos chefes, Onion Knight contra fracos a Vento.'],
    ],
    reserva: [
      ['lasswell', ['Clive', 'Bartz'], 'Atacante / Quebrador', 'Alternativa quando o Rain ficar vulnerável.'],
      ['jake', ['Cloud', 'Clive', 'Amelia'], 'Atacante', 'Clive para Fogo, Cloud para Vento, Amelia (Aim) com Gamble Shot.'],
    ],
    notas: ['Rain e Nichol são fixos. As outras vagas ficam com magos: Sakura, Fina e Lid, conforme o chefe.', 'O buff de ataque do Nichol rende ainda mais com magias de vários acertos em inimigos em Stagger.'],
  },
  {
    id: '6', nome: 'Capítulo 6',
    time: [
      ['rain', ['Firion', 'Cecil', 'Wilhelm'], 'Tanque / Contra-ataque', 'O dano do time já basta: Rain foca em tankar com Arms Akimbo + Multi-Cover + Guard.'],
      ['nichol', ['Onion Knight', 'Y’shtola', 'Aileen'], 'Suporte / Atacante mágico', 'Codex Providentiae, Observe and Charge LB (Aileen) e LB Triple Charge (Onion Knight).'],
      ['sakura', ['Terra', 'Y’shtola'], 'Atacante mágica', 'Sempre protegida pelo Rain. Magic Barrage + Arms Akimbo = 8 magias. Arma Roselia.'],
      ['archwitch', ['Terra', 'Y’shtola'], 'Atacante mágica', 'Mesma estratégia da Sakura, com Witching Hour. Não precisa de cura se o Rain cobrir.'],
    ],
    reserva: [
      ['fina', ['Terra', 'Y’shtola'], 'Curandeira / Atacante mágica', 'Vision do elemento fraco do chefe. Priorize Magic Barrage.'],
      ['lid', ['Terra', 'Y’shtola'], 'Atacante mágica / Quebradora', 'Vision do elemento fraco do chefe. Priorize Magic Barrage.'],
      ['lasswell', ['Firion', 'Bartz'], 'Atacante / Quebrador', ''],
      ['jake', ['Firion', 'Bartz', 'Cloud'], 'Atacante', ''],
    ],
    notas: ['Farme MRP derrotando Cactuars e compre o Adept’s Armlet na loja do airship para liberar habilidades das Visions.', 'A Aileen forja armas de Adamantite com bônus para Rain, Nichol e Sakura.'],
  },
  {
    id: 'fim', nome: 'Fim de jogo',
    time: [
      ['rain', ['Cecil'], 'Tanque', 'Arms Akimbo + Multi-Cover + Guard e dano com contra-ataques.'],
      ['nichol', ['Amelia'], 'Suporte', 'Dois buffs por turno com Arms Akimbo. Power Stone e habilidades de LB para Mirroring Prism.'],
      ['sakura', ['Terra'], 'Atacante mágica', 'Arms Akimbo + Magic Barrage.'],
      ['archwitch', ['Sephiroth'], 'Atacante mágica', 'Arms Akimbo + Magic Barrage + Spirit of Terra.'],
    ],
    reserva: [
      ['lasswell', ['Camille'], 'Atacante / Quebrador', 'Críticos e golpes físicos fortes, mas precisa de turnos de preparo.'],
    ],
    notas: ['Rain tanka, Nichol buffa e dois magos causam o dano.', 'O MRP por batalha aumenta perto do fim e Victoria dá MRP Gain +50%: bom momento para farmar habilidades.'],
  },
];

// Tier list de Visions: [nome, papel, elementos, pontos]
const VISIONS = {
  S: [
    ['Terra', 'Commando', 'Gelo, Água, Fogo', ['Vision de ataque mágico mais forte do jogo.', 'Arms Akimbo + Magic Barrage + Ultima causa dano enorme em um turno.', 'Magic Boost e Sharp Mind aumentam o dano.', 'Passiva Ribbon protege contra status e libera espaço de acessório.']],
    ['Y’shtola', 'Breaker', 'Gelo, Cura, Vento', ['Magic Barrage, ótima contra um alvo ou vários.', 'Magias fortes de Vento e Gelo, e Foul of the Seventh Dawn (sem elemento).', 'Funciona como suporte secundário com curas e buffs.']],
    ['Bartz', 'Breaker', 'Terra, Raio, Vento', ['Spellblade, com Dual Spellblade dobrando o dano no turno.', 'Mimic copia a skill de um aliado, mesmo que a unidade não tenha.', 'Arms Akimbo + Double Action + Dual Spellblade causa dano massivo.', 'Flare Blade ataca e quebra Stagger.']],
    ['Sephiroth', 'Commando', 'Gelo, Raio, Cura, Fogo, Trevas', ['Atacante fortíssimo com skills.', 'As melhores passivas quando despertado (Awakening).', 'Chance de crítico até +40%.', 'Moiety’s Mirror contra-ataca com skills.']],
    ['Ayaka', 'Medic', 'Cura', ['Vision de cura mais forte do jogo.', 'LB Charge on Heal: usa Limit Burst só curando.', 'Curar aumenta o dano e o Stagger, bom em lutas longas.', 'Imune a morte instantânea; serve para qualquer um que vá curar.']],
  ],
  A: [
    ['Warrior of Light', 'Sentinel', 'Terra, Luz, Raio, Cura', ['Melhor Vision de tanque: provocação, contra-ataque e proteção do time. Ideal para o Rain.', 'Curaga para se curar.', 'Multi-Cover combina com Reflex (Noctis) e Spry Steps (Onion Knight).', 'Com Guard e Protect (Wilhelm) vira um tanque impenetrável.']],
    ['Firion', 'Breaker', 'Luz, Raio, Vento', ['Arms Akimbo, uma das melhores skills: duas ações por turno.', 'Fulminating Strike aumenta o Stagger dos ataques seguintes.', 'Bravery on Stagger fortalece golpes físicos ao quebrar o inimigo.', 'Bladeblitz e Decimating Attacks para farmar inimigos fracos.', 'Arms Akimbo custa 40 MP: pesa em quem tem pouco MP.']],
    ['Squall', 'Commando', 'Água, Fogo', ['Bom em ataques físicos e mágicos.', 'Double Action: duas ações que não sejam magia branca/negra no turno.', 'Awakening 1 aumenta ataque físico e mágico.', 'Improvement e Trigger aumentam o dano.', 'Com Aim (Amelia), tudo após Gut Rip vira crítico.']],
    ['Cloud', 'Breaker', 'Raio, Água', ['Especialista em crítico, com Ascension e passivas.', 'Skills de Raio e Água.', 'Crítico aumenta Stagger e dano, e devolve MP.', 'Deathblow combina com Aim (Amelia).']],
    ['Shantotto', 'Commando', 'Raio, Água, Trevas', ['Dualcast: duas magias brancas/negras no turno.', 'Meteor e Flare, fortes e sem elemento.', 'Area Effect Adept tira a redução de dano em área.', 'Play Rough fortalece skills contra quem já te atacou.', 'Vários jeitos de recuperar MP.']],
    ['Victoria', 'Commando', 'Gelo, Vento, Trevas', ['Especialista em Trevas, Vento e Gelo.', 'MRP Gain +50% ao farmar MRP com outras Visions.', 'Várias passivas de ataque mágico.', 'Drop Rate Up: +25% de drop, ideal para farmar no fim de jogo.']],
    ['Wilhelm', 'Sentinel', 'Terra, Água', ['Tanque que reduz dano recebido. Ideal para o Rain.', 'General’s Pride atrai todos os inimigos no começo; Guard reduz o dano.', 'Riposte aplica status em quem ataca fisicamente.', 'Arms Akimbo + Multi-Cover + Guard protege o time inteiro.']],
    ['Camille', 'Commando', 'Terra, Água', ['Quebradora rápida com golpes físicos fortes.', 'Essence of Mundanity reduz Stagger mas fortalece golpes físicos sem elemento, como Blade Dance.', 'Dá Haste a aliados ao agir antes do inimigo; mais forte quanto mais aliados com Haste.', 'Preemptive Strike combina com First Strike (Tidus).']],
  ],
  B: [
    ['Leah', 'Medic', 'Luz, Cura', ['Essencial no começo pelas curas.', 'Curaga e Reraise.', 'Pass the Torch deixa um aliado agir no turno dela.', 'Pharmacology aumenta o efeito dos itens.', 'Auto-Cure Ailments remove status sozinho.']],
    ['Onion Knight', 'Commando', 'Terra, Vento, Fogo', ['Bom em ataques físicos e mágicos.', 'LB Triple Charge facilita usar Limit Burst.', 'Magias de Fogo, Vento, Terra e Flare.', 'Late Bloomer: +30% de dano com LB em 50%; dá para chegar no 1º turno com LB Charge Opener (Aileen).']],
    ['Noctis', 'Commando', 'Gelo, Luz, Raio', ['Especialista em Bonus Phase com Warp-Strike.', 'Awakening 3 garante ação na Bonus Phase ao critar.', 'Skills de Luz e Raio.', 'Reflex: chance de esquiva física, bom para o Rain.', 'Barrage acerta 4 vezes garantido, ótimo contra Cactuars.']],
    ['Tidus', 'Breaker', 'Cura, Água, Vento', ['Alternativa ao Firion, com quebra um pouco menor.', 'First Strike age primeiro; Reckless Abandonment melhora o Stagger.', 'Tip-Top Shape: golpes físicos mais fortes quanto mais buffs (ótimo com Nichol).', 'Quick Hit ataca de novo ao derrotar um inimigo.']],
    ['Cecil', 'Sentinel', 'Luz, Cura, Trevas', ['Especialista em Luz e Trevas.', 'Darkness acerta vários e combina com Reckless Abandonment (Tidus).', 'Quebrador secundário com Staggeringly Risky.', 'Magic Counter, útil para o Rain tankando.']],
    ['Clive', 'Breaker', 'Vento, Fogo', ['Quebrador físico com Eikon Skills que mantém o HP alto.', 'Awakening 2: Eikon Skills gastam LB para causar mais dano, e dá regeneração.', 'Power Stagger aumenta o dano contra inimigos em Stagger.', 'Mirage anula ataques físicos.']],
  ],
  C: [
    ['Tronn', 'Breaker', 'Gelo, Raio, Fogo', ['Quebrador focado em magia.', 'Half MP Cost economiza MP.', 'Superado por outras Visions de magia.']],
    ['Zidane', 'Saboteur', 'Água, Vento', ['Especialista em debuffs e status.', 'Aggravation aumenta o dano contra alvos com debuff.', 'Estilo de nicho, geralmente pior que builds de dano.']],
    ['Lightning', 'Breaker', 'Gelo, Raio', ['Especialista em Raio e Gelo.', 'Zantetsuken: 40% de chance de morte instantânea.', 'Overwhelm fortalece os ataques enquanto o alvo não for atingido por outros tipos de skill.']],
    ['Amelia', 'Saboteur', 'Terra, Fogo', ['Aim e Dual Guns fazem skills saírem duas vezes.', 'Acumula debuffs no Awakening 3.']],
    ['Aileen', 'Breaker', 'Terra, Gelo', ['Especialista em Terra e em barra de LB.', 'Vários jeitos de encher LB e passivas de Stagger com LB cheio.']],
    ['Vaan', 'Breaker', 'Terra, Fogo', ['Quebrador de Fogo e Terra.', 'Melhor Vision para farmar gil, com Double Gil.']],
    ['Charlotte', 'Sentinel', 'Gelo, Água', ['Especialista em ataques de Gelo.', 'Provoca inimigos facilmente depois de usar skills de Gelo.']],
  ],
};

// Tier de cada Vision, derivado da tier list acima (chave com apóstrofo reto).
const TIER = Object.fromEntries(Object.entries(VISIONS).flatMap(([t, l]) => l.map(v => [v[0].replace('\u2019', "'"), t])));

// Tamanho de exibição dos sprites animados (metade do arquivo = pixel nativo).
const VSIZE = {"aileen":[168,116],"amelia":[104,122],"ayaka":[158,132],"bartz":[208,200],"camille":[178,128],"cecil":[146,166],"charlotte":[130,118],"clive":[170,132],"cloud":[140,140],"firion":[144,162],"leah":[100,112],"lightning":[210,194],"noctis":[170,140],"onion-knight":[134,156],"sephiroth":[238,248],"shantotto":[100,106],"squall":[96,144],"terra":[170,128],"tidus":[128,124],"tronn":[132,136],"vaan":[210,158],"victoria":[160,136],"warrior-of-light":[164,168],"wilhelm":[194,138],"yshtola":[122,144],"zidane":[232,178]};
