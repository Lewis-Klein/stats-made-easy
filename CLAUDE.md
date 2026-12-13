# Stats Made Easy: instructions for writing lessons

Stats Made Easy (statsmadeasy.com) teaches statistics to anyone who wants to learn it and understand quantitative data analysis better. Each lesson explains a concept in plain language, then shows the same analysis in Jamovi and in Python on the same data, so both give the same numbers.

Author: Dr Joshua Skoczylis. Copyright holder: Lewis & Klein Associates.

- `README.md` explains where files live, the lesson building blocks and how to preview the site.
- `CURRICULUM.md` lists every lesson: what it covers, what it builds on and which variables it uses.

## How a lesson gets written

One lesson per chat. When Joshua asks for lesson N:

1. Read the lesson's entry in `CURRICULUM.md`, and the lessons it builds on, so you link back to them and do not re-teach them.
2. Create a branch from `main` named `lesson-<module>-<NN>`, for example `lesson-foundations-03`.
3. Write the lesson in its existing file in `src/modules/<module>/`. Keep `status: draft`.
4. Run every Python block against the dataset and put the real output in the lesson. Never type numbers by hand.
5. Check the Jamovi numbers with the `jmv` R package, which runs the same analyses as Jamovi. If `jmv` cannot be installed, say so in the pull request.
6. Build the site with `npx eleventy` and fix any errors.
7. Commit, push the branch and open a pull request. Do not commit to `main`. Use the REST API (`gh api repos/Lewis-Klein/stats-made-easy/pulls ...`), because `gh pr create` does not work here.
8. List in the pull request anything Joshua must do: screenshots, the `.omv` file, videos, and any `[CHECK: …]` markers.

Joshua changes `status: draft` to `status: live` himself once he has reviewed a lesson.

If a lesson needs a decision `CURRICULUM.md` marks `[DECIDE]`, ask before writing.

## Lesson structure

Each lesson file has front matter (title, order, summary, dataset, keywords, practice task, quiz) and three tabs. `src/modules/foundations/01-what-is-data.md` is the model lesson: match its look, figures and interactive pieces. `src/modules/comparing-groups/01-two-groups-the-t-test.md` shows the remaining building blocks (maths box, formula, code).

### Concept tab
- Open with the question the method answers, in plain words, before any terms.
- One `{% keyidea %}` box with the single idea to remember.
- Put formulas and derivations in `{% maths %}`, placed directly under the section the formula belongs to, never collected at the end. Use one only where the lesson has a formula to explain; a lesson with no formula has no maths box. The lesson must make sense with every maths box closed. Inside it, explain what each part of a formula does.
- Make the page interactive wherever a reader can do something instead of reading about it: click a cell, sort items, step through a figure, guess before seeing an answer. Use the widgets in `src/assets/js/widgets.js` (see `README.md`, "Interactive building blocks"). Every widget must still read sensibly without JavaScript.
- A worked `{% example %}` on the extremism data.
- Say where the method sits on the decision map: which kind of variable it is for.
- Add a "When the variable is a count" box where counts behave differently, using `{% countbox %}`.
- Give each graph type or method its own `###` heading (for example "### Histograms"). The sidebar's "On this page" list is built from the headings.
- Any lesson that runs a test states what the p-value cannot say about a self-selected sample.
- Video placeholders: `{% video "Title", "", "[YouTube video]" %}`. Joshua adds the IDs. Put a video under the section it explains, not at the top of the page. One video per idea; do not add placeholders to fill space.

### Visual style (every tab)

Every lesson should look like lesson 1.1. Use the shared classes in `src/assets/css/site.css` and the widgets in `src/assets/js/widgets.js`. Do not write new inline styles or one-off CSS for a single lesson; if a lesson needs something new, add it to the shared files as a reusable class or widget, and document it in `README.md`.

- **Colour code**, the same in every grid, tag and figure: amber = case or row, teal = variable or column, coral = problem or missing, green = fixed or correct. Never use these colours for anything else.
- **Figures** sit in `<div class="fig">`, with a `figcap` caption under them. The caption says where the numbers come from. Invented values are always labelled as invented.
- **Data extracts** use `table.grid` (cell-by-cell boxes, monospace). Summary tables of counts or results use ordinary Markdown tables, which get the dark header and banded rows automatically. Put a total row in bold.
- **Interactive figures** use `<div class="fig ix" data-ix="…">` with an `ix-head`. Use these titles so readers learn what to expect: "Try it" (explore freely), "Your turn" (an exercise with right answers), "Step through" (a stepper), "Guess first" (commit before the reveal).
- **Rhythm**: aim for one figure or interactive piece per main section. Text explains; the figure lets the reader do or see it. Do not stack two figures without text between them.
- **Numbers in figures** come from code run on the data, like every other number in the lesson.
- **Check the page** at desktop width and at 390 px before opening a pull request: no horizontal scrolling of the page, every widget clickable, nothing unstyled.

### Jamovi tab
- The menu path and every option to set, as `{% steps %}`.
- A `{% placeholder %}` for each screenshot, saying what it should show, for example `{% placeholder "[Screenshot: Descriptives dialog with age and debt_k selected]" %}`.
- What to read in the output and what each number means.
- A placeholder for the `.omv` download. Joshua saves the `.omv` file from Jamovi.

### Python tab
- pandas for data handling, scipy.stats and statsmodels for analysis, matplotlib for plots. Add pingouin only if those cannot reproduce a Jamovi number.
- Students run the code in Google Colab. Use only libraries Colab already has, except these, installed in one `%pip` cell before the imports: `pyjanitor==0.32.17` (later versions need pandas 3, which Colab does not have) and `fg-data-profiling`.
- Order the setup block as: imports, then functions, then the data address.
- Method chaining is fine and encouraged where it reads as a sequence of steps. Put one step per line, with a short comment where the step is not obvious.
- Keep the original variable names (for example `Q3.1`) so they match the Concept and Jamovi tabs. Do not use `clean_names()`.
- Code in `{% codefile "name.py" %}` blocks that run in order from loading the data.
- Comments explain why each step is done, not what the syntax does. Assume basic Python.
- Show the output and point out where it matches the Jamovi numbers. Where defaults differ (for example Welch against Student), say so and show how to match.

### Quiz
- Four to six questions in the front matter, four options each.
- Every option has a `why` that explains why it is right or wrong.
- `answer` counts from 0. Vary the position of the correct answer.
- Test understanding and interpretation, not recall of definitions.

## The dataset

Every lesson uses "Extremism, Life Experiences and the Internet", a 2019 online survey of UK adults. The slug in `src/_data/datasets.json` is `extremism`.

- Lesson 1.1 uses the raw survey export. Every later lesson uses the clean teaching file.
- The raw export for lesson 1.1 is in `src/data-files/extremism-raw-export.csv`. It is published on the site at `/data-files/extremism-raw-export.csv`, and Python loads it from `https://raw.githubusercontent.com/Lewis-Klein/stats-made-easy/main/src/data-files/extremism-raw-export.csv`. Do not add other data files unless Joshua says so: the repository is public, so pushing a file publishes it.
- The violence items form the outcome (the extremism score and its yes/no version). Never use them as predictors.
- The sample is self-selected, not random.
- Real people answered this survey. Write about them respectfully and never try to identify anyone.

## The course this follows

Modules 1 to 4 follow the sequence and principles of Joshua's university quantitative methods course. The ideas and order are shared. The text is not.

- Write every lesson from scratch. Do not copy or adapt text, quizzes, worked examples or slides from the university course materials, including documents in the Claude project named after weeks or SOS9022.
- Material moves from this site into the university course, never the other way.

## Writing rules

- British English.
- Plain words. One idea per sentence. Specific claims.
- Once a concept has a name, use that name every time. Do not swap in synonyms.
- Hedge only as far as the evidence requires.
- No filler: no "It is worth noting", "Importantly", "Moreover", "In this context". No announcements such as "This section explains".
- No inflated words: crucial, pivotal, robust, delve, landscape, leverage, underscore and the like.
- No em-dash asides. Use commas or a new sentence.
- No humour, no rhetorical questions, no punchline endings.
- Never invent facts, figures, quotations or citations. Mark gaps as `[CHECK: …]`.
- Address the reader as "you".

## Licence

Lesson text, quizzes and images: CC BY-NC 4.0. Code: MIT. Copyright Lewis & Klein Associates. The dataset keeps the licence of its original deposit.
