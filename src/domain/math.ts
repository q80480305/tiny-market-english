export type CountObject = {
  id: string;
  english: string;
  plural: string;
  chinese: string;
  illustrationId: string;
};

export type CountQuestion = {
  id: string;
  question: string;
  objectEnglish: string;
  objectChinese: string;
  illustrationId: string;
  target: number;
};

export const COUNT_QUESTIONS_PER_ROUND = 3;

const COUNTABLE_OBJECTS: CountObject[] = [
  { id: 'apple', english: 'apple', plural: 'apples', chinese: '苹果', illustrationId: 'apple' },
  { id: 'cat', english: 'cat', plural: 'cats', chinese: '小猫', illustrationId: 'cat' },
  { id: 'banana', english: 'banana', plural: 'bananas', chinese: '香蕉', illustrationId: 'banana' },
  { id: 'dog', english: 'dog', plural: 'dogs', chinese: '小狗', illustrationId: 'dog' },
  { id: 'orange', english: 'orange', plural: 'oranges', chinese: '橙子', illustrationId: 'orange' },
  { id: 'duck', english: 'duck', plural: 'ducks', chinese: '小鸭', illustrationId: 'duck' },
  { id: 'grape', english: 'grape', plural: 'grapes', chinese: '葡萄', illustrationId: 'grape' },
  { id: 'rabbit', english: 'rabbit', plural: 'rabbits', chinese: '小兔', illustrationId: 'rabbit' },
];

const NUMBER_WORDS: Record<number, string> = {
  1: 'one',
  2: 'two',
  3: 'three',
  4: 'four',
  5: 'five',
};

export function createCountRound(roundIndex: number): CountQuestion[] {
  const safeIndex = Math.max(0, Math.trunc(roundIndex));

  return Array.from({ length: COUNT_QUESTIONS_PER_ROUND }, (_, slot) => {
    const object = COUNTABLE_OBJECTS[(safeIndex * COUNT_QUESTIONS_PER_ROUND + slot) % COUNTABLE_OBJECTS.length];
    const target = ((safeIndex * 2 + slot * 2) % 5) + 1;

    return {
      id: `count-${object.id}-${target}`,
      question: `How many ${object.plural} can you see?`,
      objectEnglish: object.english,
      objectChinese: object.chinese,
      illustrationId: object.illustrationId,
      target,
    };
  });
}

export function createCountChoices(target: number): number[] {
  const safeTarget = Math.min(5, Math.max(1, Math.trunc(target)));
  const start = Math.max(1, Math.min(safeTarget - 1, 3));
  return [start, start + 1, start + 2];
}

export function numberWord(n: number): string {
  return NUMBER_WORDS[n] ?? String(n);
}
