// News articles live as Markdown files in src/content/news. Add a file to publish a post.
type Mod = { frontmatter: { title: string; description: string; date: string; category: string; image: string; imageAlt: string }; Content: any; file: string };
const mods = import.meta.glob<Mod>('../content/news/*.md', { eager: true });

export const posts = Object.values(mods)
  .map((m) => ({ ...m.frontmatter, date: new Date(m.frontmatter.date), slug: m.file.split('/').pop()!.replace(/\.md$/, ''), Content: m.Content }))
  .sort((a, b) => +b.date - +a.date);

export const fmtDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
