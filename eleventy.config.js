import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import fs from "node:fs";

const md = markdownIt({ html: true, typographer: true });

// Remove common leading indentation so shortcode bodies can be indented in the source.
function dedent(text) {
  const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join("\n");
}

// Shortcode output is re-read by the outer Markdown pass. A blank line would end the
// HTML block, so blank lines are removed and newlines inside <pre> are encoded.
function flat(html) {
  return html
    .replace(/<pre[\s\S]*?<\/pre>/g, (m) => m.replace(/\n/g, "&#10;"))
    .replace(/\n\s*\n/g, "\n")
    .trim();
}

const render = (content) => md.render(dedent(content));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  // Changes on every build, so browsers fetch the new CSS and JS instead of a cached copy.
  eleventyConfig.addGlobalData("build", () => Date.now().toString(36));
  eleventyConfig.addPassthroughCopy({ "src/data-files": "data-files" });
  // Custom domain for GitHub Pages.
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });

  // ---------- Collections ----------
  eleventyConfig.addCollection("lessons", (api) => {
    const order = api.getAll()[0]?.data.modules.map((m) => m.slug) || [];
    return api
      .getFilteredByGlob("src/modules/*/*.md")
      .sort((a, b) =>
        order.indexOf(a.data.module) - order.indexOf(b.data.module) || a.data.order - b.data.order
      );
  });

  // ---------- Filters ----------
  eleventyConfig.addFilter("bySlug", (list, slug) => (list || []).find((m) => m.slug === slug));
  eleventyConfig.addFilter("moduleNumber", (modules, slug) => modules.findIndex((m) => m.slug === slug) + 1);
  eleventyConfig.addFilter("inModule", (lessons, slug) => (lessons || []).filter((l) => l.data.module === slug));
  eleventyConfig.addFilter("neighbours", (list, url) => {
    const i = list.findIndex((l) => l.url === url);
    return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
  });
  eleventyConfig.addFilter("letter", (i) => "ABCDEFGH"[i]);

  // ---------- Lesson shortcodes ----------
  eleventyConfig.addPairedShortcode("tab", (content, id, label) =>
    flat(`<section class="tabpanel" id="tab-${id}" data-tab="${id}" data-label="${esc(label || id[0].toUpperCase() + id.slice(1))}" role="tabpanel">\n${render(content)}</section>`)
  );
  eleventyConfig.addPairedShortcode("keyidea", (content) =>
    flat(`<div class="keyidea"><div class="eyebrow">Key idea</div>\n${render(content)}</div>`)
  );
  eleventyConfig.addPairedShortcode("maths", (content, note = "Skip this if you just want to run and read the result.") =>
    flat(`<details class="maths"><summary><span class="sigma" aria-hidden="true">∑</span><span><span class="mtitle">The maths behind it <span class="optional">Optional</span></span><span class="mnote">${esc(note)}</span></span><span class="mtoggle"></span></summary><div class="mbody">\n${render(content)}</div></details>`)
  );
  eleventyConfig.addPairedShortcode("countbox", (content, note = "How counts behave differently here.") =>
    flat(`<details class="aside-box"><summary><span class="aicon" aria-hidden="true">n</span><span><span class="mtitle">When the variable is a count</span><span class="mnote">${esc(note)}</span></span><span class="mtoggle"></span></summary><div class="mbody">\n${render(content)}</div></details>`)
  );
  eleventyConfig.addPairedShortcode("example", (content) => flat(`<div class="worked">\n${render(content)}</div>`));
  eleventyConfig.addPairedShortcode("steps", (content) => flat(`<div class="steps">\n${render(content)}</div>`));
  eleventyConfig.addPairedShortcode("formula", (content) => flat(`<div class="formula">${md.renderInline(dedent(content))}</div>`));
  eleventyConfig.addPairedShortcode("codefile", (content, filename = "code.py") =>
    flat(`<div class="codefile"><div class="codehead"><span>${esc(filename)}</span><button class="copy" type="button">Copy</button></div>\n${render(content)}</div>`)
  );
  eleventyConfig.addPairedShortcode("videos", (content) => flat(`<div class="vids">\n${content}\n</div>`));
  eleventyConfig.addShortcode("video", (title, youtubeId = "", caption = "") => {
    const frame = youtubeId
      ? `<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${esc(youtubeId)}" title="${esc(title)}" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`
      : `<div class="vframe vplaceholder"><span class="play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="#10292B"><path d="M7 4.5v15l13-7.5z"/></svg></span><span class="vtime">[video to add]</span></div>`;
    return flat(`<div class="video">${frame}<div class="vtitle">${esc(title)}</div>${caption ? `<div class="vcap">${esc(caption)}</div>` : ""}</div>`);
  });
  // Jamovi screenshots and clips. Files live in src/assets/jamovi/<lesson>/.
  // Until a file exists, the page shows a placeholder saying what to capture, so dropping
  // the file into the folder is all it takes to replace the placeholder.
  const shotBox = (file, text, kind) =>
    `<div class="shot-missing"><span class="shot-file">${esc(kind)}: assets/jamovi/${esc(file)}</span>${esc(text)}</div>`;
  eleventyConfig.addShortcode("shot", (file, alt) =>
    fs.existsSync(`src/assets/jamovi/${file}`)
      ? `<figure class="shot"><img src="/assets/jamovi/${esc(file)}" alt="${esc(alt)}" loading="lazy"></figure>`
      : shotBox(file, alt, "Screenshot")
  );
  eleventyConfig.addShortcode("clip", (file, alt) =>
    fs.existsSync(`src/assets/jamovi/${file}`)
      ? `<figure class="shot"><video class="clip" src="/assets/jamovi/${esc(file)}" muted loop playsinline controls preload="metadata" aria-label="${esc(alt)}"></video></figure>`
      : shotBox(file, alt, "Clip")
  );
  eleventyConfig.addShortcode("placeholder", (text) => `<div class="placeholder">${esc(text)}</div>`);
  eleventyConfig.addPairedShortcode("buttons", (content) => flat(`<div class="btnrow">\n${md.renderInline(dedent(content))}</div>`));

  // External links open in a new tab.
  eleventyConfig.addTransform("external-links", function (html) {
    if (!(this.page.outputPath || "").endsWith(".html")) return html;
    return html.replace(/<a ([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>/g, (m, pre, href, post) =>
      /target=/.test(pre + post) ? m : `<a ${pre}href="${href}"${post} target="_blank" rel="noopener">`
    );
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
