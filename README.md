# 숨 상담소

고민을 고르거나 적으면 어울리는 심리 검사를 소개해 주는 웹 챗봇입니다. PC와 모바일에서 모두 사용할 수 있습니다.

서비스 주소: https://forestcount.vercel.app

## 주요 기능

- **검사 추천**: 입력한 문장의 키워드를 보고 맞는 검사를 골라 소개 카드와 바로가기 버튼을 보여줍니다.
- **유형별 정보**: MBTI 16가지 유형과 8가지 다중지능의 설명, 추천 직업을 카드 안에서 볼 수 있습니다.
- **도움 안내**: 위험 신호가 있는 말에는 검사 대신 112, 119, 109, 117, 1388 연락처를 먼저 보여줍니다.
- **사용 가이드**: 오른쪽 위 안내 버튼에서 사용법을 확인하고 라이트/다크 모드를 고를 수 있습니다.

## 제공하는 검사

| 검사 | 알아볼 수 있는 것 | 입력 예시 |
| --- | --- | --- |
| 성격 검사 (MBTI 방식) | 성격 유형과 강점 | 내 성격이 궁금해 |
| 다중지능 검사 | 재능과 어울리는 진로 | 내 강점이 궁금해 |
| HTP 그림 검사 | 그림으로 돌아보는 마음 | 마음이 복잡해 |
| 스마트폰 과의존 점검 | 스마트폰 사용 습관 | 폰을 너무 많이 봐 |

검사는 외부 사이트에서 새 창으로 열립니다. 결과는 참고용이며 전문 진단을 대체하지 않습니다.

## 기술 스택

- React 19, TypeScript
- Vite
- Tailwind CSS (CDN)
- Lucide React
- Vercel

## 로컬 실행

Node.js 18, 20 또는 22 이상이 필요합니다.

```bash
git clone https://github.com/jpjp92/psyc-test.git
cd psyc-test
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

배포용 파일은 `npm run build`로 만들고, `npm run preview`로 미리 볼 수 있습니다.

## 프로젝트 구조

```
├── App.tsx                    # 메인 화면
├── index.tsx                  # React 진입점
├── index.html                 # HTML, Tailwind 설정
├── constants.ts               # 검사 정보, 유형 설명, 상담 연락처
├── types.ts                   # 타입 정의
├── components/
│   ├── ChatMessage.tsx        # 대화 메시지, 검사 소개 카드
│   ├── TestDetails.tsx        # 검사별 상세 정보
│   └── InfoModal.tsx          # 사용 가이드
└── services/
    ├── ruleBasedService.ts    # 규칙 기반 응답 (사용 중)
    └── geminiService.ts       # Gemini API 연동 (사용 안 함)
```

## 참고

답변은 규칙 기반으로 만들어지므로 API 키가 필요 없고 비용도 들지 않습니다.
