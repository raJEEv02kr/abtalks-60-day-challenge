import React from 'react';
import { GitCommit, Linkedin, Globe, ExternalLink, ShieldCheck, Plus } from 'lucide-react';

interface ProfileLinksProps {
  githubUsername: string;
  linkedinProfile: string;
  portfolioUrl?: string;
  onNavigate: (path: string) => void;
}

export const ProfileLinks: React.FC<ProfileLinksProps> = ({
  githubUsername,
  linkedinProfile,
  portfolioUrl,
  onNavigate,
}) => {
  const cleanGithubUrl = githubUsername
    ? githubUsername.startsWith('http')
      ? githubUsername
      : `https://github.com/${githubUsername}`
    : '';

  const cleanLinkedinUrl = linkedinProfile
    ? linkedinProfile.startsWith('http')
      ? linkedinProfile
      : `https://${linkedinProfile}`
    : '';

  const cleanPortfolioUrl = portfolioUrl
    ? portfolioUrl.startsWith('http')
      ? portfolioUrl
      : `https://${portfolioUrl}`
    : '';

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
            <Globe className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-extrabold text-[#111827] uppercase tracking-wider">
            Developer Links & Social Proof
          </h3>
        </div>
      </div>

      <div className="space-y-2.5">
        {/* GitHub Link */}
        {cleanGithubUrl ? (
          <a
            href={cleanGithubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-[#FAFAF8] hover:bg-white border border-[#E5E7EB] hover:border-[#2563EB] rounded-xl flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#111827] text-white flex items-center justify-center font-bold text-xs shrink-0">
                <GitCommit className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#111827] block group-hover:text-[#2563EB] transition-colors">
                  GitHub Profile
                </span>
                <span className="text-[11px] text-[#6B7280]">
                  @{githubUsername.replace('https://github.com/', '')}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
              <span className="text-[10px] bg-[#DCFCE7] text-[#16A34A] px-2 py-0.5 rounded-full font-bold inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Verified
              </span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>
        ) : (
          <div className="p-3 bg-[#FAFAF8] border border-dashed border-[#E5E7EB] rounded-xl flex items-center justify-between">
            <span className="text-xs text-[#6B7280]">No GitHub handle added yet.</span>
            <button
              onClick={() => onNavigate('/profile/edit')}
              className="text-xs font-bold text-[#2563EB] hover:underline"
            >
              Add GitHub
            </button>
          </div>
        )}

        {/* LinkedIn Link */}
        {cleanLinkedinUrl ? (
          <a
            href={cleanLinkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-[#FAFAF8] hover:bg-white border border-[#E5E7EB] hover:border-[#0A66C2] rounded-xl flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center font-bold text-xs shrink-0">
                <Linkedin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#111827] block group-hover:text-[#0A66C2] transition-colors">
                  LinkedIn Profile
                </span>
                <span className="text-[11px] text-[#6B7280] truncate max-w-[180px] sm:max-w-xs block">
                  {linkedinProfile}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0A66C2]">
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>
        ) : (
          <div className="p-3 bg-[#FAFAF8] border border-dashed border-[#E5E7EB] rounded-xl flex items-center justify-between">
            <span className="text-xs text-[#6B7280]">No LinkedIn profile added yet.</span>
            <button
              onClick={() => onNavigate('/profile/edit')}
              className="text-xs font-bold text-[#2563EB] hover:underline"
            >
              Add LinkedIn
            </button>
          </div>
        )}

        {/* Portfolio Website Link */}
        {cleanPortfolioUrl ? (
          <a
            href={cleanPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-[#FAFAF8] hover:bg-white border border-[#E5E7EB] hover:border-[#2563EB] rounded-xl flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold text-xs shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#111827] block group-hover:text-[#2563EB] transition-colors">
                  Personal Portfolio
                </span>
                <span className="text-[11px] text-[#6B7280]">
                  {portfolioUrl}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>
        ) : (
          <div className="p-3 bg-[#FAFAF8] border border-dashed border-[#E5E7EB] rounded-xl flex items-center justify-between">
            <span className="text-xs text-[#6B7280]">No portfolio site linked.</span>
            <button
              onClick={() => onNavigate('/profile/edit')}
              className="text-xs font-bold text-[#2563EB] hover:underline inline-flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> Add Link
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
