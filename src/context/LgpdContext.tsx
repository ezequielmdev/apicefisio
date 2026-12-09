import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export interface LgpdConsent {
  essential: true;
  externalMedia: boolean;
  decidedAt: string;
  version: string;
}

type LegalTab = 'privacy' | 'copyright';

interface LgpdContextValue {
  consent: LgpdConsent | null;
  hasDecided: boolean;
  externalMediaAllowed: boolean;
  preferencesOpen: boolean;
  legalModalTab: LegalTab | null;
  acceptAll: () => void;
  acceptEssentialOnly: () => void;
  savePreferences: (externalMedia: boolean) => void;
  openPreferences: () => void;
  closePreferences: () => void;
  openLegalModal: (tab?: LegalTab) => void;
  closeLegalModal: () => void;
}

const STORAGE_KEY = 'apice_lgpd_consent_v1';
const CONSENT_VERSION = '1.0';

const LgpdContext = createContext<LgpdContextValue | null>(null);

function readStoredConsent(): LgpdConsent | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LgpdConsent>;
    if (
      parsed &&
      parsed.essential === true &&
      typeof parsed.externalMedia === 'boolean' &&
      parsed.version === CONSENT_VERSION
    ) {
      return {
        essential: true,
        externalMedia: parsed.externalMedia,
        decidedAt:
          typeof parsed.decidedAt === 'string'
            ? parsed.decidedAt
            : new Date().toISOString(),
        version: CONSENT_VERSION,
      };
    }
  } catch {
    // Ignore storage read issues in restricted environments
  }
  return null;
}

export function LgpdProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<LgpdConsent | null>(() => {
    if (typeof window === 'undefined') return null;
    return readStoredConsent();
  });
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab | null>(null);

  const persist = useCallback((externalMedia: boolean) => {
    const next: LgpdConsent = {
      essential: true,
      externalMedia,
      decidedAt: new Date().toISOString(),
      version: CONSENT_VERSION,
    };
    setConsent(next);
    setPreferencesOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write issues
    }
  }, []);

  const acceptAll = useCallback(() => persist(true), [persist]);
  const acceptEssentialOnly = useCallback(() => persist(false), [persist]);
  const savePreferences = useCallback(
    (externalMedia: boolean) => persist(externalMedia),
    [persist]
  );

  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);
  const openLegalModal = useCallback(
    (tab: LegalTab = 'privacy') => setLegalModalTab(tab),
    []
  );
  const closeLegalModal = useCallback(() => setLegalModalTab(null), []);

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) setConsent(stored);
  }, []);

  const value: LgpdContextValue = {
    consent,
    hasDecided: consent !== null,
    externalMediaAllowed: consent?.externalMedia ?? false,
    preferencesOpen,
    legalModalTab,
    acceptAll,
    acceptEssentialOnly,
    savePreferences,
    openPreferences,
    closePreferences,
    openLegalModal,
    closeLegalModal,
  };

  return <LgpdContext.Provider value={value}>{children}</LgpdContext.Provider>;
}

export function useLgpd(): LgpdContextValue {
  const ctx = useContext(LgpdContext);
  if (!ctx) {
    throw new Error('useLgpd must be used inside LgpdProvider');
  }
  return ctx;
}
