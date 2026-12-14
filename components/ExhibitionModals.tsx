'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  FlaskConical,
  Waves,
  Info,
  MessageSquareText,
  ExternalLink,
  CheckCircle2,
  MapPin,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { OceanImage } from '@/components/OceanImage';
import {
  CORAL_CHAPTERS,
  EXHIBITION_IMAGES,
  LAB_STORIES,
  SPECIES_DATA,
} from '@/lib/species-data';

export type SecondaryModalType = 'lab' | 'coral' | 'about' | 'survey' | null;

const EXTERNAL_PLACEHOLDER_URLS: Record<'lab' | 'coral' | 'about' | 'survey', { en: string; ar: string }> = {
  lab: {
    en: 'https://example.org/smsrc/stories-from-our-lab',
    ar: 'https://example.org/smsrc/ar/stories-from-our-lab',
  },
  coral: {
    en: 'https://example.org/smsrc/coral-story',
    ar: 'https://example.org/smsrc/ar/coral-story',
  },
  about: {
    en: 'https://example.org/smsrc/about',
    ar: 'https://example.org/smsrc/ar/about',
  },
  survey: {
    en: 'https://example.org/smsrc/survey',
    ar: 'https://example.org/smsrc/ar/survey',
  },
};

interface ExhibitionModalsProps {
  activeModal: SecondaryModalType;
  onClose: () => void;
}

export function ExhibitionModals({ activeModal, onClose }: ExhibitionModalsProps) {
  const { locale, isRtl } = useLanguage();
  const [selectedCoralIdx, setSelectedCoralIdx] = useState(0);
  const [rating, setRating] = useState<number>(5);
  const [favoriteSpecies, setFavoriteSpecies] = useState<string>(SPECIES_DATA[0].id);
  const [comment, setComment] = useState('');
  const [surveySubmitted, setSurveySubmitted] = useState(false);

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onClose]);

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(
        window.localStorage.getItem('smsrc_survey_responses') || '[]'
      );
      existing.push({
        rating,
        favoriteSpecies,
        comment: comment.trim(),
        locale,
        submittedAt: new Date().toISOString(),
      });
      window.localStorage.setItem('smsrc_survey_responses', JSON.stringify(existing));
    } catch {
      // Ignore storage errors
    }
    setSurveySubmitted(true);
  };

  const resetSurveyForm = () => {
    setSurveySubmitted(false);
    setComment('');
    setRating(5);
  };

  const activeChapter = CORAL_CHAPTERS[selectedCoralIdx] || CORAL_CHAPTERS[0];

  return (
    <AnimatePresence>
      {activeModal ? (
        <motion.div
          key={activeModal}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-scrim/80 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-surface-container-low text-on-surface border border-primary/40 shadow-2xl"
          >
            {/* LAB STORIES */}
            {activeModal === 'lab' && (
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                      <FlaskConical className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[13px] text-primary">
                        {isRtl ? '02 · محتوى علمي تجريبي' : '02 · Provisional Research Showcase'}
                      </span>
                      <h2 className="font-headline text-[24px] sm:text-[32px] font-bold text-on-surface">
                        {isRtl ? 'قصص من مختبرنا' : 'Stories from Our Lab'}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={isRtl ? 'إغلاق' : 'Close dialog'}
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary active:scale-95 transition-transform shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-lowest">
                  <OceanImage
                    src={EXHIBITION_IMAGES.portalLab}
                    alt={isRtl ? 'باحثون بحريون يراقبون الشعاب' : 'Marine researchers monitoring underwater coral nurseries'}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/30 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 font-body text-[15px] text-on-surface">
                    {isRtl
                      ? 'استكشف الأبحاث الميدانية والمخبرية لحماية النظم البيئية الساحلية في الشارقة والإمارات.'
                      : 'Explore active field and laboratory programs safeguarding coastal ecosystems across Sharjah and the UAE.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {LAB_STORIES.map((story) => (
                    <article
                      key={story.id}
                      className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-4"
                    >
                      <div className="flex flex-col gap-2">
                        <span className="font-mono text-[13px] text-secondary tabular-nums">
                          {story.code} · {story.department[locale]}
                        </span>
                        <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                          {story.title[locale]}
                        </h3>
                        <p className="font-body text-[14px] leading-relaxed text-on-surface-variant">
                          {story.summary[locale]}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-outline-variant/60 font-label text-[13px] text-primary">
                        {story.finding[locale]}
                      </div>
                    </article>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant">
                  <span className="font-label text-[13px] text-on-surface-variant">
                    {isRtl
                      ? 'رابط الموقع الرسمي قابل للتخصيص عبر إعدادات المنصة:'
                      : 'Configurable Official Website Placeholder:'}{' '}
                    <code className="font-mono text-primary">
                      {EXTERNAL_PLACEHOLDER_URLS.lab[locale]}
                    </code>
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[48px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-label font-semibold hover:bg-secondary transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isRtl ? 'العودة للمعرض' : 'Return to Exhibition'}
                  </button>
                </div>
              </div>
            )}

            {/* CORAL STORY */}
            {activeModal === 'coral' && (
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-tertiary-container text-tertiary flex items-center justify-center shrink-0">
                      <Waves className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[13px] text-tertiary">
                        {isRtl ? '03 · حكاية تفاعلية' : '03 · Interactive Reef Narrative'}
                      </span>
                      <h2 className="font-headline text-[24px] sm:text-[32px] font-bold text-on-surface">
                        {isRtl ? 'حكاية المرجان' : 'Coral Story'}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={isRtl ? 'إغلاق' : 'Close dialog'}
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:border-tertiary active:scale-95 transition-transform shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-5 relative min-h-[240px] rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-lowest">
                    <OceanImage
                      src={EXHIBITION_IMAGES.portalCoral}
                      alt={isRtl ? 'شعاب مرجانية صحية' : 'Sunlit coral reef ecosystem'}
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block px-3.5 py-1.5 rounded-full bg-surface-container-lowest/90 border border-tertiary/40 font-mono text-[13px] text-tertiary">
                        {activeChapter.metric[locale]}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {CORAL_CHAPTERS.map((chap, idx) => (
                        <button
                          key={chap.id}
                          type="button"
                          onClick={() => setSelectedCoralIdx(idx)}
                          className={`min-h-[44px] px-4 py-2 rounded-full font-label text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            selectedCoralIdx === idx
                              ? 'bg-tertiary text-on-tertiary'
                              : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:border-tertiary'
                          }`}
                        >
                          {chap.stage}. {chap.title[locale]}
                        </button>
                      ))}
                    </div>

                    <div className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-2.5">
                      <span className="font-mono text-[13px] text-secondary">
                        {activeChapter.subtitle[locale]}
                      </span>
                      <h3 className="font-headline text-[22px] font-bold text-on-surface">
                        {activeChapter.title[locale]}
                      </h3>
                      <p className="font-body text-[16px] leading-relaxed text-on-surface-variant">
                        {activeChapter.description[locale]}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant">
                      <span className="font-label text-[13px] text-on-surface-variant">
                        {isRtl ? 'مرجع قابل للاستبدال:' : 'Placeholder Link:'}{' '}
                        <code className="font-mono text-tertiary">
                          {EXTERNAL_PLACEHOLDER_URLS.coral[locale]}
                        </code>
                      </span>
                      <button
                        type="button"
                        onClick={onClose}
                        className="min-h-[48px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-label font-semibold hover:bg-secondary transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isRtl ? 'إغلاق' : 'Done'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ABOUT THE CENTRE */}
            {activeModal === 'about' && (
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                      <Info className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[13px] text-primary">
                        {isRtl ? 'معلومات المؤسسة (نموذج تجريبي)' : 'Institutional Overview (Provisional Demo)'}
                      </span>
                      <h2 className="font-headline text-[24px] sm:text-[30px] font-bold text-on-surface">
                        {isRtl
                          ? 'مركز الشارقة لعلوم البحار والأبحاث'
                          : 'Sharjah Marine Science Research Centre'}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={isRtl ? 'إغلاق' : 'Close dialog'}
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary active:scale-95 transition-transform shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="font-body text-[16px] leading-relaxed text-on-surface-variant">
                  {isRtl
                    ? 'منصة عرض رقمية تفاعلية مصممة لزوار مركز الشارقة لعلوم البحار والأبحاث لتعريف الجمهور بالتنوع البيولوجي البحري في دولة الإمارات وجهود البحث العلمي والحفاظ على الشعاب المرجانية والسلاحف البحرية.'
                    : 'An interactive digital exhibition showcase designed for visitors to explore UAE marine biodiversity, ongoing coral propagation research, and regional conservation of threatened marine species.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant">
                    <div className="flex items-center gap-2 text-primary mb-1.5">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                      <span className="font-label text-[13px] font-semibold">
                        {isRtl ? 'الموقع' : 'Location'}
                      </span>
                    </div>
                    <p className="font-body text-[14px] text-on-surface">
                      {isRtl ? 'الشارقة وخورفكان، الإمارات العربية المتحدة' : 'Sharjah & Khorfakkan, UAE'}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant">
                    <div className="flex items-center gap-2 text-secondary mb-1.5">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                      <span className="font-label text-[13px] font-semibold">
                        {isRtl ? 'محتوى العرض' : 'Kiosk Edition'}
                      </span>
                    </div>
                    <p className="font-body text-[14px] text-on-surface">
                      {isRtl ? 'ثنائي اللغة (العربية / الإنجليزية) 1920×1080' : 'Bilingual Touch Kiosk · 1920×1080'}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant">
                    <div className="flex items-center gap-2 text-tertiary mb-1.5">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      <span className="font-label text-[13px] font-semibold">
                        {isRtl ? 'حالة المحتوى' : 'Content Status'}
                      </span>
                    </div>
                    <p className="font-body text-[14px] text-on-surface">
                      {isRtl
                        ? 'الشعارات والروابط والنصوص العلمية قابلة للاستبدال'
                        : 'Logos, links & scientific copy are replaceable placeholders'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant">
                  <span className="inline-flex items-center gap-2 font-mono text-[13px] text-primary">
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    {EXTERNAL_PLACEHOLDER_URLS.about[locale]}
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[48px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-label font-semibold hover:bg-secondary transition-colors cursor-pointer"
                  >
                    {isRtl ? 'إغلاق' : 'Close'}
                  </button>
                </div>
              </div>
            )}

            {/* VISITOR SURVEY */}
            {activeModal === 'survey' && (
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-secondary-container text-secondary flex items-center justify-center shrink-0">
                      <MessageSquareText className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[13px] text-secondary">
                        {isRtl ? 'مشاركة الزوار' : 'Visitor Feedback'}
                      </span>
                      <h2 className="font-headline text-[24px] sm:text-[30px] font-bold text-on-surface">
                        {isRtl ? 'استبيان الزوار' : 'Exhibition Visitor Survey'}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={isRtl ? 'إغلاق' : 'Close dialog'}
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary active:scale-95 transition-transform shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {surveySubmitted ? (
                  <div className="p-8 rounded-2xl bg-surface-container border border-secondary/40 flex flex-col items-center text-center gap-4">
                    <CheckCircle2 className="w-12 h-12 text-secondary" aria-hidden="true" />
                    <h3 className="font-headline text-[22px] font-bold text-on-surface">
                      {isRtl ? 'شكراً لمشاركتك رأيك!' : 'Thank You for Visiting!'}
                    </h3>
                    <p className="font-body text-[15px] text-on-surface-variant max-w-md">
                      {isRtl
                        ? 'تم تسجيل تقييمك في هذا العرض التجريبي بنجاح.'
                        : 'Your exhibition feedback has been recorded for this interactive kiosk session.'}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <button
                        type="button"
                        onClick={resetSurveyForm}
                        className="min-h-[48px] px-5 py-2.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label font-semibold hover:border-primary cursor-pointer"
                      >
                        {isRtl ? 'تقييم جديد' : 'Submit Another'}
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="min-h-[48px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-label font-semibold hover:bg-secondary cursor-pointer"
                      >
                        {isRtl ? 'العودة للمعرض' : 'Return to Exhibition'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSurveySubmit} className="flex flex-col gap-5">
                    <div>
                      <label className="block font-label text-[15px] font-semibold text-on-surface mb-2.5">
                        {isRtl
                          ? 'كيف تقيّم تجربتك التفاعلية اليوم؟'
                          : 'How would you rate your experience today?'}
                      </label>
                      <div className="flex flex-wrap gap-2.5">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setRating(num)}
                            className={`min-h-[48px] min-w-[56px] px-4 py-2 rounded-full font-mono text-[15px] font-semibold border transition-colors cursor-pointer ${
                              rating === num
                                ? 'bg-secondary text-on-secondary border-secondary'
                                : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-secondary'
                            }`}
                          >
                            {num} / 5
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="fav-species-select"
                        className="block font-label text-[15px] font-semibold text-on-surface mb-2"
                      >
                        {isRtl
                          ? 'ما هو الكائن البحري المفضل لديك؟'
                          : 'Which marine species inspired you most?'}
                      </label>
                      <select
                        id="fav-species-select"
                        value={favoriteSpecies}
                        onChange={(e) => setFavoriteSpecies(e.target.value)}
                        className="w-full min-h-[50px] px-4 py-2.5 rounded-2xl bg-surface-container border border-outline-variant text-on-surface font-body focus:outline-none focus:border-secondary"
                      >
                        {SPECIES_DATA.map((sp) => (
                          <option key={sp.id} value={sp.id} className="bg-surface-container">
                            {sp.name[locale]} ({sp.scientific})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="survey-comment"
                        className="block font-label text-[15px] font-semibold text-on-surface mb-2"
                      >
                        {isRtl ? 'ملاحظات أو مقترحات (اختياري)' : 'Comments or Suggestions (Optional)'}
                      </label>
                      <textarea
                        id="survey-comment"
                        rows={3}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder={
                          isRtl
                            ? 'شاركنا انطباعك عن المعرض البحري...'
                            : 'Share your thoughts about the marine exhibition...'
                        }
                        className="w-full px-4 py-3 rounded-2xl bg-surface-container border border-outline-variant text-on-surface placeholder:text-outline font-body focus:outline-none focus:border-secondary"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant">
                      <span className="font-mono text-[12px] text-on-surface-variant">
                        {EXTERNAL_PLACEHOLDER_URLS.survey[locale]}
                      </span>
                      <button
                        type="submit"
                        className="min-h-[52px] px-7 py-3 rounded-full bg-secondary text-on-secondary font-label font-semibold hover:bg-primary transition-colors cursor-pointer"
                      >
                        {isRtl ? 'إرسال التقييم' : 'Submit Feedback'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
