// Founder stories and resource guides live as Markdown in src/content. Add a file to publish one.
import { slugify } from './more';
import { startups } from './site';

const load = (mods: Record<string, any>) =>
  Object.values(mods)
    .map((m: any) => ({ ...m.frontmatter, slug: m.file.split('/').pop().replace(/\.md$/, ''), Content: m.Content }))
    .sort((a: any, b: any) => (a.order ?? 99) - (b.order ?? 99));

export const stories = load(import.meta.glob('../content/stories/*.md', { eager: true })).map((s: any) => ({
  ...s,
  company: startups.find((x) => x.name === s.startup)!,
}));
export const guides = load(import.meta.glob('../content/guides/*.md', { eager: true }));

export const startupPages = startups.map((s) => ({ ...s, slug: slugify(s.name), story: stories.find((x: any) => x.startup === s.name) }));
