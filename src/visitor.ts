/// <reference lib="es2021.intl" />
import { getTimezone } from 'countries-and-timezones';

export const languages = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
  fr: 'Français',
  de: 'Deutsch',
};
type Language = keyof typeof languages;
const examples: Record<Language, string> = {
  en: 'US',
  es: 'ES',
  pt: 'BR',
  fr: 'FR',
  de: 'DE',
};
const regions: Record<string, string> = {
  es: 'ES PE AR BO CL CO CR CU DO EC GQ GT HN MX NI PA PY PR SV UY VE',
  en: 'US GB AU NZ IE SG IN ZA NG KE GH JM TT PH',
  pt: 'PT BR AO MZ CV GW ST TL',
  de: 'DE AT LI',
  fr: 'FR MC SN CI BF BJ GA NE ML CG CD GN RE MQ GP GF',
};
const multilingual: Record<string, string[]> = {
  CA: ['en', 'fr'],
  CH: ['de', 'fr'],
  BE: ['fr', 'de'],
  LU: ['fr', 'de'],
  CM: ['fr', 'en'],
};
const supported = (value: string): value is Language =>
  Object.hasOwnProperty.call(languages, value);
export function detectVisitor(zone: string, locales: readonly string[]) {
  const candidates = getTimezone(zone)?.countries ?? [];
  const preferences = locales
    .map((tag) => tag.split('-')[0].toLowerCase())
    .filter(supported);
  const region = locales
    .map((tag) => tag.split('-').find((part) => /^[A-Z]{2}$/.test(part)))
    .find((code) => code && candidates.some((c) => c === code));
  const country = region || candidates[0];
  const choices = multilingual[country];
  const language = choices
    ? (preferences.find((code) => choices.includes(code)) ?? choices[0])
    : (Object.keys(regions).find((code) =>
        regions[code].split(' ').includes(country),
      ) ??
      preferences[0] ??
      'en');
  return { country, language };
}

export const visitor = detectVisitor(
  Intl.DateTimeFormat().resolvedOptions().timeZone,
  navigator.languages,
);
export function countryName(country: string, language: string) {
  return (
    new Intl.DisplayNames([language], { type: 'region' }).of(country) ?? country
  );
}
export function languageCountry(language: string) {
  if (!supported(language)) return language;
  return visitor.country && visitor.language === language
    ? visitor.country
    : examples[language];
}
export function languageLabel(language: string) {
  if (!supported(language)) return language;
  const country = languageCountry(language);
  return languages[language] + ' · ' + countryName(country, language);
}
