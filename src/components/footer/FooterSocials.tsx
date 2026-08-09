import React from 'react';
import { GitCommit, Linkedin, Twitter, Globe } from 'lucide-react';

export const FooterSocials: React.FC = () => {
  const socials = [
    {
      name: 'GitHub',
      icon: GitCommit,
      url: 'https://github.com',
      ariaLabel: 'ABTalks GitHub Organization',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com',
      ariaLabel: 'ABTalks LinkedIn Community',
    },
    {
      name: 'Twitter / X',
      icon: Twitter,
      url: 'https://twitter.com',
      ariaLabel: 'ABTalks Twitter Updates',
    },
    {
      name: 'Official Website',
      icon: Globe,
      url: 'https://abtalks.dev',
      ariaLabel: 'ABTalks Main Portal',
    },
  ];

  return (
    <div className="flex items-center gap-2">
      {socials.map((soc, idx) => {
        const IconComponent = soc.icon;
        return (
          <a
            key={idx}
            href={soc.url}
            target="_blank"
            rel="noreferrer"
            aria-label={soc.ariaLabel}
            className="w-8 h-8 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#2563EB]/40 hover:bg-[#FAFAF8] text-[#6B7280] hover:text-[#2563EB] flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            title={soc.name}
          >
            <IconComponent className="w-4 h-4" />
          </a>
        );
      })}
    </div>
  );
};
