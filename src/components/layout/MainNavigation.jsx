'use client';

import React, { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import SafeLink from '@/components/common/SafeLink';
import { ChevronDown, Menu } from 'lucide-react';
import { NAVIGATION_ITEMS } from '@/data/siteData';
import Logo from '@/components/common/Logo';
import EyeTrackingButton from '@/components/common/EyeTrackingButton';
import EyeLogo from '../EyeLogo';
import { useLanguage } from '@/context/LanguageContext';

const NAV_KEY_BY_HREF = {
  '/': 'home',
  '/about': 'about',
  '/doctors': 'doctors',
  '/services': 'services',
  '/article': 'knowledgeHub',
  '/technology': 'technology',
  '/contact': 'contact'
};

export default function MainNavigation({
  isScrolled = false,
  onOpenMobileMenu
}) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownTimeoutRef = useRef(null);

  const isPathMatch = (href) => {
    if (!href || !pathname) return false;
    const baseHref = href.split('#')[0];
    if (baseHref === '/') return pathname === '/';
    return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
  };

  const isItemActive = (item) => {
    if (isPathMatch(item.href)) return true;
    if (item.children) {
      return item.children.some((child) => isPathMatch(child.href));
    }
    return false;
  };

  const handleMouseEnter = (label) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  return (
    <div
      className={`w-full transition-all duration-300 backdrop-blur-md supports-[backdrop-filter]:bg-white/80 bg-white/95 ${
        isScrolled
          ? 'backdrop-blur-xl supports-[backdrop-filter]:bg-white/85 bg-white/95 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-b border-slate-200/80 py-2 sm:py-2.5'
          : 'border-b border-slate-200/60 shadow-[0_4px_20px_-4px_rgba(10,30,63,0.03)] py-2.5 sm:py-3.5'
      }`}
    >
      <div className="w-full max-w-[1400px] mx-auto px-2.5 xs:px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-1.5 xs:gap-2 sm:gap-4 lg:gap-6">
        <SafeLink
          href="/"
          onClick={(e) => {
            if (pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Nirvaya Eyecare Centre Home"
          className="shrink min-w-0 cursor-pointer inline-flex items-center rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C59B27] transition-transform active:scale-[0.98]"
        >
          <EyeLogo className="h-7 xs:h-8 sm:h-10 lg:h-12 w-auto max-w-[135px] xs:max-w-[160px] sm:max-w-none" />
        </SafeLink>

        <nav
          className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 2xl:gap-3 text-[12.5px] xl:text-[13.5px] 2xl:text-[14px] font-semibold text-[#0A1E3F] whitespace-nowrap min-w-0"
          aria-label="Main Navigation"
        >
          {NAVIGATION_ITEMS.map((item) => {
            const hasChildren = item.isDropdown && item.children;
            const isOpen = activeDropdown === item.label;
            const isActive = isItemActive(item);
            const navKey = NAV_KEY_BY_HREF[item.href];
            const itemLabel = navKey ? t.nav[navKey] : item.label;
            const isServicesMenu = item.href === '/services';
            const dropdownTranslations = isServicesMenu
              ? t.navDropdown?.services
              : t.navDropdown?.knowledgeHub;

            if (hasChildren) {
              return (
                <div
                  key={item.label}
                  className="relative group shrink-0"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <SafeLink
                    href={item.href}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setActiveDropdown(null)}
                    className={`inline-flex items-center whitespace-nowrap gap-1 px-2 xl:px-2.5 py-1.5 rounded-md hover:text-[#C59B27] hover:bg-slate-50 transition-colors focus-visible:ring-2 focus-visible:ring-[#C59B27] cursor-pointer ${
                      isOpen ? 'text-[#C59B27] bg-slate-50' : isActive ? 'text-[#C59B27]' : 'text-[#0A1E3F]'
                    }`}
                  >
                    <span className="whitespace-nowrap">{itemLabel}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C59B27]' : isActive ? 'text-[#C59B27]' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </SafeLink>

                  {/* Dropdown Panel */}
                  {isOpen && (
                    <div
                      role="menu"
                      className={`absolute top-full left-0 mt-2 z-50 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/80 p-3 animate-in fade-in slide-in-from-top-2 duration-150 ${
                        isServicesMenu ? 'w-[520px] grid grid-cols-2 gap-1.5' : 'w-72 flex flex-col space-y-1'
                      }`}
                    >
                      {item.children.map((child, idx) => {
                        const isChildActive = !child.href.includes('#') && isPathMatch(child.href);
                        const localizedChild = dropdownTranslations?.[idx];
                        const childLabel = localizedChild?.label || child.label;
                        const childDesc = localizedChild?.desc || child.desc;
                        return (
                          <SafeLink
                            key={child.label}
                            href={child.href}
                            role="menuitem"
                            onClick={() => setActiveDropdown(null)}
                            className={`flex flex-col p-2.5 rounded-lg hover:bg-[#F8FAFC] group/item border hover:border-slate-100 transition-colors ${
                              isChildActive ? 'bg-[#F8FAFC] border-slate-100' : 'border-transparent'
                            }`}
                          >
                            <span
                              className={`text-xs font-bold group-hover/item:text-[#C59B27] transition-colors flex items-center justify-between ${
                                isChildActive ? 'text-[#C59B27]' : 'text-[#0A1E3F]'
                              }`}
                            >
                              {childLabel}
                              <span
                                className={`w-1.5 h-1.5 rounded-full group-hover/item:bg-[#C59B27] transition-colors ${
                                  isChildActive ? 'bg-[#C59B27]' : 'bg-transparent'
                                }`}
                              />
                            </span>
                            {childDesc && (
                              <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                {childDesc}
                              </span>
                            )}
                          </SafeLink>
                        );
                      })}

                      {isServicesMenu && (
                        <SafeLink
                          href={item.href}
                          role="menuitem"
                          onClick={() => setActiveDropdown(null)}
                          className="col-span-2 mt-1.5 p-2.5 rounded-xl bg-slate-50 hover:bg-[#0A1E3F] text-[#0A1E3F] hover:text-white flex items-center justify-between text-xs font-bold transition-all border border-slate-200/80 group/all"
                        >
                          <span>{t.nav.exploreAllServices}</span>
                          <span className="text-[#C59B27] group-hover/all:translate-x-1 transition-transform font-bold">
                            {t.nav.viewAllServicesArrow}
                          </span>
                        </SafeLink>
                      )}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <SafeLink
                key={item.label}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center whitespace-nowrap px-2 xl:px-2.5 py-1.5 rounded-md hover:text-[#C59B27] hover:bg-slate-50 transition-colors focus-visible:ring-2 focus-visible:ring-[#C59B27] shrink-0 ${
                  isActive ? 'text-[#C59B27]' : 'text-[#0A1E3F]'
                }`}
              >
                <span className="whitespace-nowrap">{itemLabel}</span>
              </SafeLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2.5 shrink-0 ml-auto lg:ml-0">
          {/* Pre-book Page Redirect Button with Interactive Eye Tracking (Always visible on mobile & desktop) */}
          <EyeTrackingButton
            href="/pre-book"
            to="/pre-book"
            label={t.common.preBookSlot}
            shortLabel={t.common.preBook}
            variant="navy"
            size="md"
            showMobileShortText={true}
            ariaLabel={t.nav.preBookAppointment}
          />

          {/* Minimalist Mobile Hamburger Menu Button - Always visible and prominently touchable */}
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open mobile navigation menu"
            className="lg:hidden flex items-center justify-center w-8.5 h-8.5 xs:w-9 xs:h-9 sm:w-10 sm:h-10 text-[#0A1E3F] hover:text-[#C59B27] hover:bg-slate-100/80 active:bg-slate-200/80 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </div>
  );
}
