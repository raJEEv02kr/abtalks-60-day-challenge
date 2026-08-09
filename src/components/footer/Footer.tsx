import React from 'react';
import { FooterCTA } from './FooterCTA';
import { FooterBrand } from './FooterBrand';
import { FooterNavigation } from './FooterNavigation';
import { FooterSocials } from './FooterSocials';
import { FooterBottom } from './FooterBottom';

interface FooterProps {
  onNavigate: (path: string) => void;
  showCTA?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, showCTA = true }) => {
  return (
    <footer className="bg-[#FAFAF8] border-t border-[#E5E7EB] pt-12 pb-16 md:pb-12 text-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Closing CTA Section */}
        {showCTA && <FooterCTA onNavigate={onNavigate} />}

        {/* Main Footer Layout (Brand + Navigation) */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16 mb-12">
          
          {/* Brand & Socials Column */}
          <div className="space-y-6 shrink-0 lg:max-w-xs">
            <FooterBrand />
            <div className="pt-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF] block mb-2">
                Connect & Follow
              </span>
              <FooterSocials />
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="flex-1">
            <FooterNavigation onNavigate={onNavigate} />
          </div>

        </div>

        {/* Bottom Bar: Copyright, Motto, 60-Day Trail Signature */}
        <FooterBottom />

      </div>
    </footer>
  );
};
