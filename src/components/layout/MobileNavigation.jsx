'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import SafeLink from '@/components/common/SafeLink';
import { X, ChevronDown, ChevronRight, Phone, MessageSquare } from 'lucide-react';
import { NAVIGATION_ITEMS, CLINIC_INFO } from '@/data/siteData';
import Logo from '@/components/common/Logo';
import EyeTrackingButton from '@/components/common/EyeTrackingButton';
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

export default function MobileNavigation({
  isOpen,
  onClose
}) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [openAccordions, setOpenAccordions] = useState({});
  const [mounted, setMounted] = useState(false);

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

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const toggleAccordion = (label) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-[9999] lg:hidden flex justify-end"
    >
      {/* Dimmed Blurred Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Drawer Menu */}
      <div className="relative w-full max-w-[320px] xs:max-w-xs sm:max-w-sm bg-white h-full shadow-2xl flex flex-col z-10 overflow-hidden transform transition-transform duration-300 ease-out">
        {/* Top bar with Logo & Close icon */}
        <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between bg-[#F8FAFC]">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-200 active:scale-95 transition-all cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
          {NAVIGATION_ITEMS.map((item) => {
            const hasChildren = item.isDropdown && item.children;
            const isAccordionOpen = openAccordions[item.label];
            const isActive = isItemActive(item);
            const navKey = NAV_KEY_BY_HREF[item.href];
            const itemLabel = navKey ? t.nav[navKey] : item.label;
            const isServicesMenu = item.href === '/services';
            const dropdownTranslations = isServicesMenu
              ? t.navDropdown?.services
              : t.navDropdown?.knowledgeHub;

            if (hasChildren) {
              return (
                <div key={item.label} className="border-b border-slate-100 py-0.5">
                  <div className="w-full flex items-center justify-between min-h-[44px]">
                    <SafeLink
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex-1 py-3 px-2 rounded-md text-base font-semibold hover:text-[#C59B27] transition-colors ${
                        isActive ? 'text-[#C59B27]' : 'text-[#0A1E3F]'
                      }`}
                    >
                      {itemLabel}
                    </SafeLink>
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.label)}
                      aria-expanded={isAccordionOpen}
                      aria-label={`Toggle ${itemLabel} submenu`}
                      className={`p-3 hover:text-[#C59B27] transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center ${
                        isActive ? 'text-[#C59B27]' : 'text-slate-400'
                      }`}
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          isAccordionOpen ? 'rotate-180 text-[#C59B27]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {isAccordionOpen && (
                    <div className="pl-2 pb-2 space-y-1 bg-slate-50/80 rounded-lg p-2 mt-1">
                      {/* Direct Link to Main Page */}
                      <SafeLink
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center justify-between py-2 px-2.5 rounded bg-white text-xs font-bold text-[#C59B27] border border-slate-200/60 shadow-2xs hover:text-[#0A1E3F] transition-colors"
                      >
                        <span>{isServicesMenu ? t.nav.exploreAllServices : itemLabel}</span>
                        <span>→</span>
                      </SafeLink>
                      {item.children.map((child, idx) => {
                        const isChildActive = !child.href.includes('#') && isPathMatch(child.href);
                        const localizedChild = dropdownTranslations?.[idx];
                        const childLabel = localizedChild?.label || child.label;
                        const childDesc = localizedChild?.desc || child.desc;
                        return (
                          <SafeLink
                            key={child.label}
                            href={child.href}
                            onClick={onClose}
                            className={`flex flex-col py-2 px-2.5 rounded text-sm font-medium hover:text-[#0A1E3F] hover:bg-white transition-colors min-h-[44px] justify-center ${
                              isChildActive ? 'bg-white text-[#C59B27]' : 'text-slate-700'
                            }`}
                          >
                            <span className={`font-semibold text-xs ${isChildActive ? 'text-[#C59B27]' : 'text-[#0A1E3F]'}`}>
                              {childLabel}
                            </span>
                            {childDesc && (
                              <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                {childDesc}
                              </span>
                            )}
                          </SafeLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <SafeLink
                key={item.label}
                href={item.href}
                onClick={onClose}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between py-3 px-2 rounded-md text-base font-semibold hover:text-[#C59B27] border-b border-slate-100 transition-colors min-h-[44px] ${
                  isActive ? 'text-[#C59B27]' : 'text-[#0A1E3F]'
                }`}
              >
                <span>{itemLabel}</span>
                <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#C59B27]' : 'text-slate-300'}`} />
              </SafeLink>
            );
          })}
        </nav>

        {/* Bottom Drawer Actions (Pre-book CTA, WhatsApp, Call) */}
        <div className="p-4 border-t border-slate-200 bg-[#F8FAFC] space-y-2.5">
          <EyeTrackingButton
            href="/pre-book"
            to="/pre-book"
            label={t.common.preBookSlot}
            variant="navy"
            size="md"
            className="w-full justify-center shadow-md font-bold text-sm min-h-[46px]"
            onClick={onClose}
            showMobileShortText={false}
          />

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <SafeLink
              href={`https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(
                CLINIC_INFO.whatsappDefaultMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs min-h-[44px] transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.nav.whatsappDrawer}</span>
            </SafeLink>

            <SafeLink
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#0A1E3F] hover:bg-[#16325C] text-white text-xs font-semibold shadow-xs min-h-[44px] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{t.nav.callClinicDrawer}</span>
            </SafeLink>
          </div>

          <div className="text-[10.5px] text-slate-500 text-center pt-0.5">
            {t.nav.drawerFooter}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
