import {germanEditorial} from './de';
import {spanishEditorial} from './es';
import {italianEditorial} from './it';
import {arabicEditorial} from './ar';
import type {EditorialPage} from './types';
export const editorialLocales = ['de','es','it','ar'] as const;
const pages:Partial<Record<string,Record<string,EditorialPage>>>={de:germanEditorial,es:spanishEditorial,it:italianEditorial,ar:arabicEditorial};
export function localizedEditorial(locale:string,pageKey:string):EditorialPage|undefined {
  return pages[locale]?.[pageKey];
}
