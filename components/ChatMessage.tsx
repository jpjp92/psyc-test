import React from 'react';
import { User, Bot, ExternalLink, Phone } from 'lucide-react';
import { Message, TestId } from '../types';
import TestDetails from './TestDetails';
import { PSYCH_TESTS, HELP_LINES, YOUTH_LINE, AREA_CODES } from '../constants';

interface ChatMessageProps {
  message: Message;
  onAsk: (text: string) => void;
}

const CARD = 'w-full max-w-xl bg-white dark:bg-[#1e1f20] border border-gray-200 dark:border-[#444746] rounded-2xl p-4 md:p-5 shadow-sm';

// 봇 메시지의 **굵게** 표시만 처리한다.
const renderText = (text: string) =>
  text.split(/\*\*(.*?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

const TestCard = ({ testId, select }: { testId: TestId; select?: string }) => {
  const test = PSYCH_TESTS.find(t => t.id === testId)!;
  return (
    <div className={`${CARD} space-y-3`}>
      <div className="break-keep">
        <h4 className="font-bold text-lg text-[#0b57d0] dark:text-[#a8c7fa]">{test.name}</h4>
        <p className="text-sm mt-1 leading-relaxed">{test.about}</p>
        {test.steps && (
          <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm leading-relaxed">
            {test.steps.map(step => <li key={step}>{step}</li>)}
          </ol>
        )}
        {test.caution && (
          <p className="hidden md:block text-sm mt-3 p-3 rounded-xl leading-relaxed whitespace-pre-line bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            {test.caution}
          </p>
        )}
      </div>
      <a
        href={test.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#0b57d0] dark:bg-[#a8c7fa] text-white dark:text-[#062e6f] font-bold text-base hover:opacity-90"
      >
        검사하러 가기 <ExternalLink size={18} />
      </a>
      <p className="text-xs text-center text-gray-600 dark:text-gray-400">새 창이 열려요.</p>
      <TestDetails testId={testId} select={select} />
    </div>
  );
};

const HelpLine = ({ number, name, description }: (typeof HELP_LINES)[number]) => (
  <>
    <Phone size={18} className="shrink-0 text-[#0b57d0] dark:text-[#a8c7fa]" />
    <span className="w-12 shrink-0 font-bold text-lg">{number}</span>
    <span className="break-keep">
      <span className="block font-bold text-sm">{name}</span>
      <span className="block text-xs text-gray-600 dark:text-gray-400">{description}</span>
    </span>
  </>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onAsk }) => {
  const isUser = message.role === 'user';
  const attachment = message.attachment;

  return (
    <div className={`flex flex-col gap-2 w-full mb-6 scroll-mt-4 ${isUser ? 'items-end' : 'items-start'}`}>
      <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse max-w-[90%] md:max-w-[80%]' : 'w-full'}`}>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${isUser
            ? 'bg-gray-200 border-gray-300 text-gray-600 dark:bg-[#444746] dark:border-transparent dark:text-gray-200'
            : 'bg-white border-gray-200 text-[#0b57d0] dark:bg-[#1c2c4c] dark:text-[#a8c7fa] dark:border-[#2a3d63]'}`}
        >
          {isUser ? <User size={18} /> : <Bot size={18} />}
        </div>
        <div
          className={`text-base leading-relaxed whitespace-pre-wrap break-keep ${isUser
            ? 'bg-[#e9eef6] dark:bg-[#28292a] px-5 py-3 rounded-2xl rounded-tr-sm'
            : 'py-1 px-1'}`}
        >
          {isUser ? message.text : renderText(message.text)}
        </div>
      </div>

      {attachment && (
        <div className="md:pl-11 w-full">
          {attachment.type === 'test' && <TestCard testId={attachment.testId} select={attachment.select} />}

          {attachment.type === 'choices' && (
            <div className="flex flex-col items-start gap-2">
              {PSYCH_TESTS.map(test => (
                <button
                  key={test.id}
                  onClick={() => onAsk(test.question)}
                  className="px-4 py-2.5 rounded-full border border-gray-300 dark:border-[#444746] text-sm font-medium hover:bg-[#f0f4f9] dark:hover:bg-[#28292a]"
                >
                  {test.question}
                </button>
              ))}
            </div>
          )}

          {attachment.type === 'help' && (
            <ul className={`${CARD} space-y-2`}>
              {HELP_LINES.map(line => (
                <li key={line.number} className="rounded-xl bg-[#f0f4f9] dark:bg-[#28292a]">
                  {line.number === YOUTH_LINE ? (
                    <>
                      <div className="flex items-center gap-3 p-3"><HelpLine {...line} /></div>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 px-3 pb-3">
                        {AREA_CODES.map(({ region, code }) => (
                          <a
                            key={code}
                            href={`tel:${code}${YOUTH_LINE}`}
                            aria-label={`${region} 청소년상담 ${code}-${YOUTH_LINE} 전화 걸기`}
                            className="py-2.5 rounded-lg text-center text-sm font-medium bg-white dark:bg-[#1e1f20] border border-gray-200 dark:border-[#444746]"
                          >
                            {region}
                          </a>
                        ))}
                      </div>
                    </>
                  ) : (
                    <a href={`tel:${line.number}`} className="flex items-center gap-3 p-3"><HelpLine {...line} /></a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
