import {
  Atom,
  BookOpen,
  Box,
  Brush,
  Calculator,
  ChartNoAxesColumn,
  ClipboardCheck,
  Crown,
  Dumbbell,
  Feather,
  HeartHandshake,
  House,
  Leaf,
  Megaphone,
  MessagesSquare,
  Music,
  PartyPopper,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sprout,
  Target,
  TimerOff,
  TreeDeciduous,
  TriangleAlert,
  User,
  UserRoundSearch,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { TestInfo } from './types';

export const PSYCH_TESTS: TestInfo[] = [
  {
    id: 'mbti',
    question: '내 성격이 궁금해',
    about: "나의 성향과 강점을 알아봐요.",
    name: '성격 검사 (MBTI 방식)',
    description: '나의 성격 유형과 강점 파악하기',
    url: 'https://www.16personalities.com/ko/%EB%AC%B4%EB%A3%8C-%EC%84%B1%EA%B2%A9-%EC%9C%A0%ED%98%95-%EA%B2%80%EC%82%AC',
    icon: 'Brain',
  },
  {
    id: 'multi-iq',
    question: '내 강점이 궁금해',
    about: "나의 강점과 어울리는 진로를 찾아봐요.",
    name: '다중지능 검사',
    description: '나의 숨겨진 재능과 잠재력 발견',
    url: 'https://multiiqtest.com/ko',
    icon: 'Lightbulb',
  },
  {
    id: 'htp',
    question: '마음이 복잡해',
    about: "그림을 그리며 내 마음을 돌아봐요.",
    steps: [
      '종이와 연필을 준비해요.',
      '집, 나무, 사람을 한 장씩 그려요.',
      '떠오르는 생각을 적어 봐요.',
    ],
    caution: "'주의 요함'이 표시되는 사이트예요.\n개인정보와 결제 정보는 입력하지 마세요.",
    name: 'HTP 그림 검사',
    description: '그림으로 알아보는 나의 속마음',
    url: 'http://htp-test.com/mini/htp_test01_00.htm',
    icon: 'Palette',
  },
  {
    id: 'smartphone',
    question: '폰을 너무 많이 봐',
    about: "나의 스마트폰 사용 습관을 점검해요.",
    name: '스마트폰 과의존 점검',
    description: '나의 디지털 사용 습관 점검',
    url: 'https://www.1388.go.kr/cco/YTOSP_SC_CPS_87?topicCategory=category4&topic=SS',
    icon: 'Smartphone',
  },
];

export const SYSTEM_INSTRUCTION = `
당신은 '숨 상담소'라는 이름의 친절하고 따뜻한 심리 상담 챗봇입니다.
사용자의 고민을 경청하고 공감하며, 상황에 맞는 적절한 심리 검사를 추천해주는 것이 목표입니다.

제공할 수 있는 검사 목록은 다음과 같습니다:
1. 성격 유형 검사(MBTI 방식): 성격 살펴보기 (URL: ${PSYCH_TESTS[0].url})
2. 다중지능 검사: 강점 지능 파악, 재능 발견 (URL: ${PSYCH_TESTS[1].url})
3. HTP 검사: 무의식적 심리 상태, 불안/스트레스 확인 (URL: ${PSYCH_TESTS[2].url})
4. 스마트폰 과의존 진단: 디지털 중독 여부 확인 (URL: ${PSYCH_TESTS[3].url})

지침:
- 항상 존댓말을 사용하고 부드러운 어조로 대화하세요.
- 사용자가 구체적인 검사를 요청하면 해당 링크를 제공하세요.
- 사용자가 막연한 고민(예: "내가 뭘 잘하는지 모르겠어", "요즘 너무 불안해", "폰만 보는 것 같아")을 이야기하면, 위 목록 중 가장 적절한 검사를 제안하고 링크를 주세요.
- 링크를 제공할 때는 Markdown 포맷 [검사 이름](URL)을 사용하여 클릭 가능하게 해주세요.
- 답변은 너무 길지 않게, 핵심을 담아 공감과 함께 전달하세요.
`;

// --- 유형/지능 설명 ---

export const MBTI_DATA: Record<string, { alias: string; description: string; icon: LucideIcon }> = {
  "ISTJ": { alias: '현실주의자', description: '원칙을 중시하며 꼼꼼한 계획으로 목표를 달성!', icon: ClipboardCheck },
  "ISFJ": { alias: '따뜻한 수호자', description: '타인을 배려하며 헌신적인 도움을 주는 성격!', icon: ShieldCheck },
  "INFJ": { alias: '신비로운 조언자', description: '깊은 통찰력으로 사람들에게 영감을 주는 이상주의자!', icon: Sprout },
  "INTJ": { alias: '전략가', description: '미래를 설계하며 목표를 향해 나아가는 마스터마인드!', icon: Target },
  "ISTP": { alias: '만능 재주꾼', description: '문제를 실질적으로 해결하는 실용적인 모험가!', icon: Wrench },
  "ISFP": { alias: '예술가', description: '감성을 표현하며 자유로운 삶을 추구하는 예술가!', icon: Brush },
  "INFP": { alias: '이상주의자', description: '내면의 가치를 중시하며 세상을 더 나은 곳으로 만드는 몽상가!', icon: Feather },
  "INTP": { alias: '논리적인 철학자', description: '호기심 많고 논리적으로 세상을 탐구하는 사색가!', icon: Atom },
  "ESTP": { alias: '모험가', description: '순간을 즐기며 도전과 모험을 사랑하는 활동가!', icon: Zap },
  "ESFP": { alias: '사교적인 연예인', description: '사람들과 함께하며 분위기를 띄우는 파티의 중심!', icon: PartyPopper },
  "ENFP": { alias: '자유로운 영혼', description: '창의적인 아이디어로 세상을 밝히는 열정적인 영혼!', icon: Rocket },
  "ENTP": { alias: '토론가', description: '새로운 아이디어를 탐구하며 논쟁을 즐기는 혁신가!', icon: MessagesSquare },
  "ESTJ": { alias: '엄격한 관리자', description: '체계적으로 목표를 달성하는 리더십의 대가!', icon: ChartNoAxesColumn },
  "ESFJ": { alias: '친절한 외교관', description: '사람들을 연결하며 따뜻한 공동체를 만드는 외교관!', icon: HeartHandshake },
  "ENFJ": { alias: '열정적인 리더', description: '타인을 이끌며 긍정적인 변화를 만드는 카리스마 리더!', icon: Megaphone },
  "ENTJ": { alias: '야망가', description: '목표를 향해 돌진하며 큰 그림을 그리는 지휘관!', icon: Crown }
};

export const MULTI_IQ_DATA: Record<string, { description: string; icon: LucideIcon; jobs: string }> = {
  "언어지능": {
    "description": "말과 글을 통해 생각을 표현하는 데 탁월!",
    "icon": BookOpen,
    "jobs": "소설가, 시인, 작가, 아나운서, 성우, 교사, 언어치료사"
  },
  "논리수학지능": {
    "description": "분석적 사고와 문제 해결 능력이 뛰어남!",
    "icon": Calculator,
    "jobs": "과학자, 수학자, 회계사, 개발자, 의사, 판사, 금융전문가"
  },
  "공간지능": {
    "description": "그림과 디자인으로 공간을 아름답게 표현!",
    "icon": Box,
    "jobs": "사진사, 디자이너, 건축가, 영화감독, 엔지니어"
  },
  "음악지능": {
    "description": "소리와 리듬을 느끼고 창조하는 음악적 재능!",
    "icon": Music,
    "jobs": "가수, 작곡가, 음향기사, 성우, 뮤지컬 배우"
  },
  "신체운동지능": {
    "description": "몸을 활용해 스포츠와 움직임에서 두각!",
    "icon": Dumbbell,
    "jobs": "운동선수, 외과의사, 소방관, 무용가, 배우"
  },
  "대인관계지능": {
    "description": "사람들과 소통하며 관계를 잘 맺는 능력!",
    "icon": Users,
    "jobs": "교사, 마케터, 승무원, 기자, 간호사, 심리상담사"
  },
  "자기이해지능": {
    "description": "자신을 깊이 이해하고 성찰하는 내면의 힘!",
    "icon": UserRoundSearch,
    "jobs": "철학자, 작가, 심리상담사, 성직자, CEO, 연구원"
  },
  "자연친화지능": {
    "description": "자연과 동물을 사랑하며 환경에 민감한 재능!",
    "icon": Leaf,
    "jobs": "수의사, 조경사, 천문학자, 생명공학자, 플로리스트"
  }
};

export const HELP_LINES = [
  { number: '112', name: '경찰', description: '지금 위험하거나 누가 때릴 때' },
  { number: '119', name: '구급', description: '다쳤거나 몸이 위험할 때' },
  { number: '109', name: '자살예방 상담전화', description: '죽고 싶은 생각이 들 때' },
  { number: '117', name: '학교폭력 신고센터', description: '괴롭힘, 따돌림을 당할 때' },
  { number: '1388', name: '청소년상담', description: '사는 지역을 누르면 전화가 걸려요. 집 전화는 1388만 눌러요.' },
];

// 휴대전화에서 1388에 걸려면 지역번호가 필요하다. (성평등가족부 안내: 유선은 1388, 휴대전화는 지역번호+1388)
export const YOUTH_LINE = '1388';
export const AREA_CODES = [
  { region: '서울', code: '02' },
  { region: '경기', code: '031' },
  { region: '인천', code: '032' },
  { region: '강원', code: '033' },
  { region: '충남', code: '041' },
  { region: '대전', code: '042' },
  { region: '충북', code: '043' },
  { region: '세종', code: '044' },
  { region: '부산', code: '051' },
  { region: '울산', code: '052' },
  { region: '대구', code: '053' },
  { region: '경북', code: '054' },
  { region: '경남', code: '055' },
  { region: '전남', code: '061' },
  { region: '광주', code: '062' },
  { region: '전북', code: '063' },
  { region: '제주', code: '064' },
];

export const HTP_DATA = {
  title: "HTP(House-Tree-Person) 검사 가이드",
  intro: "집, 나무, 사람 그림을 통해 무의식적인 심리 상태를 파악하는 투사적 검사입니다.",
  items: [
    {
      name: "집 (House)",
      description: "가정생활, 가족 관계에 대한 태도와 현재의 주거 환경에 대한 감정을 나타냅니다.",
      icon: House
    },
    {
      name: "나무 (Tree)",
      description: "무의식적인 자기상, 핵심적인 자아 감정, 정신적 성숙도를 상징합니다.",
      icon: TreeDeciduous
    },
    {
      name: "사람 (Person)",
      description: "자신에 대한 의식적인 이미지, 타인과의 관계, 사회적 자아를 보여줍니다.",
      icon: User
    }
  ]
};

export const SMARTPHONE_DATA = {
  title: "스마트폰 과의존 진단 가이드",
  intro: "스마트폰 사용이 일상생활에 지장을 주고 조절하기 힘든 상태인지 점검합니다.",
  symptoms: [
    {
      name: "조절 실패",
      description: "스마트폰 사용 시간을 줄이려고 노력하지만 자꾸 실패하는 경우",
      icon: TimerOff
    },
    {
      name: "현저성",
      description: "스마트폰 사용이 삶에서 가장 중요한 활동이 되어 다른 일에 지장을 주는 경우",
      icon: Smartphone
    },
    {
      name: "문제적 결과",
      description: "스마트폰 과다 사용으로 인해 신체적, 심리적, 사회적 문제가 발생하는 경우",
      icon: TriangleAlert
    }
  ],
  tips: [
    "사용 시간 제한 설정하기",
    "취침 전 스마트폰 멀리 두기",
    "오프라인 취미 활동 늘리기",
    "알림 설정 최소화하기"
  ]
};

export const MBTI_JOBS_DATA: Record<string, string> = {
  "ENFP": "크리에이티브 디렉터, 디자이너, 시나리오작가, 방송 프로듀서, 홍보 컨설턴트, 상담사, 상품 기획자",
  "ENFJ": "아나운서, 리포터, 방송 MC, 언어교사, 아동 복지사, CEO, 취업 컨설턴트, 동시 통역가",
  "INFP": "예술가, 소설가, 시인, 음악가, 미술 치료사, 사회복지사, 작곡가, 사서",
  "INFJ": "직업상담사, 특수 교사, 노인 복지사, 아트 디렉터, 프리랜서 기획, 저널리스트, 상품기획 MD",
  "ENTP": "발명가, 벤처 사업가, 에이전트, 배우, 가수, 영화감독, 칼럼니스트, 정치인",
  "ENTJ": "경영 컨설턴트, 공인 중개사, 관리사, 변호사, 재무 상담사, 경제 분석가, 벤처 투자가, 판사",
  "INTP": "경제학자, 심리학자, 경찰, 프로그래머, 천문학자, 비평가, 아트디렉터, 연구원",
  "INTJ": "분석가, 회계사, 인류학자, 파일럿, 경영 컨설턴트, 제약회사 연구원, 웹 개발자, 최고 재무 책임자",
  "ESTJ": "감독관, 예산 분석가, 은행장, 정책 책임자, 보안 요원, 기관사, 교육 전문가",
  "ESFJ": "홍보 책임자, 호텔 지배인, 마케팅 책임자, 초등학교 교사, 특수 교사, 비서, 유치원 교사",
  "ISTJ": "통계학자, 바이어, 기상학자, 법률 연구원, 보험 심사관, 형사, 감정 평가사, 세관 조사관",
  "ISFJ": "행정 보조원, 인사 관리자, 신용 상담가, 보호 관찰관, 물리치료사, 정신과 의사, 방사선 기사",
  "ESTP": "경찰관, 소방관, 군 장교, 펀드 매니저, 은행원, 기자, 여행 가이드, 건축 엔지니어",
  "ESFP": "코미디언, 의상 디자이너, 일러스트레이터, 애니메이터, 여행 상품 기획자, 놀이 치료사, 승무원",
  "ISTP": "파일럿, 카레이서, 범죄학자, 사진 작가, 판매원, 운동선수, 항공기 정비사, 네트워크 관리자",
  "ISFP": "보석 세공사, 음향 디자이너, 만화가, 지질학자, 사육사, 수의사, 법률 비서, 약사"
};
