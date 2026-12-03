// Creates a new draft lesson file.
// Usage: node scripts/new-lesson.mjs <module-slug> <order> "<Lesson title>"
// Example: node scripts/new-lesson.mjs regression 11 "Poisson regression"
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const [moduleSlug, order, ...rest] = process.argv.slice(2);
const title = rest.join(" ");
if (!moduleSlug || !order || !title) {
  console.error('Usage: node scripts/new-lesson.mjs <module-slug> <order> "<Lesson title>"');
  process.exit(1);
}

const slug = title.toLowerCase().replace(/['’]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const dir = `src/modules/${moduleSlug}`;
const file = `${dir}/${String(order).padStart(2, "0")}-${slug}.md`;
if (!existsSync(dir)) {
  console.error(`No module folder ${dir}. Add the module to src/_data/modules.json and create the folder first.`);
  process.exit(1);
}
if (existsSync(file)) {
  console.error(`${file} already exists.`);
  process.exit(1);
}

writeFileSync(file, `---
title: "${title.replace(/"/g, '\\"')}"
order: ${Number(order)}
status: draft
summary: ""
dataset: ""
keywords: []
practice: ""
quiz: []
---

{% tab "concept" %}
[Plain-language explanation of the idea.]
{% endtab %}

{% tab "jamovi" %}
{% placeholder "[Jamovi steps and annotated screenshot]" %}
{% endtab %}

{% tab "python" %}
{% placeholder "[Python code that reproduces the Jamovi output]" %}
{% endtab %}
`);
console.log(`Created ${file}`);
