import {useId, useState} from 'react';
import {ChevronDown} from 'lucide-react';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({items}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#151C25] overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-[17px] sm:text-[18px] font-semibold text-[#F5F7FA] hover:bg-white/[0.03] transition-colors duration-150 min-h-[56px]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#5CB8FF] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-6 pb-6 pt-1 text-[16px] sm:text-[17px] leading-[1.7] text-[#C2CDD8]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
