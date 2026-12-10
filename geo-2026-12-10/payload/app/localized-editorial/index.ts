import {germanEditorial} from './de';
import {spanishEditorial} from './es';
import type {EditorialPage} from './types';
export const editorialLocales = ['de','es'] as const;
const pages:Partial<Record<string,Record<string,EditorialPage>>>={de:germanEditorial,es:spanishEditorial};
export function localizedEditorial(locale:string,pageKey:string):EditorialPage|undefined {
  return pages[locale]?.[pageKey];
}
