'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Waves,
  FlaskConical,
  Pointer,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Info,
  MessageSquareText,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { OceanImage } from '@/components/OceanImage';
import {
  ExhibitionModals,
  type SecondaryModalType,
} from '@/components/ExhibitionModals';
import { EXHIBITION_IMAGES } from '@/lib/species-data';

export function HomeExhibition() {
  const router = useRouter();
  const { locale, isRtl, setLocale } = useLanguage();
  const [transitioning, setTransitioning] = useState(false);
  const [activeModal, setActiveModal] = useState<SecondaryModalType>(null);

  const handleEnterBiodiversity = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    e.preventDefault();
    setTransitioning(true);
    setTimeout(() => {
      router.push('/biodiversity');
    }, 360);
  };

  return (
    <div
      id="exhibition-root"
      className="relative min-h-screen w-full flex flex-col justify-between bg-surface overflow-hidden"
    >
      {/* Underwater Background Layer */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <OceanImage
          src={EXHIBITION_IMAGES.homepageBg}
          alt=""
          priority
          className="object-cover object-center opacity-85"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-surface/35 to-surface/95" />
        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-surface/85 via-surface/30 to-transparent'
              : 'bg-gradient-to-r from-surface/85 via-surface/30 to-transparent'
          }`}
        />

        {/* Subtle Sunlight Caustic Rays */}
        <div
          className={`sun-ray absolute -top-24 ${
            isRtl ? 'right-[12%]' : 'left-[12%]'
          } w-56 h-[120%] bg-gradient-to-b from-primary/20 via-secondary/10 to-transparent`}
        />
        <div
          className={`sun-ray-delay absolute -top-24 ${
            isRtl ? 'right-[42%]' : 'left-[42%]'
          } w-72 h-[120%] bg-gradient-to-b from-primary/15 via-secondary/5 to-transparent`}
        />

        {/* Gentle Background Fish Silhouette */}
        <svg
          className={`${
            isRtl ? 'fish-swim-rtl right-0' : 'fish-swim left-0'
          } absolute top-[26%] w-24 h-12 text-primary/30`}
          viewBox="0 0 120 50"
          fill="currentColor"
        >
          <path d="M95,25 C75,8 40,8 22,25 C12,18 4,12 2,14 C8,22 8,28 2,36 C4,38 12,32 22,25 C40,42 75,42 95,25 Z" />
        </svg>

        {/* Subtle Floating Bubbles & Particles */}
        <div
          className={`bubble-float absolute bottom-16 ${
            isRtl ? 'right-[18%]' : 'left-[18%]'
          } w-2.5 h-2.5 rounded-full border border-primary/50 bg-primary/10`}
        />
        <div
          className={`bubble-float absolute bottom-8 ${
            isRtl ? 'right-[54%]' : 'left-[54%]'
          } w-3.5 h-3.5 rounded-full border border-secondary/50 bg-secondary/10`}
          style={{ animationDelay: '3.5s' }}
        />
        <div
          className={`bubble-float absolute bottom-24 ${
            isRtl ? 'right-[82%]' : 'left-[82%]'
          } w-2 h-2 rounded-full border border-primary/40 bg-primary/10`}
          style={{ animationDelay: '6.5s' }}
        />
      </div>

      {/* Cinematic Transition Veil */}
      <div
        id="transition-veil"
        className={`fixed inset-0 z-50 bg-surface pointer-events-none transition-opacity duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          transitioning ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Minimal Exhibition Header */}
      <header className="relative z-20 w-full px-4 py-4 sm:px-6 sm:py-5 lg:px-12 lg:pt-8 lg:pb-4 flex flex-wrap items-center justify-between gap-4">
        {/* Institutional Logo Placeholders & Centre Identity */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-[20px] sm:rounded-[24px] bg-surface-container-low border border-outline-variant flex flex-col items-center justify-center text-on-surface-variant shrink-0"
              title={
                isRtl
                  ? 'مساحة مخصصة للشعار الرسمي'
                  : 'Official Institutional Logo Placeholder'
              }
            >
              <Waves className="w-5 h-5 sm:w-6 sm:h-6 text-primary" aria-hidden="true" />
              <span className="hidden sm:block font-label text-[11px] opacity-80 leading-none mt-1">
                {isRtl ? 'الشعار' : 'LOGO'}
              </span>
            </div>
            <div
              className="hidden lg:flex w-14 h-14 rounded-[24px] bg-surface-container-low border border-outline-variant flex-col items-center justify-center text-on-surface-variant shrink-0"
              title={
                isRtl
                  ? 'شعار الجهة الشريكة'
                  : 'Partner Institutional Logo Placeholder'
              }
            >
              <FlaskConical className="w-6 h-6 text-secondary" aria-hidden="true" />
              <span className="font-label text-[11px] opacity-80 leading-none mt-1">
                {isRtl ? 'الإمارات' : 'UAE'}
              </span>
            </div>
          </div>

          {/* Mobile compact brand title vs Tablet/Desktop full bilingual lockup */}
          <span className="sm:hidden font-headline text-[18px] font-semibold text-on-surface leading-tight">
            {isRtl ? 'معرض الشارقة البحري' : 'SMSRC Exhibition'}
          </span>

          <div className="hidden sm:flex flex-col gap-0.5">
            <span className="font-headline text-[18px] lg:text-[24px] font-semibold text-on-surface tracking-tight">
              {isRtl
                ? 'مركز الشارقة لعلوم البحار والأبحاث'
                : 'Sharjah Marine Science Research Centre'}
            </span>
            <span
              className="font-body text-[15px] lg:text-[16px] text-on-surface-variant"
              dir={isRtl ? 'ltr' : 'rtl'}
            >
              {isRtl
                ? 'Sharjah Marine Science Research Centre'
                : 'مركز الشارقة لعلوم البحار والأبحاث'}
            </span>
          </div>
        </div>

        {/* Language Switch */}
        <nav
          aria-label={isRtl ? 'اختيار اللغة' : 'Language selection'}
          className="flex items-center gap-3"
        >
          <div className="inline-flex items-center p-1 sm:p-1.5 rounded-full bg-surface-container-low border border-outline-variant">
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`min-h-[40px] sm:min-h-[48px] px-3.5 sm:px-6 py-1.5 sm:py-2.5 rounded-full font-label font-semibold transition-all duration-[120ms] active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                locale === 'en'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:text-secondary'
              }`}
            >
              <span className="sm:hidden text-[13px]">EN</span>
              <span className="hidden sm:inline text-[16px]">English</span>
            </button>
            <button
              type="button"
              onClick={() => setLocale('ar')}
              aria-pressed={locale === 'ar'}
              className={`min-h-[40px] sm:min-h-[48px] px-3.5 sm:px-6 py-1.5 sm:py-2.5 rounded-full font-label font-bold transition-all duration-[120ms] active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                locale === 'ar'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:text-secondary'
              }`}
            >
              <span className="sm:hidden text-[13px]">عربي</span>
              <span className="hidden sm:inline text-[16px]">العربية</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Main Exhibition Content */}
      <main className="relative z-20 flex-1 w-full px-4 py-3 sm:px-6 sm:py-5 lg:px-12 lg:py-4 flex flex-col justify-center gap-5 sm:gap-7 lg:gap-10 max-w-[1920px] mx-auto">
        {/* Hero Copy */}
        <section className="max-w-3xl flex flex-col gap-3 sm:gap-4">
          <div className="inline-flex items-center gap-2.5 sm:gap-3 self-start px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface-container-low border border-secondary/40">
            <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
              <span className="touch-beacon absolute inline-flex h-full w-full rounded-full bg-secondary" />
              <span className="relative inline-flex rounded-full h-full w-full bg-secondary" />
            </span>
            <span className="font-label text-[13px] sm:text-[16px] font-semibold text-secondary">
              {isRtl ? 'المس للاستكشاف' : 'Touch to Explore'}
            </span>
          </div>

          <h1
            className={`font-display font-bold text-on-surface text-balance ${
              isRtl
                ? 'text-[30px] leading-[40px] lg:text-[60px] lg:leading-[74px]'
                : 'text-[32px] leading-[38px] lg:text-[64px] lg:leading-[72px] lg:tracking-[-1.2px]'
            }`}
          >
            {isRtl
              ? 'اكتشف العجائب تحت سطح الأمواج'
              : 'Discover the Wonders Beneath the Waves'}
          </h1>

          <p
            className={`font-body text-on-surface-variant max-w-2xl text-pretty ${
              isRtl
                ? 'text-[16px] leading-[26px] lg:text-[20px] lg:leading-[32px]'
                : 'text-[16px] leading-[24px] lg:text-[20px] lg:leading-[30px]'
            }`}
          >
            {isRtl
              ? 'استكشف التنوع البيولوجي البحري، وتعرّف على الأبحاث العلمية، وعِش تجربة العالم المدهش في أعماق بحارنا.'
              : 'Explore marine biodiversity, discover scientific research, and experience the fascinating world beneath our oceans.'}
          </p>
        </section>

        {/* Three Immersive Interactive Portals */}
        <section
          aria-label={isRtl ? 'بوابات المعرض الرئيسية' : 'Main Exhibition Portals'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8 items-stretch"
        >
          {/* Portal 01 — Marine Biodiversity (Prioritized) */}
          <a
            id="portal-biodiversity"
            href="/biodiversity"
            onClick={handleEnterBiodiversity}
            className="group relative sm:col-span-2 lg:col-span-6 min-h-[210px] sm:min-h-[280px] lg:min-h-[420px] rounded-[32px] overflow-hidden bg-surface-container border-2 border-secondary/70 flex flex-col justify-end p-5 sm:p-6 lg:p-8 transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            <OceanImage
              src={EXHIBITION_IMAGES.portalBiodiversity}
              alt={
                isRtl
                  ? 'سلحفاة بحرية خضراء تسبح فوق شعاب مرجانية زاهية'
                  : 'Green Sea Turtle swimming over a vibrant coral reef'
              }
              priority
              className="object-cover transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/65 to-transparent" />

            {/* Top Portal Indicator */}
            <div className="hidden sm:flex absolute top-6 left-6 right-6 items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low/90 border border-secondary/50 text-secondary">
                <span className="font-mono text-[15px] font-medium tabular-nums">01</span>
                <span className="font-label text-[13px] font-semibold">
                  {isRtl ? 'حوض تفاعلي' : 'Interactive Aquarium'}
                </span>
              </span>
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-secondary text-on-secondary transition-transform duration-[120ms] group-hover:scale-105">
                <Pointer className="w-6 h-6" aria-hidden="true" />
              </span>
            </div>

            {/* Bottom Portal Content */}
            <div className="relative z-10 flex flex-col gap-1.5 sm:gap-2 max-w-xl">
              <span className="sm:hidden font-mono text-[13px] text-secondary tabular-nums">
                {isRtl ? '01 • حوض تفاعلي' : '01 • Interactive Aquarium'}
              </span>
              <h2 className="font-headline text-[24px] lg:text-[36px] font-bold text-on-surface leading-tight">
                {isRtl ? 'التنوع البيولوجي البحري' : 'Marine Biodiversity'}
              </h2>
              <p className="font-body text-[16px] lg:text-[20px] text-on-surface-variant">
                {isRtl
                  ? 'اكتشف الكائنات المدهشة في مياهنا.'
                  : 'Discover the incredible species beneath our waters.'}
              </p>
              <div className="hidden lg:inline-flex mt-3 items-center gap-2 self-start px-5 py-2.5 rounded-full bg-primary text-on-primary font-label font-semibold">
                <span className="text-[16px]">
                  {isRtl ? 'ادخل نافذة الأعماق' : 'Enter Underwater Window'}
                </span>
                {isRtl ? (
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
            </div>
          </a>

          {/* Portal 02 — Stories from Our Lab */}
          <button
            id="portal-lab"
            type="button"
            onClick={() => setActiveModal('lab')}
            className="group relative lg:col-span-3 min-h-[150px] sm:min-h-[240px] lg:min-h-[420px] rounded-[32px] overflow-hidden bg-surface-container border border-outline-variant hover:border-primary flex flex-col justify-end p-5 lg:p-7 text-start transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary cursor-pointer"
          >
            <OceanImage
              src={EXHIBITION_IMAGES.portalLab}
              alt={
                isRtl
                  ? 'باحثون بحريون يراقبون أجهزة الرصد العلمي تحت الماء'
                  : 'Marine scientists monitoring underwater coral nursery instruments'
              }
              className="object-cover transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-transparent" />

            <div className="hidden lg:flex absolute top-6 left-6 right-6 items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low/90 border border-outline-variant text-primary">
                <span className="font-mono text-[15px] font-medium tabular-nums">02</span>
              </span>
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant text-primary">
                <ExternalLink className="w-5 h-5" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-1.5">
              <span className="lg:hidden self-start px-3 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant font-mono text-[13px] text-primary tabular-nums">
                02
              </span>
              <h2 className="font-headline text-[18px] sm:text-[24px] font-semibold text-on-surface">
                {isRtl ? 'قصص من مختبرنا' : 'Stories from Our Lab'}
              </h2>
              <p className="hidden sm:block font-body text-[16px] text-on-surface-variant">
                {isRtl
                  ? 'استكشف العلم وراء الاكتشافات البحرية.'
                  : 'Explore the science behind marine discovery.'}
              </p>
            </div>
          </button>

          {/* Portal 03 — Coral Story */}
          <button
            id="portal-coral"
            type="button"
            onClick={() => setActiveModal('coral')}
            className="group relative lg:col-span-3 min-h-[150px] sm:min-h-[240px] lg:min-h-[420px] rounded-[32px] overflow-hidden bg-surface-container border border-outline-variant hover:border-tertiary flex flex-col justify-end p-5 lg:p-7 text-start transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary cursor-pointer"
          >
            <OceanImage
              src={EXHIBITION_IMAGES.portalCoral}
              alt={
                isRtl
                  ? 'شعاب مرجانية صحية زاهية في مياه فيروزية صافية'
                  : 'Vibrant sunlit coral reef ecosystem in clear turquoise water'
              }
              className="object-cover transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-transparent" />

            <div className="hidden lg:flex absolute top-6 left-6 right-6 items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low/90 border border-outline-variant text-tertiary">
                <span className="font-mono text-[15px] font-medium tabular-nums">03</span>
              </span>
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant text-tertiary">
                <ExternalLink className="w-5 h-5" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-1.5">
              <span className="lg:hidden self-start px-3 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant font-mono text-[13px] text-tertiary tabular-nums">
                03
              </span>
              <h2 className="font-headline text-[18px] sm:text-[24px] font-semibold text-on-surface">
                {isRtl ? 'حكاية المرجان' : 'Coral Story'}
              </h2>
              <p className="hidden sm:block font-body text-[16px] text-on-surface-variant">
                {isRtl
                  ? 'اكتشف العالم المذهل للنظم البيئية للشعاب المرجانية.'
                  : 'Discover the remarkable world of coral ecosystems.'}
              </p>
            </div>
          </button>
        </section>
      </main>

      {/* Bottom Secondary Navigation Bar */}
      <div className="relative z-20 w-full px-4 py-4 sm:px-6 sm:py-5 lg:px-12 lg:pb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 sm:flex-initial items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setActiveModal('about')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 sm:gap-3 min-h-[48px] sm:min-h-[56px] px-4 sm:px-7 py-2.5 sm:py-3 rounded-full bg-surface-container-high text-on-surface border border-outline-variant font-label font-semibold hover:border-primary active:scale-95 transition-transform duration-[120ms] cursor-pointer whitespace-nowrap"
          >
            <Info className="w-5 h-5 text-primary" aria-hidden="true" />
            <span className="text-[13px] sm:text-[16px]">
              {isRtl ? 'عن المركز' : 'About the Centre'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('survey')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 sm:gap-3 min-h-[48px] sm:min-h-[56px] px-4 sm:px-7 py-2.5 sm:py-3 rounded-full bg-surface-container-high text-on-surface border border-outline-variant font-label font-semibold hover:border-secondary active:scale-95 transition-transform duration-[120ms] cursor-pointer whitespace-nowrap"
          >
            <MessageSquareText className="w-5 h-5 text-secondary" aria-hidden="true" />
            <span className="text-[13px] sm:text-[16px]">
              {isRtl ? 'استبيان الزوار' : 'Survey'}
            </span>
          </button>
        </div>

        <p className="hidden lg:block font-label text-[13px] font-semibold text-on-surface-variant">
          {isRtl
            ? 'منصة تفاعلية للمعرض البحري • محتوى تجريبي قيد الاعتماد الرسمي'
            : 'Interactive Marine Exhibition Kiosk • Provisional Demo Content'}
        </p>
      </div>

      <ExhibitionModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
