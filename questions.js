// 上海三年级英语《句子超人大冒险》智能题库 + 同类举一反三变式引擎
// 每个题目都带有精确考点标签 (tag)，支持按错题考点自动生成全新同类题！

window.TAG_META = {
  superhero_be:   { name: '超人 am / is / are', icon: '🦸', color: '#2563eb' },
  superhero_there:{ name: '超人 There is / are', icon: '🏠', color: '#0284c7' },
  superhero_can:  { name: '超人 can', icon: '💪', color: '#4f46e5' },
  rescue_does:    { name: '大救兵 does / doesn\'t（吸 s 怪）', icon: '🧲', color: '#dc2626' },
  rescue_do:      { name: '小救兵 do / don\'t', icon: '🛟', color: '#7c3aed' },
  command_comma:  { name: '人名 + 逗号命令句 (don\'t)', icon: '📢', color: '#d97706' },
  swap_i_you:     { name: '一变二 (I/my → you/your)', icon: '🔄', color: '#db2777' },
  answer_pronoun: { name: '答句人名换小代词', icon: '🪞', color: '#059669' },
  wh_how:         { name: 'How 问感受 / 味道', icon: '😊', color: '#ea580c' },
  wh_where:       { name: 'Where 问地点', icon: '📍', color: '#0891b2' },
  wh_what:        { name: 'What 问职业 / 事物 / 擅长', icon: '❓', color: '#7c3aed' },
  wh_when:        { name: 'When 问时间', icon: '📅', color: '#2563eb' },
  wh_why:         { name: 'Why 问原因目的', icon: '💡', color: '#d97706' },
  wh_how_many:    { name: 'How many + 复数问数量', icon: '🔢', color: '#16a34a' }
};

// =========================================================================
// 原卷同步经典 5 关（每关 10 题，均带 tag）
// =========================================================================
window.WORLDS = [
  {
    id: 1,
    title: '火眼金睛 · 找超人',
    subtitle: '先给句子分类：有超人还是请救兵？',
    badge: '第 1 关 · 入门必练',
    emoji: '🔍',
    accent: '#2563eb',
    accentBg: 'rgba(37,99,235,0.12)',
    questions: [
      { id: 'w1_1', tag: 'superhero_be', sentence: 'He is an engineer.', answer: 'superhero', highlight: 'is', explain: '找到超人 is！超人自己干活，不用请救兵。' },
      { id: 'w1_2', tag: 'rescue_does', sentence: 'Tony feels tired today.', answer: 'does', highlight: 'feels', explain: '没有超人！动作 feels 尾巴带着 s，请大救兵 does（吸 s 怪）！' },
      { id: 'w1_3', tag: 'superhero_can', sentence: 'I can ride a bike.', answer: 'superhero', highlight: 'can', explain: '找到超人 can！can 是 4 大超人之一，自己就能干活。' },
      { id: 'w1_4', tag: 'rescue_do', sentence: 'Water drops come from the sea.', answer: 'do', highlight: 'come', explain: '没有超人！动作 come 尾巴没有 s，请小救兵 do！' },
      { id: 'w1_5', tag: 'superhero_there', sentence: 'There is a cake on the table.', answer: 'superhero', highlight: 'is', explain: '找到超人 is！There is 句型里也有超人 is 哦。' },
      { id: 'w1_6', tag: 'rescue_does', sentence: 'The soup tastes salty.', answer: 'does', highlight: 'tastes', explain: '没有超人！tastes 不是 4 大超人，尾巴有 s，请大救兵 does！' },
      { id: 'w1_7', tag: 'command_comma', sentence: 'Jane, walk along Happy Road.', answer: 'command', highlight: 'Jane,', explain: '发现陷阱！人名 Jane 后面有逗号，这是喊名字下命令，否定永远用 don\'t！' },
      { id: 'w1_8', tag: 'rescue_do', sentence: 'Plants need water.', answer: 'do', highlight: 'need', explain: '没有超人！动作 need 尾巴没有 s，请小救兵 do！' },
      { id: 'w1_9', tag: 'command_comma', sentence: 'Sam, play football in the street.', answer: 'command', highlight: 'Sam,', explain: '人名 Sam + 逗号是在下命令！千万别用 doesn\'t，要用 don\'t！' },
      { id: 'w1_10', tag: 'rescue_does', sentence: 'Lucy likes rabbits.', answer: 'does', highlight: 'likes', explain: '没有超人！动词 likes 尾巴有 s，请大救兵 does 来吸走 s！' }
    ]
  },
  {
    id: 2,
    title: '否定句 · 吸 s 大作战',
    subtitle: '选对否定词，亲手把动词尾巴的 s 吸走！',
    badge: '第 2 关 · 告别三单错',
    emoji: '⚡',
    accent: '#dc2626',
    accentBg: 'rgba(220,38,38,0.12)',
    questions: [
      { id: 'w2_1', tag: 'superhero_be', orig: 'My grandma is in the garden.', before: 'My grandma', after: 'in the garden.', options: ["isn't", "aren't", "doesn't", "don't"], correct: "isn't", suckVerb: null, finalSentence: "My grandma isn't in the garden.", explain: '有超人 is，直接在后面加 not → isn\'t！' },
      { id: 'w2_2', tag: 'superhero_there', orig: 'There is a flower in the garden.', before: 'There', after: 'a flower in the garden.', options: ["isn't", "aren't", "don't", "doesn't"], correct: "isn't", suckVerb: null, finalSentence: "There isn't a flower in the garden.", explain: 'There is 里有超人 is，变否定直接写成 There isn\'t！' },
      { id: 'w2_3', tag: 'superhero_be', orig: 'They are sunflowers.', before: 'They', after: 'sunflowers.', options: ["aren't", "isn't", "don't", "can't"], correct: "aren't", suckVerb: null, finalSentence: "They aren't sunflowers.", explain: '有超人 are，直接变 aren\'t！' },
      { id: 'w2_4', tag: 'superhero_can', orig: 'I can use a computer.', before: 'I', after: 'use a computer.', options: ["can't", "don't", "am not", "doesn't"], correct: "can't", suckVerb: null, finalSentence: "I can't use a computer.", explain: '有超人 can，直接变 can\'t！' },
      { id: 'w2_5', tag: 'rescue_do', orig: 'Water drops come from the sea.', before: 'Water drops', after: 'come from the sea.', options: ["don't", "doesn't", "aren't", "isn't"], correct: "don't", suckVerb: null, finalSentence: "Water drops don't come from the sea.", explain: '没超人，come 没尾巴 s，请小救兵 don\'t！' },
      { id: 'w2_6', tag: 'rescue_does', orig: 'Tony feels tired today.', before: 'Tony', after: 'tired today.', options: ["doesn't", "don't", "isn't", "can't"], correct: "doesn't", suckVerb: { base: 'feel', suffix: 's' }, finalSentence: "Tony doesn't feel tired today.", explain: '请来大救兵 doesn\'t，把 feels 的 s 吸走变成 feel！' },
      { id: 'w2_7', tag: 'rescue_does', orig: 'Sam wants to be a pilot.', before: 'Sam', after: 'to be a pilot.', options: ["doesn't", "don't", "isn't", "aren't"], correct: "doesn't", suckVerb: { base: 'want', suffix: 's' }, finalSentence: "Sam doesn't want to be a pilot.", explain: '请来大救兵 doesn\'t，把 wants 的 s 吸走变成 want！' },
      { id: 'w2_8', tag: 'rescue_does', orig: 'The pizza tastes good.', before: 'The pizza', after: 'good.', options: ["doesn't", "isn't", "don't", "can't"], correct: "doesn't", suckVerb: { base: 'taste', suffix: 's' }, finalSentence: "The pizza doesn't taste good.", explain: 'tastes 不是超人，尾巴有 s！用 doesn\'t 吸走 s 变 taste！' },
      { id: 'w2_9', tag: 'rescue_does', orig: 'He gives his old clothes to people in need.', before: 'He', after: 'his old clothes to people in need.', options: ["doesn't", "don't", "isn't", "can't"], correct: "doesn't", suckVerb: { base: 'give', suffix: 's' }, finalSentence: "He doesn't give his old clothes to people in need.", explain: 'gives 有 s，请来 doesn\'t 把 s 吸走变成 give！' },
      { id: 'w2_10', tag: 'command_comma', orig: 'Sam, play football in the street.', before: 'Sam,', after: 'play football in the street.', options: ["don't", "doesn't", "isn't", "can't"], correct: "don't", suckVerb: null, finalSentence: "Sam, don't play football in the street.", explain: '记住逗号陷阱！喊 Sam 别在街上踢球，命令句永远用 don\'t！' }
    ]
  },
  {
    id: 3,
    title: '一般疑问句 · 积木拼装',
    subtitle: '把超人或救兵搬到句首，拼出正确问句！',
    badge: '第 3 关 · 语序不迷路',
    emoji: '🧩',
    accent: '#7c3aed',
    accentBg: 'rgba(124,58,237,0.12)',
    questions: [
      { id: 'w3_1', tag: 'superhero_be', orig: 'He is an engineer.', answer: ['Is', 'he', 'an engineer'], tiles: ['Is', 'Does', 'he', 'an engineer'], hint: '有超人 is，把 Is 直接拎到最前面！', explain: '超人 is 跳到最前面 → Is he an engineer?' },
      { id: 'w3_2', tag: 'swap_i_you', orig: 'I am excited.', answer: ['Are', 'you', 'excited'], tiles: ['Are', 'Am', 'you', 'I', 'excited'], hint: '记住“一变二”！I am 变疑问句要变成 Are you！', explain: '不能问自己 Am I，要把 I am 变成 Are you → Are you excited?' },
      { id: 'w3_3', tag: 'swap_i_you', orig: 'She is my grandma.', answer: ['Is', 'she', 'your', 'grandma'], tiles: ['Is', 'Does', 'she', 'your', 'my', 'grandma'], hint: '超人 Is 放最前，别忘了 my 要变成 your！', explain: '超人 Is 提前，同时 my 变 your → Is she your grandma?' },
      { id: 'w3_4', tag: 'superhero_there', orig: 'There is a hot dog on the table.', answer: ['Is', 'there', 'a hot dog', 'on the table'], tiles: ['Is', 'Does', 'there', 'a hot dog', 'on the table'], hint: 'There is 句型把超人 Is 拎到 there 前面！', explain: '把 Is 搬到句首 → Is there a hot dog on the table?' },
      { id: 'w3_5', tag: 'superhero_be', orig: 'They are vegetables.', answer: ['Are', 'they', 'vegetables'], tiles: ['Are', 'Do', 'they', 'vegetables'], hint: '有超人 are，直接搬到最前面！', explain: 'Are 放句首 → Are they vegetables?' },
      { id: 'w3_6', tag: 'superhero_can', orig: 'I can ride a bike.', answer: ['Can', 'you', 'ride a bike'], tiles: ['Can', 'Do', 'you', 'I', 'ride a bike'], hint: '超人 Can 放句首，I 要变成 you！', explain: 'Can 提前，I 变 you → Can you ride a bike?' },
      { id: 'w3_7', tag: 'rescue_do', orig: 'Plants need water.', answer: ['Do', 'plants', 'need', 'water'], tiles: ['Do', 'Does', 'Are', 'plants', 'need', 'water'], hint: '没超人，need 没尾巴 s，句首请小救兵 Do！', explain: '没超人且动词没 s，句首加 Do → Do plants need water?' },
      { id: 'w3_8', tag: 'rescue_does', orig: 'Tony feels happy today.', answer: ['Does', 'Tony', 'feel', 'happy today'], tiles: ['Does', 'Do', 'Tony', 'feel', 'feels', 'happy today'], hint: 'feels 有 s，句首请大救兵 Does，后面要把 s 吸走变 feel！', explain: 'Does 是吸 s 怪，feels 变原形 feel → Does Tony feel happy today?' },
      { id: 'w3_9', tag: 'rescue_does', orig: 'Lucy likes rabbits.', answer: ['Does', 'Lucy', 'like', 'rabbits'], tiles: ['Does', 'Do', 'Lucy', 'like', 'likes', 'rabbits'], hint: '请大救兵 Does，把 likes 的 s 吸走！', explain: 'Does 提前，likes 变原形 like → Does Lucy like rabbits?' },
      { id: 'w3_10', tag: 'rescue_does', orig: 'Grandpa grows tomatoes in the garden.', answer: ['Does', 'Grandpa', 'grow', 'tomatoes', 'in the garden'], tiles: ['Does', 'Do', 'Grandpa', 'grow', 'grows', 'tomatoes', 'in the garden'], hint: 'grows 有 s，请 Does，后面动词变原形 grow！', explain: 'Does 提前，grows 变 grow → Does Grandpa grow tomatoes in the garden?' }
    ]
  },
  {
    id: 4,
    title: '照镜子 · 肯否定回答',
    subtitle: '谁问就用谁答，人名要换成小代词！',
    badge: '第 4 关 · 回答不丢分',
    emoji: '🪞',
    accent: '#059669',
    accentBg: 'rgba(5,150,105,0.12)',
    questions: [
      { id: 'w4_1', tag: 'swap_i_you', question: 'Are you excited?', mode: 'yes', pronounOptions: ['I', 'you', 'he', 'they'], correctPronoun: 'I', auxOptions: ['am', 'are', 'do', 'is'], correctAux: 'am', explain: '别人问 Are you...，自己回答要用 Yes, I am.！' },
      { id: 'w4_2', tag: 'superhero_be', question: 'Is he an engineer?', mode: 'no', pronounOptions: ['he', 'she', 'it', 'they'], correctPronoun: 'he', auxOptions: ["isn't", "is", "doesn't", "aren't"], correctAux: "isn't", explain: 'Is 开头问，否定就用 isn\'t 收尾 → No, he isn\'t.' },
      { id: 'w4_3', tag: 'superhero_there', question: 'Is there a hot dog on the table?', mode: 'yes', pronounOptions: ['there', 'it', 'he', 'they'], correctPronoun: 'there', auxOptions: ['is', 'are', 'does', 'has'], correctAux: 'is', explain: 'There is 问句最特别，回答要保留 there → Yes, there is.' },
      { id: 'w4_4', tag: 'superhero_be', question: 'Are they vegetables?', mode: 'no', pronounOptions: ['they', 'it', 'there', 'vegetables'], correctPronoun: 'they', auxOptions: ["aren't", "isn't", "don't", "are"], correctAux: "aren't", explain: 'Are 问、they 答，否定加 not → No, they aren\'t.' },
      { id: 'w4_5', tag: 'superhero_can', question: 'Can you speak English well?', mode: 'yes', pronounOptions: ['I', 'you', 'he', 'we'], correctPronoun: 'I', auxOptions: ['can', 'am', 'do', "can't"], correctAux: 'can', explain: 'Can 问就用 can 答，you 问 I 答 → Yes, I can.' },
      { id: 'w4_6', tag: 'answer_pronoun', question: 'Does Tony feel happy today?', mode: 'yes', pronounOptions: ['he', 'Tony', 'she', 'it'], correctPronoun: 'he', auxOptions: ['does', 'is', 'do', 'feels'], correctAux: 'does', explain: '答句不能喊大名 Tony，要换成男生小代词 he；Does 问就用 does 答！' },
      { id: 'w4_7', tag: 'answer_pronoun', question: 'Does Lucy like rabbits?', mode: 'no', pronounOptions: ['she', 'Lucy', 'he', 'they'], correctPronoun: 'she', auxOptions: ["doesn't", "isn't", "don't", "does"], correctAux: "doesn't", explain: 'Lucy 是女生换成 she，Does 开头否定用 doesn\'t → No, she doesn\'t.' },
      { id: 'w4_8', tag: 'rescue_do', question: 'Do plants need water?', mode: 'yes', pronounOptions: ['they', 'plants', 'it', 'there'], correctPronoun: 'they', auxOptions: ['do', 'are', 'does', 'need'], correctAux: 'do', explain: 'plants 是很多植物，换成 they；Do 问就用 do 答 → Yes, they do.' },
      { id: 'w4_9', tag: 'superhero_be', question: 'Is it a sunny day?', mode: 'no', pronounOptions: ['it', 'day', 'there', 'they'], correctPronoun: 'it', auxOptions: ["isn't", "doesn't", "aren't", "is"], correctAux: "isn't", explain: 'Is it 问，否定用 No, it isn\'t.' },
      { id: 'w4_10', tag: 'answer_pronoun', question: 'Does Miss Xu let Kevin try the new shirt?', mode: 'yes', pronounOptions: ['she', 'he', 'Miss Xu', 'they'], correctPronoun: 'she', auxOptions: ['does', 'is', 'do', 'lets'], correctAux: 'does', explain: 'Miss Xu 是女老师，换成 she！Does 开头问，用 Yes, she does. 答！' }
    ]
  },
  {
    id: 5,
    title: '终极 Boss · 划线提问',
    subtitle: '一换疑问词，二变一般疑问句，三删划线！',
    badge: '第 5 关 · 考场压轴题',
    emoji: '👑',
    accent: '#d97706',
    accentBg: 'rgba(217,119,6,0.13)',
    questions: [
      { id: 'w5_1', tag: 'wh_how', before: 'Lily feels ', underlined: 'sad', after: ' today.', whOptions: ['How', 'What', 'Where', 'When'], correctWh: 'How', restAnswer: ['does', 'Lily', 'feel', 'today'], restTiles: ['does', 'do', 'Lily', 'feel', 'feels', 'today'], explain: 'sad 是心情感受 → 用 How；剩下部分变疑问句，does 吸走 s → How does Lily feel today?' },
      { id: 'w5_2', tag: 'wh_where', before: 'The library is ', underlined: 'behind the park', after: '.', whOptions: ['Where', 'What', 'How', 'When'], correctWh: 'Where', restAnswer: ['is', 'the library'], restTiles: ['is', 'does', 'the library'], explain: 'behind the park 是地点 → 用 Where；超人 is 提前 → Where is the library?' },
      { id: 'w5_3', tag: 'wh_what', before: "Mike's dream job is ", underlined: 'an astronaut', after: '.', whOptions: ['What', 'Who', 'Where', 'How'], correctWh: 'What', restAnswer: ['is', "Mike's dream job"], restTiles: ['is', 'does', "Mike's dream job"], explain: '问梦想职业是什么 → 用 What；超人 is 提前 → What is Mike\'s dream job?' },
      { id: 'w5_4', tag: 'wh_where', before: 'Water drops come from ', underlined: 'the sea', after: '.', whOptions: ['Where', 'What', 'Why', 'When'], correctWh: 'Where', restAnswer: ['do', 'water drops', 'come from'], restTiles: ['do', 'does', 'water drops', 'come from'], explain: 'the sea 是地点 → 用 Where；没超人且 come 没 s，请 do，别丢掉 from → Where do water drops come from?' },
      { id: 'w5_5', tag: 'wh_when', before: 'We have a picnic ', underlined: 'in April', after: '.', whOptions: ['When', 'Where', 'What', 'How'], correctWh: 'When', restAnswer: ['do', 'you', 'have a picnic'], restTiles: ['do', 'does', 'you', 'we', 'have a picnic'], explain: 'in April 是时间 → 用 When；We 变成 you → When do you have a picnic?' },
      { id: 'w5_6', tag: 'wh_how_many', before: 'There are ', underlined: 'six', after: ' birds in the tree.', whOptions: ['How many birds', 'How many', 'What', 'How'], correctWh: 'How many birds', restAnswer: ['are', 'there', 'in the tree'], restTiles: ['are', 'is', 'there', 'in the tree'], explain: '问数量！How many 后面要紧跟复数名词 birds → How many birds are there in the tree?' },
      { id: 'w5_7', tag: 'wh_what', before: 'Amy is good at ', underlined: 'singing', after: '.', whOptions: ['What', 'How', 'Where', 'Why'], correctWh: 'What', restAnswer: ['is', 'Amy', 'good at'], restTiles: ['is', 'does', 'Amy', 'good at'], explain: '问擅长“什么” → 用 What；超人 is 提前，留住 good at → What is Amy good at?' },
      { id: 'w5_8', tag: 'wh_how', before: 'The biscuits taste ', underlined: 'good', after: '.', whOptions: ['How', 'What', 'Where', 'When'], correctWh: 'How', restAnswer: ['do', 'the biscuits', 'taste'], restTiles: ['do', 'does', 'are', 'the biscuits', 'taste'], explain: '问尝起来怎么样 → 用 How；biscuits 是复数、taste 没 s，请小救兵 do → How do the biscuits taste?' },
      { id: 'w5_9', tag: 'wh_why', before: 'Chinese people get together ', underlined: 'to celebrate the Spring Festival', after: '.', whOptions: ['Why', 'What', 'When', 'Where'], correctWh: 'Why', restAnswer: ['do', 'Chinese people', 'get together'], restTiles: ['do', 'does', 'Chinese people', 'get together'], explain: 'to celebrate... 是目的原因 → 用 Why；请小救兵 do → Why do Chinese people get together?' },
      { id: 'w5_10', tag: 'wh_what', before: 'My father is ', underlined: 'a driver', after: '.', whOptions: ['What', 'Who', 'Where', 'How'], correctWh: 'What', restAnswer: ['is', 'your', 'father'], restTiles: ['is', 'does', 'your', 'my', 'father'], explain: '问职业用 What；超人 is 提前，my 变 your → What is your father?' }
    ]
  }
];

// =========================================================================
// 同类举一反三变式题池（130+ 道上海三年级课内新题，专供“错题特训”与“换新题重做”）
// =========================================================================
window.VARIANT_BANK = {
  // ---------------- 第 1 关：火眼金睛 · 找超人 ----------------
  1: [
    // superhero_be
    { id: 'v1_be1', tag: 'superhero_be', sentence: 'Alice is a good student.', answer: 'superhero', highlight: 'is', explain: '找到超人 is！超人自己干活，不用请救兵。' },
    { id: 'v1_be2', tag: 'superhero_be', sentence: 'They are my good friends.', answer: 'superhero', highlight: 'are', explain: '找到超人 are！are 是 4 大超人之一。' },
    { id: 'v1_be3', tag: 'superhero_be', sentence: 'I am happy in the new term.', answer: 'superhero', highlight: 'am', explain: '找到超人 am！am 也是 4 大超人之一。' },
    { id: 'v1_be4', tag: 'superhero_be', sentence: 'The library is next to the park.', answer: 'superhero', highlight: 'is', explain: '找到超人 is！自己就能变否定、变疑问。' },
    { id: 'v1_be5', tag: 'superhero_be', sentence: 'Monkeys are good at climbing trees.', answer: 'superhero', highlight: 'are', explain: '找到超人 are！看到 are 就不用请救兵。' },
    // superhero_there
    { id: 'v1_th1', tag: 'superhero_there', sentence: 'There are five apples in the basket.', answer: 'superhero', highlight: 'are', explain: 'There are 里藏着超人 are！' },
    { id: 'v1_th2', tag: 'superhero_there', sentence: 'There is some milk in the glass.', answer: 'superhero', highlight: 'is', explain: 'There is 里藏着超人 is！' },
    { id: 'v1_th3', tag: 'superhero_there', sentence: 'There is a toy shop on your left.', answer: 'superhero', highlight: 'is', explain: '找到超人 is！There is 句型直接用 is 干活。' },
    { id: 'v1_th4', tag: 'superhero_there', sentence: 'There are many flowers in the garden.', answer: 'superhero', highlight: 'are', explain: 'There are 里有超人 are！' },
    // superhero_can
    { id: 'v1_can1', tag: 'superhero_can', sentence: 'Kitty can dance very well.', answer: 'superhero', highlight: 'can', explain: '找到超人 can！自己干活不用请救兵。' },
    { id: 'v1_can2', tag: 'superhero_can', sentence: 'We can clean the table for Grandma.', answer: 'superhero', highlight: 'can', explain: '找到超人 can！can 是 4 大超人之一。' },
    { id: 'v1_can3', tag: 'superhero_can', sentence: 'Ben can make paper planes.', answer: 'superhero', highlight: 'can', explain: '找到超人 can！变否定用 can\'t，变疑问把 Can 提前。' },
    { id: 'v1_can4', tag: 'superhero_can', sentence: 'She can speak English well.', answer: 'superhero', highlight: 'can', explain: '找到超人 can！' },
    // rescue_does
    { id: 'v1_ds1', tag: 'rescue_does', sentence: 'Danny wants to be a doctor.', answer: 'does', highlight: 'wants', explain: '没超人！动词 wants 尾巴带着 s，请大救兵 does！' },
    { id: 'v1_ds2', tag: 'rescue_does', sentence: 'The cake tastes sweet.', answer: 'does', highlight: 'tastes', explain: 'tastes 不是超人，尾巴有 s，请大救兵 does（吸 s 怪）！' },
    { id: 'v1_ds3', tag: 'rescue_does', sentence: 'Ben runs very fast.', answer: 'does', highlight: 'runs', explain: '没超人！runs 尾巴有 s，请大救兵 does！' },
    { id: 'v1_ds4', tag: 'rescue_does', sentence: 'Alice feels excited today.', answer: 'does', highlight: 'feels', explain: 'feels 不是超人，尾巴有 s，请大救兵 does！' },
    { id: 'v1_ds5', tag: 'rescue_does', sentence: 'Peter draws nice pictures.', answer: 'does', highlight: 'draws', explain: '没超人！draws 尾巴带着 s，请大救兵 does！' },
    { id: 'v1_ds6', tag: 'rescue_does', sentence: 'Mum cleans the room every day.', answer: 'does', highlight: 'cleans', explain: '没超人！cleans 尾巴有 s，请大救兵 does！' },
    { id: 'v1_ds7', tag: 'rescue_does', sentence: 'The pizza looks nice.', answer: 'does', highlight: 'looks', explain: 'looks 不是 4 大超人，尾巴带着 s，请大救兵 does！' },
    { id: 'v1_ds8', tag: 'rescue_does', sentence: 'Grandpa grows apples in the garden.', answer: 'does', highlight: 'grows', explain: '没超人！grows 尾巴有 s，请大救兵 does！' },
    { id: 'v1_ds9', tag: 'rescue_does', sentence: 'Miss Chen lets us read books.', answer: 'does', highlight: 'lets', explain: '没超人！lets 尾巴有 s，请大救兵 does！' },
    // rescue_do
    { id: 'v1_do1', tag: 'rescue_do', sentence: 'We have a picnic in April.', answer: 'do', highlight: 'have', explain: '没超人！动作 have 尾巴没有 s，请小救兵 do！' },
    { id: 'v1_do2', tag: 'rescue_do', sentence: 'Rabbits like carrots.', answer: 'do', highlight: 'like', explain: '没超人！动作 like 尾巴没 s，请小救兵 do！' },
    { id: 'v1_do3', tag: 'rescue_do', sentence: 'I water the plants every day.', answer: 'do', highlight: 'water', explain: '没超人！动作 water 尾巴没有 s，请小救兵 do！' },
    { id: 'v1_do4', tag: 'rescue_do', sentence: 'The biscuits taste good.', answer: 'do', highlight: 'taste', explain: '没超人！taste 尾巴没有 s，请小救兵 do！' },
    { id: 'v1_do5', tag: 'rescue_do', sentence: 'They read books after lunch.', answer: 'do', highlight: 'read', explain: '没超人！read 尾巴没有 s，请小救兵 do！' },
    { id: 'v1_do6', tag: 'rescue_do', sentence: 'Chinese people celebrate the Spring Festival.', answer: 'do', highlight: 'celebrate', explain: '没超人！celebrate 没尾巴 s，请小救兵 do！' },
    // command_comma
    { id: 'v1_cmd1', tag: 'command_comma', sentence: 'Jill, clean your room now.', answer: 'command', highlight: 'Jill,', explain: '人名 Jill + 逗号是当面下命令！否定永远用 don\'t！' },
    { id: 'v1_cmd2', tag: 'command_comma', sentence: 'Ben, turn right at the crossing.', answer: 'command', highlight: 'Ben,', explain: '看到人名 Ben + 逗号，这是下命令，否定永远用 don\'t！' },
    { id: 'v1_cmd3', tag: 'command_comma', sentence: 'Alice, open the window please.', answer: 'command', highlight: 'Alice,', explain: 'Alice 后面有逗号，是在喊她做事！命令句否定用 don\'t！' },
    { id: 'v1_cmd4', tag: 'command_comma', sentence: 'Danny, run in the library.', answer: 'command', highlight: 'Danny,', explain: '人名 Danny + 逗号 = 命令句！千万别选 does，要用 don\'t！' },
    { id: 'v1_cmd5', tag: 'command_comma', sentence: 'Kitty, touch the hot soup.', answer: 'command', highlight: 'Kitty,', explain: 'Kitty 后面带逗号是在提醒/下命令，否定永远用 don\'t！' },
    { id: 'v1_cmd6', tag: 'command_comma', sentence: 'Peter, talk in class.', answer: 'command', highlight: 'Peter,', explain: 'Peter + 逗号 = 下命令！否定永远用 don\'t！' }
  ],

  // ---------------- 第 2 关：否定句 · 吸 s 大作战 ----------------
  2: [
    // superhero_be
    { id: 'v2_be1', tag: 'superhero_be', orig: 'The library is behind the park.', before: 'The library', after: 'behind the park.', options: ["isn't", "doesn't", "aren't", "don't"], correct: "isn't", suckVerb: null, finalSentence: "The library isn't behind the park.", explain: '有超人 is，后面加 not → isn\'t！' },
    { id: 'v2_be2', tag: 'superhero_be', orig: 'The apples are sweet.', before: 'The apples', after: 'sweet.', options: ["aren't", "isn't", "don't", "doesn't"], correct: "aren't", suckVerb: null, finalSentence: "The apples aren't sweet.", explain: '有超人 are，直接变 aren\'t！' },
    { id: 'v2_be3', tag: 'superhero_be', orig: 'Ben is good at singing.', before: 'Ben', after: 'good at singing.', options: ["isn't", "doesn't", "can't", "don't"], correct: "isn't", suckVerb: null, finalSentence: "Ben isn't good at singing.", explain: '有超人 is，直接变 isn\'t！' },
    { id: 'v2_be4', tag: 'superhero_be', orig: 'We are in the museum.', before: 'We', after: 'in the museum.', options: ["aren't", "don't", "isn't", "can't"], correct: "aren't", suckVerb: null, finalSentence: "We aren't in the museum.", explain: '有超人 are，直接变 aren\'t！' },
    // superhero_there
    { id: 'v2_th1', tag: 'superhero_there', orig: 'There is a hot dog on the table.', before: 'There', after: 'a hot dog on the table.', options: ["isn't", "aren't", "doesn't", "don't"], correct: "isn't", suckVerb: null, finalSentence: "There isn't a hot dog on the table.", explain: 'There is 里有超人 is，直接变 There isn\'t！' },
    { id: 'v2_th2', tag: 'superhero_there', orig: 'There are three birds in the tree.', before: 'There', after: 'three birds in the tree.', options: ["aren't", "isn't", "don't", "can't"], correct: "aren't", suckVerb: null, finalSentence: "There aren't three birds in the tree.", explain: 'There are 里有超人 are，直接变 There aren\'t！' },
    { id: 'v2_th3', tag: 'superhero_there', orig: 'There is a toy shop near my home.', before: 'There', after: 'a toy shop near my home.', options: ["isn't", "doesn't", "aren't", "don't"], correct: "isn't", suckVerb: null, finalSentence: "There isn't a toy shop near my home.", explain: '看到 There is 就用 isn\'t！' },
    // superhero_can
    { id: 'v2_can1', tag: 'superhero_can', orig: 'Kitty can ride a bike.', before: 'Kitty', after: 'ride a bike.', options: ["can't", "doesn't", "isn't", "don't"], correct: "can't", suckVerb: null, finalSentence: "Kitty can't ride a bike.", explain: '有超人 can，变否定直接写 can\'t！' },
    { id: 'v2_can2', tag: 'superhero_can', orig: 'Ben can draw nice pictures.', before: 'Ben', after: 'draw nice pictures.', options: ["can't", "doesn't", "isn't", "don't"], correct: "can't", suckVerb: null, finalSentence: "Ben can't draw nice pictures.", explain: '超人 can 自己干活 → can\'t！' },
    { id: 'v2_can3', tag: 'superhero_can', orig: 'We can answer this question.', before: 'We', after: 'answer this question.', options: ["can't", "don't", "aren't", "isn't"], correct: "can't", suckVerb: null, finalSentence: "We can't answer this question.", explain: '有超人 can，直接变 can\'t！' },
    // rescue_do
    { id: 'v2_do1', tag: 'rescue_do', orig: 'Plants need milk.', before: 'Plants', after: 'need milk.', options: ["don't", "doesn't", "aren't", "isn't"], correct: "don't", suckVerb: null, finalSentence: "Plants don't need milk.", explain: '没超人，need 尾巴没 s，请小救兵 don\'t！' },
    { id: 'v2_do2', tag: 'rescue_do', orig: 'We have a picnic in winter.', before: 'We', after: 'have a picnic in winter.', options: ["don't", "aren't", "doesn't", "can't"], correct: "don't", suckVerb: null, finalSentence: "We don't have a picnic in winter.", explain: '没超人，have 没尾巴 s，请小救兵 don\'t！' },
    { id: 'v2_do3', tag: 'rescue_do', orig: 'The biscuits taste salty.', before: 'The biscuits', after: 'taste salty.', options: ["don't", "aren't", "doesn't", "isn't"], correct: "don't", suckVerb: null, finalSentence: "The biscuits don't taste salty.", explain: '没超人，taste 没尾巴 s，请小救兵 don\'t！' },
    { id: 'v2_do4', tag: 'rescue_do', orig: 'They like cold soup.', before: 'They', after: 'like cold soup.', options: ["don't", "doesn't", "aren't", "can't"], correct: "don't", suckVerb: null, finalSentence: "They don't like cold soup.", explain: '没超人，like 没尾巴 s，请小救兵 don\'t！' },
    // rescue_does (with interactive suckVerb!)
    { id: 'v2_ds1', tag: 'rescue_does', orig: 'The soup tastes salty.', before: 'The soup', after: 'salty.', options: ["doesn't", "isn't", "don't", "can't"], correct: "doesn't", suckVerb: { base: 'taste', suffix: 's' }, finalSentence: "The soup doesn't taste salty.", explain: 'tastes 尾巴有 s，请 doesn\'t 吸走 s 变 taste！' },
    { id: 'v2_ds2', tag: 'rescue_does', orig: 'Mike wants to be an astronaut.', before: 'Mike', after: 'to be an astronaut.', options: ["doesn't", "don't", "isn't", "can't"], correct: "doesn't", suckVerb: { base: 'want', suffix: 's' }, finalSentence: "Mike doesn't want to be an astronaut.", explain: 'wants 尾巴有 s，请 doesn\'t 吸走 s 变 want！' },
    { id: 'v2_ds3', tag: 'rescue_does', orig: 'Lily feels sad today.', before: 'Lily', after: 'sad today.', options: ["doesn't", "isn't", "don't", "aren't"], correct: "doesn't", suckVerb: { base: 'feel', suffix: 's' }, finalSentence: "Lily doesn't feel sad today.", explain: 'feels 不是超人，尾巴有 s！请 doesn\'t 吸走 s 变 feel！' },
    { id: 'v2_ds4', tag: 'rescue_does', orig: 'Lucy likes rabbits.', before: 'Lucy', after: 'rabbits.', options: ["doesn't", "don't", "isn't", "can't"], correct: "doesn't", suckVerb: { base: 'like', suffix: 's' }, finalSentence: "Lucy doesn't like rabbits.", explain: 'likes 有 s，请 doesn\'t 把 s 吸走变 like！' },
    { id: 'v2_ds5', tag: 'rescue_does', orig: 'Grandpa grows apples in the garden.', before: 'Grandpa', after: 'apples in the garden.', options: ["doesn't", "don't", "isn't", "aren't"], correct: "doesn't", suckVerb: { base: 'grow', suffix: 's' }, finalSentence: "Grandpa doesn't grow apples in the garden.", explain: 'grows 有 s，请 doesn\'t 吸走 s 变 grow！' },
    { id: 'v2_ds6', tag: 'rescue_does', orig: 'Danny reads books after lunch.', before: 'Danny', after: 'books after lunch.', options: ["doesn't", "don't", "isn't", "can't"], correct: "doesn't", suckVerb: { base: 'read', suffix: 's' }, finalSentence: "Danny doesn't read books after lunch.", explain: 'reads 有 s，请 doesn\'t 吸走 s 变 read！' },
    { id: 'v2_ds7', tag: 'rescue_does', orig: 'Kitty cleans her room today.', before: 'Kitty', after: 'her room today.', options: ["doesn't", "don't", "isn't", "can't"], correct: "doesn't", suckVerb: { base: 'clean', suffix: 's' }, finalSentence: "Kitty doesn't clean her room today.", explain: 'cleans 有 s，请 doesn\'t 吸走 s 变 clean！' },
    { id: 'v2_ds8', tag: 'rescue_does', orig: 'Ben waters the flowers every day.', before: 'Ben', after: 'the flowers every day.', options: ["doesn't", "don't", "isn't", "aren't"], correct: "doesn't", suckVerb: { base: 'water', suffix: 's' }, finalSentence: "Ben doesn't water the flowers every day.", explain: 'waters 有 s，请 doesn\'t 吸走 s 变 water！' },
    // command_comma
    { id: 'v2_cmd1', tag: 'command_comma', orig: 'Jane, walk along Happy Road.', before: 'Jane,', after: 'walk along Happy Road.', options: ["don't", "doesn't", "isn't", "can't"], correct: "don't", suckVerb: null, finalSentence: "Jane, don't walk along Happy Road.", explain: '人名 Jane + 逗号是在下命令，否定永远用 don\'t！' },
    { id: 'v2_cmd2', tag: 'command_comma', orig: 'Alice, open the window.', before: 'Alice,', after: 'open the window.', options: ["don't", "doesn't", "isn't", "aren't"], correct: "don't", suckVerb: null, finalSentence: "Alice, don't open the window.", explain: 'Alice + 逗号 = 命令句！否定永远用 don\'t！' },
    { id: 'v2_cmd3', tag: 'command_comma', orig: 'Ben, run in the library.', before: 'Ben,', after: 'run in the library.', options: ["don't", "doesn't", "can't", "isn't"], correct: "don't", suckVerb: null, finalSentence: "Ben, don't run in the library.", explain: 'Ben 后面带逗号是在喊他别跑，永远用 don\'t！' },
    { id: 'v2_cmd4', tag: 'command_comma', orig: 'Kitty, eat in the museum.', before: 'Kitty,', after: 'eat in the museum.', options: ["don't", "doesn't", "isn't", "can't"], correct: "don't", suckVerb: null, finalSentence: "Kitty, don't eat in the museum.", explain: '人名 + 逗号 = 下命令，别被 Kitty 骗去选 doesn\'t，要用 don\'t！' },
    { id: 'v2_cmd5', tag: 'command_comma', orig: 'Danny, draw on the desk.', before: 'Danny,', after: 'draw on the desk.', options: ["don't", "doesn't", "isn't", "aren't"], correct: "don't", suckVerb: null, finalSentence: "Danny, don't draw on the desk.", explain: '人名 Danny + 逗号 = 下命令，否定永远用 don\'t！' }
  ],

  // ---------------- 第 3 关：一般疑问句 · 积木拼装 ----------------
  3: [
    // superhero_be
    { id: 'v3_be1', tag: 'superhero_be', orig: 'It is a sunny day.', answer: ['Is', 'it', 'a sunny day'], tiles: ['Is', 'Does', 'it', 'a sunny day'], hint: '有超人 is，把 Is 搬到句首！', explain: 'Is 搬到最前面 → Is it a sunny day?' },
    { id: 'v3_be2', tag: 'superhero_be', orig: 'She is good at dancing.', answer: ['Is', 'she', 'good at dancing'], tiles: ['Is', 'Does', 'she', 'good at dancing'], hint: '找到超人 is，直接拎到最前面！', explain: 'Is 提前 → Is she good at dancing?' },
    { id: 'v3_be3', tag: 'superhero_be', orig: 'They are sunflowers.', answer: ['Are', 'they', 'sunflowers'], tiles: ['Are', 'Do', 'they', 'sunflowers'], hint: '找到超人 are，直接搬到最前面！', explain: 'Are 提前 → Are they sunflowers?' },
    { id: 'v3_be4', tag: 'superhero_be', orig: 'The library is behind the park.', answer: ['Is', 'the library', 'behind the park'], tiles: ['Is', 'Does', 'the library', 'behind the park'], hint: '有超人 is，把 Is 放最前面！', explain: 'Is 提前 → Is the library behind the park?' },
    // superhero_there
    { id: 'v3_th1', tag: 'superhero_there', orig: 'There is a library near your school.', answer: ['Is', 'there', 'a library', 'near your school'], tiles: ['Is', 'Does', 'there', 'a library', 'near your school'], hint: 'There is 句型把 Is 放最前面！', explain: 'Is 提到 there 前面 → Is there a library near your school?' },
    { id: 'v3_th2', tag: 'superhero_there', orig: 'There are six birds in the tree.', answer: ['Are', 'there', 'six birds', 'in the tree'], tiles: ['Are', 'Do', 'there', 'six birds', 'in the tree'], hint: 'There are 把超人 Are 搬到句首！', explain: 'Are 提前 → Are there six birds in the tree?' },
    { id: 'v3_th3', tag: 'superhero_there', orig: 'There is a cake on the table.', answer: ['Is', 'there', 'a cake', 'on the table'], tiles: ['Is', 'Are', 'there', 'a cake', 'on the table'], hint: '把超人 Is 拎到 there 前面！', explain: 'Is 提前 → Is there a cake on the table?' },
    // superhero_can
    { id: 'v3_can1', tag: 'superhero_can', orig: 'I can speak English well.', answer: ['Can', 'you', 'speak English well'], tiles: ['Can', 'Do', 'you', 'I', 'speak English well'], hint: '超人 Can 放句首，别忘了 I 变 you！', explain: 'Can 提前，I 变 you → Can you speak English well?' },
    { id: 'v3_can2', tag: 'superhero_can', orig: 'Ben can swim fast.', answer: ['Can', 'Ben', 'swim fast'], tiles: ['Can', 'Does', 'Ben', 'swim fast'], hint: '有超人 can，直接把 Can 拎到最前！', explain: 'Can 提前 → Can Ben swim fast?' },
    { id: 'v3_can3', tag: 'superhero_can', orig: 'They can draw pictures.', answer: ['Can', 'they', 'draw pictures'], tiles: ['Can', 'Do', 'they', 'draw pictures'], hint: '超人 Can 搬到句首！', explain: 'Can 提前 → Can they draw pictures?' },
    // swap_i_you
    { id: 'v3_sw1', tag: 'swap_i_you', orig: 'I am a student.', answer: ['Are', 'you', 'a student'], tiles: ['Are', 'Am', 'you', 'I', 'a student'], hint: '牢记“一变二”：I am 变疑问句要变成 Are you！', explain: 'I am → Are you → Are you a student?' },
    { id: 'v3_sw2', tag: 'swap_i_you', orig: 'I am good at drawing.', answer: ['Are', 'you', 'good at drawing'], tiles: ['Are', 'Am', 'you', 'I', 'good at drawing'], hint: 'I am 要变成 Are you 哦！', explain: 'I am → Are you → Are you good at drawing?' },
    { id: 'v3_sw3', tag: 'swap_i_you', orig: 'He is my father.', answer: ['Is', 'he', 'your', 'father'], tiles: ['Is', 'Does', 'he', 'your', 'my', 'father'], hint: '超人 Is 放最前，my 要变成 your！', explain: 'Is 提前，my 变 your → Is he your father?' },
    { id: 'v3_sw4', tag: 'swap_i_you', orig: 'This is my schoolbag.', answer: ['Is', 'this', 'your', 'schoolbag'], tiles: ['Is', 'Does', 'this', 'your', 'my', 'schoolbag'], hint: '超人 Is 提前，my 变 your！', explain: 'Is 提前，my 变 your → Is this your schoolbag?' },
    // rescue_do
    { id: 'v3_do1', tag: 'rescue_do', orig: 'Water drops come from the sea.', answer: ['Do', 'water drops', 'come', 'from the sea'], tiles: ['Do', 'Does', 'water drops', 'come', 'comes', 'from the sea'], hint: '没超人，come 没尾巴 s，请小救兵 Do！', explain: '句首加 Do → Do water drops come from the sea?' },
    { id: 'v3_do2', tag: 'rescue_do', orig: 'Rabbits like carrots.', answer: ['Do', 'rabbits', 'like', 'carrots'], tiles: ['Do', 'Does', 'rabbits', 'like', 'likes', 'carrots'], hint: '没超人，like 没 s，请小救兵 Do！', explain: '句首加 Do → Do rabbits like carrots?' },
    { id: 'v3_do3', tag: 'rescue_do', orig: 'The biscuits taste good.', answer: ['Do', 'the biscuits', 'taste', 'good'], tiles: ['Do', 'Are', 'Does', 'the biscuits', 'taste', 'good'], hint: 'taste 不是超人且没 s，请小救兵 Do！', explain: '句首加 Do → Do the biscuits taste good?' },
    { id: 'v3_do4', tag: 'rescue_do', orig: 'We have a picnic in April.', answer: ['Do', 'you', 'have a picnic', 'in April'], tiles: ['Do', 'Does', 'you', 'we', 'have a picnic', 'in April'], hint: '请小救兵 Do，同时 we 变 you！', explain: 'Do 提前，we 变 you → Do you have a picnic in April?' },
    // rescue_does
    { id: 'v3_ds1', tag: 'rescue_does', orig: 'Alice feels sad today.', answer: ['Does', 'Alice', 'feel', 'sad today'], tiles: ['Does', 'Do', 'Alice', 'feel', 'feels', 'sad today'], hint: 'feels 有 s，句首请 Does，把 s 吸走变 feel！', explain: 'Does 提前，feels 变原形 feel → Does Alice feel sad today?' },
    { id: 'v3_ds2', tag: 'rescue_does', orig: 'Sam wants to be a pilot.', answer: ['Does', 'Sam', 'want', 'to be a pilot'], tiles: ['Does', 'Do', 'Sam', 'want', 'wants', 'to be a pilot'], hint: 'wants 有 s，句首请 Does，吸走 s 变 want！', explain: 'Does 提前，wants 变 want → Does Sam want to be a pilot?' },
    { id: 'v3_ds3', tag: 'rescue_does', orig: 'The soup tastes salty.', answer: ['Does', 'the soup', 'taste', 'salty'], tiles: ['Does', 'Is', 'Do', 'the soup', 'taste', 'tastes', 'salty'], hint: 'tastes 有 s，请 Does，把 s 吸走变 taste！', explain: 'Does 提前，tastes 变 taste → Does the soup taste salty?' },
    { id: 'v3_ds4', tag: 'rescue_does', orig: 'Danny reads books after lunch.', answer: ['Does', 'Danny', 'read', 'books after lunch'], tiles: ['Does', 'Do', 'Danny', 'read', 'reads', 'books after lunch'], hint: 'reads 有 s，请大救兵 Does，后面用原形 read！', explain: 'Does 提前，reads 变 read → Does Danny read books after lunch?' },
    { id: 'v3_ds5', tag: 'rescue_does', orig: 'Ben waters the plants every day.', answer: ['Does', 'Ben', 'water', 'the plants every day'], tiles: ['Does', 'Do', 'Ben', 'water', 'waters', 'the plants every day'], hint: 'waters 有 s，请 Does 吸走 s 变 water！', explain: 'Does 提前，waters 变 water → Does Ben water the plants every day?' },
    { id: 'v3_ds6', tag: 'rescue_does', orig: 'Miss Xu lets Kevin try the shirt.', answer: ['Does', 'Miss Xu', 'let', 'Kevin try the shirt'], tiles: ['Does', 'Do', 'Miss Xu', 'let', 'lets', 'Kevin try the shirt'], hint: 'lets 有 s，请 Does，把 s 吸走变 let！', explain: 'Does 提前，lets 变 let → Does Miss Xu let Kevin try the shirt?' }
  ],

  // ---------------- 第 4 关：照镜子 · 肯否定回答 ----------------
  4: [
    // swap_i_you
    { id: 'v4_sw1', tag: 'swap_i_you', question: 'Are you a student?', mode: 'yes', pronounOptions: ['I', 'you', 'he', 'they'], correctPronoun: 'I', auxOptions: ['am', 'are', 'do', 'is'], correctAux: 'am', explain: '问 Are you...，肯定答 Yes, I am.！' },
    { id: 'v4_sw2', tag: 'swap_i_you', question: 'Are you good at drawing?', mode: 'no', pronounOptions: ['I', 'you', 'she', 'we'], correctPronoun: 'I', auxOptions: ["am not", "aren't", "don't", "isn't"], correctAux: "am not", explain: '问 Are you...，否定答 No, I am not.！' },
    { id: 'v4_sw3', tag: 'swap_i_you', question: 'Do you like sandwiches?', mode: 'yes', pronounOptions: ['I', 'you', 'they', 'he'], correctPronoun: 'I', auxOptions: ['do', 'am', 'does', "don't"], correctAux: 'do', explain: 'Do you 问，肯定回答 Yes, I do.！' },
    { id: 'v4_sw4', tag: 'swap_i_you', question: 'Do you feel tired today?', mode: 'no', pronounOptions: ['I', 'you', 'it', 'he'], correctPronoun: 'I', auxOptions: ["don't", "am not", "doesn't", "do"], correctAux: "don't", explain: 'Do you 问，否定回答 No, I don\'t.！' },
    // superhero_be
    { id: 'v4_be1', tag: 'superhero_be', question: 'Is she your grandma?', mode: 'yes', pronounOptions: ['she', 'he', 'it', 'they'], correctPronoun: 'she', auxOptions: ['is', 'does', 'are', "isn't"], correctAux: 'is', explain: 'Is she 问，肯定答 Yes, she is.' },
    { id: 'v4_be2', tag: 'superhero_be', question: 'Is the library behind the park?', mode: 'yes', pronounOptions: ['it', 'library', 'there', 'they'], correctPronoun: 'it', auxOptions: ['is', 'does', 'are', "isn't"], correctAux: 'is', explain: 'the library 是单个建筑换成 it → Yes, it is.' },
    { id: 'v4_be3', tag: 'superhero_be', question: 'Are they sunflowers?', mode: 'yes', pronounOptions: ['they', 'it', 'sunflowers', 'there'], correctPronoun: 'they', auxOptions: ['are', 'do', 'is', "aren't"], correctAux: 'are', explain: 'Are they 问，肯定答 Yes, they are.' },
    { id: 'v4_be4', tag: 'superhero_be', question: 'Is Ben a fast runner?', mode: 'no', pronounOptions: ['he', 'Ben', 'she', 'it'], correctPronoun: 'he', auxOptions: ["isn't", "doesn't", "aren't", "is"], correctAux: "isn't", explain: 'Ben 换成 he，Is 问否定用 isn\'t → No, he isn\'t.' },
    // superhero_there
    { id: 'v4_th1', tag: 'superhero_there', question: 'Is there a museum near your school?', mode: 'no', pronounOptions: ['there', 'it', 'they', 'museum'], correctPronoun: 'there', auxOptions: ["isn't", "aren't", "doesn't", "is"], correctAux: "isn't", explain: 'Is there 问，否定保留 there → No, there isn\'t.' },
    { id: 'v4_th2', tag: 'superhero_there', question: 'Are there six birds in the tree?', mode: 'yes', pronounOptions: ['there', 'they', 'it', 'birds'], correctPronoun: 'there', auxOptions: ['are', 'is', 'do', "aren't"], correctAux: 'are', explain: 'Are there 问，答句保留 there → Yes, there are.' },
    { id: 'v4_th3', tag: 'superhero_there', question: 'Are there any cakes on the table?', mode: 'no', pronounOptions: ['there', 'they', 'it', 'cakes'], correctPronoun: 'there', auxOptions: ["aren't", "isn't", "don't", "are"], correctAux: "aren't", explain: 'Are there 问，否定答 No, there aren\'t.' },
    // superhero_can
    { id: 'v4_can1', tag: 'superhero_can', question: 'Can you ride a bike?', mode: 'no', pronounOptions: ['I', 'you', 'he', 'it'], correctPronoun: 'I', auxOptions: ["can't", "don't", "am not", "can"], correctAux: "can't", explain: 'Can you 问，否定答 No, I can\'t.' },
    { id: 'v4_can2', tag: 'superhero_can', question: 'Can Alice dance well?', mode: 'yes', pronounOptions: ['she', 'Alice', 'he', 'they'], correctPronoun: 'she', auxOptions: ['can', 'does', 'is', "can't"], correctAux: 'can', explain: 'Alice 换成 she，Can 问就用 can 答 → Yes, she can.' },
    { id: 'v4_can3', tag: 'superhero_can', question: 'Can monkeys climb trees?', mode: 'yes', pronounOptions: ['they', 'monkeys', 'it', 'there'], correctPronoun: 'they', auxOptions: ['can', 'do', 'are', "can't"], correctAux: 'can', explain: 'monkeys 是复数换成 they → Yes, they can.' },
    // rescue_do
    { id: 'v4_do1', tag: 'rescue_do', question: 'Do water drops come from the sea?', mode: 'yes', pronounOptions: ['they', 'water drops', 'it', 'there'], correctPronoun: 'they', auxOptions: ['do', 'are', 'does', "don't"], correctAux: 'do', explain: 'water drops 是复数换成 they，Do 问就用 do 答 → Yes, they do.' },
    { id: 'v4_do2', tag: 'rescue_do', question: 'Do the biscuits taste salty?', mode: 'no', pronounOptions: ['they', 'biscuits', 'it', 'there'], correctPronoun: 'they', auxOptions: ["don't", "aren't", "doesn't", "do"], correctAux: "don't", explain: 'the biscuits 是复数换成 they，Do 问否定用 don\'t → No, they don\'t.' },
    { id: 'v4_do3', tag: 'rescue_do', question: 'Do rabbits like carrots?', mode: 'yes', pronounOptions: ['they', 'rabbits', 'it', 'he'], correctPronoun: 'they', auxOptions: ['do', 'are', 'does', "don't"], correctAux: 'do', explain: 'rabbits 换成 they → Yes, they do.' },
    // answer_pronoun & rescue_does
    { id: 'v4_pr1', tag: 'answer_pronoun', question: 'Does Grandpa grow tomatoes?', mode: 'yes', pronounOptions: ['he', 'Grandpa', 'she', 'they'], correctPronoun: 'he', auxOptions: ['does', 'is', 'do', "doesn't"], correctAux: 'does', explain: 'Grandpa 是男长辈换成 he，Does 问就用 does 答 → Yes, he does.' },
    { id: 'v4_pr2', tag: 'answer_pronoun', question: 'Does Sam want to be a pilot?', mode: 'no', pronounOptions: ['he', 'Sam', 'she', 'it'], correctPronoun: 'he', auxOptions: ["doesn't", "isn't", "don't", "does"], correctAux: "doesn't", explain: 'Sam 换成 he，Does 问否定用 doesn\'t → No, he doesn\'t.' },
    { id: 'v4_pr3', tag: 'answer_pronoun', question: 'Does the soup taste good?', mode: 'yes', pronounOptions: ['it', 'soup', 'they', 'there'], correctPronoun: 'it', auxOptions: ['does', 'is', 'do', "doesn't"], correctAux: 'does', explain: 'the soup 是单个食物换成 it，Does 问就用 does 答 → Yes, it does.' },
    { id: 'v4_pr4', tag: 'answer_pronoun', question: 'Does Kitty clean her room?', mode: 'no', pronounOptions: ['she', 'Kitty', 'he', 'it'], correctPronoun: 'she', auxOptions: ["doesn't", "isn't", "don't", "does"], correctAux: "doesn't", explain: 'Kitty 是女生换成 she，否定用 doesn\'t → No, she doesn\'t.' },
    { id: 'v4_pr5', tag: 'answer_pronoun', question: 'Does Danny like pizza?', mode: 'yes', pronounOptions: ['he', 'Danny', 'she', 'they'], correctPronoun: 'he', auxOptions: ['does', 'is', 'do', 'likes'], correctAux: 'does', explain: 'Danny 换成 he，Does 问就用 does 答 → Yes, he does.' },
    { id: 'v4_pr6', tag: 'answer_pronoun', question: 'Does the pizza look tasty?', mode: 'no', pronounOptions: ['it', 'pizza', 'they', 'she'], correctPronoun: 'it', auxOptions: ["doesn't", "isn't", "don't", "does"], correctAux: "doesn't", explain: 'the pizza 换成 it，Does 问否定用 doesn\'t → No, it doesn\'t.' }
  ],

  // ---------------- 第 5 关：终极 Boss · 划线提问 ----------------
  5: [
    // wh_how
    { id: 'v5_how1', tag: 'wh_how', before: 'Tony feels ', underlined: 'excited', after: ' today.', whOptions: ['How', 'What', 'Where', 'When'], correctWh: 'How', restAnswer: ['does', 'Tony', 'feel', 'today'], restTiles: ['does', 'do', 'Tony', 'feel', 'feels', 'today'], explain: 'excited 是感受 → How；does 吸走 feels 的 s → How does Tony feel today?' },
    { id: 'v5_how2', tag: 'wh_how', before: 'The soup tastes ', underlined: 'salty', after: '.', whOptions: ['How', 'What', 'Where', 'Why'], correctWh: 'How', restAnswer: ['does', 'the soup', 'taste'], restTiles: ['does', 'is', 'do', 'the soup', 'taste', 'tastes'], explain: 'salty 是味道 → How；tastes 有 s 请 does 吸走 s → How does the soup taste?' },
    { id: 'v5_how3', tag: 'wh_how', before: 'Alice feels ', underlined: 'tired', after: ' now.', whOptions: ['How', 'Who', 'Where', 'When'], correctWh: 'How', restAnswer: ['does', 'Alice', 'feel', 'now'], restTiles: ['does', 'do', 'Alice', 'feel', 'feels', 'now'], explain: 'tired 是感受 → How；does 吸走 s → How does Alice feel now?' },
    { id: 'v5_how4', tag: 'wh_how', before: 'The apples taste ', underlined: 'sweet', after: '.', whOptions: ['How', 'What', 'Where', 'When'], correctWh: 'How', restAnswer: ['do', 'the apples', 'taste'], restTiles: ['do', 'does', 'are', 'the apples', 'taste'], explain: 'sweet 是味道 → How；apples 复数、taste 没 s，请 do → How do the apples taste?' },
    // wh_where
    { id: 'v5_whr1', tag: 'wh_where', before: 'The museum is ', underlined: 'next to the park', after: '.', whOptions: ['Where', 'What', 'How', 'When'], correctWh: 'Where', restAnswer: ['is', 'the museum'], restTiles: ['is', 'does', 'the museum'], explain: 'next to the park 是地点 → Where；超人 is 提前 → Where is the museum?' },
    { id: 'v5_whr2', tag: 'wh_where', before: 'My grandma is ', underlined: 'in the garden', after: '.', whOptions: ['Where', 'Who', 'What', 'How'], correctWh: 'Where', restAnswer: ['is', 'your', 'grandma'], restTiles: ['is', 'does', 'your', 'my', 'grandma'], explain: 'in the garden 是地点 → Where；my 变 your → Where is your grandma?' },
    { id: 'v5_whr3', tag: 'wh_where', before: 'Water comes from ', underlined: 'the clouds', after: '.', whOptions: ['Where', 'What', 'When', 'Why'], correctWh: 'Where', restAnswer: ['does', 'water', 'come from'], restTiles: ['does', 'do', 'water', 'come from', 'comes from'], explain: 'the clouds 是来源地点 → Where；comes 有 s 请 does 吸走 s → Where does water come from?' },
    { id: 'v5_whr4', tag: 'wh_where', before: 'The toy shop is ', underlined: 'on your left', after: '.', whOptions: ['Where', 'How', 'What', 'When'], correctWh: 'Where', restAnswer: ['is', 'the toy shop'], restTiles: ['is', 'does', 'the toy shop'], explain: '问位置 → Where；超人 is 提前 → Where is the toy shop?' },
    // wh_what
    { id: 'v5_wht1', tag: 'wh_what', before: "Tom's dream job is ", underlined: 'a doctor', after: '.', whOptions: ['What', 'Where', 'How', 'When'], correctWh: 'What', restAnswer: ['is', "Tom's dream job"], restTiles: ['is', 'does', "Tom's dream job"], explain: '问梦想职业是什么 → What；is 提前 → What is Tom\'s dream job?' },
    { id: 'v5_wht2', tag: 'wh_what', before: 'Peter is good at ', underlined: 'making paper planes', after: '.', whOptions: ['What', 'How', 'Where', 'Why'], correctWh: 'What', restAnswer: ['is', 'Peter', 'good at'], restTiles: ['is', 'does', 'Peter', 'good at'], explain: '问擅长什么 → What；is 提前 → What is Peter good at?' },
    { id: 'v5_wht3', tag: 'wh_what', before: 'My mother is ', underlined: 'a teacher', after: '.', whOptions: ['What', 'Where', 'When', 'How'], correctWh: 'What', restAnswer: ['is', 'your', 'mother'], restTiles: ['is', 'does', 'your', 'my', 'mother'], explain: '问职业用 What；my 变 your → What is your mother?' },
    { id: 'v5_wht4', tag: 'wh_what', before: 'Kitty is good at ', underlined: 'dancing', after: '.', whOptions: ['What', 'Where', 'How', 'When'], correctWh: 'What', restAnswer: ['is', 'Kitty', 'good at'], restTiles: ['is', 'does', 'Kitty', 'good at'], explain: '问擅长什么 → What；is 提前 → What is Kitty good at?' },
    // wh_when
    { id: 'v5_whn1', tag: 'wh_when', before: 'We go on a picnic ', underlined: 'in May', after: '.', whOptions: ['When', 'Where', 'What', 'How'], correctWh: 'When', restAnswer: ['do', 'you', 'go on a picnic'], restTiles: ['do', 'does', 'you', 'we', 'go on a picnic'], explain: 'in May 是时间 → When；We 变 you → When do you go on a picnic?' },
    { id: 'v5_whn2', tag: 'wh_when', before: 'They read books ', underlined: 'after lunch', after: '.', whOptions: ['When', 'Where', 'What', 'Why'], correctWh: 'When', restAnswer: ['do', 'they', 'read books'], restTiles: ['do', 'does', 'they', 'read books'], explain: 'after lunch 是时间 → When；请小救兵 do → When do they read books?' },
    { id: 'v5_whn3', tag: 'wh_when', before: 'People get together ', underlined: 'at Chinese New Year', after: '.', whOptions: ['When', 'Where', 'How', 'What'], correctWh: 'When', restAnswer: ['do', 'people', 'get together'], restTiles: ['do', 'does', 'people', 'get together'], explain: '在春节是时间 → When；请小救兵 do → When do people get together?' },
    // wh_why
    { id: 'v5_why1', tag: 'wh_why', before: 'We go to the library ', underlined: 'to read books', after: '.', whOptions: ['Why', 'Where', 'When', 'What'], correctWh: 'Why', restAnswer: ['do', 'you', 'go to the library'], restTiles: ['do', 'does', 'you', 'we', 'go to the library'], explain: 'to read books 是目的原因 → Why；we 变 you → Why do you go to the library?' },
    { id: 'v5_why2', tag: 'wh_why', before: 'They go to the park ', underlined: 'to ride bikes', after: '.', whOptions: ['Why', 'Where', 'How', 'When'], correctWh: 'Why', restAnswer: ['do', 'they', 'go to the park'], restTiles: ['do', 'does', 'they', 'go to the park'], explain: 'to ride bikes 是目的原因 → Why；请小救兵 do → Why do they go to the park?' },
    { id: 'v5_why3', tag: 'wh_why', before: 'Ben runs fast ', underlined: 'to catch the bus', after: '.', whOptions: ['Why', 'How', 'Where', 'What'], correctWh: 'Why', restAnswer: ['does', 'Ben', 'run fast'], restTiles: ['does', 'do', 'Ben', 'run fast', 'runs fast'], explain: 'to catch the bus 是原因 → Why；runs 有 s 请 does 吸走 s → Why does Ben run fast?' },
    // wh_how_many
    { id: 'v5_hm1', tag: 'wh_how_many', before: 'There are ', underlined: 'five', after: ' vegetables on the pizza.', whOptions: ['How many vegetables', 'How many', 'What', 'How'], correctWh: 'How many vegetables', restAnswer: ['are', 'there', 'on the pizza'], restTiles: ['are', 'is', 'there', 'on the pizza'], explain: 'How many 后面紧跟复数名词 vegetables → How many vegetables are there on the pizza?' },
    { id: 'v5_hm2', tag: 'wh_how_many', before: 'There are ', underlined: 'three', after: ' apples in the basket.', whOptions: ['How many apples', 'How many', 'What', 'Where'], correctWh: 'How many apples', restAnswer: ['are', 'there', 'in the basket'], restTiles: ['are', 'is', 'there', 'in the basket'], explain: 'How many 紧跟复数名词 apples → How many apples are there in the basket?' },
    { id: 'v5_hm3', tag: 'wh_how_many', before: 'There are ', underlined: 'two', after: ' cakes on the table.', whOptions: ['How many cakes', 'How many', 'How', 'What'], correctWh: 'How many cakes', restAnswer: ['are', 'there', 'on the table'], restTiles: ['are', 'is', 'there', 'on the table'], explain: 'How many 紧跟复数名词 cakes → How many cakes are there on the table?' }
  ]
};

// =========================================================================
// 错题特训专属增强题库：A/B/C 单项选择题 (qType: 'mc') + 手打键盘填空题 (qType: 'fill')
// 正常 5 关闯关保持原样，进入「错题同类特训」或「专属错题特训营」时自动优先混合出题！
// =========================================================================
window.MISTAKE_DRILL_BANK = [
  // ---------- 1. rescue_does (大救兵 does/doesn't 吸 s 怪 — 最高频易错点！) ----------
  {
    id: 'md_mc_ds1', qType: 'mc', tag: 'rescue_does',
    prompt: '选出正确的【否定句】：',
    sentence: 'Tony ______ tired today.',
    options: ["A. doesn't feel", "B. doesn't feels", "C. isn't feel"],
    correctIndex: 0,
    speak: "Tony doesn't feel tired today.",
    explain: '没有超人，feels 有 s 请 doesn\'t，并把 s 吸走变原形 feel！'
  },
  {
    id: 'md_mc_ds2', qType: 'mc', tag: 'rescue_does',
    prompt: '选出正确的【一般疑问句】：',
    sentence: '______ Lucy ______ rabbits?',
    options: ['A. Does; likes', 'B. Do; like', 'C. Does; like'],
    correctIndex: 2,
    speak: 'Does Lucy like rabbits?',
    explain: 'Lucy 是单数第三人称，用 Does 开头，后面动词必须打回原形 like！'
  },
  {
    id: 'md_mc_ds3', qType: 'mc', tag: 'rescue_does',
    prompt: '选出最恰当的答案：',
    sentence: 'The soup ______ salty. I like it.',
    options: ["A. isn't taste", "B. doesn't taste", "C. don't taste"],
    correctIndex: 1,
    speak: "The soup doesn't taste salty.",
    explain: 'taste 不是 4 大超人，the soup 是不可数单数，否定用 doesn\'t taste！'
  },
  {
    id: 'md_mc_ds4', qType: 'mc', tag: 'rescue_does',
    prompt: '选出正确的【一般疑问句】：',
    sentence: '______ Grandpa ______ tomatoes in the garden?',
    options: ['A. Does; grow', 'B. Does; grows', 'C. Is; grow'],
    correctIndex: 0,
    speak: 'Does Grandpa grow tomatoes in the garden?',
    explain: 'Does 是吸 s 怪，后面动词 grows 要脱掉 s 变成原形 grow！'
  },
  {
    id: 'md_fl_ds1', qType: 'fill', tag: 'rescue_does',
    instruction: '把原句改成【否定句】（键盘填入缺少的词）：',
    orig: 'Sam wants to be a pilot.',
    segments: ['Sam ', { answers: ["doesn't", "does not"], hint: "doesn't" }, ' ', { answers: ['want'], hint: 'want' }, ' to be a pilot.'],
    speak: "Sam doesn't want to be a pilot.",
    explain: '没有超人，wants 有 s，填 doesn\'t 并把 wants 吸走 s 变原形 want！'
  },
  {
    id: 'md_fl_ds2', qType: 'fill', tag: 'rescue_does',
    instruction: '把原句改成【一般疑问句】（填入缺少的词）：',
    orig: 'Alice feels excited today.',
    segments: [{ answers: ['Does'], hint: 'Does' }, ' Alice ', { answers: ['feel'], hint: 'feel' }, ' excited today?'],
    speak: 'Does Alice feel excited today?',
    explain: 'feels 有 s，句首填 Does，后面吸走 s 填原形 feel！'
  },
  {
    id: 'md_fl_ds3', qType: 'fill', tag: 'rescue_does',
    instruction: '把原句改成【否定句】（填入缺少的词）：',
    orig: 'The pizza tastes good.',
    segments: ['The pizza ', { answers: ["doesn't", "does not"], hint: "doesn't" }, ' ', { answers: ['taste'], hint: 'taste' }, ' good.'],
    speak: "The pizza doesn't taste good.",
    explain: 'tastes 不是超人且有 s，填 doesn\'t taste！'
  },
  {
    id: 'md_fl_ds4', qType: 'fill', tag: 'rescue_does',
    instruction: '把原句改成【一般疑问句】（填入缺少的词）：',
    orig: 'Ben waters the plants every day.',
    segments: [{ answers: ['Does'], hint: 'Does' }, ' Ben ', { answers: ['water'], hint: 'water' }, ' the plants every day?'],
    speak: 'Does Ben water the plants every day?',
    explain: 'waters 有 s，句首请 Does，吸走 s 填原形 water！'
  },

  // ---------- 2. command_comma (人名 + 逗号命令句 don't — 经典陷阱！) ----------
  {
    id: 'md_mc_cmd1', qType: 'mc', tag: 'command_comma',
    prompt: '选出正确的【否定命令句】：',
    sentence: 'Jane, ______ along Happy Road.',
    options: ["A. doesn't walk", "B. don't walk", "C. not walk"],
    correctIndex: 1,
    speak: "Jane, don't walk along Happy Road.",
    explain: '人名 Jane 后面带逗号是在当面下命令！否定永远用 don\'t + 动词原形！'
  },
  {
    id: 'md_mc_cmd2', qType: 'mc', tag: 'command_comma',
    prompt: '选出正确的【否定命令句】：',
    sentence: 'Sam, ______ football in the street.',
    options: ["A. don't play", "B. doesn't play", "C. isn't play"],
    correctIndex: 0,
    speak: "Sam, don't play football in the street.",
    explain: '看到“人名 + 逗号”别被单数骗了，这是命令别人别做某事，永远用 don\'t！'
  },
  {
    id: 'md_mc_cmd3', qType: 'mc', tag: 'command_comma',
    prompt: '选出正确的【否定命令句】：',
    sentence: 'Ben, ______ in the library.',
    options: ["A. doesn't run", "B. can't runs", "C. don't run"],
    correctIndex: 2,
    speak: "Ben, don't run in the library.",
    explain: '人名 Ben + 逗号 = 命令句，否定直接用 don\'t run！'
  },
  {
    id: 'md_fl_cmd1', qType: 'fill', tag: 'command_comma',
    instruction: '把下面命令句改成【否定句】：',
    orig: 'Alice, open the window.',
    segments: ['Alice, ', { answers: ["don't", "do not"], hint: "don't" }, ' open the window.'],
    speak: "Alice, don't open the window.",
    explain: '人名 + 逗号是命令句，否定永远填 don\'t！'
  },
  {
    id: 'md_fl_cmd2', qType: 'fill', tag: 'command_comma',
    instruction: '把下面命令句改成【否定句】：',
    orig: 'Danny, draw on the desk.',
    segments: ['Danny, ', { answers: ["don't", "do not"], hint: "don't" }, ' draw on the desk.'],
    speak: "Danny, don't draw on the desk.",
    explain: '喊 Danny 别在桌上画画，命令句否定只填 don\'t！'
  },
  {
    id: 'md_fl_cmd3', qType: 'fill', tag: 'command_comma',
    instruction: '把下面命令句改成【否定句】：',
    orig: 'Kitty, touch the hot soup.',
    segments: ['Kitty, ', { answers: ["don't", "do not"], hint: "don't" }, ' touch the hot soup.'],
    speak: "Kitty, don't touch the hot soup.",
    explain: 'Kitty + 逗号是当面提醒，否定填 don\'t！'
  },

  // ---------- 3. rescue_do (小救兵 do / don't) ----------
  {
    id: 'md_mc_do1', qType: 'mc', tag: 'rescue_do',
    prompt: '选出最恰当的答案：',
    sentence: '______ water drops ______ from the sea?',
    options: ['A. Does; come', 'B. Do; comes', 'C. Do; come'],
    correctIndex: 2,
    speak: 'Do water drops come from the sea?',
    explain: 'water drops 是复数，动词 come 没 s，用 Do + 原形 come！'
  },
  {
    id: 'md_mc_do2', qType: 'mc', tag: 'rescue_do',
    prompt: '选出正确的【否定句】：',
    sentence: 'The biscuits ______ salty.',
    options: ["A. aren't taste", "B. don't taste", "C. doesn't taste"],
    correctIndex: 1,
    speak: "The biscuits don't taste salty.",
    explain: 'biscuits 是复数，taste 没尾巴 s，否定请小救兵 don\'t！'
  },
  {
    id: 'md_fl_do1', qType: 'fill', tag: 'rescue_do',
    instruction: '把原句改成【否定句】：',
    orig: 'Water drops come from the sea.',
    segments: ['Water drops ', { answers: ["don't", "do not"], hint: "don't" }, ' come from the sea.'],
    speak: "Water drops don't come from the sea.",
    explain: '没有超人，come 没尾巴 s，填 don\'t！'
  },
  {
    id: 'md_fl_do2', qType: 'fill', tag: 'rescue_do',
    instruction: '把原句改成【一般疑问句】：',
    orig: 'Plants need water.',
    segments: [{ answers: ['Do'], hint: 'Do' }, ' plants ', { answers: ['need'], hint: 'need' }, ' water?'],
    speak: 'Do plants need water?',
    explain: '没有超人，need 没尾巴 s，句首请 Do，动词保持原形 need！'
  },

  // ---------- 4. superhero_be (超人 am / is / are) ----------
  {
    id: 'md_mc_be1', qType: 'mc', tag: 'superhero_be',
    prompt: '选出正确的【否定句】：',
    sentence: 'My grandma ______ in the garden.',
    options: ["A. doesn't", "B. isn't", "C. aren't"],
    correctIndex: 1,
    speak: "My grandma isn't in the garden.",
    explain: '有超人 is，变否定直接在超人后面加 not → isn\'t！'
  },
  {
    id: 'md_mc_be2', qType: 'mc', tag: 'superhero_be',
    prompt: '选出正确的【一般疑问句】：',
    sentence: '______ they sunflowers?',
    options: ['A. Do', 'B. Is', 'C. Are'],
    correctIndex: 2,
    speak: 'Are they sunflowers?',
    explain: '原句 They are sunflowers. 里有超人 are，直接把 Are 拎到最前面！'
  },
  {
    id: 'md_fl_be1', qType: 'fill', tag: 'superhero_be',
    instruction: '把原句改成【否定句】：',
    orig: 'They are vegetables.',
    segments: ['They ', { answers: ["aren't", "are not"], hint: "aren't" }, ' vegetables.'],
    speak: "They aren't vegetables.",
    explain: '超人 are 后面直接加 not → aren\'t（或 are not）！'
  },
  {
    id: 'md_fl_be2', qType: 'fill', tag: 'superhero_be',
    instruction: '把原句改成【一般疑问句】：',
    orig: 'He is an engineer.',
    segments: [{ answers: ['Is'], hint: 'Is' }, ' he an engineer?'],
    speak: 'Is he an engineer?',
    explain: '把超人 is 拎到最前面大写 → Is！'
  },

  // ---------- 5. superhero_there (There is / are) ----------
  {
    id: 'md_mc_th1', qType: 'mc', tag: 'superhero_there',
    prompt: '选出最恰当的答案（注意 There be 就近原则）：',
    sentence: 'There ______ a hot dog and two cakes on the table.',
    options: ['A. is', 'B. are', 'C. am'],
    correctIndex: 0,
    speak: 'There is a hot dog and two cakes on the table.',
    explain: 'There be 句型看离它最近的那个词！a hot dog 是单数，所以用 is！'
  },
  {
    id: 'md_mc_th2', qType: 'mc', tag: 'superhero_there',
    prompt: '选出最恰当的答案：',
    sentence: '______ there a library near your school?',
    options: ['A. Do', 'B. Are', 'C. Is'],
    correctIndex: 2,
    speak: 'Is there a library near your school?',
    explain: 'a library 是单数，把超人 Is 拎到 there 前面！'
  },
  {
    id: 'md_fl_th1', qType: 'fill', tag: 'superhero_there',
    instruction: '把原句改成【否定句】：',
    orig: 'There is a cake on the table.',
    segments: ['There ', { answers: ["isn't", "is not"], hint: "isn't" }, ' a cake on the table.'],
    speak: "There isn't a cake on the table.",
    explain: 'There is 变否定直接填 isn\'t（或 is not）！'
  },
  {
    id: 'md_fl_th2', qType: 'fill', tag: 'superhero_there',
    instruction: '把原句改成【一般疑问句】：',
    orig: 'There are six birds in the tree.',
    segments: [{ answers: ['Are'], hint: 'Are' }, ' ', { answers: ['there'], hint: 'there' }, ' six birds in the tree?'],
    speak: 'Are there six birds in the tree?',
    explain: '把超人 Are 拎到 there 前面 → Are there！'
  },

  // ---------- 6. superhero_can (超人 can) ----------
  {
    id: 'md_mc_can1', qType: 'mc', tag: 'superhero_can',
    prompt: '选出正确的【否定句】：',
    sentence: 'Kitty ______ ride a bike.',
    options: ["A. doesn't can", "B. can't", "C. isn't can"],
    correctIndex: 1,
    speak: "Kitty can't ride a bike.",
    explain: 'can 本身就是超人，自己变 can\'t，绝对不能再请 doesn\'t 或 isn\'t！'
  },
  {
    id: 'md_mc_can2', qType: 'mc', tag: 'superhero_can',
    prompt: '选出正确的【一般疑问句】：',
    sentence: '______ Ben swim fast?',
    options: ['A. Does', 'B. Is', 'C. Can'],
    correctIndex: 2,
    speak: 'Can Ben swim fast?',
    explain: '原句 Ben can swim fast. 有超人 can，直接把 Can 拎到句首！'
  },
  {
    id: 'md_fl_can1', qType: 'fill', tag: 'superhero_can',
    instruction: '把原句改成【否定句】：',
    orig: 'I can use a computer.',
    segments: ['I ', { answers: ["can't", "cannot", "can not"], hint: "can't" }, ' use a computer.'],
    speak: "I can't use a computer.",
    explain: '有超人 can，变否定直接填 can\'t！'
  },
  {
    id: 'md_fl_can2', qType: 'fill', tag: 'superhero_can',
    instruction: '把原句改成【一般疑问句】：',
    orig: 'I can speak English well.',
    segments: [{ answers: ['Can'], hint: 'Can' }, ' ', { answers: ['you'], hint: 'you' }, ' speak English well?'],
    speak: 'Can you speak English well?',
    explain: '超人 Can 放最前，同时记住“一变二”：I 变成 you！'
  },

  // ---------- 7. swap_i_you (一变二 I/my -> you/your, I am -> Are you) ----------
  {
    id: 'md_mc_sw1', qType: 'mc', tag: 'swap_i_you',
    prompt: '把 I am excited. 改成【一般疑问句】，选哪一个？',
    sentence: '______ excited?',
    options: ['A. Am I', 'B. Are you', 'C. Is you'],
    correctIndex: 1,
    speak: 'Are you excited?',
    explain: '牢记“一变二”：I am 变一般疑问句要变成 Are you！'
  },
  {
    id: 'md_mc_sw2', qType: 'mc', tag: 'swap_i_you',
    prompt: '把 She is my grandma. 改成【一般疑问句】：',
    sentence: 'Is she ______ grandma?',
    options: ['A. my', 'B. you', 'C. your'],
    correctIndex: 2,
    speak: 'Is she your grandma?',
    explain: '变疑问句时“我的 my”要变成“你的 your”！'
  },
  {
    id: 'md_fl_sw1', qType: 'fill', tag: 'swap_i_you',
    instruction: '把原句改成【一般疑问句】（注意一变二）：',
    orig: 'I am a student.',
    segments: [{ answers: ['Are'], hint: 'Are' }, ' ', { answers: ['you'], hint: 'you' }, ' a student?'],
    speak: 'Are you a student?',
    explain: 'I am 变疑问句永远是 Are you！'
  },
  {
    id: 'md_fl_sw2', qType: 'fill', tag: 'swap_i_you',
    instruction: '给下面的问句写出【肯定回答】：',
    orig: 'Are you excited?',
    segments: ['Yes, ', { answers: ['I'], hint: 'I' }, ' ', { answers: ['am'], hint: 'am' }, '.'],
    speak: 'Yes, I am.',
    explain: '别人问 Are you...，自己回答用 Yes, I am.！'
  },

  // ---------- 8. answer_pronoun (答句人名换小代词 + 照镜子) ----------
  {
    id: 'md_mc_pr1', qType: 'mc', tag: 'answer_pronoun',
    prompt: '选出最恰当的【肯定回答】：',
    sentence: '—Does Tony feel happy today?  —______',
    options: ['A. Yes, Tony does.', 'B. Yes, he is.', 'C. Yes, he does.'],
    correctIndex: 2,
    speak: 'Yes, he does.',
    explain: '答句不能喊大名 Tony 要换 he，而且 Does 开头问就用 does 答！'
  },
  {
    id: 'md_mc_pr2', qType: 'mc', tag: 'answer_pronoun',
    prompt: '选出最恰当的【否定回答】：',
    sentence: '—Does Lucy like rabbits?  —______',
    options: ["A. No, she doesn't.", "B. No, Lucy doesn't.", "C. No, she isn't."],
    correctIndex: 0,
    speak: "No, she doesn't.",
    explain: 'Lucy 是女生换成 she，Does 问否定用 doesn\'t 收尾！'
  },
  {
    id: 'md_fl_pr1', qType: 'fill', tag: 'answer_pronoun',
    instruction: '写出【肯定回答】（记得把人名换成小代词）：',
    orig: 'Does Grandpa grow tomatoes?',
    segments: ['Yes, ', { answers: ['he'], hint: 'he' }, ' ', { answers: ['does'], hint: 'does' }, '.'],
    speak: 'Yes, he does.',
    explain: 'Grandpa 换成 he，Does 问就用 does 答！'
  },
  {
    id: 'md_fl_pr2', qType: 'fill', tag: 'answer_pronoun',
    instruction: '写出【否定回答】（记得把物品换成小代词）：',
    orig: 'Does the soup taste salty?',
    segments: ['No, ', { answers: ['it'], hint: 'it' }, ' ', { answers: ["doesn't", "does not"], hint: "doesn't" }, '.'],
    speak: "No, it doesn't.",
    explain: 'the soup 是单个食物换成 it，否定用 doesn\'t！'
  },

  // ---------- 9. wh_how (How 问感受/味道) ----------
  {
    id: 'md_mc_how1', qType: 'mc', tag: 'wh_how',
    prompt: '对划线部分提问（Lily feels [sad] today.）：',
    sentence: '______ does Lily feel today?',
    options: ['A. What', 'B. How', 'C. Where'],
    correctIndex: 1,
    speak: 'How does Lily feel today?',
    explain: '问心情感受（sad / happy / excited）用 How！'
  },
  {
    id: 'md_fl_how1', qType: 'fill', tag: 'wh_how',
    instruction: '对划线部分提问：The soup tastes [salty].',
    segments: [{ answers: ['How'], hint: 'How' }, ' ', { answers: ['does'], hint: 'does' }, ' the soup ', { answers: ['taste'], hint: 'taste' }, '?'],
    speak: 'How does the soup taste?',
    explain: '问味道怎么样用 How；tastes 有 s 请 does 并吸走 s 变原形 taste！'
  },

  // ---------- 10. wh_where (Where 问地点) ----------
  {
    id: 'md_mc_whr1', qType: 'mc', tag: 'wh_where',
    prompt: '对划线部分提问（Water drops come from [the sea].）：',
    sentence: '______ do water drops come from?',
    options: ['A. Where', 'B. When', 'C. What'],
    correctIndex: 0,
    speak: 'Where do water drops come from?',
    explain: 'the sea 是地点，问“从哪里来”用 Where！'
  },
  {
    id: 'md_fl_whr1', qType: 'fill', tag: 'wh_where',
    instruction: '对划线部分提问：The library is [behind the park].',
    segments: [{ answers: ['Where'], hint: 'Where' }, ' ', { answers: ['is'], hint: 'is' }, ' the library?'],
    speak: 'Where is the library?',
    explain: '问地点填 Where，超人 is 提前！'
  },

  // ---------- 11. wh_what (What 问职业/事物/擅长) ----------
  {
    id: 'md_mc_wht1', qType: 'mc', tag: 'wh_what',
    prompt: '对划线部分提问（Amy is good at [singing].）：',
    sentence: '______ is Amy good at?',
    options: ['A. How', 'B. Where', 'C. What'],
    correctIndex: 2,
    speak: 'What is Amy good at?',
    explain: '问擅长“什么”用 What！'
  },
  {
    id: 'md_fl_wht1', qType: 'fill', tag: 'wh_what',
    instruction: '对划线部分提问：My father is [a driver].',
    segments: [{ answers: ['What'], hint: 'What' }, ' ', { answers: ['is'], hint: 'is' }, ' ', { answers: ['your'], hint: 'your' }, ' father?'],
    speak: 'What is your father?',
    explain: '问职业填 What，超人 is 提前，my 变 your！'
  },

  // ---------- 12. wh_when (When 问时间) ----------
  {
    id: 'md_mc_whn1', qType: 'mc', tag: 'wh_when',
    prompt: '根据答句选出正确的疑问词：',
    sentence: '—______ do you have a picnic?  —In April.',
    options: ['A. Where', 'B. When', 'C. What'],
    correctIndex: 1,
    speak: 'When do you have a picnic?',
    explain: 'In April（在四月）是时间，问时间用 When！'
  },
  {
    id: 'md_fl_whn1', qType: 'fill', tag: 'wh_when',
    instruction: '对划线部分提问：We go on a picnic [in May].',
    segments: [{ answers: ['When'], hint: 'When' }, ' ', { answers: ['do'], hint: 'do' }, ' ', { answers: ['you'], hint: 'you' }, ' go on a picnic?'],
    speak: 'When do you go on a picnic?',
    explain: '问时间填 When，请小救兵 do，We 变 you！'
  },

  // ---------- 13. wh_why (Why 问原因目的) ----------
  {
    id: 'md_mc_why1', qType: 'mc', tag: 'wh_why',
    prompt: '对划线部分提问（Chinese people get together [to celebrate the Spring Festival].）：',
    sentence: '______ do Chinese people get together?',
    options: ['A. Why', 'B. When', 'C. How'],
    correctIndex: 0,
    speak: 'Why do Chinese people get together?',
    explain: 'to celebrate... 表示原因/目的，问“为什么”用 Why！'
  },
  {
    id: 'md_fl_why1', qType: 'fill', tag: 'wh_why',
    instruction: '对划线部分提问：They go to the park [to ride bikes].',
    segments: [{ answers: ['Why'], hint: 'Why' }, ' ', { answers: ['do'], hint: 'do' }, ' they go to the park?'],
    speak: 'Why do they go to the park?',
    explain: '问目的原因填 Why，没超人且 go 没 s 填 do！'
  },

  // ---------- 14. wh_how_many (How many + 复数问数量) ----------
  {
    id: 'md_mc_hm1', qType: 'mc', tag: 'wh_how_many',
    prompt: '对划线部分提问（There are [six] birds in the tree.）：',
    sentence: '______ are there in the tree?',
    options: ['A. How many bird', 'B. How many birds', 'C. How much birds'],
    correctIndex: 1,
    speak: 'How many birds are there in the tree?',
    explain: 'How many 后面必须立刻跟上复数名词（birds）！'
  },
  {
    id: 'md_fl_hm1', qType: 'fill', tag: 'wh_how_many',
    instruction: '对划线部分提问：There are [five] apples on the table.',
    segments: [{ answers: ['How many'], hint: 'How many' }, ' ', { answers: ['apples'], hint: 'apples' }, ' ', { answers: ['are'], hint: 'are' }, ' there on the table?'],
    speak: 'How many apples are there on the table?',
    explain: '问数量填 How many + 复数 apples，再把超人 are 提前到 there 前面！'
  }
];

// =========================================================================
// 智能出题引擎：按错题考点抽全新同类题（优先混合 A/B/C 选择题 + 手打填空题！）
// =========================================================================
window.QuestionEngine = (function () {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function withWorldId(worldId, q) {
    return Object.assign({ _worldId: worldId }, q);
  }

  function getAllForWorld(worldId) {
    const w = window.WORLDS.find(x => x.id === worldId);
    const originals = (w ? w.questions : []).map(q => withWorldId(worldId, q));
    const variants = (window.VARIANT_BANK[worldId] || []).map(q => withWorldId(worldId, q));
    return { originals, variants, all: variants.concat(originals) };
  }

  // 1) 正常关卡「换一批新题再练」（10 题）：保持该关原玩法，只出互动变式题（不混入选择题/手打填空）
  function buildFreshWorldSet(worldId, recentIds, weaknessMap, count) {
    const n = count || 10;
    const recentSet = new Set(recentIds || []);
    const { originals, variants } = getAllForWorld(worldId);

    const freshVariants = shuffle(variants.filter(q => !recentSet.has(q.id)));
    const otherVariants = shuffle(variants.filter(q => recentSet.has(q.id)));
    const freshOriginals = shuffle(originals.filter(q => !recentSet.has(q.id)));
    const otherOriginals = shuffle(originals.filter(q => recentSet.has(q.id)));

    const pool = freshVariants.concat(freshOriginals, otherVariants, otherOriginals);
    const weakTags = Object.keys(weaknessMap || {}).filter(t => (weaknessMap[t] || 0) > 0);
    const chosen = [];
    const chosenIds = new Set();

    if (weakTags.length > 0) {
      const weakCandidates = pool.filter(q => weakTags.includes(q.tag));
      for (const q of weakCandidates) {
        if (chosen.length >= Math.min(4, n)) break;
        if (!chosenIds.has(q.id)) {
          chosen.push(q);
          chosenIds.add(q.id);
        }
      }
    }

    for (const q of pool) {
      if (chosen.length >= n) break;
      if (!chosenIds.has(q.id)) {
        chosen.push(q);
        chosenIds.add(q.id);
      }
    }

    return shuffle(chosen);
  }

  // 辅助：在错题特训中按「选择题 -> 手打填空 -> 互动变式」交替抽取，保证题型丰富不单调！
  function interleaveMistakePools(mcList, fillList, interactiveList, n) {
    const chosen = [];
    const seen = new Set();
    const takeFrom = (list) => {
      while (list.length > 0) {
        const q = list.shift();
        if (!seen.has(q.id)) {
          chosen.push(q);
          seen.add(q.id);
          return true;
        }
      }
      return false;
    };

    // 目标节奏：先出选择题、再出手打填空、再出选择题、再出手打填空、再出互动变式...
    const pattern = [mcList, fillList, mcList, fillList, interactiveList, fillList, mcList, interactiveList];
    let guard = 0;
    while (chosen.length < n && guard < 40) {
      let progress = false;
      for (const bucket of pattern) {
        if (chosen.length >= n) break;
        if (takeFrom(bucket)) progress = true;
      }
      if (!progress) break;
      guard++;
    }
    return chosen;
  }

  // 2) 本关错题同类特训（6 题）：针对刚才答错的 tags，混合【A/B/C 选择题 + 手打填空题 + 同类变式】！
  function buildMistakeDrill(worldId, missedTags, excludeIds, count) {
    const n = count || 6;
    const excludeSet = new Set(excludeIds || []);
    const tagSet = new Set(missedTags || []);
    const drillBank = window.MISTAKE_DRILL_BANK || [];

    const freshMc = shuffle(drillBank.filter(q => q.qType === 'mc' && tagSet.has(q.tag) && !excludeSet.has(q.id)));
    const otherMc = shuffle(drillBank.filter(q => q.qType === 'mc' && tagSet.has(q.tag) && excludeSet.has(q.id)));

    const freshFill = shuffle(drillBank.filter(q => q.qType === 'fill' && tagSet.has(q.tag) && !excludeSet.has(q.id)));
    const otherFill = shuffle(drillBank.filter(q => q.qType === 'fill' && tagSet.has(q.tag) && excludeSet.has(q.id)));

    const { variants, originals } = getAllForWorld(worldId);
    const sameWorldVar = shuffle(variants.filter(q => tagSet.has(q.tag) && !excludeSet.has(q.id)));
    const crossVar = [];
    window.WORLDS.forEach(w => {
      if (w.id === worldId) return;
      (window.VARIANT_BANK[w.id] || []).forEach(q => {
        if (tagSet.has(q.tag) && !excludeSet.has(q.id)) crossVar.push(withWorldId(w.id, q));
      });
    });
    const backupVar = shuffle(variants.filter(q => tagSet.has(q.tag) && excludeSet.has(q.id)))
      .concat(shuffle(originals.filter(q => tagSet.has(q.tag))));

    return interleaveMistakePools(
      freshMc.concat(otherMc),
      freshFill.concat(otherFill),
      sameWorldVar.concat(shuffle(crossVar), backupVar),
      n
    );
  }

  // 3) 首页「🔥 专属错题特训营」（8 题）：针对历史薄弱点，优先混合【选择题 + 手打填空 + 互动变式】！
  function buildGlobalWeaknessDrill(weaknessMap, recentIds, count) {
    const n = count || 8;
    const recentSet = new Set(recentIds || []);
    const sortedTags = Object.entries(weaknessMap || {})
      .filter(([, score]) => score > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag);

    if (sortedTags.length === 0) return [];
    const tagRank = {};
    sortedTags.forEach((t, i) => { tagRank[t] = i; });
    const tagSet = new Set(sortedTags);

    const sortByWeaknessAndFresh = (list) => {
      const fresh = shuffle(list.filter(q => !recentSet.has(q.id)));
      const old = shuffle(list.filter(q => recentSet.has(q.id)));
      fresh.sort((a, b) => (tagRank[a.tag] ?? 99) - (tagRank[b.tag] ?? 99));
      old.sort((a, b) => (tagRank[a.tag] ?? 99) - (tagRank[b.tag] ?? 99));
      return fresh.concat(old);
    };

    const drillBank = window.MISTAKE_DRILL_BANK || [];
    const mcPool = sortByWeaknessAndFresh(drillBank.filter(q => q.qType === 'mc' && tagSet.has(q.tag)));
    const fillPool = sortByWeaknessAndFresh(drillBank.filter(q => q.qType === 'fill' && tagSet.has(q.tag)));

    const interAll = [];
    window.WORLDS.forEach(w => {
      const { variants, originals } = getAllForWorld(w.id);
      variants.concat(originals).forEach(q => {
        if (tagSet.has(q.tag)) interAll.push(q);
      });
    });
    const interPool = sortByWeaknessAndFresh(interAll);

    return interleaveMistakePools(mcPool, fillPool, interPool, n);
  }

  return {
    buildFreshWorldSet,
    buildMistakeDrill,
    buildGlobalWeaknessDrill
  };
})();
