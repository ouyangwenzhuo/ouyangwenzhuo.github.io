import { getCollection, type CollectionEntry } from 'astro:content';
import { areas } from '../site';

export type Project = CollectionEntry<'projects'>;

/** Published projects, sorted by `order`. Drafts show only in dev. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const projectUrl = (p: Project) => `/projects/${p.id}/`;

export const isInProgress = (p: Project) => p.data.status === 'in-progress';

/** "Now" for work in progress, otherwise the year. */
export const whenLabel = (p: Project) => (isInProgress(p) ? 'Now' : p.data.year);

/** The project's areas in the order listed in site.ts, e.g. "Embedded · Control". */
export const areaLabel = (p: Project) => areas.filter((a) => p.data.areas.includes(a)).join(' · ');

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
