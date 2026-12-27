import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  InvitationCanvas,
  THEME_OPTIONS,
  type InvitationContent,
} from './components/InvitationCanvas';
import type {
  HostContext,
  HostTier,
  IllustrationStyle,
  InvitationLayout,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface InvitationFormState extends Record<string, unknown> {
  introText: string;
  headline: string;
  accentTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  rsvpInfo: string;
  closingMessage: string;
  footerNote: string;
  layout: InvitationLayout;
  illustration: IllustrationStyle;
  showCutLines: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'winter-party-invitation-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: InvitationFormState = {
  introText: 'You are invited to our',
  headline: 'WINTER',
  accentTitle: 'party',
  eventDate: 'DECEMBER 20TH, 2026',
  eventTime: 'Starts at 8:00 PM',
  eventLocation: '123 Frosty Lane, Snowville, CO 80424',
  rsvpInfo: 'RSVP at (555) 234-5678',
  closingMessage: "Let's Celebrate Together!",
  footerNote: 'Hot cocoa, music & cozy sweaters',
  layout: '1-up',
  illustration: 'penguins',
  showCutLines: true,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

const LAYOUT_OPTIONS: Array<{ id: InvitationLayout; label: string }> = [
  { id: '1-up', label: '1-Up Poster' },
  { id: '2-up', label: '2-Up (5×7)' },
  { id: '4-up', label: '4-Up Cards' },
];

const ILLUSTRATION_OPTIONS: Array<{ id: IllustrationStyle; label: string }> = [
  { id: 'penguins', label: 'Penguins' },
  { id: 'snowflakes', label: 'Snowflakes' },
  { id: 'minimal', label: 'Minimal' },
];

function sanitizeString(value: unknown, fallback: string, maxLen: number): string {
  return typeof value === 'string' ? value.slice(0, maxLen) : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: InvitationFormState
): InvitationFormState {
  const layout: InvitationLayout =
    raw.layout === '1-up' || raw.layout === '2-up' || raw.layout === '4-up'
      ? raw.layout
      : defaults.layout;

  const illustration: IllustrationStyle =
    raw.illustration === 'penguins' ||
    raw.illustration === 'snowflakes' ||
    raw.illustration === 'minimal'
      ? raw.illustration
      : defaults.illustration;

  const showCutLines =
    typeof raw.showCutLines === 'boolean' ? raw.showCutLines : defaults.showCutLines;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    introText: sanitizeString(raw.introText, defaults.introText, 40),
    headline: sanitizeString(raw.headline, defaults.headline, 20),
    accentTitle: sanitizeString(raw.accentTitle, defaults.accentTitle, 24),
    eventDate: sanitizeString(raw.eventDate, defaults.eventDate, 34),
    eventTime: sanitizeString(raw.eventTime, defaults.eventTime, 36),
    eventLocation: sanitizeString(raw.eventLocation, defaults.eventLocation, 64),
    rsvpInfo: sanitizeString(raw.rsvpInfo, defaults.rsvpInfo, 48),
    closingMessage: sanitizeString(raw.closingMessage, defaults.closingMessage, 44),
    footerNote: sanitizeString(raw.footerNote, defaults.footerNote, 52),
    layout,
    illustration,
    showCutLines,
    paperSize,
    themeId,
  };
}

function toSafeFilename(headline: string, accentTitle: string): string {
  const combined = `${headline} ${accentTitle} invitation`.trim();
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  const isOnlySuffix = !headline.trim() && !accentTitle.trim();
  return `${isOnlySuffix || !slug ? TOOL_SLUG : slug}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    introText,
    headline,
    accentTitle,
    eventDate,
    eventTime,
    eventLocation,
    rsvpInfo,
    closingMessage,
    footerNote,
    layout,
    illustration,
    showCutLines,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof InvitationFormState>(field: K, value: InvitationFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Invitation reset',
      detail: 'Restored default winter party details, 1-Up Poster layout, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const invitationContent: InvitationContent = useMemo(
    () => ({
      introText,
      headline,
      accentTitle,
      eventDate,
      eventTime,
      eventLocation,
      rsvpInfo,
      closingMessage,
      footerNote,
    }),
    [
      introText,
      headline,
      accentTitle,
      eventDate,
      eventTime,
      eventLocation,
      rsvpInfo,
      closingMessage,
      footerNote,
    ]
  );

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headline, accentTitle);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const inputBaseClass =
    'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

  const controls = (
    <>
      {/* 1. Party Details */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            1. Party Details
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="intro-text" className="text-xs font-medium text-slate-700">
              Intro Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {introText.length}/40
            </span>
          </div>
          <input
            id="intro-text"
            type="text"
            value={introText}
            maxLength={40}
            onChange={(e) => updateFormField('introText', e.target.value)}
            placeholder="You are invited to our"
            className={inputBaseClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="party-headline" className="text-xs font-medium text-slate-700">
                Headline
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headline.length}/20
              </span>
            </div>
            <input
              id="party-headline"
              type="text"
              value={headline}
              maxLength={20}
              onChange={(e) => updateFormField('headline', e.target.value)}
              placeholder="WINTER"
              className={inputBaseClass}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="accent-title" className="text-xs font-medium text-slate-700">
                Accent Title
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {accentTitle.length}/24
              </span>
            </div>
            <input
              id="accent-title"
              type="text"
              value={accentTitle}
              maxLength={24}
              onChange={(e) => updateFormField('accentTitle', e.target.value)}
              placeholder="party"
              className={inputBaseClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="event-date" className="text-xs font-medium text-slate-700">
              Date Banner
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {eventDate.length}/34
            </span>
          </div>
          <input
            id="event-date"
            type="text"
            value={eventDate}
            maxLength={34}
            onChange={(e) => updateFormField('eventDate', e.target.value)}
            placeholder="DECEMBER 20TH, 2026"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="event-time" className="text-xs font-medium text-slate-700">
              Start Time
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {eventTime.length}/36
            </span>
          </div>
          <input
            id="event-time"
            type="text"
            value={eventTime}
            maxLength={36}
            onChange={(e) => updateFormField('eventTime', e.target.value)}
            placeholder="Starts at 8:00 PM"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="event-location" className="text-xs font-medium text-slate-700">
              Location / Address
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {eventLocation.length}/64
            </span>
          </div>
          <input
            id="event-location"
            type="text"
            value={eventLocation}
            maxLength={64}
            onChange={(e) => updateFormField('eventLocation', e.target.value)}
            placeholder="123 Frosty Lane, Snowville, CO 80424"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="rsvp-info" className="text-xs font-medium text-slate-700">
              RSVP Details
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {rsvpInfo.length}/48
            </span>
          </div>
          <input
            id="rsvp-info"
            type="text"
            value={rsvpInfo}
            maxLength={48}
            onChange={(e) => updateFormField('rsvpInfo', e.target.value)}
            placeholder="RSVP at (555) 234-5678"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="closing-message" className="text-xs font-medium text-slate-700">
              Closing Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {closingMessage.length}/44
            </span>
          </div>
          <input
            id="closing-message"
            type="text"
            value={closingMessage}
            maxLength={44}
            onChange={(e) => updateFormField('closingMessage', e.target.value)}
            placeholder="Let's Celebrate Together!"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="footer-note" className="text-xs font-medium text-slate-700">
              Optional Note
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {footerNote.length}/52
            </span>
          </div>
          <input
            id="footer-note"
            type="text"
            value={footerNote}
            maxLength={52}
            onChange={(e) => updateFormField('footerNote', e.target.value)}
            placeholder="Optional dress code, host name, or website"
            className={inputBaseClass}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Layout & Artwork */}
      <section aria-labelledby="section-layout" className="space-y-3.5">
        <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
          2. Layout &amp; Artwork
        </h2>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">Sheet Layout</span>
          <div
            role="group"
            aria-label="Sheet layout"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {LAYOUT_OPTIONS.map((opt) => {
              const isSelected = layout === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('layout', opt.id)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">Illustration Style</span>
          <div
            role="group"
            aria-label="Illustration style"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {ILLUSTRATION_OPTIONS.map((opt) => {
              const isSelected = illustration === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('illustration', opt.id)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {layout !== '1-up' ? (
          <label className="flex items-center gap-2.5 pt-0.5 cursor-pointer select-none min-h-[32px]">
            <input
              type="checkbox"
              checked={showCutLines}
              onChange={(e) => updateFormField('showCutLines', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-slate-900 accent-slate-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            />
            <span className="text-xs font-medium text-slate-700">
              Show dashed trim guides for cutting
            </span>
          </label>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) matte cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          5×7 and quarter-sheet invitation proportions stay exact.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Clean Cardstock Trimming
          </strong>
          For 2-Up (5×7 in) and 4-Up card layouts, enable dashed trim guides and slice smoothly
          with a paper trimmer or ruler.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Crisp Vector Artwork
          </strong>
          Every penguin, snowflake, ribbon banner, and headline exports as pure vector paths for
          sharp home inkjet and print-shop quality.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Winter Party Invitation Maker"
      toolSubtitle="Customize event details, layouts, penguin art & print themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <InvitationCanvas
          content={invitationContent}
          layout={layout}
          illustration={illustration}
          showCutLines={showCutLines}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
