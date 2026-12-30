import { MBTI_DATA, MULTI_IQ_DATA } from '../constants';
import { Attachment, TestId } from '../types';

export type BotResponse = {
  text: string;
  attachment?: Attachment;
};

// 위험 신호는 다른 어떤 키워드보다 먼저 확인한다.
// '죽겠다', '맞았어' 같은 일상 표현이 걸리지 않도록 구 단위로 적는다.
const CRISIS = /죽고\s*싶|죽어\s*버리|죽을래|죽을\s*만큼|자살|자해|손목|사라지고\s*싶|살기\s*싫|살고\s*싶지\s*않|때려|때렸|때린|맞고\s*(있|살|지)|학대|왕따|따돌|괴롭|학교\s*폭력|학폭|성추행|성폭력|몸을\s*만|협박|몸캠|딥페이크|사이버\s*(불링|폭력)/;

const SMARTPHONE = /스마트폰|핸드폰|휴대폰|(?<!이어|헤드)폰|게임|유튜브|인스타|쇼츠|릴스|틱톡|중독|과의존|디지털/;
const MBTI = /mbti|엠비티아이|성격|유형/;
const MULTI_IQ = /지능|재능|강점|적성|진로|직업|장래|꿈|잘\s*하는|잘할|공부|입시|수능|진학|학과|전공|아이큐|(?<![a-z])iq(?![a-z])/;
const HTP = /htp|에이치티피|그림|마음|불안|우울|속상|슬퍼|슬프|화나|화가|짜증|스트레스|외로|힘들|힘드|걱정|답답|무서/;
const FRIEND = /친구|사람들|내성적|소심|외향|내향/;

// 띄어 쓰거나 짧게 부른 지능 이름도 찾는다. (예: '수학지능', '음악 지능')
const INTELLIGENCE_ALIASES: [RegExp, string][] = [
  [/언어지능/, '언어지능'],
  [/(논리|수학)지능/, '논리수학지능'],
  [/공간지능/, '공간지능'],
  [/음악지능/, '음악지능'],
  [/(신체|운동)지능/, '신체운동지능'],
  [/(대인|대인관계|인간친화)지능/, '대인관계지능'],
  [/(자기이해|자기성찰)지능/, '자기이해지능'],
  [/(자연|자연친화)지능/, '자연친화지능'],
];

const recommend = (testId: TestId, text: string): BotResponse => ({
  text,
  attachment: { type: 'test', testId },
});

export const getResponse = (message: string): BotResponse => {
  const text = message.toLowerCase();

  if (CRISIS.test(text)) {
    return {
      text: '많이 힘들었겠어요. 말해줘서 고마워요.\n혼자 견디지 않아도 돼요. 지금 **믿을 수 있는 어른**(부모님, 선생님)에게 꼭 이야기해 주세요. 바로 전화할 수 있는 곳도 있어요.',
      attachment: { type: 'help' },
    };
  }

  const type = text.match(/(?<![a-z])[ei][ns][tf][jp](?![a-z])/)?.[0].toUpperCase();
  if (type && MBTI_DATA[type]) {
    const [, alias, description] = MBTI_DATA[type].match(/\((.*?)\)\s*(.*)/) ?? ['', '', MBTI_DATA[type]];
    return {
      text: `**${type}** 유형 이야기예요. 아직 검사를 안 해봤다면 직접 해보세요!`,
      attachment: { type: 'test', testId: 'mbti', detail: { title: `${type} ${alias}`, description } },
    };
  }

  const compact = text.replace(/\s/g, '');
  const intelligence = INTELLIGENCE_ALIASES.find(([pattern]) => pattern.test(compact))?.[1];
  if (intelligence) {
    const { description, jobs } = MULTI_IQ_DATA[intelligence];
    return {
      text: `**${intelligence}** 이야기예요. 나는 어떤 쪽이 강한지 검사해 볼까요?`,
      attachment: { type: 'test', testId: 'multi-iq', detail: { title: intelligence, description, jobs } },
    };
  }

  if (SMARTPHONE.test(text)) return recommend('smartphone', '폰 쓰는 습관을 함께 살펴볼까요?');
  if (MBTI.test(text)) return recommend('mbti', '내 성격이 궁금하군요! 이 검사를 추천해요.');
  if (MULTI_IQ.test(text)) return recommend('multi-iq', '좋아요! 내가 잘하는 것을 함께 찾아봐요.');
  if (HTP.test(text)) return recommend('htp', '마음이 복잡할 땐 그림이 도움이 될 수 있어요.');
  if (FRIEND.test(text)) return recommend('mbti', '친구 관계가 궁금할 땐 나를 먼저 알아보는 것도 좋아요.');

  if (/안녕|반가|하이|hello|ㅎㅇ|누구|뭐\s*하는|도움|심심|검사|테스트/.test(text)) {
    return { text: '안녕하세요! 어떤 게 궁금한지 아래에서 골라 주세요. 🌲', attachment: { type: 'choices' } };
  }
  if (/고마|감사|땡큐|thx/.test(text)) {
    return { text: '도움이 되었다면 기뻐요! 다른 검사도 궁금하면 골라 보세요. 🌿', attachment: { type: 'choices' } };
  }

  return { text: '제가 잘 못 알아들었어요. 아래에서 가장 비슷한 것을 골라 주세요. 😊', attachment: { type: 'choices' } };
};

export const sendMessageToBot = async (message: string): Promise<BotResponse> => {
  await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 300));
  return getResponse(message);
};
