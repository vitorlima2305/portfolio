import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type Project = CollectionEntry<'projects'>;

/** "pt/olist-sales-dashboard" -> "olist-sales-dashboard" */
export function slugOf(entry: Project): string {
  return entry.id.split('/').slice(1).join('/');
}

export function langOf(entry: Project): Lang {
  return entry.id.startsWith('en/') ? 'en' : 'pt';
}

/** Projetos de um idioma, na ordem definida pelo campo `order`. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (entry) => langOf(entry) === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}
