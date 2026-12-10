import type { LocalizedPageKey } from '../localized-routes';
export type SecondaryLocale = 'de' | 'es' | 'it' | 'ar';
export type EditorialPage = {
  title:string;
  seoTitle?:string;
  description:string;
  intro:string;
  sections:{heading:string;text:string}[];
  links:LocalizedPageKey[];
};
