'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  Home,
  Pointer,
  Compass,
  RotateCcw,
  Check,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { OceanImage } from '@/components/OceanImage';
import { SpeciesModal } from '@/components/SpeciesModal';
import {
  DEPTH_ZONES,
  EXHIBITION_IMAGES,
  SPECIES_DATA,
} from '@/lib/species-data';

const EXPLORED_STORAGE_KEY = 'smsrc_explored_species';
const EXPLORED_EVENT = 'smsrc-explored-change';
const EMPTY_EXPLORED: string[] = [];
let cachedRawExplored: string | null = null;
let cachedParsedExplored: string[] = EMPTY_EXPLORED;

function subscribeExplored(callback: () => void) {
  window.addEventListener(EXPLORED_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(EXPLORED_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getExploredSnapshot(): string[] {
  try {
    const raw = window.sessionStorage.getItem(EXPLORED_STORAGE_KEY);
    if (raw === cachedRawExplored) {
      return cachedParsedExplored;
    }
    cachedRawExplored = raw;
    if (raw) {
      const parsed = JSON.parse(raw);
      cachedParsedExplored = Array.isArray(parsed) ? parsed : EMPTY_EXPLORED;
      return cachedParsedExplored;
    }
  } catch {
    // Ignore storage errors
  }
  cachedParsedExplored = EMPTY_EXPLORED;
  return cachedParsedExplored;
}

function getServerExploredSnapshot(): string[] {
  return EMPTY_EXPLORED;
}

function writeExploredToStorage(nextIds: string[]) {
  try {
    const serialized = JSON.stringify(nextIds);
    cachedRawExplored = serialized;
    cachedParsedExplored = nextIds;
    window.sessionStorage.setItem(EXPLORED_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event(EXPLORED_EVENT));
}

export function MarineBiodiversityView() {
  const { locale, isRtl, setLocale } = useLanguage();
  const exploredIds = useSyncExternalStore(
    subscribeExplored,
    getExploredSnapshot,
    getServerExploredSnapshot
  );
  const [activeSpeciesIndex, setActiveSpeciesIndex] = useState<number | null>(null);

  const persistExplored = (nextIds: string[]) => {
    writeExploredToStorage(nextIds);
  };

  const openSpeciesModal = (idx: number) => {
    const wrapped = (idx + SPECIES_DATA.length) % SPECIES_DATA.length;
    const sp = SPECIES_DATA[wrapped];
    setActiveSpeciesIndex(wrapped);
    if (!exploredIds.includes(sp.id)) {
      persistExplored([...exploredIds, sp.id]);
    }
  };

  const handleReset = () => {
    persistExplored([]);
  };

  const activeSpecies =
    activeSpeciesIndex !== null ? SPECIES_DATA[activeSpeciesIndex] : null;

  const progressLabel = isRtl
    ? `${exploredIds.length} / ${SPECIES_DATA.length} كائنات مستكشفة`
    : `${exploredIds.length} / ${SPECIES_DATA.length} Species Explored`;

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-surface overflow-x-hidden">
      {/* Desktop / Tablet Aquarium Header */}
      <header className="hidden md:flex relative z-30 w-full px-6 py-4 lg:px-12 lg:py-5 flex-wrap items-center justify-between gap-4 bg-gradient-to-b from-surface via-surface/85 to-transparent">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 min-h-[56px] px-6 py-3 rounded-full bg-surface-container-high text-on-surface border border-outline-variant font-label font-semibold hover:border-primary active:scale-95 transition-transform duration-[120ms]"
          >
            <Home className="w-5 h-5 text-primary" aria-hidden="true" />
            <span className="text-[16px] whitespace-nowrap">
              {isRtl ? 'الرئيسية' : 'Home'}
            </span>
          </Link>

          <div className="flex flex-col">
            <h1 className="font-headline text-[28px] lg:text-[36px] font-bold text-on-surface leading-tight">
              {isRtl ? 'التنوع البيولوجي البحري' : 'Marine Biodiversity'}
            </h1>
            <p className="font-body text-[15px] lg:text-[16px] text-secondary flex items-center gap-2">
              <Pointer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isRtl
                  ? 'المس أحد الكائنات البحرية لاكتشاف قصته'
                  : 'Touch a Marine Species to Discover Its Story'}
              </span>
            </p>
          </div>
        </div>

        {/* Right Controls (Left in RTL): Progress, Reset, Language Switch */}
        <div className="flex flex-wrap items-center gap-3">
          <span
            id="progress-badge"
            role="status"
            className="inline-flex items-center gap-2.5 min-h-[52px] px-5 py-2.5 rounded-full bg-surface-container-high text-secondary border border-secondary/40"
          >
            <Compass className="w-5 h-5 text-secondary" aria-hidden="true" />
            <span
              id="progress-text"
              className="font-mono text-[15px] font-medium tabular-nums whitespace-nowrap"
            >
              {progressLabel}
            </span>
          </span>

          <button
            id="reset-btn"
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-tertiary hover:text-tertiary active:scale-95 transition-transform duration-[120ms] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-[16px] font-semibold">
              {isRtl ? 'إعادة ضبط' : 'Reset'}
            </span>
          </button>

          <div className="inline-flex items-center p-1.5 rounded-full bg-surface-container-low border border-outline-variant">
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`min-h-[44px] px-5 py-2 rounded-full font-label text-[15px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                locale === 'en'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:text-secondary'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLocale('ar')}
              aria-pressed={locale === 'ar'}
              className={`min-h-[44px] px-5 py-2 rounded-full font-label text-[15px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                locale === 'ar'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:text-secondary'
              }`}
            >
              العربية
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Sticky Header */}
      <header className="md:hidden sticky top-0 z-30 w-full px-4 py-3 bg-surface/95 backdrop-blur-sm border-b border-outline-variant flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label={isRtl ? 'الرئيسية' : 'Home'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-high text-primary border border-outline-variant shrink-0"
          >
            <Home className="w-5 h-5" aria-hidden="true" />
          </Link>
          <div className="flex flex-col">
            <h1 className="font-headline text-[20px] font-bold text-on-surface leading-tight">
              {isRtl ? 'التنوع البيولوجي البحري' : 'Marine Biodiversity'}
            </h1>
            <span className="font-mono text-[12px] text-secondary tabular-nums">
              {progressLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            aria-label={isRtl ? 'إعادة ضبط' : 'Reset'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-tertiary hover:text-tertiary cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
            className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-[13px] font-semibold cursor-pointer whitespace-nowrap"
          >
            {locale === 'en' ? 'عربي' : 'EN'}
          </button>
        </div>
      </header>

      {/* Desktop / Tablet Full-Screen Underwater Aquarium Window */}
      <main className="hidden md:block relative flex-1 w-full min-h-[780px] overflow-hidden">
        {/* Reef Panorama Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <OceanImage
            src={EXHIBITION_IMAGES.aquariumPanorama}
            alt=""
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-transparent to-surface/75" />
          <div
            className={`sun-ray absolute -top-24 ${
              isRtl ? 'right-[20%]' : 'left-[20%]'
            } w-64 h-[120%] bg-gradient-to-b from-primary/20 via-secondary/10 to-transparent`}
          />
          <div
            className={`sun-ray absolute -top-24 ${
              isRtl ? 'right-[62%]' : 'left-[62%]'
            } w-56 h-[120%] bg-gradient-to-b from-primary/15 via-secondary/5 to-transparent`}
            style={{ animationDelay: '5s' }}
          />
          <div
            className={`bubble-float absolute bottom-16 ${
              isRtl ? 'right-[28%]' : 'left-[28%]'
            } w-2.5 h-2.5 rounded-full border border-primary/45 bg-primary/10`}
          />
          <div
            className={`bubble-float absolute bottom-10 ${
              isRtl ? 'right-[66%]' : 'left-[66%]'
            } w-3.5 h-3.5 rounded-full border border-secondary/45 bg-secondary/10`}
            style={{ animationDelay: '4s' }}
          />
        </div>

        {/* Depth Zone Indicators */}
        <div
          className={`hidden lg:flex absolute ${
            isRtl ? 'right-6' : 'left-6'
          } top-[16%] bottom-[12%] flex-col justify-between pointer-events-none z-10 text-on-surface-variant/85`}
          aria-hidden="true"
        >
          {DEPTH_ZONES.map((zone) => (
            <span
              key={zone.id}
              className="font-mono text-[13px] font-semibold px-3.5 py-1.5 rounded-full bg-surface-container-lowest/75 border border-outline-variant/60"
            >
              {zone.label[locale]}
            </span>
          ))}
        </div>

        {/* Nine Individually Interactive Marine Species Hotspots */}
        <div id="species-stage" className="relative w-full h-full min-h-[780px] z-20">
          {SPECIES_DATA.map((sp, idx) => {
            const isExplored = exploredIds.includes(sp.id);
            return (
              <button
                key={sp.id}
                type="button"
                data-species-id={sp.id}
                onClick={() => openSpeciesModal(idx)}
                aria-label={
                  isRtl ? `اكتشف ${sp.name.ar}` : `Discover ${sp.name.en}`
                }
                style={{
                  top: sp.top,
                  left: isRtl ? sp.leftAr : sp.leftEn,
                  animationDelay: sp.delay,
                }}
                className="species-float absolute group flex flex-col items-center gap-2 p-2 rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary active:scale-95 transition-transform duration-[120ms] cursor-pointer"
              >
                <div className="relative">
                  <span className="touch-beacon absolute -inset-2 rounded-full border-2 border-secondary/60 pointer-events-none" />
                  <div
                    className={`species-ring relative w-28 h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden border-2 bg-surface-container shadow-lg transition-colors ${
                      isExplored ? 'border-primary' : 'border-secondary/80'
                    }`}
                  >
                    <OceanImage
                      src={sp.image}
                      alt={sp.name[locale]}
                      className="object-cover transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      sizes="160px"
                      fallbackLabel={sp.name[locale]}
                    />
                  </div>
                  {isExplored ? (
                    <span
                      className={`explored-check absolute -top-1 ${
                        isRtl ? '-left-1' : '-right-1'
                      } w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center border-2 border-surface shadow-md`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                    </span>
                  ) : null}
                </div>

                <span className="px-4 py-1.5 rounded-full bg-surface-container-low/95 border border-outline-variant text-on-surface font-label text-[13px] font-semibold whitespace-nowrap shadow-sm">
                  {sp.name[locale]}
                </span>
              </button>
            );
          })}
        </div>
      </main>

      {/* Mobile Vertical Underwater Depth Journey */}
      <main className="md:hidden relative flex-1 w-full px-4 py-5 flex flex-col gap-6">
        <div
          className="absolute inset-0 pointer-events-none select-none opacity-35"
          aria-hidden="true"
        >
          <OceanImage
            src={EXHIBITION_IMAGES.aquariumPanorama}
            alt=""
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <p className="relative z-10 font-body text-[16px] text-secondary flex items-center gap-2">
          <Pointer className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isRtl
              ? 'المس كائناً لاكتشاف قصته'
              : 'Touch a species to discover its story'}
          </span>
        </p>

        {DEPTH_ZONES.map((zone) => {
          const zoneSpecies = SPECIES_DATA.filter(
            (sp) => sp.depthZone === zone.id
          );
          // Match Stitch mobile ordering: 2 grid cards first, then featured full-width card
          const sortedZoneSpecies = [...zoneSpecies].sort(
            (a, b) => Number(Boolean(a.mobileFeatured)) - Number(Boolean(b.mobileFeatured))
          );

          return (
            <section key={zone.id} className="relative z-10 flex flex-col gap-4 last:pb-6">
              <span
                className={`self-start px-3 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant font-mono text-[13px] font-semibold ${zone.accentClass}`}
              >
                {zone.label[locale]}
              </span>

              <div className="grid grid-cols-2 gap-4">
                {sortedZoneSpecies.map((sp) => {
                  const globalIdx = SPECIES_DATA.findIndex((s) => s.id === sp.id);
                  const isExplored = exploredIds.includes(sp.id);

                  if (sp.mobileFeatured) {
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => openSpeciesModal(globalIdx)}
                        className={`col-span-2 flex items-center gap-4 p-3 rounded-[24px] bg-surface-container-low/90 border text-start transition-colors cursor-pointer ${
                          isExplored ? 'border-primary/70' : 'border-outline-variant'
                        }`}
                      >
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-secondary/70 shrink-0 bg-surface-container">
                          <OceanImage
                            src={sp.image}
                            alt={sp.name[locale]}
                            className="object-cover"
                            sizes="80px"
                          />
                          {isExplored ? (
                            <span className="absolute top-0 right-0 w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center border border-surface">
                              <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                            </span>
                          ) : null}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-label text-[16px] font-semibold text-on-surface">
                            {sp.name[locale]}
                          </span>
                          <span
                            dir="ltr"
                            className={`font-body text-[13px] text-secondary italic ${
                              isRtl ? 'text-right' : 'text-left'
                            }`}
                          >
                            {sp.scientific}
                          </span>
                        </div>
                      </button>
                    );
                  }

                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => openSpeciesModal(globalIdx)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-[24px] bg-surface-container-low/90 border transition-colors cursor-pointer ${
                        isExplored ? 'border-primary/70' : 'border-outline-variant'
                      }`}
                    >
                      <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-secondary/70 bg-surface-container">
                        <OceanImage
                          src={sp.image}
                          alt={sp.name[locale]}
                          className="object-cover"
                          sizes="96px"
                        />
                        {isExplored ? (
                          <span className="absolute top-0 right-0 w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center border border-surface">
                            <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                          </span>
                        ) : null}
                      </div>
                      <span className="font-label text-[13px] font-semibold text-on-surface text-center">
                        {(sp.mobileName || sp.name)[locale]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>

      {/* Species Information Modal */}
      <SpeciesModal
        species={activeSpecies}
        currentIndex={activeSpeciesIndex ?? 0}
        totalCount={SPECIES_DATA.length}
        onClose={() => setActiveSpeciesIndex(null)}
        onPrev={() =>
          openSpeciesModal((activeSpeciesIndex ?? 0) - 1)
        }
        onNext={() =>
          openSpeciesModal((activeSpeciesIndex ?? 0) + 1)
        }
      />
    </div>
  );
}
