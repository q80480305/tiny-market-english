export type FruitWord = {
  id: string;
  english: string;
  chinese: string;
  emoji: string;
  color: string;
  phrase: string;
};

export type CategoryMeta = {
  id: string;
  name: string;
  emoji: string;
  description: string;
};

export const CATEGORY_META: CategoryMeta[] = [
  { id: 'fruits', name: '水果朋友', emoji: 'strawberry', description: '听一听，找到甜甜的水果。' },
  { id: 'animals', name: '动物朋友', emoji: 'cat', description: '认识可爱的小动物和它们的声音。' },
  { id: 'food', name: '美味食物', emoji: 'soup', description: '看看每天都会吃到什么。' },
  { id: 'colors', name: '彩虹颜色', emoji: 'rainbow', description: '发现身边亮亮的颜色。' },
  { id: 'feelings', name: '我的心情', emoji: 'happy', description: '认识心情，也学着说出自己的感受。' },
  { id: 'body', name: '身体部位', emoji: 'hands', description: '边听边指一指自己的身体。' },
  { id: 'family', name: '我的家人', emoji: 'home-family', description: '认识一起生活和玩耍的家人。' },
  { id: 'transport', name: '出行交通', emoji: 'bus', description: '看看路上会遇见哪些交通工具。' },
  { id: 'nature', name: '自然发现', emoji: 'flower', description: '抬头看看天空，低头看看花草。' },
  { id: 'toys', name: '玩具乐园', emoji: 'kite', description: '发现一起玩耍的好伙伴。' },
  { id: 'home', name: '日常物品', emoji: 'book', description: '认识家里常见的小物品。' },
];

export const CATEGORY_IDS = CATEGORY_META.map((category) => category.id);

export const WORD_BANK: Record<string, FruitWord[]> = {
  fruits: [
    { id: 'apple', english: 'apple', chinese: '苹果', emoji: 'apple', color: '#ff6f63', phrase: 'A crunchy red apple!' },
    { id: 'banana', english: 'banana', chinese: '香蕉', emoji: 'banana', color: '#f9c84f', phrase: 'A sunny yellow banana!' },
    { id: 'grape', english: 'grape', chinese: '葡萄', emoji: 'grape', color: '#9d83dc', phrase: 'A bunch of sweet grapes!' },
    { id: 'orange', english: 'orange', chinese: '橙子', emoji: 'orange', color: '#f89a4a', phrase: 'A juicy orange!' },
    { id: 'strawberry', english: 'strawberry', chinese: '草莓', emoji: 'strawberry', color: '#f06d83', phrase: 'A little red strawberry!' },
    { id: 'watermelon', english: 'watermelon', chinese: '西瓜', emoji: 'watermelon', color: '#55b878', phrase: 'A big, juicy watermelon!' },
  ],
  animals: [
    { id: 'cat', english: 'cat', chinese: '猫', emoji: 'cat', color: '#f29b70', phrase: 'A little cat.' },
    { id: 'dog', english: 'dog', chinese: '狗', emoji: 'dog', color: '#d99a60', phrase: 'The dog can run.' },
    { id: 'duck', english: 'duck', chinese: '鸭子', emoji: 'duck', color: '#f4c94f', phrase: 'The duck says quack.' },
    { id: 'rabbit', english: 'rabbit', chinese: '兔子', emoji: 'rabbit', color: '#df9fbc', phrase: 'A soft, white rabbit.' },
    { id: 'cow', english: 'cow', chinese: '奶牛', emoji: 'cow', color: '#82bc8b', phrase: 'The cow says moo.' },
    { id: 'elephant', english: 'elephant', chinese: '大象', emoji: 'elephant', color: '#88a9cf', phrase: 'A big, kind elephant.' },
  ],
  food: [
    { id: 'bread', english: 'bread', chinese: '面包', emoji: 'bread', color: '#d79b54', phrase: 'I like warm bread.' },
    { id: 'rice', english: 'rice', chinese: '米饭', emoji: 'rice', color: '#e9d9b4', phrase: 'Rice in my bowl.' },
    { id: 'egg', english: 'egg', chinese: '鸡蛋', emoji: 'egg', color: '#efcf78', phrase: 'An egg for breakfast.' },
    { id: 'milk', english: 'milk', chinese: '牛奶', emoji: 'milk', color: '#8cc9dc', phrase: 'I drink some milk.' },
    { id: 'cheese', english: 'cheese', chinese: '奶酪', emoji: 'cheese', color: '#f3bc48', phrase: 'A piece of cheese.' },
    { id: 'soup', english: 'soup', chinese: '汤', emoji: 'soup', color: '#ed9270', phrase: 'The soup is warm.' },
  ],
  colors: [
    { id: 'red', english: 'red', chinese: '红色', emoji: 'red', color: '#ea6b68', phrase: 'The apple is red.' },
    { id: 'blue', english: 'blue', chinese: '蓝色', emoji: 'blue', color: '#61a9db', phrase: 'The sky is blue.' },
    { id: 'yellow', english: 'yellow', chinese: '黄色', emoji: 'yellow', color: '#e9bd43', phrase: 'The sun is yellow.' },
    { id: 'green', english: 'green', chinese: '绿色', emoji: 'green', color: '#65b879', phrase: 'The leaf is green.' },
    { id: 'purple', english: 'purple', chinese: '紫色', emoji: 'purple', color: '#9a79c9', phrase: 'The grapes are purple.' },
    { id: 'orange-color', english: 'orange', chinese: '橙色', emoji: 'orange-color', color: '#ed9952', phrase: 'The ball is orange.' },
  ],
  feelings: [
    { id: 'happy', english: 'happy', chinese: '开心', emoji: 'happy', color: '#f1c44e', phrase: 'I feel happy.' },
    { id: 'sad', english: 'sad', chinese: '难过', emoji: 'sad', color: '#77a9d5', phrase: 'I feel sad.' },
    { id: 'angry', english: 'angry', chinese: '生气', emoji: 'angry', color: '#ec846f', phrase: 'I feel angry.' },
    { id: 'sleepy', english: 'sleepy', chinese: '困倦', emoji: 'sleepy', color: '#998bc8', phrase: 'I feel sleepy.' },
    { id: 'surprised', english: 'surprised', chinese: '惊讶', emoji: 'surprised', color: '#77c3b1', phrase: 'I feel surprised.' },
    { id: 'calm', english: 'calm', chinese: '平静', emoji: 'calm', color: '#72b5bd', phrase: 'I feel calm.' },
  ],
  body: [
    { id: 'head', english: 'head', chinese: '头', emoji: 'head', color: '#edbe92', phrase: 'Touch your head.' },
    { id: 'eyes', english: 'eyes', chinese: '眼睛', emoji: 'eyes', color: '#77b7cf', phrase: 'I have two eyes.' },
    { id: 'nose', english: 'nose', chinese: '鼻子', emoji: 'nose', color: '#ee9c8d', phrase: 'This is my nose.' },
    { id: 'mouth', english: 'mouth', chinese: '嘴巴', emoji: 'mouth', color: '#dc7d89', phrase: 'Open your mouth.' },
    { id: 'hands', english: 'hands', chinese: '手', emoji: 'hands', color: '#e3b87d', phrase: 'Clap your hands.' },
    { id: 'feet', english: 'feet', chinese: '脚', emoji: 'feet', color: '#bd9a77', phrase: 'Stamp your feet.' },
  ],
  family: [
    { id: 'mom', english: 'mom', chinese: '妈妈', emoji: 'mom', color: '#ed9c9c', phrase: 'I love my mom.' },
    { id: 'dad', english: 'dad', chinese: '爸爸', emoji: 'dad', color: '#7ca9cf', phrase: 'Dad reads a book.' },
    { id: 'sister', english: 'sister', chinese: '姐姐／妹妹', emoji: 'sister', color: '#d38fc2', phrase: 'My sister can sing.' },
    { id: 'brother', english: 'brother', chinese: '哥哥／弟弟', emoji: 'brother', color: '#79bbad', phrase: 'My brother can jump.' },
    { id: 'grandma', english: 'grandma', chinese: '奶奶／外婆', emoji: 'grandma', color: '#c693bd', phrase: 'Grandma waves hello.' },
    { id: 'grandpa', english: 'grandpa', chinese: '爷爷／外公', emoji: 'grandpa', color: '#92a8bb', phrase: 'Grandpa tells a story.' },
  ],
  transport: [
    { id: 'car', english: 'car', chinese: '汽车', emoji: 'car', color: '#ee766c', phrase: 'The car is red.' },
    { id: 'bus', english: 'bus', chinese: '公交车', emoji: 'bus', color: '#efc34a', phrase: 'The bus is big.' },
    { id: 'bike', english: 'bike', chinese: '自行车', emoji: 'bike', color: '#73b891', phrase: 'I ride my bike.' },
    { id: 'train', english: 'train', chinese: '火车', emoji: 'train', color: '#7da7d1', phrase: 'The train goes choo-choo.' },
    { id: 'boat', english: 'boat', chinese: '小船', emoji: 'boat', color: '#72c2cd', phrase: 'The boat is on water.' },
    { id: 'plane', english: 'plane', chinese: '飞机', emoji: 'plane', color: '#91a8cb', phrase: 'The plane flies up high.' },
  ],
  nature: [
    { id: 'sun', english: 'sun', chinese: '太阳', emoji: 'sun', color: '#f3bd4e', phrase: 'The sun is warm.' },
    { id: 'moon', english: 'moon', chinese: '月亮', emoji: 'moon', color: '#9f97d3', phrase: 'Hello, little moon.' },
    { id: 'star', english: 'star', chinese: '星星', emoji: 'star', color: '#eabb4d', phrase: 'I see a star.' },
    { id: 'tree', english: 'tree', chinese: '树', emoji: 'tree', color: '#64ad77', phrase: 'A tall green tree.' },
    { id: 'flower', english: 'flower', chinese: '花', emoji: 'flower', color: '#e891a1', phrase: 'Smell the flower.' },
    { id: 'rain', english: 'rain', chinese: '雨', emoji: 'rain', color: '#75abd3', phrase: 'Rain on the window.' },
  ],
  toys: [
    { id: 'ball', english: 'ball', chinese: '球', emoji: 'ball', color: '#74b48a', phrase: 'Throw the ball.' },
    { id: 'doll', english: 'doll', chinese: '娃娃', emoji: 'doll', color: '#d996b6', phrase: 'My doll is soft.' },
    { id: 'kite', english: 'kite', chinese: '风筝', emoji: 'kite', color: '#ed8c76', phrase: 'The kite can fly.' },
    { id: 'blocks', english: 'blocks', chinese: '积木', emoji: 'blocks', color: '#dfad58', phrase: 'Let’s build with blocks.' },
    { id: 'teddy-bear', english: 'teddy bear', chinese: '泰迪熊', emoji: 'teddy-bear', color: '#bf8d69', phrase: 'Hug your teddy bear.' },
    { id: 'puzzle', english: 'puzzle', chinese: '拼图', emoji: 'puzzle', color: '#927ec8', phrase: 'Let’s do a puzzle.' },
  ],
  home: [
    { id: 'book', english: 'book', chinese: '书', emoji: 'book', color: '#6aa6d3', phrase: 'Open the book.' },
    { id: 'cup', english: 'cup', chinese: '杯子', emoji: 'cup', color: '#75c2bb', phrase: 'My cup is blue.' },
    { id: 'chair', english: 'chair', chinese: '椅子', emoji: 'chair', color: '#d49b63', phrase: 'Sit on the chair.' },
    { id: 'bed', english: 'bed', chinese: '床', emoji: 'bed', color: '#8e9bc5', phrase: 'Time for bed.' },
    { id: 'shoe', english: 'shoe', chinese: '鞋子', emoji: 'shoe', color: '#e88575', phrase: 'Put on your shoes.' },
    { id: 'bag', english: 'bag', chinese: '书包', emoji: 'bag', color: '#e0ac4c', phrase: 'My bag is here.' },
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
  const others = pool.filter((word, index) => word.id !== target.id && pool.findIndex((candidate) => candidate.id === word.id) === index);
  const start = others.length ? ((Math.trunc(seed) % others.length) + others.length) % others.length : 0;
  const distractors = Array.from({ length: Math.min(2, others.length) }, (_, index) => others[(start + index) % others.length]);
  const choices = [target, ...distractors];
  const stableScore = (word: FruitWord): number => [...word.id].reduce((sum, letter) => sum + letter.charCodeAt(0), Math.trunc(seed) * 11);
  return choices.sort((a, b) => stableScore(a) - stableScore(b) || a.id.localeCompare(b.id));
}
