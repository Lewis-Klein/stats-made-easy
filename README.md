# Stats Made Easy

Source for the Stats Made Easy website. Built with [Eleventy](https://www.11ty.dev/) and published to GitHub Pages by the workflow in `.github/workflows/deploy.yml`. Every push to `main` rebuilds the site.

Lesson plan: `CURRICULUM.md`. Conventions for writing lessons: `CLAUDE.md`.

## Where things live

| To change… | Edit |
|---|---|
| Site name, repo link, licence, Lewis & Klein link | `src/_data/site.json` |
| Module titles, levels, descriptions, software pills | `src/_data/modules.json` |
| Software guide cards | `src/_data/tools.json` |
| Datasets and reading lists | `src/_data/datasets.json`, `src/_data/reading.json` |
| A lesson | `src/modules/<module>/<NN>-<lesson>.md` |
| Home page | `src/index.njk` |
| About page | `src/about.md` |
| Colours, fonts, layout | `src/assets/css/site.css` |
| Tabs, quiz, search, menu | `src/assets/js/site.js` |

You can edit any of these directly on GitHub (pencil icon). The site rebuilds a minute or two after you commit.

## Writing a lesson

Each lesson is one Markdown file. The front matter at the top holds the title, order in the module, summary, dataset and quiz. The body holds the tabs.

- `status: draft` shows an "in development" note and greys the lesson in the module list. Change it to `status: live` when the lesson is ready.
- `order` sets the lesson number (2.**2**) and its place in the sidebar.
- `dataset` is a `slug` from `src/_data/datasets.json`.
- The quiz `answer` counts from 0 (first option = 0).

`src/modules/comparing-groups/01-two-groups-the-t-test.md` is a complete example. Copy its patterns.

### Building blocks

```
{% tab "concept" %} … {% endtab %}          one tab (concept, jamovi, python, julia)
{% keyidea %} … {% endkeyidea %}            highlighted key idea box
{% maths "Note under the title" %} … {% endmaths %}   collapsible optional maths
{% formula %} … {% endformula %}            centred formula line
{% example %} … {% endexample %}            worked example box
{% steps %} 1. … 2. … {% endsteps %}        numbered step cards (Jamovi menus)
{% codefile "file.py" %} ```python … ``` {% endcodefile %}   code panel with Copy button
{% videos %} {% video "Title", "YouTubeID", "Caption" %} {% endvideos %}
{% placeholder "[What goes here]" %}        dashed placeholder box
{% buttons %} [Open in Colab](url) [Download notebook](url) {% endbuttons %}
```

Put each building block on its own line. A Julia tab appears automatically as "planned" if a lesson has none.

### Interactive building blocks

Written as HTML inside the lesson file (no blank lines inside a block). `src/assets/js/widgets.js` adds the behaviour; `src/modules/foundations/01-what-is-data.md` uses all of them.

```
<div class="fig ix" data-ix="highlight">     click a cell in a table.grid: shows its case, variable and value
<div class="fig ix" data-ix="classify" data-options="A|B|C">   sort items; each item: data-answer, data-why
<div class="fig ix" data-ix="stepper">       reveal [data-step="n"], remove [data-until="n"]; captions in [data-caption="n"]
<div class="fig ix" data-ix="picker">        buttons [data-pick="x"] show the matching [data-panel="x"]
<div class="fig ix" data-ix="guess">         input + [data-go] button, then [data-reveal] with [data-mine]
<div class="fig ix" data-ix="merge" data-states='{"":n,"trim":n}'>   free-text chips [data-raw][data-n]; buttons [data-op="trim|lower"]
<div class="fig ix" data-ix="spot">          find cells marked [data-problem="n"][data-why]; [data-trap] cells look wrong but are not
```

Colour code for grids, held across lessons: amber = case/row, teal = variable/column, coral = problem or missing, green = fixed.

### Adding a new lesson

```
node scripts/new-lesson.mjs regression 11 "Poisson regression"
```

This creates a draft file with the three tabs ready to fill in. Or copy an existing lesson file and change the front matter.

## Previewing on your own computer (optional)

Needs [Node.js](https://nodejs.org/) 20 or later. In a terminal, in this folder:

```
npm install      # first time only
npm start        # then open http://localhost:8080
```

The preview reloads when you save a file. Press Ctrl+C to stop it.

## Placeholders still to fill

- Dataset link and files in `src/_data/datasets.json`
- Module 6 title, description and lessons
