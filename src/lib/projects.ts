import { getCollection, type CollectionEntry } from 'astro:content';
import { areas } from '../site';

export type Project = CollectionEntry<'projects'>;

/** Published projects, sorted by `order`. Drafts show only in dev. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const projectUrl = (p: Project) => `/projects/${p.id}/`;

/** Projects with a page of their own. The others appear on the cards only. */
export const withPage = (projects: Project[]) => projects.filter((p) => p.data.page);

/** Badge text, from least to most finished; undefined when a project shows no badge. */
export const statusLabel = (p: Project) =>
  p.data.status && ({
    'in-progress': 'In progress',
    prototype: 'Prototype',
    'bench-tested': 'Bench-tested',
    'field-tested': 'Field-tested',
    complete: 'Complete',
  })[p.data.status];

/** The year. Work in progress shows an "In progress" badge instead (see StatusBadge). */
export const whenLabel = (p: Project) => p.data.year;

/** The project's areas in the order listed in site.ts, e.g. "Embedded · Control". */
export const areaLabel = (p: Project) => areas.filter((a) => a !== 'Other' && p.data.areas.includes(a)).join(' · ');

/** The projects shown in the large tiles at the top of the home page:
 *  featured ones first, then by `order`. */
export function showcase(projects: Project[], count = 3): Project[] {
  return [...projects.filter((p) => p.data.featured), ...projects.filter((p) => !p.data.featured)].slice(0, count);
}

/** Previous and next project, wrapping around at both ends. */
export function neighbours(projects: Project[], index: number) {
  const n = projects.length;
  return { prev: projects[(index - 1 + n) % n], next: projects[(index + 1) % n] };
}
