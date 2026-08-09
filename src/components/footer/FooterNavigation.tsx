import React from 'react';

interface FooterNavigationProps {
  onNavigate: (path: string) => void;
}

interface LinkItem {
  label: string;
  path?: string;
  externalUrl?: string;
  badge?: string;
}

interface LinkGroup {
  title: string;
  items: LinkItem[];
}

export const FooterNavigation: React.FC<FooterNavigationProps> = ({ onNavigate }) => {
  const groups: LinkGroup[] = [
    {
      title: 'Platform',
      items: [
        { label: 'Home Overview', path: '/' },
        { label: 'About ABTalks', path: '/about' },
        { label: 'How It Works', path: '/how-it-works' },
        { label: '60-Day Curriculum', path: '/challenge' },
      ],
    },
    {
      title: 'Student Product',
      items: [
        { label: 'Student Dashboard', path: '/dashboard' },
        { label: "Today's Mission", path: '/today', badge: 'Active' },
        { label: 'Progress & Journey Map', path: '/progress' },
        { label: 'Verified Build History', path: '/builds' },
        { label: 'Achievements & Badges', path: '/achievements' },
        { label: 'My Profile & Settings', path: '/settings' },
      ],
    },
    {
      title: 'Resources & Support',
      items: [
        { label: 'Student Guidelines', path: '/help' },
        { label: 'Frequently Asked Questions', path: '/faq' },
        { label: 'Contact & Community', path: '/contact' },
        { label: 'Proof of Work Ledger', path: '/profile' },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-8">
      {groups.map((group, groupIdx) => (
        <div key={groupIdx} className="space-y-3">
          <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
            {group.title}
          </h3>
          <ul className="space-y-2">
            {group.items.map((item, itemIdx) => (
              <li key={itemIdx}>
                {item.path ? (
                  <button
                    onClick={() => onNavigate(item.path!)}
                    className="text-xs text-[#6B7280] hover:text-[#2563EB] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 focus:outline-none focus:text-[#2563EB] group text-left"
                  >
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="px-1.5 py-0.2 bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 text-[9px] font-bold rounded">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ) : (
                  <a
                    href={item.externalUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#6B7280] hover:text-[#2563EB] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 focus:outline-none focus:text-[#2563EB]"
                  >
                    <span>{item.label}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
