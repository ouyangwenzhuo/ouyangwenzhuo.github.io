import { getCollection, type CollectionEntry } from 'astro:content';
import { categories, categoryKeys, type Category } from '../site';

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

export interface ProjectGroup {
  key: Category;
  name: string;
  items: Project[];
}

/** Projects grouped by category, in the category order from site.ts; empty groups dropped. */
export function groupByCategory(projects: Project[]): ProjectGroup[] {
  return categoryKeys
    .map((key) => ({ key, name: categories[key], items: projects.filter((p) => p.data.category === key) }))
    .filter((g) => g.items.length > 0);
}

/** Previous and next project, wrapping around at both ends. */
export function neighbours(projects: Project[], index: number) {
  const n = projects.length;
  return { prev: projects[(index - 1 + n) % n], next: projects[(index + 1) % n] };
}
