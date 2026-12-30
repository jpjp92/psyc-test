import React, { useState } from 'react';
import { Briefcase, Check, ChevronDown, type LucideIcon } from 'lucide-react';
import { TestId } from '../types';
import { MBTI_DATA, MBTI_JOBS_DATA, MULTI_IQ_DATA, HTP_DATA, SMARTPHONE_DATA } from '../constants';

const LABELS: Record<TestId, string> = {
  'mbti': '16가지 유형과 추천 직업',
  'multi-iq': '8가지 지능과 추천 직업',
  'htp': '집·나무·사람의 의미',
  'smartphone': '과의존 신호와 사용 팁',
};

const BOX = 'rounded-xl bg-[#f0f4f9] dark:bg-[#28292a] p-4 break-keep';
const MUTED = 'text-sm leading-relaxed text-gray-600 dark:text-gray-400';

const IconBadge = ({ icon: Icon }: { icon: LucideIcon }) => (
  <span className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-white dark:bg-[#131314] text-[#0b57d0] dark:text-[#a8c7fa]">
    <Icon size={18} strokeWidth={1.75} />
  </span>
);

const Jobs = ({ jobs }: { jobs: string }) => (
  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-[#444746]">
    <p className="flex items-center gap-1.5 text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">
      <Briefcase size={14} /> 추천 직업
    </p>
    <p className={MUTED}>{jobs}</p>
  </div>
);

const Picker = ({ items, selected, onSelect, columns }: {
  items: string[]; selected?: string; onSelect: (item: string) => void; columns: string;
}) => (
  <div className={`grid ${columns} gap-2`}>
    {items.map(item => (
      <button
        key={item}
        onClick={() => onSelect(item)}
        aria-pressed={item === selected}
        className={`py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${item === selected
          ? 'bg-[#0b57d0] text-white dark:bg-[#a8c7fa] dark:text-[#062e6f]'
          : 'bg-[#f0f4f9] dark:bg-[#28292a] hover:bg-[#e2e7eb] dark:hover:bg-[#333537]'}`}
      >
        {item}
      </button>
    ))}
  </div>
);

const MbtiDetails = ({ select }: { select?: string }) => {
  const [type, setType] = useState(select);
  const info = type ? MBTI_DATA[type] : undefined;
  return (
    <>
      <Picker items={Object.keys(MBTI_DATA)} selected={type} onSelect={setType} columns="grid-cols-4" />
      {type && info && (
        <div className={BOX}>
          <div className="flex items-center gap-3">
            <IconBadge icon={info.icon} />
            <p className="font-bold">{type} · {info.alias}</p>
          </div>
          <p className="text-sm mt-2 leading-relaxed">{info.description}</p>
          <Jobs jobs={MBTI_JOBS_DATA[type]} />
        </div>
      )}
    </>
  );
};

const MultiIqDetails = ({ select }: { select?: string }) => {
  const [name, setName] = useState(select);
  const info = name ? MULTI_IQ_DATA[name] : undefined;
  return (
    <>
      <Picker items={Object.keys(MULTI_IQ_DATA)} selected={name} onSelect={setName} columns="grid-cols-2" />
      {info && (
        <div className={BOX}>
          <div className="flex items-center gap-3">
            <IconBadge icon={info.icon} />
            <p className="font-bold">{name}</p>
          </div>
          <p className="text-sm mt-2 leading-relaxed">{info.description}</p>
          <Jobs jobs={info.jobs} />
        </div>
      )}
    </>
  );
};

const GuideItems = ({ items }: { items: { name: string; description: string; icon: LucideIcon }[] }) => (
  <>
    {items.map(item => (
      <div key={item.name} className={`${BOX} flex gap-3`}>
        <IconBadge icon={item.icon} />
        <div>
          <p className="font-bold text-sm">{item.name}</p>
          <p className={`${MUTED} mt-0.5`}>{item.description}</p>
        </div>
      </div>
    ))}
  </>
);

const HtpDetails = () => (
  <>
    <p className={`${MUTED} break-keep`}>{HTP_DATA.intro}</p>
    <GuideItems items={HTP_DATA.items} />
  </>
);

const SmartphoneDetails = () => (
  <>
    <p className={`${MUTED} break-keep`}>{SMARTPHONE_DATA.intro}</p>
    <GuideItems items={SMARTPHONE_DATA.symptoms} />
    <div className={BOX}>
      <p className="font-bold text-sm mb-1">건강한 사용 팁</p>
      <ul className={`${MUTED} space-y-1`}>
        {SMARTPHONE_DATA.tips.map(tip => (
          <li key={tip} className="flex items-center gap-2">
            <Check size={16} className="shrink-0 text-[#0b57d0] dark:text-[#a8c7fa]" /> {tip}
          </li>
        ))}
      </ul>
    </div>
  </>
);

const TestDetails: React.FC<{ testId: TestId; select?: string }> = ({ testId, select }) => {
  const [isOpen, setIsOpen] = useState(Boolean(select));
  return (
    <div className="border-t border-gray-200 dark:border-[#444746] pt-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex items-center justify-between w-full py-2.5 text-sm font-semibold"
      >
        {LABELS[testId]}
        <ChevronDown size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="space-y-2 pt-1">
          {testId === 'mbti' && <MbtiDetails select={select} />}
          {testId === 'multi-iq' && <MultiIqDetails select={select} />}
          {testId === 'htp' && <HtpDetails />}
          {testId === 'smartphone' && <SmartphoneDetails />}
        </div>
      )}
    </div>
  );
};

export default TestDetails;
