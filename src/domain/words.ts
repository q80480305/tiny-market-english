export type FruitWord = {
  id: string;
  english: string;
  chinese: string;
  illustrationId: string;
  color: string;
  phrase: string;
};

export type CategoryMeta = {
  id: string;
  name: string;
  illustrationId: string;
  description: string;
};

export const CATEGORY_META: CategoryMeta[] = [
  { id: 'fruits', name: '水果朋友', illustrationId: 'strawberry', description: '听一听，找到甜甜的水果。' },
  { id: 'animals', name: '动物朋友', illustrationId: 'cat', description: '认识可爱的小动物和它们的声音。' },
  { id: 'food', name: '美味食物', illustrationId: 'soup', description: '看看每天都会吃到什么。' },
  { id: 'colors', name: '彩虹颜色', illustrationId: 'rainbow', description: '发现身边亮亮的颜色。' },
  { id: 'feelings', name: '我的心情', illustrationId: 'happy', description: '认识心情，也学着说出自己的感受。' },
  { id: 'body', name: '身体部位', illustrationId: 'hands', description: '边听边指一指自己的身体。' },
  { id: 'family', name: '我的家人', illustrationId: 'home-family', description: '认识一起生活和玩耍的家人。' },
  { id: 'transport', name: '出行交通', illustrationId: 'bus', description: '看看路上会遇见哪些交通工具。' },
  { id: 'nature', name: '自然发现', illustrationId: 'flower', description: '抬头看看天空，低头看看花草。' },
  { id: 'toys', name: '玩具乐园', illustrationId: 'kite', description: '发现一起玩耍的好伙伴。' },
  { id: 'home', name: '日常物品', illustrationId: 'book', description: '认识家里常见的小物品。' },
  { id: 'daily-phrases', name: '生活口语', illustrationId: 'home-family', description: '练习每天都能用上的英语短句。' },
];

export const CATEGORY_IDS = CATEGORY_META.map((category) => category.id);

export const WORD_BANK: Record<string, FruitWord[]> = {
  fruits: [
    { id: 'apple', english: 'apple', chinese: '苹果', illustrationId: 'apple', color: '#ff6f63', phrase: 'A crunchy red apple!' },
    { id: 'banana', english: 'banana', chinese: '香蕉', illustrationId: 'banana', color: '#f9c84f', phrase: 'A sunny yellow banana!' },
    { id: 'grape', english: 'grape', chinese: '葡萄', illustrationId: 'grape', color: '#9d83dc', phrase: 'A bunch of sweet grapes!' },
    { id: 'orange', english: 'orange', chinese: '橙子', illustrationId: 'orange', color: '#f89a4a', phrase: 'A juicy orange!' },
    { id: 'strawberry', english: 'strawberry', chinese: '草莓', illustrationId: 'strawberry', color: '#f06d83', phrase: 'A little red strawberry!' },
    { id: 'watermelon', english: 'watermelon', chinese: '西瓜', illustrationId: 'watermelon', color: '#55b878', phrase: 'A big, juicy watermelon!' },
  ],
  animals: [
    { id: 'cat', english: 'cat', chinese: '猫', illustrationId: 'cat', color: '#f29b70', phrase: 'A little cat.' },
    { id: 'dog', english: 'dog', chinese: '狗', illustrationId: 'dog', color: '#d99a60', phrase: 'The dog can run.' },
    { id: 'duck', english: 'duck', chinese: '鸭子', illustrationId: 'duck', color: '#f4c94f', phrase: 'The duck says quack.' },
    { id: 'rabbit', english: 'rabbit', chinese: '兔子', illustrationId: 'rabbit', color: '#df9fbc', phrase: 'A soft, white rabbit.' },
    { id: 'cow', english: 'cow', chinese: '奶牛', illustrationId: 'cow', color: '#82bc8b', phrase: 'The cow says moo.' },
    { id: 'elephant', english: 'elephant', chinese: '大象', illustrationId: 'elephant', color: '#88a9cf', phrase: 'A big, kind elephant.' },
  ],
  food: [
    { id: 'bread', english: 'bread', chinese: '面包', illustrationId: 'bread', color: '#d79b54', phrase: 'I like warm bread.' },
    { id: 'rice', english: 'rice', chinese: '米饭', illustrationId: 'rice', color: '#e9d9b4', phrase: 'Rice in my bowl.' },
    { id: 'egg', english: 'egg', chinese: '鸡蛋', illustrationId: 'egg', color: '#efcf78', phrase: 'An egg for breakfast.' },
    { id: 'milk', english: 'milk', chinese: '牛奶', illustrationId: 'milk', color: '#8cc9dc', phrase: 'I drink some milk.' },
    { id: 'cheese', english: 'cheese', chinese: '奶酪', illustrationId: 'cheese', color: '#f3bc48', phrase: 'A piece of cheese.' },
    { id: 'soup', english: 'soup', chinese: '汤', illustrationId: 'soup', color: '#ed9270', phrase: 'The soup is warm.' },
  ],
  colors: [
    { id: 'red', english: 'red', chinese: '红色', illustrationId: 'red', color: '#ea6b68', phrase: 'The apple is red.' },
    { id: 'blue', english: 'blue', chinese: '蓝色', illustrationId: 'blue', color: '#61a9db', phrase: 'The sky is blue.' },
    { id: 'yellow', english: 'yellow', chinese: '黄色', illustrationId: 'yellow', color: '#e9bd43', phrase: 'The sun is yellow.' },
    { id: 'green', english: 'green', chinese: '绿色', illustrationId: 'green', color: '#65b879', phrase: 'The leaf is green.' },
    { id: 'purple', english: 'purple', chinese: '紫色', illustrationId: 'purple', color: '#9a79c9', phrase: 'The grapes are purple.' },
    { id: 'orange-color', english: 'orange', chinese: '橙色', illustrationId: 'orange-color', color: '#ed9952', phrase: 'The ball is orange.' },
  ],
  feelings: [
    { id: 'happy', english: 'happy', chinese: '开心', illustrationId: 'happy', color: '#f1c44e', phrase: 'I feel happy.' },
    { id: 'sad', english: 'sad', chinese: '难过', illustrationId: 'sad', color: '#77a9d5', phrase: 'I feel sad.' },
    { id: 'angry', english: 'angry', chinese: '生气', illustrationId: 'angry', color: '#ec846f', phrase: 'I feel angry.' },
    { id: 'sleepy', english: 'sleepy', chinese: '困倦', illustrationId: 'sleepy', color: '#998bc8', phrase: 'I feel sleepy.' },
    { id: 'surprised', english: 'surprised', chinese: '惊讶', illustrationId: 'surprised', color: '#77c3b1', phrase: 'I feel surprised.' },
    { id: 'calm', english: 'calm', chinese: '平静', illustrationId: 'calm', color: '#72b5bd', phrase: 'I feel calm.' },
  ],
  body: [
    { id: 'head', english: 'head', chinese: '头', illustrationId: 'head', color: '#edbe92', phrase: 'Touch your head.' },
    { id: 'eyes', english: 'eyes', chinese: '眼睛', illustrationId: 'eyes', color: '#77b7cf', phrase: 'I have two eyes.' },
    { id: 'nose', english: 'nose', chinese: '鼻子', illustrationId: 'nose', color: '#ee9c8d', phrase: 'This is my nose.' },
    { id: 'mouth', english: 'mouth', chinese: '嘴巴', illustrationId: 'mouth', color: '#dc7d89', phrase: 'Open your mouth.' },
    { id: 'hands', english: 'hands', chinese: '手', illustrationId: 'hands', color: '#e3b87d', phrase: 'Clap your hands.' },
    { id: 'feet', english: 'feet', chinese: '脚', illustrationId: 'feet', color: '#bd9a77', phrase: 'Stamp your feet.' },
  ],
  family: [
    { id: 'mom', english: 'mom', chinese: '妈妈', illustrationId: 'mom', color: '#ed9c9c', phrase: 'I love my mom.' },
    { id: 'dad', english: 'dad', chinese: '爸爸', illustrationId: 'dad', color: '#7ca9cf', phrase: 'Dad reads a book.' },
    { id: 'sister', english: 'sister', chinese: '姐姐／妹妹', illustrationId: 'sister', color: '#d38fc2', phrase: 'My sister can sing.' },
    { id: 'brother', english: 'brother', chinese: '哥哥／弟弟', illustrationId: 'brother', color: '#79bbad', phrase: 'My brother can jump.' },
    { id: 'grandma', english: 'grandma', chinese: '奶奶／外婆', illustrationId: 'grandma', color: '#c693bd', phrase: 'Grandma waves hello.' },
    { id: 'grandpa', english: 'grandpa', chinese: '爷爷／外公', illustrationId: 'grandpa', color: '#92a8bb', phrase: 'Grandpa tells a story.' },
  ],
  transport: [
    { id: 'car', english: 'car', chinese: '汽车', illustrationId: 'car', color: '#ee766c', phrase: 'The car is red.' },
    { id: 'bus', english: 'bus', chinese: '公交车', illustrationId: 'bus', color: '#efc34a', phrase: 'The bus is big.' },
    { id: 'bike', english: 'bike', chinese: '自行车', illustrationId: 'bike', color: '#73b891', phrase: 'I ride my bike.' },
    { id: 'train', english: 'train', chinese: '火车', illustrationId: 'train', color: '#7da7d1', phrase: 'The train goes choo-choo.' },
    { id: 'boat', english: 'boat', chinese: '小船', illustrationId: 'boat', color: '#72c2cd', phrase: 'The boat is on water.' },
    { id: 'plane', english: 'plane', chinese: '飞机', illustrationId: 'plane', color: '#91a8cb', phrase: 'The plane flies up high.' },
  ],
  nature: [
    { id: 'sun', english: 'sun', chinese: '太阳', illustrationId: 'sun', color: '#f3bd4e', phrase: 'The sun is warm.' },
    { id: 'moon', english: 'moon', chinese: '月亮', illustrationId: 'moon', color: '#9f97d3', phrase: 'Hello, little moon.' },
    { id: 'star', english: 'star', chinese: '星星', illustrationId: 'star', color: '#eabb4d', phrase: 'I see a star.' },
    { id: 'tree', english: 'tree', chinese: '树', illustrationId: 'tree', color: '#64ad77', phrase: 'A tall green tree.' },
    { id: 'flower', english: 'flower', chinese: '花', illustrationId: 'flower', color: '#e891a1', phrase: 'Smell the flower.' },
    { id: 'rain', english: 'rain', chinese: '雨', illustrationId: 'rain', color: '#75abd3', phrase: 'Rain on the window.' },
  ],
  toys: [
    { id: 'ball', english: 'ball', chinese: '球', illustrationId: 'ball', color: '#74b48a', phrase: 'Throw the ball.' },
    { id: 'doll', english: 'doll', chinese: '娃娃', illustrationId: 'doll', color: '#d996b6', phrase: 'My doll is soft.' },
    { id: 'kite', english: 'kite', chinese: '风筝', illustrationId: 'kite', color: '#ed8c76', phrase: 'The kite can fly.' },
    { id: 'blocks', english: 'blocks', chinese: '积木', illustrationId: 'blocks', color: '#dfad58', phrase: 'Let’s build with blocks.' },
    { id: 'teddy-bear', english: 'teddy bear', chinese: '泰迪熊', illustrationId: 'teddy-bear', color: '#bf8d69', phrase: 'Hug your teddy bear.' },
    { id: 'puzzle', english: 'puzzle', chinese: '拼图', illustrationId: 'puzzle', color: '#927ec8', phrase: 'Let’s do a puzzle.' },
  ],
  home: [
    { id: 'book', english: 'book', chinese: '书', illustrationId: 'book', color: '#6aa6d3', phrase: 'Open the book.' },
    { id: 'cup', english: 'cup', chinese: '杯子', illustrationId: 'cup', color: '#75c2bb', phrase: 'My cup is blue.' },
    { id: 'chair', english: 'chair', chinese: '椅子', illustrationId: 'chair', color: '#d49b63', phrase: 'Sit on the chair.' },
    { id: 'bed', english: 'bed', chinese: '床', illustrationId: 'bed', color: '#8e9bc5', phrase: 'Time for bed.' },
    { id: 'shoe', english: 'shoe', chinese: '鞋子', illustrationId: 'shoe', color: '#e88575', phrase: 'Put on your shoes.' },
    { id: 'bag', english: 'bag', chinese: '书包', illustrationId: 'bag', color: '#e0ac4c', phrase: 'My bag is here.' },
    { id: 'toothbrush', english: 'toothbrush', chinese: '牙刷', illustrationId: 'toothbrush', color: '#6caebc', phrase: 'This is my toothbrush.' },
    { id: 'towel', english: 'towel', chinese: '毛巾', illustrationId: 'towel', color: '#83bdad', phrase: 'Here is a clean towel.' },
    { id: 'soap', english: 'soap', chinese: '肥皂', illustrationId: 'soap', color: '#d98baa', phrase: 'Use soap to wash your hands.' },
    { id: 'pajamas', english: 'pajamas', chinese: '睡衣', illustrationId: 'pajamas', color: '#9386bd', phrase: 'Put on your pajamas.' },
    { id: 'plate', english: 'plate', chinese: '盘子', illustrationId: 'plate', color: '#78b7bb', phrase: 'Put the apple on the plate.' },
    { id: 'spoon', english: 'spoon', chinese: '勺子', illustrationId: 'spoon', color: '#c9a65f', phrase: 'Eat your soup with a spoon.' },
    { id: 'fork', english: 'fork', chinese: '叉子', illustrationId: 'fork', color: '#8899a8', phrase: 'Use a fork to eat.' },
    { id: 'toilet', english: 'toilet', chinese: '马桶', illustrationId: 'toilet', color: '#8bb7cf', phrase: 'The toilet is over there.' },
    { id: 'door', english: 'door', chinese: '门', illustrationId: 'door', color: '#d79668', phrase: 'Please close the door.' },
    { id: 'window', english: 'window', chinese: '窗户', illustrationId: 'window', color: '#7db6d5', phrase: 'Look out the window.' },
    { id: 'shirt', english: 'shirt', chinese: '衬衫', illustrationId: 'shirt', color: '#e78375', phrase: 'Put on your shirt.' },
    { id: 'water', english: 'water', chinese: '水', illustrationId: 'water', color: '#66b5d2', phrase: 'I drink water every day.' },
  ],
  'daily-phrases': [
    { id: 'phrase-hello', english: 'Hello!', chinese: '你好！', illustrationId: 'mom', color: '#ef8d75', phrase: '' },
    { id: 'phrase-good-morning', english: 'Good morning!', chinese: '早上好！', illustrationId: 'sun', color: '#efbf4c', phrase: '' },
    { id: 'phrase-good-afternoon', english: 'Good afternoon!', chinese: '下午好！', illustrationId: 'sun', color: '#efa84d', phrase: '' },
    { id: 'phrase-good-night', english: 'Good night!', chinese: '晚安！', illustrationId: 'moon', color: '#9c91ca', phrase: '' },
    { id: 'phrase-goodbye', english: 'Goodbye!', chinese: '再见！', illustrationId: 'grandma', color: '#d58eaa', phrase: '' },
    { id: 'phrase-how-are-you', english: 'How are you?', chinese: '你好吗？', illustrationId: 'happy', color: '#e7b847', phrase: '' },
    { id: 'phrase-im-fine', english: "I'm fine, thank you.", chinese: '我很好，谢谢。', illustrationId: 'happy', color: '#76b89a', phrase: '' },
    { id: 'phrase-see-you', english: 'See you later!', chinese: '待会儿见！', illustrationId: 'dad', color: '#7ba8cb', phrase: '' },
    { id: 'phrase-please', english: 'Please.', chinese: '请。', illustrationId: 'hands', color: '#e0ad72', phrase: '' },
    { id: 'phrase-thank-you', english: 'Thank you!', chinese: '谢谢你！', illustrationId: 'sister', color: '#d38fc2', phrase: '' },
    { id: 'phrase-welcome', english: "You're welcome.", chinese: '不客气。', illustrationId: 'brother', color: '#77b9a9', phrase: '' },
    { id: 'phrase-excuse-me', english: 'Excuse me.', chinese: '打扰一下。', illustrationId: 'grandpa', color: '#90a8bb', phrase: '' },
    { id: 'phrase-sorry', english: "I'm sorry.", chinese: '对不起。', illustrationId: 'sad', color: '#78a6cf', phrase: '' },
    { id: 'phrase-help', english: 'Help me, please.', chinese: '请帮帮我。', illustrationId: 'hands', color: '#e5ad6e', phrase: '' },
    { id: 'phrase-hungry', english: "I'm hungry.", chinese: '我饿了。', illustrationId: 'soup', color: '#e58a69', phrase: '' },
    { id: 'phrase-thirsty', english: "I'm thirsty.", chinese: '我渴了。', illustrationId: 'cup', color: '#71b8b5', phrase: '' },
    { id: 'phrase-tired', english: "I'm sleepy.", chinese: '我困了。', illustrationId: 'bed', color: '#9587bd', phrase: '' },
    { id: 'phrase-toilet', english: 'I need the toilet.', chinese: '我想上厕所。', illustrationId: 'toilet', color: '#8bb7cf', phrase: '' },
    { id: 'phrase-water', english: 'Some water, please.', chinese: '请给我一些水。', illustrationId: 'water', color: '#66b5d2', phrase: '' },
    { id: 'phrase-cold', english: "I'm cold.", chinese: '我觉得冷。', illustrationId: 'shirt', color: '#7da7cf', phrase: '' },
    { id: 'phrase-hot', english: "I'm hot.", chinese: '我觉得热。', illustrationId: 'sun', color: '#ec8b66', phrase: '' },
    { id: 'phrase-wash-hands', english: 'Wash your hands.', chinese: '洗洗手。', illustrationId: 'hands', color: '#e1b47c', phrase: '' },
    { id: 'phrase-brush-teeth', english: 'Brush your teeth.', chinese: '刷刷牙。', illustrationId: 'toothbrush', color: '#70b9bf', phrase: '' },
    { id: 'phrase-shoes', english: 'Put on your shoes.', chinese: '穿上鞋子。', illustrationId: 'shoe', color: '#e88575', phrase: '' },
    { id: 'phrase-take-off-shoes', english: 'Take off your shoes.', chinese: '脱下鞋子。', illustrationId: 'shoe', color: '#dc987c', phrase: '' },
    { id: 'phrase-open-door', english: 'Open the door.', chinese: '把门打开。', illustrationId: 'door', color: '#d79668', phrase: '' },
    { id: 'phrase-close-door', english: 'Close the door, please.', chinese: '请把门关好。', illustrationId: 'door', color: '#cb8c62', phrase: '' },
    { id: 'phrase-tidy-up', english: 'Put away your toys.', chinese: '把玩具收好。', illustrationId: 'blocks', color: '#dfad58', phrase: '' },
    { id: 'phrase-breakfast', english: "Let's eat breakfast.", chinese: '我们吃早饭吧。', illustrationId: 'bread', color: '#d79b54', phrase: '' },
    { id: 'phrase-bedtime', english: "It's time for bed.", chinese: '该睡觉啦。', illustrationId: 'bed', color: '#8e9bc5', phrase: '' },
    { id: 'phrase-come-here', english: 'Come here, please.', chinese: '请到这里来。', illustrationId: 'mom', color: '#ed9c9c', phrase: '' },
    { id: 'phrase-wait', english: 'Wait for me!', chinese: '等一等我！', illustrationId: 'dad', color: '#7ca9cf', phrase: '' },
    { id: 'phrase-play', english: "Let's play together.", chinese: '我们一起玩吧。', illustrationId: 'ball', color: '#74b48a', phrase: '' },
    { id: 'phrase-your-turn', english: "It's your turn.", chinese: '轮到你啦。', illustrationId: 'ball', color: '#e18a77', phrase: '' },
    { id: 'phrase-my-turn', english: "It's my turn.", chinese: '轮到我啦。', illustrationId: 'ball', color: '#79b5a5', phrase: '' },
    { id: 'phrase-catch', english: 'Catch the ball!', chinese: '接住球！', illustrationId: 'ball', color: '#ec846f', phrase: '' },
    { id: 'phrase-read', english: 'Read with me.', chinese: '和我一起读吧。', illustrationId: 'book', color: '#6aa6d3', phrase: '' },
    { id: 'phrase-i-can', english: 'I can do it!', chinese: '我能做到！', illustrationId: 'happy', color: '#f1c44e', phrase: '' },
    { id: 'phrase-again', english: 'One more time, please.', chinese: '请再来一次。', illustrationId: 'hands', color: '#d8a06a', phrase: '' },
  ],
};

export const ALL_WORDS: FruitWord[] = CATEGORY_IDS.flatMap((categoryId) => WORD_BANK[categoryId]);
export const FRUITS: FruitWord[] = WORD_BANK.fruits;
export const WORDS_PER_ROUND = 3;

export function createRound(roundIndex: number, categoryId = 'fruits'): FruitWord[] {
  const words = WORD_BANK[categoryId]?.length ? WORD_BANK[categoryId] : FRUITS;
  const offset = ((Math.trunc(roundIndex) * WORDS_PER_ROUND) % words.length + words.length) % words.length;
  return Array.from({ length: Math.min(WORDS_PER_ROUND, words.length) }, (_, index) => words[(offset + index) % words.length]);
}

export function createChoices(target: FruitWord, pool: FruitWord[] = FRUITS, seed = 0): FruitWord[] {
  const seenIllustrations = new Set([target.illustrationId]);
  const others = pool.filter((word, index) => {
    if (word.id === target.id || pool.findIndex((candidate) => candidate.id === word.id) !== index || seenIllustrations.has(word.illustrationId)) return false;
    seenIllustrations.add(word.illustrationId);
    return true;
  });
  const start = others.length ? ((Math.trunc(seed) % others.length) + others.length) % others.length : 0;
  const distractors = Array.from({ length: Math.min(2, others.length) }, (_, index) => others[(start + index) % others.length]);
  const choices = [target, ...distractors];
  const stableScore = (word: FruitWord): number => [...word.id].reduce((sum, letter) => sum + letter.charCodeAt(0), Math.trunc(seed) * 11);
  return choices.sort((a, b) => stableScore(a) - stableScore(b) || a.id.localeCompare(b.id));
}
