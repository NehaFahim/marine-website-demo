'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Waves,
  Leaf,
  Shield,
  Lightbulb,
  FlaskConical,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { OceanImage } from '@/components/OceanImage';
import type { ConservationSeverity, SpeciesRecord } from '@/lib/species-data';

interface SpeciesModalProps {
  species: SpeciesRecord | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function getSeverityBadgeClass(severity: ConservationSeverity): string {
  switch (severity) {
    case 'critically_endangered':
    case 'endangered':
      return 'bg-tertiary-container text-on-tertiary-container';
    case 'vulnerable':
    case 'near_threatened':
      return 'bg-primary-container text-on-primary-container';
    case 'least_concern':
    default:
      return 'bg-secondary-container text-on-secondary-container';
  }
}

export function SpeciesModal({
  species,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: SpeciesModalProps) {
  const { locale, isRtl, toggleLocale } = useLanguage();

  useEffect(() => {
    if (!species) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (isRtl) onPrev();
        else onNext();
      } else if (e.key === 'ArrowLeft') {
        if (isRtl) onNext();
        else onPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [species, isRtl, onClose, onPrev, onNext]);

  const formattedIndex = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalCount).padStart(2, '0');

  return (
    <AnimatePresence>
      {species ? (
        <motion.div
          key="species-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-scrim/80 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.section
            key={species.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-species-name"
            aria-describedby="modal-species-sci modal-species-desc"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-[32px] bg-surface-container-low text-on-surface border border-primary/45 shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left (Right in RTL): Large High-Quality Species Photograph */}
              <div className="relative lg:col-span-5 min-h-[260px] sm:min-h-[340px] lg:min-h-[580px] bg-surface-container-lowest overflow-hidden">
                <OceanImage
                  src={species.image}
                  alt={species.name[locale]}
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  fallbackLabel={species.name[locale]}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-surface-container-low/35" />

                {/* Provisional Demo Badge */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface-container-lowest/90 border border-outline-variant text-on-surface-variant">
                    <FlaskConical
                      className="w-4 h-4 text-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-[12px] sm:text-[13px] font-semibold">
                      {isRtl
                        ? 'محتوى علمي تجريبي قيد الاعتماد'
                        : 'Provisional Demonstration Content'}
                    </span>
                  </span>
                </div>
              </div>

              {/* Right (Left in RTL): Educational Content */}
              <div className="lg:col-span-7 p-5 sm:p-7 lg:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4 sm:mb-5">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          id="modal-conservation-pill"
                          className={`inline-flex items-center px-3.5 py-1 rounded-full font-label text-[13px] font-semibold ${getSeverityBadgeClass(
                            species.severity
                          )}`}
                        >
                          {isRtl
                            ? `حالة الحفظ: ${species.status.ar}`
                            : `Conservation: ${species.status.en}`}
                        </span>
                        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-high text-primary font-mono text-[13px] font-semibold tabular-nums">
                          {isRtl
                            ? `الكائن ${formattedIndex} من ${formattedTotal}`
                            : `Species ${formattedIndex} of ${formattedTotal}`}
                        </span>
                      </div>

                      <h2
                        id="modal-species-name"
                        className="font-headline text-[24px] sm:text-[32px] lg:text-[36px] font-bold text-on-surface mt-1 leading-tight"
                      >
                        {species.name[locale]}
                      </h2>
                      <p
                        id="modal-species-sci"
                        dir="ltr"
                        className={`font-body text-[17px] sm:text-[18px] font-semibold text-secondary italic ${
                          isRtl ? 'text-right' : 'text-left'
                        }`}
                      >
                        {species.scientific}
                      </p>
                    </div>

                    <button
                      id="modal-close-btn"
                      type="button"
                      onClick={onClose}
                      aria-label={isRtl ? 'إغلاق نافذة الكائن' : 'Close species dialog'}
                      className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary active:scale-95 transition-transform duration-[120ms] shrink-0 cursor-pointer"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Educational Description */}
                  <p
                    id="modal-species-desc"
                    className="font-body text-[16px] lg:text-[18px] leading-relaxed text-on-surface-variant mb-5 sm:mb-6 text-pretty"
                  >
                    {species.description[locale]}
                  </p>

                  {/* 4 Key Educational Fact Panels */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div className="p-4 rounded-[20px] bg-surface-container border border-outline-variant">
                      <div className="flex items-center gap-2 text-primary mb-1.5">
                        <Waves className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label text-[13px] font-semibold">
                          {isRtl ? 'الموطن' : 'Habitat'}
                        </span>
                      </div>
                      <p className="font-body text-[15px] leading-relaxed text-on-surface">
                        {species.habitat[locale]}
                      </p>
                    </div>

                    <div className="p-4 rounded-[20px] bg-surface-container border border-outline-variant">
                      <div className="flex items-center gap-2 text-secondary mb-1.5">
                        <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label text-[13px] font-semibold">
                          {isRtl ? 'الغذاء' : 'Diet'}
                        </span>
                      </div>
                      <p className="font-body text-[15px] leading-relaxed text-on-surface">
                        {species.diet[locale]}
                      </p>
                    </div>

                    <div className="p-4 rounded-[20px] bg-surface-container border border-outline-variant">
                      <div className="flex items-center gap-2 text-tertiary mb-1.5">
                        <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label text-[13px] font-semibold">
                          {isRtl ? 'معلومات الحفظ' : 'Conservation'}
                        </span>
                      </div>
                      <p className="font-body text-[15px] leading-relaxed text-on-surface">
                        {species.conservation[locale]}
                      </p>
                    </div>

                    <div className="p-4 rounded-[20px] bg-surface-container border border-outline-variant">
                      <div className="flex items-center gap-2 text-primary mb-1.5">
                        <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label text-[13px] font-semibold">
                          {isRtl ? 'معلومة شيقة' : 'Interesting Fact'}
                        </span>
                      </div>
                      <p className="font-body text-[15px] leading-relaxed text-on-surface">
                        {species.fact[locale]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Previous & Next Species Navigation */}
                <footer className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-outline-variant">
                  <button
                    id="modal-prev-btn"
                    type="button"
                    onClick={onPrev}
                    className="inline-flex items-center gap-2 min-h-[52px] sm:min-h-[56px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary active:scale-95 transition-transform duration-[120ms] cursor-pointer whitespace-nowrap"
                  >
                    {isRtl ? (
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                    )}
                    <span className="font-label text-[15px] sm:text-[16px] font-semibold">
                      {isRtl ? 'الكائن السابق' : 'Previous Species'}
                    </span>
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={toggleLocale}
                      className="inline-flex items-center justify-center min-h-[52px] sm:min-h-[56px] px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant hover:border-secondary font-label text-[15px] font-semibold cursor-pointer whitespace-nowrap"
                    >
                      {isRtl ? 'English' : 'العربية'}
                    </button>

                    <button
                      id="modal-next-btn"
                      type="button"
                      onClick={onNext}
                      className="inline-flex items-center gap-2 min-h-[52px] sm:min-h-[56px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-primary text-on-primary hover:bg-secondary active:scale-95 transition-transform duration-[120ms] cursor-pointer whitespace-nowrap"
                    >
                      <span className="font-label text-[15px] sm:text-[16px] font-semibold">
                        {isRtl ? 'الكائن التالي' : 'Next Species'}
                      </span>
                      {isRtl ? (
                        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </footer>
              </div>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
