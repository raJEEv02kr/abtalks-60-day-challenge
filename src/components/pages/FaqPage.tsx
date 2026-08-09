import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { Footer } from '../footer/Footer';

interface FaqPageProps {
  onNavigate: (path: string) => void;
}

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'Is the 60-Day Challenge free for college students?',
      answer: 'Yes! ABTalks is 100% free for all college and university students. There are no hidden fees, paid tiers, or paywalled days.',
      category: 'General',
    },
    {
      question: 'What time is the daily submission deadline?',
      answer: 'Daily task submissions close strictly at 11:59 PM IST every evening. Submitting after midnight records a missed day for streak calculation.',
      category: 'Submissions',
    },
    {
      question: 'Can I switch my track midway through the challenge?',
      answer: 'Yes, you can change your active track (e.g., from Frontend to Fullstack) anytime from your profile settings. Your past completed submissions remain credited.',
      category: 'Tracks',
    },
    {
      question: 'How do employers verify my graduate status?',
      answer: 'Employers can visit your public profile link (e.g., /profile). They will see your verified GitHub commits, LinkedIn breakdown links, and permanent graduate badge.',
      category: 'Verification',
    },
    {
      question: 'Can I participate if I am in my first year of college?',
      answer: 'Absolutely! Tasks start with foundational web concepts on Day 1 and gradually scale up. It is designed for students at all skill levels.',
      category: 'Eligibility',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border-b border-[#E5E7EB] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Got Questions? We Have Answers.
          </h1>

          <p className="text-base sm:text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about the ABTalks 60-Day Student Coding Challenge.
          </p>
        </div>
      </div>

      {/* Accordion List */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden transition-all shadow-2xs"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#111827] hover:bg-[#FAFAF8] transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <div className="w-7 h-7 rounded-lg bg-[#FAFAF8] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#2563EB]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#6B7280]" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#6B7280] leading-relaxed border-t border-[#E5E7EB]/60 pt-4 bg-[#FAFAF8]/50">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Footer onNavigate={onNavigate} showCTA={true} />
    </div>
  );
};
