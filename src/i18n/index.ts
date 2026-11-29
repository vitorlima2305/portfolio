import pt from './pt.json';
import en from './en.json';

export const languages = {
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';
export const langs = Object.keys(languages) as Lang[];

// O EN precisa ter exatamente as mesmas chaves do PT. Se faltar algo, o build/TS acusa.
const dictionaries = {
  pt,
  en: en satisfies typeof pt,
};

export type Dictionary = typeof pt;

export function useTranslations(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first === 'en' ? 'en' : defaultLang;
}

/** Caminho da home em cada idioma. */
export function homePath(lang: Lang): string {
  return lang === 'pt' ? '/' : '/en/';
}

/** Caminho de um case em cada idioma. O slug é o mesmo nos dois. */
export function projectPath(lang: Lang, slug: string): string {
  return lang === 'pt' ? `/projetos/${slug}/` : `/en/projects/${slug}/`;
}

/** Arquivo do currículo em /public/cv/. */
export function cvPath(lang: Lang): string {
  return `/cv/vitor-lima-cv-${lang}.pdf`;
}

/** true quando o texto ainda é um placeholder do tipo "[TODO: ...]". */
export function isTodo(value: string | undefined | null): boolean {
  return typeof value === 'string' && value.trim().startsWith('[TODO');
}

/** true quando o valor é um link utilizável (não vazio e não TODO). */
export function isUrl(value: string | undefined | null): value is string {
  return typeof value === 'string' && /^(https?:|mailto:)/.test(value.trim());
}
