import { getCollection, type CollectionEntry } from 'astro:content';
import { areas } from '../site';

export type Project = CollectionEntry<'projects'>;

/** Projects that have a page. The others are listed by name only. */
export const withPage = (projects: Project[]) => projects.filter((p) => p.data.writeup);

/** Published projects, sorted by `order`. Drafts show only in dev. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const projectUrl = (p: Project) => `/projects/${p.id}/`;

export const isInProgress = (p: Project) => p.data.status === 'in-progress';

/** The year. Work in progress shows an "In progress" badge instead (see StatusBadge). */
export const whenLabel = (p: Project) => p.data.year;

/** The project's areas in the order listed in site.ts, e.g. "Firmware · Control". */
export const areaLabel = (p: Project) => areas.filter((a) => p.data.areas.includes(a)).join(' · ');

/** The project that leads the home page: the first featured one with a page. */
export const leadProject = (projects: Project[]) =>
  withPage(projects).find((p) => p.data.featured) ?? withPage(projects)[0];

/** Previous and next project, wrapping around at both ends. */
export function neighbours(projects: Project[], index: number) {
  const n = projects.length;
  return { prev: projects[(index - 1 + n) % n], next: projects[(index + 1) % n] };
}
