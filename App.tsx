import React, { useState, useRef, useEffect } from 'react';
import { Send, Home, Info, Brain, Lightbulb, Palette, Smartphone, Bot, Moon, Sun } from 'lucide-react';
import { Message } from './types';
import ChatMessage from './components/ChatMessage';
import InfoModal from './components/InfoModal';
// import { sendMessageToGemini } from './services/geminiService'; // Gemini API 비활성화
import { sendMessageToBot } from './services/ruleBasedService'; // 규칙 기반 챗봇 활성화
import { PSYCH_TESTS } from './constants';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false); // Default to Light Mode

  const lastMessageRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Icon mapping updated to components for responsive sizing
  const iconMap: Record<string, React.ElementType> = {
    'Brain': Brain,
    'Lightbulb': Lightbulb,
    'Palette': Palette,
    'Smartphone': Smartphone,
  };

  // 긴 답변도 처음부터 읽을 수 있게 마지막 메시지의 윗부분으로 이동한다.
  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [messages, isLoading]);

  // Handle Theme Toggle
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText || isLoading) return;

    if (!text) setInputValue('');

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: messageText,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Call Rule-based Bot (No API Cost)
      // returns { text: string, attachment?: ... }
      const response = await sendMessageToBot(messageText);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        timestamp: Date.now(),
        attachment: response.attachment // Pass attachment to message
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Failed to send message", error);
    } finally {
      setIsLoading(false);
      if (window.innerWidth > 768) {
        inputRef.current?.focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-[100dvh] bg-white dark:bg-[#131314] font-sans text-gray-800 dark:text-gray-200 transition-colors duration-200 overflow-hidden">

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full relative bg-white dark:bg-[#131314] overflow-hidden transition-colors duration-200">

        {/* Header (Desktop: Minimal / Mobile: Visible) */}
        <header className="z-20 sticky top-0 bg-white/90 dark:bg-[#131314]/90 backdrop-blur-md transition-colors duration-200">
          {/* Safe Area Spacer */}
          <div className="h-[env(safe-area-inset-top,0px)]" />

          <div className="h-14 lg:h-16 flex items-center justify-between px-4 lg:px-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMessages([])}
                disabled={isLoading}
                className="p-2 -ml-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#333537] hover:text-black dark:hover:text-white transition-colors"
                title="처음으로"
                aria-label="처음으로"
              >
                <Home size={22} />
              </button>
              <div className="font-medium text-gray-700 dark:text-gray-200">
                숨 상담소
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#333537] transition-colors"
                title={isDarkMode ? "라이트 모드로 전환" : "다크 모드로 전환"}
              >
                {isDarkMode ? <Sun size={22} /> : <Moon size={22} />}
              </button>
              <button
                onClick={() => setIsInfoOpen(true)}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#333537] transition-colors"
                title="사용법 보기"
              >
                <Info size={22} />
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-0 custom-scrollbar scroll-smooth relative">

          {messages.length === 0 ? (
            /* Welcome Screen (Gemini Style) */
            <div className="min-h-full flex flex-col items-center justify-center px-4 py-6 md:pb-20">
              <div className="w-full max-w-3xl space-y-8 md:space-y-10">

                {/* Greeting */}
                <div className="space-y-3 md:space-y-5">
                  <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4285f4] via-[#9b72cb] to-[#d96570]">
                      반가워요,
                    </span>
                  </h2>
                  <h2 className="text-2xl md:text-4xl font-semibold text-gray-600 dark:text-gray-300 break-keep">
                    요즘 뭐가 궁금해요?
                  </h2>
                </div>

                {/* 고민을 고르면 검사 소개 카드로 이어진다 */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {PSYCH_TESTS.map((test) => {
                    const Icon = iconMap[test.icon];
                    return (
                      <button
                        key={test.id}
                        onClick={() => handleSendMessage(test.question)}
                        className="text-left p-4 rounded-xl bg-[#f0f4f9] dark:bg-[#1e1f20] hover:bg-[#e2e7eb] dark:hover:bg-[#333537] transition-colors min-h-[max(8rem,21dvh)] md:min-h-36 flex flex-col justify-between gap-3 border border-transparent hover:border-gray-200 dark:hover:border-[#444746]"
                      >
                        <div className="bg-white dark:bg-[#333537] w-12 h-12 md:w-10 md:h-10 rounded-full flex items-center justify-center text-[#0b57d0] dark:text-[#a8c7fa] shadow-sm dark:shadow-none">
                          <Icon className="w-6 h-6 md:w-5 md:h-5" />
                        </div>
                        <div className="break-keep">
                          <div className="font-semibold text-[15px] md:text-base leading-snug mb-1">{test.question}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400 leading-snug">{test.name}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

              </div>
            </div>
          ) : (
            /* Chat Messages */
            <div className="max-w-3xl mx-auto space-y-4 p-4 lg:p-0 pt-2 pb-8">
              {messages.map((msg, index) => (
                <div key={msg.id} ref={index === messages.length - 1 ? lastMessageRef : undefined}>
                  <ChatMessage message={msg} onAsk={handleSendMessage} />
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start w-full mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-white dark:bg-[#1c2c4c] border border-gray-200 dark:border-[#2a3d63] flex items-center justify-center text-[#0b57d0] dark:text-[#a8c7fa]">
                      <Bot size={18} className="animate-pulse" />
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm py-2">
                      생각하는 중...
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Area (Floating) */}
        <div className="p-4 bg-white dark:bg-[#131314] transition-colors duration-200">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-[#f0f4f9] dark:bg-[#1e1f20] rounded-[28px] transition-colors focus-within:bg-[#e9eef6] dark:focus-within:bg-[#28292a] hover:bg-[#e9eef6] dark:hover:bg-[#28292a]">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="고민을 적어 보세요"
                aria-label="고민 입력"
                disabled={isLoading}
                className="w-full pl-6 pr-14 py-4 bg-transparent text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-500 outline-none rounded-[28px]"
              />
              <button
                onClick={() => handleSendMessage()}
                aria-label="보내기"
                disabled={!inputValue.trim() || isLoading}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all duration-200
                  ${!inputValue.trim() || isLoading
                    ? 'text-gray-400 dark:text-gray-500 cursor-not-allowed'
                    : 'text-white bg-[#0b57d0] dark:bg-[#a8c7fa]/20 dark:text-white dark:hover:bg-[#a8c7fa] dark:hover:text-[#0b57d0] hover:bg-[#0b57d0]/90'
                  }`}
              >
                <Send size={20} className="transform rotate-45 mr-0.5 mt-0.5" />
              </button>
            </div>
            <div className="text-center mt-3">
              <p className="text-xs text-gray-600 dark:text-gray-400 break-keep">
                검사는 참고용이에요. 힘들 땐 <a href="tel:1388" className="underline font-medium">청소년상담 1388</a>
              </p>
            </div>
          </div>
        </div>

      </main>

      {/* Info Modal */}
      <InfoModal isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} />
    </div>
  );
}

export default App;