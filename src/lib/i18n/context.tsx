import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";
import {
  UserPreferences,
  getDefaultPreferences,
  getStoredPreferences,
  savePreferences,
  COUNTRIES,
  LANGUAGES,
  CURRENCIES,
  CountryConfig,
  LanguageConfig,
  CurrencyConfig,
  getCurrencyForCountry,
  getLanguagesForCountry,
  formatCurrency,
  formatPrice,
  formatCompactPrice,
} from "./config";
import {
  translations,
  getTranslation,
  t as translateFn,
  type TranslationKey,
} from "./translations";

interface I18nContextType {
  preferences: UserPreferences;
  setCountry: (countryCode: string) => void;
  setLanguage: (languageCode: string) => void;
  setCurrency: (currencyCode: string) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  formatCurrency: (amount: number, options?: { showSymbol?: boolean; compact?: boolean }) => string;
  formatPrice: (amount: number) => string;
  formatCompactPrice: (amount: number) => string;
  currentCountry: CountryConfig;
  currentLanguage: LanguageConfig;
  currentCurrency: CurrencyConfig;
  availableCountries: CountryConfig[];
  availableLanguages: LanguageConfig[];
  availableCurrencies: CurrencyConfig[];
  countryLanguages: LanguageConfig[];
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function useI18n(): I18nContextType {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}

interface I18nProviderProps {
  children: ReactNode;
  initialPreferences?: UserPreferences;
}

export function I18nProvider({ children, initialPreferences }: I18nProviderProps) {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    if (initialPreferences) return initialPreferences;
    return getStoredPreferences() || getDefaultPreferences();
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!initialPreferences) {
      const stored = getStoredPreferences();
      if (stored) {
        setPreferences(stored);
      }
    }
  }, [initialPreferences]);

  const currentCountry = (COUNTRIES.find((c) => c.code === preferences.country) ??
    COUNTRIES[0]) as CountryConfig;
  const currentLanguage = (LANGUAGES.find((l) => l.code === preferences.language) ??
    LANGUAGES[0]) as LanguageConfig;
  const currentCurrency = (CURRENCIES.find((c) => c.code === preferences.currency) ??
    CURRENCIES[0]) as CurrencyConfig;
  const countryLanguages = getLanguagesForCountry(preferences.country);

  const setCountry = useCallback(
    (countryCode: string) => {
      const country = COUNTRIES.find((c) => c.code === countryCode);
      if (!country) return;

      const newCurrency = getCurrencyForCountry(countryCode).code;
      const newLanguage = country.languages.includes(preferences.language)
        ? preferences.language
        : country.defaultLanguage;

      const newPrefs: UserPreferences = {
        country: countryCode,
        language: newLanguage,
        currency: newCurrency,
      };

      setPreferences(newPrefs);
      savePreferences(newPrefs);
    },
    [preferences.language],
  );

  const setLanguage = useCallback(
    (languageCode: string) => {
      const language = LANGUAGES.find((l) => l.code === languageCode);
      if (!language) return;

      const countryLanguagesList = getLanguagesForCountry(preferences.country);
      if (!countryLanguagesList.some((l) => l.code === languageCode)) {
        return;
      }

      const newPrefs: UserPreferences = {
        ...preferences,
        language: languageCode,
      };

      setPreferences(newPrefs);
      savePreferences(newPrefs);
    },
    [preferences.country],
  );

  const setCurrency = useCallback(
    (currencyCode: string) => {
      const currency = CURRENCIES.find((c) => c.code === currencyCode);
      if (!currency) return;

      const newPrefs: UserPreferences = {
        ...preferences,
        currency: currencyCode,
      };

      setPreferences(newPrefs);
      savePreferences(newPrefs);
    },
    [preferences.country],
  );

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) => {
      return translateFn(preferences.language, key, params);
    },
    [preferences.language],
  );

  const formatCurrencyFn = useCallback(
    (amount: number, options?: { showSymbol?: boolean; compact?: boolean }) => {
      return formatCurrency(amount, preferences.currency, options);
    },
    [preferences.currency],
  );

  const formatPriceFn = useCallback(
    (amount: number) => {
      return formatPrice(amount, preferences.currency);
    },
    [preferences.currency],
  );

  const formatCompactPriceFn = useCallback(
    (amount: number) => {
      return formatCompactPrice(amount, preferences.currency);
    },
    [preferences.currency],
  );

  if (!mounted) {
    const defaultPrefs = initialPreferences || getDefaultPreferences();
    const defaultCountry = (COUNTRIES.find((c) => c.code === defaultPrefs.country) ??
      COUNTRIES[0]) as CountryConfig;
    const defaultLanguage = (LANGUAGES.find((l) => l.code === defaultPrefs.language) ??
      LANGUAGES[0]) as LanguageConfig;
    const defaultCurrency = (CURRENCIES.find((c) => c.code === defaultPrefs.currency) ??
      CURRENCIES[0]) as CurrencyConfig;
    const fallbackValue: I18nContextType = {
      preferences: defaultPrefs,
      t: (key: TranslationKey, params?: Record<string, string | number>) =>
        translateFn(defaultPrefs.language, key, params),
      formatCurrency: (amount: number, options?: { showSymbol?: boolean; compact?: boolean }) =>
        formatCurrency(amount, defaultPrefs.currency, options),
      formatPrice: (amount: number) => formatPrice(amount, defaultPrefs.currency),
      formatCompactPrice: (amount: number) => formatCompactPrice(amount, defaultPrefs.currency),
      currentCountry: defaultCountry,
      currentLanguage: defaultLanguage,
      currentCurrency: defaultCurrency,
      availableCountries: COUNTRIES,
      availableLanguages: LANGUAGES,
      availableCurrencies: CURRENCIES,
      countryLanguages: getLanguagesForCountry(defaultPrefs.country),
      setCountry: () => {},
      setLanguage: () => {},
      setCurrency: () => {},
    };
    return <I18nContext.Provider value={fallbackValue}>{children}</I18nContext.Provider>;
  }

  return (
    <I18nContext.Provider
      value={{
        preferences,
        setCountry,
        setLanguage,
        setCurrency,
        t,
        formatCurrency: formatCurrencyFn,
        formatPrice: formatPriceFn,
        formatCompactPrice: formatCompactPriceFn,
        currentCountry,
        currentLanguage,
        currentCurrency,
        availableCountries: COUNTRIES,
        availableLanguages: LANGUAGES,
        availableCurrencies: CURRENCIES,
        countryLanguages,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}
