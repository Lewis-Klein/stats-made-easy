// Builds /search.json, the index used by the header search box.
export const data = { permalink: "/search.json", eleventyExcludeFromCollections: true };

export function render({ collections, modules, liveTools }) {
  const base = (u) => this.htmlBaseUrl(u);
  const items = collections.lessons.map((l) => {
    const i = modules.findIndex((m) => m.slug === l.data.module);
    return {
      t: l.data.title,
      u: base(l.url),
      s: l.data.summary || "",
      m: `Module ${i + 1} · ${modules[i].title}`,
      k: (l.data.keywords || []).join(" "),
    };
  });
  for (const t of liveTools) {
    items.push({ t: `${t.name} guide`, u: base(`/guides/${t.slug}/`), s: t.sub, m: "Software guide", k: t.sections.join(" ") });
  }
  return JSON.stringify(items);
}
