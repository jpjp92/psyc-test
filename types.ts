export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  attachment?: Attachment;
}

export type TestId = 'mbti' | 'multi-iq' | 'htp' | 'smartphone';

export type Attachment =
  | { type: 'test'; testId: TestId; detail?: { title: string; description: string; jobs?: string } }
  | { type: 'choices' }
  | { type: 'help' };

export interface TestInfo {
  id: TestId;
  question: string;
  about: string;
  notice: string;
  steps?: string[];
  caution?: string;
  name: string;
  description: string;
  url: string;
  icon: string;
}
