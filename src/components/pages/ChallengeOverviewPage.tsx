import React, { useState } from 'react';
import { Calendar, Code2, Layers, CheckCircle2, ArrowRight, Flame, Sparkles } from 'lucide-react';
import { Footer } from '../footer/Footer';
import { MOCK_CHALLENGE_DAYS } from '../../data/mockData';

interface ChallengeOverviewPageProps {
  onNavigate: (path: string) => void;
}

export const ChallengeOverviewPage: React.FC<ChallengeOverviewPageProps> = ({ onNavigate }) => {
  const [selectedTrack, setSelectedTrack] = useState<string>('all');

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border-b border-[#E5E7EB] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
            <Layers className="w-3.5 h-3.5" />
            <span>60-DAY CURRICULUM ROADMAP</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            The 60-Day Engineering Challenge
          </h1>

          <p className="text-base sm:text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
            From foundational UI components to complex microservices, rate limiters, and AI pipelines. Inspect all 60 daily build specifications.
          </p>

          {/* Track Filter Tabs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All 60 Missions' },
              { id: 'fullstack', label: 'Fullstack Web' },
              { id: 'frontend', label: 'Frontend Engineering' },
              { id: 'backend', label: 'Backend & Systems' },
              { id: 'ai_ml', label: 'AI & ML Track' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTrack(t.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedTrack === t.id
                    ? 'bg-[#2563EB] text-white shadow-2xs'
                    : 'bg-[#FAFAF8] border border-[#E5E7EB] text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid of 60 Days */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-[#6B7280]">
            <Calendar className="w-4 h-4 text-[#2563EB]" />
            <span>Showing Challenge Days (Day 1 - 60)</span>
          </div>
          <span className="text-xs font-mono text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 rounded-md font-bold">
            Day 12 Active Today
          </span>
        </div>

        {/* Challenge Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 20 }).map((_, idx) => {
            const dayNum = idx + 1;
            const mock = MOCK_CHALLENGE_DAYS[dayNum];

            const title = mock ? mock.title : `Day ${dayNum} Production Build Challenge`;
            const desc = mock ? mock.shortDescription : `Build a production-grade module testing software architecture and asynchronous API workflows.`;
            const effort = mock ? mock.estimatedEffortMinutes : 60;
            const isToday = dayNum === 12;
            const isCompleted = dayNum < 12;

            return (
              <div
                key={dayNum}
                onClick={() => onNavigate(`/day/${dayNum}`)}
                className={`bg-white border rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group ${
                  isToday
                    ? 'border-[#2563EB] ring-2 ring-[#2563EB]/10'
                    : 'border-[#E5E7EB] hover:border-[#2563EB]/40'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-[#FAFAF8] border border-[#E5E7EB] text-[11px] font-mono font-bold text-[#2563EB]">
                      Day {dayNum < 10 ? `0${dayNum}` : dayNum}
                    </span>

                    {isToday && (
                      <span className="px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] text-[10px] font-bold rounded-full border border-[#2563EB]/20 animate-pulse">
                        Today's Mission
                      </span>
                    )}

                    {isCompleted && (
                      <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold rounded-full">
                        Completed
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#2563EB] transition-colors leading-snug">
                    {title}
                  </h3>

                  <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2">
                    {desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#6B7280]">
                  <span>{effort} mins effort</span>
                  <span className="font-bold text-[#2563EB] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    View Task <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on Days 21-60 */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 text-center space-y-2 shadow-2xs">
          <h3 className="text-sm font-bold text-[#111827]">Days 21 through 60 Unlock Sequentially</h3>
          <p className="text-xs text-[#6B7280] max-w-md mx-auto leading-relaxed">
            As your active cohort advances through the 60-day challenge, advanced system architecture tasks unlock daily.
          </p>
        </div>

      </div>

      <Footer onNavigate={onNavigate} showCTA={true} />
    </div>
  );
};
