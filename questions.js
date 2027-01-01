// 上海三年级英语《句子超人大冒险》题库
// 以后增加新关卡、新年级或错题强化题，直接在此文件追加即可！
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
      {
        sentence: 'He is an engineer.',
        answer: 'superhero',
        highlight: 'is',
        explain: '找到超人 is！超人自己干活，不用请救兵。'
      },
      {
        sentence: 'Tony feels tired today.',
        answer: 'does',
        highlight: 'feels',
        explain: '没有超人！动作 feels 尾巴带着 s，请大救兵 does（吸 s 怪）！'
      },
      {
        sentence: 'I can ride a bike.',
        answer: 'superhero',
        highlight: 'can',
        explain: '找到超人 can！can 是 4 大超人之一，自己就能干活。'
      },
      {
        sentence: 'Water drops come from the sea.',
        answer: 'do',
        highlight: 'come',
        explain: '没有超人！动作 come 尾巴没有 s，请小救兵 do！'
      },
      {
        sentence: 'There is a cake on the table.',
        answer: 'superhero',
        highlight: 'is',
        explain: '找到超人 is！There is 句型里也有超人 is 哦。'
      },
      {
        sentence: 'The soup tastes salty.',
        answer: 'does',
        highlight: 'tastes',
        explain: '没有超人！tastes 不是 4 大超人，尾巴有 s，请大救兵 does！'
      },
      {
        sentence: 'Jane, walk along Happy Road.',
        answer: 'command',
        highlight: 'Jane,',
        explain: '发现陷阱！人名 Jane 后面有逗号，这是喊名字下命令，否定永远用 don\'t！'
      },
      {
        sentence: 'Plants need water.',
        answer: 'do',
        highlight: 'need',
        explain: '没有超人！动作 need 尾巴没有 s，请小救兵 do！'
      },
      {
        sentence: 'Sam, play football in the street.',
        answer: 'command',
        highlight: 'Sam,',
        explain: '人名 Sam + 逗号是在下命令！千万别用 doesn\'t，要用 don\'t！'
      },
      {
        sentence: 'Lucy likes rabbits.',
        answer: 'does',
        highlight: 'likes',
        explain: '没有超人！动词 likes 尾巴有 s，请大救兵 does 来吸走 s！'
      }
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
      {
        orig: 'My grandma is in the garden.',
        before: 'My grandma',
        after: 'in the garden.',
        options: ["isn't", "aren't", "doesn't", "don't"],
        correct: "isn't",
        suckVerb: null,
        finalSentence: "My grandma isn't in the garden.",
        explain: '有超人 is，直接在后面加 not → isn\'t！'
      },
      {
        orig: 'There is a flower in the garden.',
        before: 'There',
        after: 'a flower in the garden.',
        options: ["isn't", "aren't", "don't", "doesn't"],
        correct: "isn't",
        suckVerb: null,
        finalSentence: "There isn't a flower in the garden.",
        explain: 'There is 里有超人 is，变否定直接写成 There isn\'t！'
      },
      {
        orig: 'They are sunflowers.',
        before: 'They',
        after: 'sunflowers.',
        options: ["aren't", "isn't", "don't", "can't"],
        correct: "aren't",
        suckVerb: null,
        finalSentence: "They aren't sunflowers.",
        explain: '有超人 are，直接变 aren\'t！'
      },
      {
        orig: 'I can use a computer.',
        before: 'I',
        after: 'use a computer.',
        options: ["can't", "don't", "am not", "doesn't"],
        correct: "can't",
        suckVerb: null,
        finalSentence: "I can't use a computer.",
        explain: '有超人 can，直接变 can\'t！'
      },
      {
        orig: 'Water drops come from the sea.',
        before: 'Water drops',
        after: 'come from the sea.',
        options: ["don't", "doesn't", "aren't", "isn't"],
        correct: "don't",
        suckVerb: null,
        finalSentence: "Water drops don't come from the sea.",
        explain: '没超人，come 没尾巴 s，请小救兵 don\'t！'
      },
      {
        orig: 'Tony feels tired today.',
        before: 'Tony',
        after: 'tired today.',
        options: ["doesn't", "don't", "isn't", "can't"],
        correct: "doesn't",
        suckVerb: { base: 'feel', suffix: 's' },
        finalSentence: "Tony doesn't feel tired today.",
        explain: '请来大救兵 doesn\'t，把 feels 的 s 吸走变成 feel！'
      },
      {
        orig: 'Sam wants to be a pilot.',
        before: 'Sam',
        after: 'to be a pilot.',
        options: ["doesn't", "don't", "isn't", "aren't"],
        correct: "doesn't",
        suckVerb: { base: 'want', suffix: 's' },
        finalSentence: "Sam doesn't want to be a pilot.",
        explain: '请来大救兵 doesn\'t，把 wants 的 s 吸走变成 want！'
      },
      {
        orig: 'The pizza tastes good.',
        before: 'The pizza',
        after: 'good.',
        options: ["doesn't", "isn't", "don't", "can't"],
        correct: "doesn't",
        suckVerb: { base: 'taste', suffix: 's' },
        finalSentence: "The pizza doesn't taste good.",
        explain: 'tastes 不是超人，尾巴有 s！用 doesn\'t 吸走 s 变 taste！'
      },
      {
        orig: 'He gives his old clothes to people in need.',
        before: 'He',
        after: 'his old clothes to people in need.',
        options: ["doesn't", "don't", "isn't", "can't"],
        correct: "doesn't",
        suckVerb: { base: 'give', suffix: 's' },
        finalSentence: "He doesn't give his old clothes to people in need.",
        explain: 'gives 有 s，请来 doesn\'t 把 s 吸走变成 give！'
      },
      {
        orig: 'Sam, play football in the street.',
        before: 'Sam,',
        after: 'play football in the street.',
        options: ["don't", "doesn't", "isn't", "can't"],
        correct: "don't",
        suckVerb: null,
        finalSentence: "Sam, don't play football in the street.",
        explain: '记住逗号陷阱！喊 Sam 别在街上踢球，命令句永远用 don\'t！'
      }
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
      {
        orig: 'He is an engineer.',
        answer: ['Is', 'he', 'an engineer'],
        tiles: ['Is', 'Does', 'he', 'an engineer'],
        hint: '有超人 is，把 Is 直接拎到最前面！',
        explain: '超人 is 跳到最前面 → Is he an engineer?'
      },
      {
        orig: 'I am excited.',
        answer: ['Are', 'you', 'excited'],
        tiles: ['Are', 'Am', 'you', 'I', 'excited'],
        hint: '记住“一变二”！I am 变疑问句要变成 Are you！',
        explain: '不能问自己 Am I，要把 I am 变成 Are you → Are you excited?'
      },
      {
        orig: 'She is my grandma.',
        answer: ['Is', 'she', 'your', 'grandma'],
        tiles: ['Is', 'Does', 'she', 'your', 'my', 'grandma'],
        hint: '超人 Is 放最前，别忘了 my 要变成 your！',
        explain: '超人 Is 提前，同时 my 变 your → Is she your grandma?'
      },
      {
        orig: 'There is a hot dog on the table.',
        answer: ['Is', 'there', 'a hot dog', 'on the table'],
        tiles: ['Is', 'Does', 'there', 'a hot dog', 'on the table'],
        hint: 'There is 句型把超人 Is 拎到 there 前面！',
        explain: '把 Is 搬到句首 → Is there a hot dog on the table?'
      },
      {
        orig: 'They are vegetables.',
        answer: ['Are', 'they', 'vegetables'],
        tiles: ['Are', 'Do', 'they', 'vegetables'],
        hint: '有超人 are，直接搬到最前面！',
        explain: 'Are 放句首 → Are they vegetables?'
      },
      {
        orig: 'I can ride a bike.',
        answer: ['Can', 'you', 'ride a bike'],
        tiles: ['Can', 'Do', 'you', 'I', 'ride a bike'],
        hint: '超人 Can 放句首，I 要变成 you！',
        explain: 'Can 提前，I 变 you → Can you ride a bike?'
      },
      {
        orig: 'Plants need water.',
        answer: ['Do', 'plants', 'need', 'water'],
        tiles: ['Do', 'Does', 'Are', 'plants', 'need', 'water'],
        hint: '没超人，need 没尾巴 s，句首请小救兵 Do！',
        explain: '没超人且动词没 s，句首加 Do → Do plants need water?'
      },
      {
        orig: 'Tony feels happy today.',
        answer: ['Does', 'Tony', 'feel', 'happy today'],
        tiles: ['Does', 'Do', 'Tony', 'feel', 'feels', 'happy today'],
        hint: 'feels 有 s，句首请大救兵 Does，后面要把 s 吸走变 feel！',
        explain: 'Does 是吸 s 怪，feels 变原形 feel → Does Tony feel happy today?'
      },
      {
        orig: 'Lucy likes rabbits.',
        answer: ['Does', 'Lucy', 'like', 'rabbits'],
        tiles: ['Does', 'Do', 'Lucy', 'like', 'likes', 'rabbits'],
        hint: '请大救兵 Does，把 likes 的 s 吸走！',
        explain: 'Does 提前，likes 变原形 like → Does Lucy like rabbits?'
      },
      {
        orig: 'Grandpa grows tomatoes in the garden.',
        answer: ['Does', 'Grandpa', 'grow', 'tomatoes', 'in the garden'],
        tiles: ['Does', 'Do', 'Grandpa', 'grow', 'grows', 'tomatoes', 'in the garden'],
        hint: 'grows 有 s，请 Does，后面动词变原形 grow！',
        explain: 'Does 提前，grows 变 grow → Does Grandpa grow tomatoes in the garden?'
      }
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
      {
        question: 'Are you excited?',
        mode: 'yes',
        pronounOptions: ['I', 'you', 'he', 'they'],
        correctPronoun: 'I',
        auxOptions: ['am', 'are', 'do', 'is'],
        correctAux: 'am',
        explain: '别人问 Are you...，自己回答要用 Yes, I am.！'
      },
      {
        question: 'Is he an engineer?',
        mode: 'no',
        pronounOptions: ['he', 'she', 'it', 'they'],
        correctPronoun: 'he',
        auxOptions: ["isn't", "is", "doesn't", "aren't"],
        correctAux: "isn't",
        explain: 'Is 开头问，否定就用 isn\'t 收尾 → No, he isn\'t.'
      },
      {
        question: 'Is there a hot dog on the table?',
        mode: 'yes',
        pronounOptions: ['there', 'it', 'he', 'they'],
        correctPronoun: 'there',
        auxOptions: ['is', 'are', 'does', 'has'],
        correctAux: 'is',
        explain: 'There is 问句最特别，回答要保留 there → Yes, there is.'
      },
      {
        question: 'Are they vegetables?',
        mode: 'no',
        pronounOptions: ['they', 'it', 'there', 'vegetables'],
        correctPronoun: 'they',
        auxOptions: ["aren't", "isn't", "don't", "are"],
        correctAux: "aren't",
        explain: 'Are 问、they 答，否定加 not → No, they aren\'t.'
      },
      {
        question: 'Can you speak English well?',
        mode: 'yes',
        pronounOptions: ['I', 'you', 'he', 'we'],
        correctPronoun: 'I',
        auxOptions: ['can', 'am', 'do', "can't"],
        correctAux: 'can',
        explain: 'Can 问就用 can 答，you 问 I 答 → Yes, I can.'
      },
      {
        question: 'Does Tony feel happy today?',
        mode: 'yes',
        pronounOptions: ['he', 'Tony', 'she', 'it'],
        correctPronoun: 'he',
        auxOptions: ['does', 'is', 'do', 'feels'],
        correctAux: 'does',
        explain: '答句不能喊大名 Tony，要换成男生小代词 he；Does 问就用 does 答！'
      },
      {
        question: 'Does Lucy like rabbits?',
        mode: 'no',
        pronounOptions: ['she', 'Lucy', 'he', 'they'],
        correctPronoun: 'she',
        auxOptions: ["doesn't", "isn't", "don't", "does"],
        correctAux: "doesn't",
        explain: 'Lucy 是女生换成 she，Does 开头否定用 doesn\'t → No, she doesn\'t.'
      },
      {
        question: 'Do plants need water?',
        mode: 'yes',
        pronounOptions: ['they', 'plants', 'it', 'there'],
        correctPronoun: 'they',
        auxOptions: ['do', 'are', 'does', 'need'],
        correctAux: 'do',
        explain: 'plants 是很多植物，换成 they；Do 问就用 do 答 → Yes, they do.'
      },
      {
        question: 'Is it a sunny day?',
        mode: 'no',
        pronounOptions: ['it', 'day', 'there', 'they'],
        correctPronoun: 'it',
        auxOptions: ["isn't", "doesn't", "aren't", "is"],
        correctAux: "isn't",
        explain: 'Is it 问，否定用 No, it isn\'t.'
      },
      {
        question: 'Does Miss Xu let Kevin try the new shirt?',
        mode: 'yes',
        pronounOptions: ['she', 'he', 'Miss Xu', 'they'],
        correctPronoun: 'she',
        auxOptions: ['does', 'is', 'do', 'lets'],
        correctAux: 'does',
        explain: 'Miss Xu 是女老师，换成 she！Does 开头问，用 Yes, she does. 答！'
      }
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
      {
        before: 'Lily feels ',
        underlined: 'sad',
        after: ' today.',
        whOptions: ['How', 'What', 'Where', 'When'],
        correctWh: 'How',
        restAnswer: ['does', 'Lily', 'feel', 'today'],
        restTiles: ['does', 'do', 'Lily', 'feel', 'feels', 'today'],
        explain: 'sad 是心情感受 → 用 How；剩下部分变疑问句，does 吸走 s → How does Lily feel today?'
      },
      {
        before: 'The library is ',
        underlined: 'behind the park',
        after: '.',
        whOptions: ['Where', 'What', 'How', 'When'],
        correctWh: 'Where',
        restAnswer: ['is', 'the library'],
        restTiles: ['is', 'does', 'the library'],
        explain: 'behind the park 是地点 → 用 Where；超人 is 提前 → Where is the library?'
      },
      {
        before: "Mike's dream job is ",
        underlined: 'an astronaut',
        after: '.',
        whOptions: ['What', 'Who', 'Where', 'How'],
        correctWh: 'What',
        restAnswer: ['is', "Mike's dream job"],
        restTiles: ['is', 'does', "Mike's dream job"],
        explain: '问梦想职业是什么 → 用 What；超人 is 提前 → What is Mike\'s dream job?'
      },
      {
        before: 'Water drops come from ',
        underlined: 'the sea',
        after: '.',
        whOptions: ['Where', 'What', 'Why', 'When'],
        correctWh: 'Where',
        restAnswer: ['do', 'water drops', 'come from'],
        restTiles: ['do', 'does', 'water drops', 'come from'],
        explain: 'the sea 是地点 → 用 Where；没超人且 come 没 s，请 do，别丢掉 from → Where do water drops come from?'
      },
      {
        before: 'We have a picnic ',
        underlined: 'in April',
        after: '.',
        whOptions: ['When', 'Where', 'What', 'How'],
        correctWh: 'When',
        restAnswer: ['do', 'you', 'have a picnic'],
        restTiles: ['do', 'does', 'you', 'we', 'have a picnic'],
        explain: 'in April 是时间 → 用 When；We 变成 you → When do you have a picnic?'
      },
      {
        before: 'There are ',
        underlined: 'six',
        after: ' birds in the tree.',
        whOptions: ['How many birds', 'How many', 'What', 'How'],
        correctWh: 'How many birds',
        restAnswer: ['are', 'there', 'in the tree'],
        restTiles: ['are', 'is', 'there', 'in the tree'],
        explain: '问数量！How many 后面要紧跟复数名词 birds → How many birds are there in the tree?'
      },
      {
        before: 'Amy is good at ',
        underlined: 'singing',
        after: '.',
        whOptions: ['What', 'How', 'Where', 'Why'],
        correctWh: 'What',
        restAnswer: ['is', 'Amy', 'good at'],
        restTiles: ['is', 'does', 'Amy', 'good at'],
        explain: '问擅长“什么” → 用 What；超人 is 提前，留住 good at → What is Amy good at?'
      },
      {
        before: 'The biscuits taste ',
        underlined: 'good',
        after: '.',
        whOptions: ['How', 'What', 'Where', 'When'],
        correctWh: 'How',
        restAnswer: ['do', 'the biscuits', 'taste'],
        restTiles: ['do', 'does', 'are', 'the biscuits', 'taste'],
        explain: '问尝起来怎么样 → 用 How；biscuits 是复数、taste 没 s，请小救兵 do → How do the biscuits taste?'
      },
      {
        before: 'Chinese people get together ',
        underlined: 'to celebrate the Spring Festival',
        after: '.',
        whOptions: ['Why', 'What', 'When', 'Where'],
        correctWh: 'Why',
        restAnswer: ['do', 'Chinese people', 'get together'],
        restTiles: ['do', 'does', 'Chinese people', 'get together'],
        explain: 'to celebrate... 是目的原因 → 用 Why；请小救兵 do → Why do Chinese people get together?'
      },
      {
        before: 'My father is ',
        underlined: 'a driver',
        after: '.',
        whOptions: ['What', 'Who', 'Where', 'How'],
        correctWh: 'What',
        restAnswer: ['is', 'your', 'father'],
        restTiles: ['is', 'does', 'your', 'my', 'father'],
        explain: '问职业用 What；超人 is 提前，my 变 your → What is your father?'
      }
    ]
  }
];
