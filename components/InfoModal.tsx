import React from 'react';
import { X, HelpCircle, MessageCircle, ExternalLink, ShieldCheck, Sparkles, Sun, Moon } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onThemeChange: (isDark: boolean) => void;
}

const THEME_OPTIONS = [
  { label: '라이트', isDark: false, Icon: Sun },
  { label: '다크', isDark: true, Icon: Moon },
];

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, isDarkMode, onThemeChange }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#1e1f20] rounded-[2rem] shadow-2xl w-full max-w-lg max-h-[calc(100dvh-2rem)] flex flex-col overflow-hidden relative animate-in zoom-in-95 duration-200 border border-transparent dark:border-[#444746]">

        {/* Header */}
        <div className="flex items-center justify-between p-5 md:p-6 border-b border-gray-100 dark:border-[#444746]/50">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <HelpCircle className="text-[#0b57d0] dark:text-[#a8c7fa]" />
            사용 가이드
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#333537] text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-gray-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">

          <section className="flex items-center justify-between gap-3 whitespace-nowrap">
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">화면 모드</h3>
            <div role="group" aria-label="화면 모드" className="flex p-1 rounded-full bg-[#f0f4f9] dark:bg-[#28292a] border border-gray-200 dark:border-[#444746]">
              {THEME_OPTIONS.map(({ label, isDark, Icon }) => (
                <button
                  key={label}
                  onClick={() => onThemeChange(isDark)}
                  aria-pressed={isDarkMode === isDark}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors ${isDarkMode === isDark
                    ? 'bg-white dark:bg-[#444746] text-[#0b57d0] dark:text-[#a8c7fa] shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                    }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              1. 챗봇과 대화하기
            </h3>
            <div className="flex gap-4 items-start bg-[#f0f4f9] dark:bg-[#28292a] p-4 rounded-2xl border border-gray-200 dark:border-[#444746]">
              <MessageCircle className="text-[#0b57d0] dark:text-[#a8c7fa] mt-1 shrink-0" size={20} />
              <div className="text-sm text-gray-700 dark:text-gray-300 space-y-3 w-full">
                <div className="space-y-1.5 font-medium">
                  <p>"내가 뭘 잘하는지 궁금해"</p>
                  <p>"친구 때문에 속상해"</p>
                  <p>"폰을 너무 많이 봐"</p>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 border-t border-gray-300 dark:border-[#444746]/50 pt-3">
                  맞춤 <span className="text-[#0b57d0] dark:text-[#a8c7fa] font-semibold">검사 링크</span> 및 <span className="text-[#0b57d0] dark:text-[#a8c7fa] font-semibold">검사 소개</span>를 제공합니다.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              2. 제공하는 검사 및 정보
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-[#f0f4f9] dark:bg-[#28292a] border border-gray-200 dark:border-[#444746] p-3 rounded-xl flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400"></span> MBTI 성격 정보
              </div>
              <div className="bg-[#f0f4f9] dark:bg-[#28292a] border border-gray-200 dark:border-[#444746] p-3 rounded-xl flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-green-400"></span> 다중지능 분석
              </div>
              <div className="bg-[#f0f4f9] dark:bg-[#28292a] border border-gray-200 dark:border-[#444746] p-3 rounded-xl flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 dark:bg-orange-400"></span> HTP 그림 검사
              </div>
              <div className="bg-[#f0f4f9] dark:bg-[#28292a] border border-gray-200 dark:border-[#444746] p-3 rounded-xl flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 dark:bg-red-400"></span> 스마트폰 과의존 점검
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              3. 이용 팁
            </h3>
            <div className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex gap-3 items-start">
                <Sparkles size={18} className="text-[#0b57d0] dark:text-[#a8c7fa] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-gray-800 dark:text-gray-200">고민 말하기:</strong><br />
                  고민을 적거나 버튼을 고르면 맞는 검사를 알려 드려요.
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <ExternalLink size={18} className="text-gray-500 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-gray-800 dark:text-gray-200">검사 바로가기:</strong><br />
                  챗봇이 제공하는 링크를 클릭하면 해당 검사 사이트로 이동합니다.
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <ShieldCheck size={18} className="text-gray-500 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-gray-800 dark:text-gray-200">주의사항:</strong><br />
                  검사 결과는 참고용이에요. 마음이 많이 힘들 땐 어른에게 말하거나 청소년상담 1388(휴대전화는 지역번호+1388)에 연락하세요.
                </p>
              </div>
            </div>
          </section>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-[#444746]/50 bg-white dark:bg-[#1e1f20] flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 bg-[#0b57d0] hover:bg-[#0b57d0]/90 dark:bg-[#a8c7fa] dark:hover:bg-[#8ab4f8] text-white dark:text-[#062e6f] font-bold rounded-2xl transition-all active:scale-95"
          >
            확인했어요
          </button>
        </div>

      </div>
    </div>
  );
};

export default InfoModal;