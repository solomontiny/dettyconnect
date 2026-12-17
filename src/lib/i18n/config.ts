export interface CountryConfig {
  code: string;
  name: string;
  flag: string;
  currency: string;
  languages: string[];
  defaultLanguage: string;
}

export interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  locale: string;
}

export const COUNTRIES: CountryConfig[] = [
  {
    code: "NG",
    name: "Nigeria",
    flag: "🇳🇬",
    currency: "NGN",
    languages: ["en"],
    defaultLanguage: "en",
  },
  {
    code: "GH",
    name: "Ghana",
    flag: "🇬🇭",
    currency: "GHS",
    languages: ["en"],
    defaultLanguage: "en",
  },
  {
    code: "GB",
    name: "United Kingdom",
    flag: "🇬🇧",
    currency: "GBP",
    languages: ["en"],
    defaultLanguage: "en",
  },
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    currency: "USD",
    languages: ["en"],
    defaultLanguage: "en",
  },
  {
    code: "CA",
    name: "Canada",
    flag: "🇨🇦",
    currency: "CAD",
    languages: ["en", "fr"],
    defaultLanguage: "en",
  },
  {
    code: "ZA",
    name: "South Africa",
    flag: "🇿🇦",
    currency: "ZAR",
    languages: ["en"],
    defaultLanguage: "en",
  },
];

export const LANGUAGES: LanguageConfig[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "fr", name: "French", nativeName: "Français" },
];

export const CURRENCIES: CurrencyConfig[] = [
  { code: "NGN", symbol: "₦", name: "Nigerian Naira", locale: "en-NG" },
  { code: "GHS", symbol: "GH₵", name: "Ghanaian Cedi", locale: "en-GH" },
  { code: "GBP", symbol: "£", name: "British Pound", locale: "en-GB" },
  { code: "USD", symbol: "$", name: "US Dollar", locale: "en-US" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar", locale: "en-CA" },
  { code: "ZAR", symbol: "R", name: "South African Rand", locale: "en-ZA" },
];

export const DEFAULT_COUNTRY_CODE = "NG";
export const DEFAULT_LANGUAGE_CODE = "en";
export const DEFAULT_CURRENCY_CODE = "NGN";

export function getCountryByCode(code: string): CountryConfig | undefined {
  return COUNTRIES.find((c) => c.code === code);
}

export function getCurrencyByCode(code: string): CurrencyConfig | undefined {
  return CURRENCIES.find((c) => c.code === code);
}

export function getLanguageByCode(code: string): LanguageConfig | undefined {
  return LANGUAGES.find((l) => l.code === code);
}

export function getCurrencyForCountry(countryCode: string): CurrencyConfig {
  const country = getCountryByCode(countryCode);
  if (!country) return getCurrencyByCode(DEFAULT_CURRENCY_CODE)!;
  return getCurrencyByCode(country.currency)!;
}

export function getLanguagesForCountry(countryCode: string): LanguageConfig[] {
  const country = getCountryByCode(countryCode);
  if (!country) return [getLanguageByCode(DEFAULT_LANGUAGE_CODE)!];
  return country.languages
    .map((code) => getLanguageByCode(code)!)
    .filter(Boolean) as LanguageConfig[];
}

export const STORAGE_KEYS = {
  COUNTRY: "dettyconnect_country",
  LANGUAGE: "dettyconnect_language",
  CURRENCY: "dettyconnect_currency",
} as const;

export type UserPreferences = {
  country: string;
  language: string;
  currency: string;
};

export function getDefaultPreferences(): UserPreferences {
  return {
    country: DEFAULT_COUNTRY_CODE,
    language: DEFAULT_LANGUAGE_CODE,
    currency: DEFAULT_CURRENCY_CODE,
  };
}

export function getStoredPreferences(): UserPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const country = localStorage.getItem(STORAGE_KEYS.COUNTRY);
    const language = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    const currency = localStorage.getItem(STORAGE_KEYS.CURRENCY);
    if (country && language && currency) {
      return { country, language, currency };
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function savePreferences(prefs: UserPreferences): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.COUNTRY, prefs.country);
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, prefs.language);
    localStorage.setItem(STORAGE_KEYS.CURRENCY, prefs.currency);

    // Also set cookies for SSR middleware to read on subsequent requests
    const cookieOptions = "path=/; max-age=31536000; SameSite=Lax"; // 1 year
    document.cookie = `${STORAGE_KEYS.COUNTRY}=${prefs.country}; ${cookieOptions}`;
    document.cookie = `${STORAGE_KEYS.LANGUAGE}=${prefs.language}; ${cookieOptions}`;
    document.cookie = `${STORAGE_KEYS.CURRENCY}=${prefs.currency}; ${cookieOptions}`;
  } catch {
    // Ignore storage errors
  }
}

export function getPreferencesFromCookies(
  cookies: Record<string, string>,
): UserPreferences | null {
  const country = cookies[STORAGE_KEYS.COUNTRY];
  const language = cookies[STORAGE_KEYS.LANGUAGE];
  const currency = cookies[STORAGE_KEYS.CURRENCY];
  if (country && language && currency) {
    return { country, language, currency };
  }
  return null;
}

export function formatCurrency(
  amount: number,
  currencyCode: string,
  options: { showSymbol?: boolean; compact?: boolean } = {},
): string {
  const currency = getCurrencyByCode(currencyCode);
  if (!currency) return `${amount.toLocaleString()} ${currencyCode}`;

  const { showSymbol = true, compact = false } = options;

  try {
    const formatter = new Intl.NumberFormat(currency.locale, {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits:
        currencyCode === "NGN" || currencyCode === "GHS" || currencyCode === "ZAR" ? 0 : 2,
      maximumFractionDigits:
        currencyCode === "NGN" || currencyCode === "GHS" || currencyCode === "ZAR" ? 0 : 2,
      notation: compact ? "compact" : "standard",
      compactDisplay: compact ? "short" : undefined,
    });

    const formatted = formatter.format(amount);

    if (!showSymbol) {
      return formatted.replace(currency.symbol, "").trim();
    }

    return formatted;
  } catch {
    return `${currency.symbol}${amount.toLocaleString()}`;
  }
}

export function formatPrice(amount: number, currencyCode: string): string {
  return formatCurrency(amount, currencyCode, { showSymbol: true });
}

export function formatCompactPrice(amount: number, currencyCode: string): string {
  return formatCurrency(amount, currencyCode, { showSymbol: true, compact: true });
}
