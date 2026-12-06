---
title: "What is data? Datasets, variables and cleaning"
order: 1
status: draft
summary: "Cases, variables and the data matrix, and how to turn a raw survey export into a dataset you can analyse."
dataset: extremism
keywords: [data matrix, case, variable, value, unit of analysis, missing data, -99, data cleaning, cleaning log, survey export, self-selected sample]
practice: ""
quiz: []
---

{% tab "concept" %}
Before you calculate anything, you need to know two things about your file. What does each row and each column record? And is every row a real answer from someone who belongs in the study? A file downloaded straight from a survey tool fails the second test. This lesson shows you how to read the file and how to decide what to keep.

{% keyidea %}
Cleaning decides which rows count as data and what each empty cell means. Make each decision before you calculate anything, and write every decision down.
{% endkeyidea %}

## Where the data came from

Every lesson on this site uses one survey: Extremism, Life Experiences and the Internet. It ran online in 2019, and most responses arrived in August of that year. It asked adults in the UK about their background, their life events, their political views and their attitudes to political violence.

The survey link was shared on Facebook and Twitter, and anyone who saw it could take part. Nobody was picked at random. The people in the file are the people who saw the link and chose to answer. This is a **self-selected sample**.

A self-selected sample is fine for learning methods. It does not describe the UK adult population, and you cannot treat it as if it did. Lesson 1.6 explains what this means for statistical tests.

## Cases, variables and values

A dataset is a grid called a **data matrix**. Each row is a **case**. Each column is a **variable**. Each cell holds one **value**: the answer one case gave to one variable.

{% videos %}
{% video "What are rows and columns in data?", "f5rsS9b-dTw", "Short explainer" %}
{% endvideos %}

Some sources, including this video, call a case an **observation**. The two words mean the same thing.

<div class="fig ix" data-ix="highlight">
<div class="ix-head"><span class="ix-title">Try it</span><span class="ix-hint">Click any cell.</span></div>
<div class="figscroll">
<table class="grid" aria-label="A small data matrix. Click a cell to see its case, variable and value.">
<tr><th></th><th data-label="age">Q3.1</th><th data-label="gender">Q3.4</th><th data-label="region">Region</th><th data-label="TV a day">Q4.1</th></tr>
<tr><th class="rowh">Response 1</th><td>34</td><td>Male</td><td>Wales</td><td>Less than 1 hour</td></tr>
<tr><th class="rowh">Response 2</th><td>61</td><td data-start>Female</td><td>North East</td><td>I do not watch TV</td></tr>
<tr><th class="rowh">Response 3</th><td>47</td><td>Male</td><td>London</td><td>7 hours or more</td></tr>
</table>
</div>
<div class="readout" data-readout aria-live="polite"><span class="ltag amber">Row = one case</span><span class="ltag teal">Column = one variable</span><span class="ltag night">Cell = one value</span></div>
<p class="figcap">Invented values for illustration. The column names are the ones in the raw export.</p>
</div>

A value has meaning only when you know its row and its column. The value `5` could be an age, a number of hours or a code for a category.

The **unit of analysis** is what one row stands for. Here it is a survey response. Some variables describe something larger than the case. `Region` was derived from each respondent's postcode, so everyone in the same region shares a value. That variable tells you about where people live, and each region counts as one place however many rows it appears on.

<div class="fig ix" data-ix="classify" data-options="Row|Column|Cell">
<div class="ix-head"><span class="ix-title">Your turn: row, column or cell?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Row" data-why="One row holds every answer from one response."><div class="cl-q">Everything one respondent told the survey</div></div>
<div class="cl-item" data-answer="Column" data-why="A column records one question for every case."><div class="cl-q"><code>Q4.1</code>, hours of television a day</div></div>
<div class="cl-item" data-answer="Cell" data-why="One answer from one respondent sits where their row meets the column."><div class="cl-q">The answer <code>Wales</code> given by one respondent</div></div>
<div class="cl-item" data-answer="Column" data-why="The same question asked of everyone is a variable, so it is a column."><div class="cl-q">How every respondent answered the over-18 question</div></div>
<div class="cl-item" data-answer="Row" data-why="When the unit of analysis is a region, each region is a case, so Scotland is a row."><div class="cl-q">Scotland, in a file where each row is one region</div></div>
<div class="cl-item" data-answer="Cell" data-why="It is one value: one person's answer to one question."><div class="cl-q"><code>-99</code> in one person's age</div></div>
</div>
</div>

## What a raw export looks like

The file in this lesson is the **raw survey export**: the file the survey tool, Qualtrics, produces. It has 94 columns and 4,352 rows. Only 4,350 of those rows are responses. The first row holds short column names such as `Q3.1`. The second holds the full question text, and the third an internal code from Qualtrics. Those two rows describe the data. They are not answers. If you leave them in, every column contains text, and the software treats ages as words.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Tidy the top of the file.</span></div>
<div class="figscroll">
<table class="grid" aria-label="The top of the raw export">
<tr><th></th><th>Q3.1</th><th>Q3.4</th><th>Q10.6</th></tr>
<tr class="drop" data-until="2"><th class="rowh">Row 2</th><td>What is your age? (Please state numerically - e.g., 35)</td><td>What is your gender? - Selected Choice</td><td>Are you a member of the [QID55-ChoiceGroup-SelectedChoices] Party?</td></tr>
<tr class="drop" data-until="2"><th class="rowh">Row 3</th><td>{"ImportId":"QID21_TEXT"}</td><td>{"ImportId":"QID22"}</td><td>{"ImportId":"QID56"}</td></tr>
<tr><th class="rowh">Response 1</th><td>52</td><td>Female</td><td>No</td></tr>
<tr><th class="rowh">Response 2</th><td>29</td><td>Male</td><td class="empty">&nbsp;</td></tr>
</table>
</div>
<div class="codebook mini" data-step="1" style="margin-top:16px">
<div class="k">Q3.1</div><div>What is your age? (Please state numerically - e.g., 35)</div>
<div class="k">Q3.4</div><div>What is your gender?</div>
<div class="k">Q10.6</div><div>Are you a member of the [party named in Q10.5] Party?</div>
</div>
<p data-caption="0">The top of the raw export. The coral rows describe the columns. They are not answers from anyone.</p>
<p data-caption="1">First, copy the question text into your codebook, so it is not lost when the rows go.</p>
<p data-caption="2">Then delete rows 2 and 3. Every row left is one response, and the age column now holds only numbers.</p>
<p class="figcap">Header rows copied from the export. The two responses are invented.</p>
</div>

## The codebook

A **codebook** is the document that tells you what each variable means. For every variable it records:

- the variable's name in the file
- the exact question that was asked
- every possible answer, and the number used for each one once you code it
- how missing answers are marked
- who was asked the question

The data matrix holds values. The codebook holds their meaning. Without it, `Q10.6` is a column of words and blanks, and nobody can say what it measured. The question text shows why it matters: `Q10.6` asked about membership of the party the respondent had named in `Q10.5`, which the survey filled in for each person.

<div class="fig">
<div class="codebook">
<div class="k">Variable</div><div><code>Q10.6</code></div>
<div class="k">Question</div><div>Are you a member of the [party named in <code>Q10.5</code>] Party?</div>
<div class="k">Answers</div><div>Yes, No</div>
<div class="k">Missing</div><div>Blank: not asked, or stopped before this point. <code>-99</code>: saw the question, gave no answer.</div>
<div class="k">Asked of</div><div>Only respondents who named a party in <code>Q10.5</code></div>
</div>
<p class="figcap">One codebook entry, written from the raw export.</p>
</div>

The raw export comes without a codebook, so you build one as you clean. Each time you turn words into numbers, write the codes down. Once `Female` has become a number in the file, the codebook is the only record of which number it became. Anyone who uses your clean file needs your codebook to read it, and that includes you when you come back to the file months later.

## Who belongs in the data

The survey opened with two screening questions. `Q2.1` asked whether the respondent was over 18. `Q2.2_1` to `Q2.2_4` asked the respondent to tick four consent statements. A person who did not confirm both had not agreed to take part on the survey's terms, and their answers cannot be used.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Apply one rule at a time.</span></div>
<div class="funnel">
<div class="fstep" data-step="0"><div class="fbar" style="width:100%">All responses in the export</div><div class="fn">4,350</div></div>
<div class="fout" data-step="1">− 152 did not answer “Yes” to being over 18</div>
<div class="fstep" data-step="1"><div class="fbar" style="width:96.5%">Over 18</div><div class="fn">4,198</div></div>
<div class="fout" data-step="2">− 524 did not tick all four consent statements</div>
<div class="fstep" data-step="2"><div class="fbar" style="width:84.5%">Over 18 and consented</div><div class="fn">3,674</div></div>
<div class="fstep" data-step="3"><div class="fbar" style="width:49.8%;background:var(--mint);color:var(--night)">Of these, reached 100 per cent</div><div class="fn">2,165</div></div>
</div>
<p data-caption="0">Start with every response in the export.</p>
<p data-caption="1">Rule 1: keep only people who said they were over 18.</p>
<p data-caption="2">Rule 2: keep only people who ticked all four consent statements. These 3,674 responses are your sample.</p>
<p data-caption="3">Not everyone in the sample finished. Whether to keep partial responses is your decision.</p>
<p class="figcap">Bar lengths are in proportion to the number of responses.</p>
</div>

The variable `Progress` records how far through the survey each person got. Of the 3,674, 2,165 reached 100 per cent. Large groups stopped at 9 per cent (376 people) and at 89 per cent (346 people). A drop-out point shared by hundreds of people usually marks a particular page of the survey, so it is worth finding out what came there.

Whether to keep partial responses is a decision, not a rule. Someone who stopped at 89 per cent answered most questions, and dropping them loses that information. The 376 who stopped at 9 per cent left every question after the consent page blank. Write your rule down before you apply it, and record how many responses it removes.

## Four kinds of empty

**Missing data** is any cell that does not hold a usable answer. The raw export marks missing data in more than one way, and each way means something different.

<div class="ecards">
<div class="ecard"><div class="cell blank">&nbsp;</div><div><b class="ec-t">A blank cell</b><p>The respondent never saw the question. Either they stopped before reaching it, or the survey skipped it for them.</p></div></div>
<div class="ecard"><div class="cell code">-99</div><div><b class="ec-t">-99</b><p>The respondent saw the question and moved on without answering. Qualtrics writes <code>-99</code> for this.</p></div></div>
<div class="ecard"><div class="cell">0</div><div><b class="ec-t">0 in a tick-box column</b><p>The respondent saw the list and did not tick this item.</p></div></div>
<div class="ecard"><div class="cell code small">Please select...</div><div><b class="ec-t">Text that is not an answer</b><p>Two age cells hold <code>Please select...</code>.</p></div></div>
</div>

The survey skipped questions on purpose. This is called **skip logic**. `Q10.5` asked which party, if any, the respondent supported. Only supporters were then asked `Q10.6`, whether they were a member.

<div class="fig ix" data-ix="picker">
<div class="ix-head"><span class="ix-title">Try it</span><span class="ix-hint">Pick a route through the survey and see what lands in <code>Q10.6</code>.</span></div>
<div class="pk-btns"><button data-pick="party">Named a party</button><button data-pick="none">“I do not support any party”</button><button data-pick="stopped">Stopped at 9 per cent</button></div>
<div class="pk-out" data-panel="party"><table class="grid"><tr><th>Q10.5</th><th>Q10.6</th></tr><tr><td>Labour</td><td class="ok">Yes or No</td></tr></table><p>The survey asks <code>Q10.6</code>. Of the 2,088 screened responses that named a party, 1,310 answered No, 749 answered Yes and 23 have <code>-99</code>.</p></div>
<div class="pk-out" data-panel="none"><table class="grid"><tr><th>Q10.5</th><th>Q10.6</th></tr><tr><td>I do not support any party</td><td class="empty">&nbsp;</td></tr></table><p>The survey skips <code>Q10.6</code>, so the cell is blank. All 464 people who gave this answer have a blank here. The blank is correct: the question did not apply to them.</p></div>
<div class="pk-out" data-panel="stopped"><table class="grid"><tr><th>Q10.5</th><th>Q10.6</th></tr><tr><td class="empty">&nbsp;</td><td class="empty">&nbsp;</td></tr></table><p>Both cells are blank because the person left before reaching either question. The two blanks in <code>Q10.6</code> look the same, but they mean different things.</p></div>
</div>

Tick-box questions take more thought. `Q10.7_1` records whether a party supporter had been canvassing. Each item in the list became its own column, holding the item's text if ticked and `0` if not.

| `Q10.7_1` (canvassing) | What it means | Responses |
|---|---|---|
| `Canvasing` | Ticked | 375 |
| `0` | Saw the list, did not tick this item | 902 |
| `-99` | Saw the list, ticked nothing at all | 817 |
| Blank | Not asked, or stopped earlier | 1,580 |
| **Total** | | **3,674** |

The 817 responses with `-99` have it in every item of the list. That could mean "none of these" or "I skipped this". The file cannot tell you which, so you choose how to treat it and record the choice. The spelling `Canvasing` is how the export stores the item's text.

<div class="fig ix" data-ix="classify" data-options="Not asked|Stopped early|Seen, not answered|Seen, not ticked">
<div class="ix-head"><span class="ix-title">Your turn: what does this empty cell mean?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Not asked" data-why="This person said they support no party, so skip logic never showed them Q10.6."><div class="cl-q"><code>Q10.6</code> is blank. This person answered “I do not support any party” in <code>Q10.5</code>.</div></div>
<div class="cl-item" data-answer="Seen, not answered" data-why="-99 is how Qualtrics records a question that was shown and left unanswered."><div class="cl-q"><code>Q3.1</code> (age) holds <code>-99</code>.</div></div>
<div class="cl-item" data-answer="Stopped early" data-why="Progress of 9 per cent means the person left after the consent page, so every later question is blank."><div class="cl-q">Every column from <code>Q3.1</code> onwards is blank, and <code>Progress</code> is 9.</div></div>
<div class="cl-item" data-answer="Seen, not ticked" data-why="The person answered the list, so a 0 records an item they chose not to tick."><div class="cl-q"><code>Q10.7_1</code> holds <code>0</code>. The same person ticked another item in the list.</div></div>
</div>
</div>

## Codes that look like numbers

The software cannot tell a missing-value code from a real value. To the software, `-99` in the age column is a person aged minus 99. Every calculation that uses the column includes it.

<div class="fig ix" data-ix="guess">
<div class="ix-head"><span class="ix-title">Guess first</span><span class="ix-hint">Commit to a number before you look.</span></div>
<p style="margin:0 0 14px">Among the 3,674 responses that passed screening, 3,263 have a number in the age column <code>Q3.1</code>. Of those, 1,039 are <code>-99</code>. You ask the software for the mean age without recoding anything. What does it report?</p>
<div class="gs-row"><label for="gs-age">Your guess</label><input id="gs-age" type="number" inputmode="decimal" step="any"><button type="button" data-go>Show the answer</button></div>
<div data-reveal>
<div class="compare three">
<div class="mine"><div class="num" data-mine>?</div><div class="lab">Your guess</div></div>
<div class="wrong"><div class="num">2.9</div><div class="lab">What the software reports, with <code>-99</code> left in (3,263 values)</div></div>
<div class="right"><div class="num">50.5</div><div class="lab">The mean age once <code>-99</code> is set to missing (2,224 values)</div></div>
</div>
<p style="margin:12px 0 0">The software produced 2.9 without any warning. Only 50.5 describes the respondents. <button type="button" class="linkbtn" data-again>Try again</button></p>
</div>
</div>

Set every missing-value code to missing before you calculate anything. Then check the smallest and largest value in each numeric column, because a leftover code usually shows up at one end.

## Words into numbers

Most answers in the raw export are stored as words, such as `£15,000 - £19,999` for income or `Less than 1 hour` for television. To calculate with these answers, you give each one a numeric code, and you record the codes in the codebook.

For some variables the answers have an order. The income bands run from lowest to highest, so the codes should run in the same order. For other variables there is no order. Coding `Male` as 1 and `Female` as 2 does not make one larger than the other. The numbers are labels. Lesson 1.2 explains which calculations each kind of variable allows.

## Free text

Some questions let people type their own answer. `Q3.5` asked "What country do you live in?" The 3,674 screened responses contain 146 different entries. Many differ only by a capital letter or a space at the start or end.

<div class="fig ix" data-ix="merge" data-states='{"":146,"trim":125,"lower":121,"trim+lower":105}'>
<div class="ix-head"><span class="ix-title">Try it</span><span class="ix-hint">“England” is typed in <span data-forms>seven forms</span>. Tidy them.</span></div>
<div class="mg-ops"><button data-op="trim">Remove spaces at the start and end</button><button data-op="lower">Ignore capitals</button></div>
<div class="chips" data-chips aria-live="polite">
<span class="chip" data-raw="England" data-n="898">England<b>898</b></span><span class="chip" data-raw="England " data-n="515">England␣<b>515</b></span><span class="chip" data-raw="england" data-n="14">england<b>14</b></span><span class="chip" data-raw="ENGLAND" data-n="5">ENGLAND<b>5</b></span><span class="chip" data-raw="ENGLAND " data-n="2">ENGLAND␣<b>2</b></span><span class="chip" data-raw="ENgland" data-n="1">ENgland<b>1</b></span><span class="chip" data-raw=" England" data-n="1">␣England<b>1</b></span>
</div>
<p class="mg-stat">Different entries in the whole country column: <b data-total>146</b></p>
<p class="figcap">␣ marks a space. To the software, each form is a different country.</p>
</div>

Tidying spaces and capitals takes the column from 146 entries to 105. The rest needs judgement. `UK`, `United Kingdom` and `Great Britain` mean the same thing for most purposes, while `England` and `Wales` carry more detail. Decide what the variable is for before you merge categories. If you only need to know whether a respondent lives in the UK, the merge is simple. If you want the four nations, entries such as `UK` cannot be placed.

## Impossible and suspicious values

Some values cannot be right. Besides the two `Please select...` cells, three age entries are text: `72i`, `5o` and `Sixty Six`. "Sixty Six" has one reading, so you can record it as 66. `5o` might be 50 or 5. When a value has more than one reading, set it to missing. Never guess.

The survey also records how long each person took, in `Duration (in seconds)`. Read a duration together with `Progress`. The 217 screened responses that took less than a minute all stopped at 9 per cent, so their speed reflects leaving early. Among the 2,165 complete responses, the median time was 1,157 seconds, about 19 minutes, and the fastest was 291 seconds, just under 5 minutes. A complete response much faster than the rest is worth checking, because the person may have clicked through without reading. At the other end, 21 complete responses took longer than a day. That usually means someone left the page open and came back, and a long time is not a reason to exclude a response on its own.

## Practice: find the problems

<div class="fig ix" data-ix="spot">
<div class="ix-head"><span class="ix-title">Your turn</span><span class="ix-hint">Click every cell that needs cleaning. One cell looks wrong but is not.</span></div>
<div class="figscroll">
<table class="grid" aria-label="A small invented extract with six problems">
<tr><th></th><th>Q2.1<br>over 18</th><th>Q3.1<br>age</th><th>Q3.5<br>country</th><th>Q10.5<br>party</th><th>Q10.6<br>member</th></tr>
<tr><th class="rowh">Response 1</th><td>Yes</td><td>45</td><td>England</td><td>Labour</td><td>No</td></tr>
<tr><th class="rowh">Response 2</th><td>Yes</td><td data-problem="1" data-why="-99 in age is a missing-value code. Set it to missing.">-99</td><td>Wales</td><td>Conservative</td><td>Yes</td></tr>
<tr><th class="rowh">Response 3</th><td data-problem="2" data-why="This person did not say they were over 18. Exclude the whole response.">No</td><td>38</td><td>England</td><td>Green Party</td><td>No</td></tr>
<tr><th class="rowh">Response 4</th><td>Yes</td><td data-problem="3" data-why="An age typed in words. It has one reading, so record 66 and log the change.">Sixty Six</td><td data-problem="4" data-why="Lower case with a trailing space. Tidy it so it matches England.">england␣</td><td>I do not support any party</td><td class="empty" data-trap="Someone who supports no party was never asked Q10.6, so this blank is correct.">&nbsp;</td></tr>
<tr><th class="rowh">Response 5</th><td>Yes</td><td data-problem="5" data-why="5o could be 50 or 5. It has more than one reading, so set it to missing.">5o</td><td>Scotland</td><td>Labour</td><td data-problem="6" data-why="-99 means the question was seen and not answered. Set it to missing.">-99</td></tr>
</table>
</div>
<div class="sp-foot"><span data-found></span><button type="button" class="linkbtn" data-showall>Show all problems</button></div>
<ol class="sp-log" data-log aria-live="polite"></ol>
<p class="figcap">An invented extract in the shape of the raw export. ␣ marks a space.</p>
</div>

## The cleaning log

Cleaning follows the same order for any file.

{% steps %}
1. Keep the raw file untouched. Work on a copy.
2. Copy the question text into your codebook, then delete the extra header rows.
3. Apply your exclusion rules, written down before you apply them.
4. Set missing-value codes to missing, and decide what each kind of empty means.
5. Code text answers as numbers, in a sensible order where one exists, and add the codes to the codebook.
6. Tidy free text, and set impossible values to missing.
7. Check the result: the smallest and largest value of each variable, and the number of missing cells.
{% endsteps %}

The **cleaning log** records each decision, the reason for it and how many cases it affected. With the raw file, the log and the codebook, another person can rebuild your clean file exactly and read every value in it. Without them, nobody can check your results, including you six months later.

| No. | Step | What you did | Why | Affected |
|---|---|---|---|---|
| 1 | Missing-value codes | Set every `-99` in `Q3.1` to missing | `-99` means the question was seen and not answered. Left in, it counts as an age. | 1,039 cells |

The Word template has a cleaning log with this example row and a blank codebook. Fill both in as you work through the Jamovi or Python tab.

{% buttons %}
[Download the cleaning log and codebook template (Word)](/assets/downloads/cleaning-log-template.docx)
{% endbuttons %}

## Respondents are real people

The people in this file answered questions about their politics and about hard events in their lives. Identifying details were removed before the file was released, and the postcode was replaced by `Region`. Even so, a combination of answers can sometimes point to one person. Report results for groups, never for individuals, and never try to work out who someone is.

## Where this lesson sits

Every later lesson asks what kind of variable you have and what that allows. That question only makes sense once each column holds what you think it holds. From lesson 1.2 onward, the site uses the **clean teaching file**, which has been through the steps above and comes with its own codebook. You can download it from the [datasets page](/datasets/#extremism). Your own clean file may differ in places, because some steps are judgement calls. That is acceptable as long as your log explains each one.
{% endtab %}

{% tab "jamovi" %}
{% placeholder "[Jamovi steps and annotated screenshot]" %}
{% endtab %}

{% tab "python" %}
Same file, same cleaning steps as the Jamovi tab. Your counts should match at every step.

{% buttons %}
[Open in Colab](https://colab.research.google.com/github/Lewis-Klein/stats-made-easy/blob/main/notebooks/python/01-what-is-data.ipynb) [Download notebook](/notebooks/python/01-what-is-data.ipynb)
{% endbuttons %}

You need a Google account. In Colab, choose **File → Save a copy in Drive** before you edit, or your changes are lost. First time with Colab? Read [Using Colab](/using-colab/). New to Python? The [W3Schools Python tutorial](https://www.w3schools.com/python/) covers the basics.

## Setup

Colab does not come with two of the libraries this lesson uses, so the first cell installs them. This takes about a minute.

- `pyjanitor` adds cleaning functions to pandas. The version is fixed because newer versions need a later pandas than Colab has.
- `fg-data-profiling` produces a report on every column at once.

{% codefile "install.py" %}
```python
%pip -q install "pyjanitor==0.32.17" fg-data-profiling
```
{% endcodefile %}

{% codefile "setup.py" %}
```python
# Imports
import numpy as np
import pandas as pd
import janitor  # adds the pyjanitor functions to every data frame
from data_profiling import ProfileReport
from google.colab import files

pd.set_option("display.max_colwidth", 70)

# Functions
def show_n(data, label):
    """Print the number of rows, to compare with Jamovi's N."""
    print(f"{label}: {len(data):,} rows")

# Data
DATA_URL = "https://raw.githubusercontent.com/Lewis-Klein/stats-made-easy/main/data/extremism-raw-export.csv"
```
{% endcodefile %}

## Import the CSV file

`pd.read_csv` reads a CSV file into a **data frame**, pandas' name for a data matrix. Start with a plain import and look at what you get.

{% codefile "first_look.py" %}
```python
first_look = pd.read_csv(DATA_URL, low_memory=False)
show_n(first_look, "Rows in the file")

print(first_look["Q3.1"].head(4))      # the age question
print(first_look.dtypes.value_counts())  # how pandas stored each column
```
{% endcodefile %}

```text
Rows in the file: 4,352 rows
0    What is your age? (Please state numerically - e.g., 35)
1                                  {"ImportId":"QID21_TEXT"}
2                                                         50
3                                                         20
Name: Q3.1, dtype: object
object    94
Name: count, dtype: int64
```

The file has 4,352 rows, but the first two are not answers. Row 0 holds the question text and row 1 holds a Qualtrics import code. Because they sit above the answers, pandas stores all 94 columns as text (`object`), including age.

## Start the codebook

Row 0 is worth keeping before you get rid of it: it is the question text for every variable. Turn it into a two-column table. This is the start of your codebook.

{% codefile "codebook.py" %}
```python
codebook = (
    first_look
    .iloc[0]                                     # the question-text row
    .reset_index()                               # variable names become a column
    .set_axis(["variable", "question"], axis=1)
)

print(codebook.query("variable in ['Q3.1', 'Q3.4', 'Q10.6']"))
```
{% endcodefile %}

```text
   variable                                                            question
14     Q3.1             What is your age? (Please state numerically - e.g., 35)
17     Q3.4                              What is your gender? - Selected Choice
85    Q10.6  Are you a member of the [QID55-ChoiceGroup-SelectedChoices] Party?
```

The code reads as a chain: each line takes the result of the line above and does one more thing to it. Most steps below work the same way.

## Import again without the extra rows

Now read the file again and skip the two extra rows. `skiprows` counts lines in the file from 0. Line 0 holds the variable names, so lines 1 and 2 are the two rows to skip.

{% codefile "import.py" %}
```python
raw = pd.read_csv(DATA_URL, skiprows=[1, 2], low_memory=False)
show_n(raw, "Responses in the export")
print(f"Variables: {raw.shape[1]}")
print(raw.dtypes.value_counts())

print(raw[["ResponseId", "Q2.1", "Q3.1", "Q3.4", "Q3.5", "Q10.6"]].head())
```
{% endcodefile %}

```text
Responses in the export: 4,350 rows
Variables: 94
object     90
int64       2
bool        1
float64     1
Name: count, dtype: int64
          ResponseId Q2.1 Q3.1    Q3.4 Q3.5 Q10.6
0  R_GcATZ4LLkRqEoSP  Yes   50    Male  NaN   NaN
1  R_u61aOtUVNcKxXtT  Yes   20  Other:  NaN   Yes
2  R_0v21DdgQ9ZjvQEx  Yes   26    Male  NaN    No
3  R_lufEOCSnfFBmlUA  Yes   18  Female  NaN    No
4  R_BmnffyczXLdOBrQ  Yes   23  Female  NaN    No
```

Each row is now one response. Dropping the two rows from `first_look` would have left every column as text. Reading the file again lets pandas store numbers as numbers, such as `Progress`. Age is still text, because some entries, such as `Sixty Six`, are not numbers. A later step deals with them. `NaN` is a blank cell. `raw` stays as it is: every later step makes a new data frame from it.

## Profile the raw file

The report shows every column's type, most common values and empty cells. It finds problems for you to check. Jamovi has no equivalent, so this step appears only here.

{% codefile "profile_raw.py" %}
```python
# minimal=True keeps the report fast on 94 columns
profile_raw = ProfileReport(raw, title="Raw export", minimal=True)
profile_raw.to_notebook_iframe()
```
{% endcodefile %}

{% placeholder "[Screenshot: the Overview section of the raw-export report, showing 4,350 rows and 94 variables, with the Alerts tab visible]" %}

Look for three things:

- `Q3.1`, the age question, is listed as text. Its most common value is `-99`, 1,041 times.
- `Q3.16_1`, household debt, has a minimum of −99.
- `Q3.5`, the country question, has 146 different entries.

The report does not warn you about `-99`, because it cannot know that `-99` means "no answer". Warnings are prompts to check something. No warning does not mean no problem.

## Apply the screening rules

Keep respondents who are over 18 and who ticked all four consent statements. An unticked statement is blank or `-99`.

{% codefile "screening.py" %}
```python
consent = ["Q2.2_1", "Q2.2_2", "Q2.2_3", "Q2.2_4"]

screened = (
    raw
    .loc[lambda d: d["Q2.1"] == "Yes"]                    # over 18
    .also(lambda d: show_n(d, "Over 18"))
    .dropna(subset=consent)                               # no blank consent
    .loc[lambda d: (d[consent] != "-99").all(axis=1)]     # no -99 consent
    .also(lambda d: show_n(d, "Over 18 and consented"))
)

print(screened["Progress"].value_counts().head(4))
```
{% endcodefile %}

```text
Over 18: 4,198 rows
Over 18 and consented: 3,674 rows
Progress
100    2165
9       376
89      346
63      289
Name: count, dtype: int64
```

`.also()` comes from pyjanitor. It runs a function without changing the data, here to print the count in the middle of the chain. This tab keeps partial responses. If you drop them, record that in your cleaning log.

## Set missing-value codes to missing

First see what `-99` does to the mean age, then replace it with a real missing value.

{% codefile "missing_codes.py" %}
```python
# A quick numeric view of age, for checking only
age = pd.to_numeric(screened["Q3.1"], errors="coerce")
print(f"With -99 left in: mean age {age.mean():.1f} (n = {age.count():,})")

# -99 is text in some columns and a number in others, so replace both
df = screened.replace({"-99": np.nan, -99: np.nan})

age = pd.to_numeric(df["Q3.1"], errors="coerce")
print(f"With -99 set to missing: mean age {age.mean():.1f} (n = {age.count():,})")
```
{% endcodefile %}

```text
With -99 left in: mean age 2.9 (n = 3,263)
With -99 set to missing: mean age 50.5 (n = 2,224)
```

These match the Concept tab. In the tick-box lists, `-99` might mean "none of these", so setting it to missing is a decision for your cleaning log.

## Fix impossible values

List the age entries that are not numbers, decide what each becomes, then convert the column.

{% codefile "impossible.py" %}
```python
not_number = df["Q3.1"].notna() & pd.to_numeric(df["Q3.1"], errors="coerce").isna()
print(df.loc[not_number, "Q3.1"].value_counts())

df = (
    df
    .replace({"Q3.1": {
        "Sixty Six": "66",          # one reading: record it
        "72i": np.nan,              # more than one reading: missing
        "5o": np.nan,
        "Please select...": np.nan,
    }})
    .astype({"Q3.1": float})        # stops with an error if any text is left
)

print(df["Q3.1"].agg(["count", "min", "max", "mean"]).round(1))
```
{% endcodefile %}

```text
Q3.1
Please select...    2
72i                 1
Sixty Six           1
5o                  1
Name: count, dtype: int64
count    2225.0
min        18.0
max        85.0
mean       50.5
Name: Q3.1, dtype: float64
```

There is one more age than before, because "Sixty Six" is now 66. Ages run from 18 to 85, so no codes are left.

## Code words as numbers

List the income bands from lowest to highest, spelt exactly as in the file. Two labels contain the survey's own typing errors (`£39,000` and `£49,000`).

{% codefile "words_to_numbers.py" %}
```python
income_bands = [
    "Less than £4999",
    "£5,000- £9,999",
    "£10,000 - £14,999",
    "£15,000 - £19,999",
    "£20,000 - £24,999",
    "£25,000 - £29,999",
    "£30,000 - £34,999",
    "£35,000 - £39,000",
    "£40,000 - £44,999",
    "£45,000 - £49,000",
    "£50,000 - £54,999",
    "£55,000 - £59,999",
    "£60,000 - £64,999",
    "£65,000 - £69,999",
    "£70,000 - £74,999",
    "£75,000 - £79,999",
    "£80,000 - £84,999",
    "£85,000 - £89,999",
    "£90,000 - £94,999",
    "£95,000 - £99,999",
    "More than £100,000",
]

# Any answer missing from the list would become blank, so check first
not_listed = set(df["Q3.2"].dropna()) - set(income_bands)
print(f"Answers not in the list: {len(not_listed)}")

df = (
    df
    .encode_categorical(**{"Q3.2": income_bands})                 # words, in order
    .assign(income_code=lambda d: d["Q3.2"].cat.codes + 1)       # numbers 1 to 21
    .replace({"income_code": {0: np.nan}})                       # no answer: missing
)

print(df[["Q3.2", "income_code"]].drop_duplicates().sort_values("income_code").head(4))
```
{% endcodefile %}

```text
Answers not in the list: 0
                 Q3.2  income_code
1     Less than £4999          1.0
7      £5,000- £9,999          2.0
19  £10,000 - £14,999          3.0
2   £15,000 - £19,999          4.0
```

`encode_categorical` comes from pyjanitor. It keeps the words and records their order. Add the codes 1 to 21 to your codebook.

## Tidy free text

Count the different countries as typed, then without spaces at the ends, then ignoring capitals.

{% codefile "free_text.py" %}
```python
country = df["Q3.5"]
print(f"As typed: {country.nunique()}")
print(f"Spaces removed: {country.str.strip().nunique()}")
print(f"Capitals ignored: {country.str.lower().nunique()}")
print(f"Both: {country.str.strip().str.lower().nunique()}")

df = df.assign(country=lambda d: d["Q3.5"].str.strip().str.lower())
print(df["country"].value_counts().head(6))
```
{% endcodefile %}

```text
As typed: 145
Spaces removed: 124
Capitals ignored: 120
Both: 104
country
england           1436
uk                 883
united kingdom     340
scotland           198
wales              141
britain             43
Name: count, dtype: int64
```

Each count is one lower than in the Concept tab, because `-99` is already missing here. Whether to merge `uk`, `united kingdom` and `britain` depends on what you need the variable for, so the code leaves them apart.

## Check the result

Check the smallest and largest value of each variable you cleaned, and count the missing cells.

{% codefile "check.py" %}
```python
cleaned = ["Q3.1", "Q3.16_1", "income_code"]
print(df[cleaned].describe().loc[["count", "min", "max"]])
print(df[cleaned + ["country"]].isna().sum())
```
{% endcodefile %}

```text
          Q3.1  Q3.16_1  income_code
count  2225.0   2682.0       3255.0
min      18.0      0.0          1.0
max      85.0    100.0         21.0
Q3.1           1449
Q3.16_1         992
income_code     419
country         423
dtype: int64
```

No minimum is −99. For each variable, the count and the missing cells add up to 3,674.

## The whole cleaning in one chain

Once each step works, you can write the cleaning as one chain from the raw file. It reads like your cleaning log, in the same order.

{% codefile "one_chain.py" %}
```python
clean = (
    raw
    .loc[lambda d: d["Q2.1"] == "Yes"]
    .dropna(subset=consent)
    .loc[lambda d: (d[consent] != "-99").all(axis=1)]
    .replace({"-99": np.nan, -99: np.nan})
    .replace({"Q3.1": {"Sixty Six": "66", "72i": np.nan, "5o": np.nan, "Please select...": np.nan}})
    .astype({"Q3.1": float})
    .encode_categorical(**{"Q3.2": income_bands})
    .assign(
        income_code=lambda d: d["Q3.2"].cat.codes + 1,
        country=lambda d: d["Q3.5"].str.strip().str.lower(),
    )
    .replace({"income_code": {0: np.nan}})
)

show_n(clean, "Clean file")
print(f"Same as the step-by-step version: {clean.equals(df)}")
```
{% endcodefile %}

```text
Clean file: 3,674 rows
Same as the step-by-step version: True
```

## Profile the clean file

Run the report again and compare it with the first one.

{% codefile "profile_clean.py" %}
```python
profile_clean = ProfileReport(clean, title="After cleaning", minimal=True)
profile_clean.to_notebook_iframe()
```
{% endcodefile %}

{% placeholder "[Screenshot: the clean-file report, with Q3.1 open, showing it as a numeric variable with minimum 18]" %}

The report now has 3,674 rows. `Q3.1` is a number, and no variable has a minimum of −99.

## Save the clean file

Save two copies. A **CSV file** opens in any software, including Jamovi. A **Parquet file** also keeps each column's type, such as the order of the income bands.

{% codefile "save.py" %}
```python
clean.to_csv("extremism-clean.csv", index=False)
clean.to_parquet("extremism-clean.parquet", index=False)

# Read both back and compare the income column
from_csv = pd.read_csv("extremism-clean.csv", low_memory=False)
from_parquet = pd.read_parquet("extremism-clean.parquet")
print(f"From CSV:     {from_csv['Q3.2'].dtype}")
print(f"From Parquet: {from_parquet['Q3.2'].dtype}, ordered = {from_parquet['Q3.2'].cat.ordered}")

# Colab deletes files when the session ends, so download them now
files.download("extremism-clean.csv")
files.download("extremism-clean.parquet")
```
{% endcodefile %}

```text
From CSV:     object
From Parquet: category, ordered = True
```

The CSV file loses the order of the income bands. The Parquet file keeps it. Jamovi cannot open Parquet, so share the CSV file. From lesson 1.2 onward, every lesson uses the site's clean teaching file.

## Your turn

### Task 1

Do for household debt, `Q3.16_1`, what the Concept tab does for age: compare the mean with and without `-99`.

{% codefile "task_1.py" %}
```python
debt = pd.to_numeric(screened["___"], errors="coerce")
print(f"With -99 left in: mean {debt.mean():.1f} (n = {debt.count():,})")

debt = debt.replace(___, np.nan)
print(f"With -99 set to missing: mean {debt.mean():.1f} (n = {debt.count():,})")
```
{% endcodefile %}

<details class="solution">
<summary>Show solution</summary>

{% codefile "task_1_solution.py" %}
```python
debt = pd.to_numeric(screened["Q3.16_1"], errors="coerce")
print(f"With -99 left in: mean {debt.mean():.1f} (n = {debt.count():,})")

debt = debt.replace(-99, np.nan)
print(f"With -99 set to missing: mean {debt.mean():.1f} (n = {debt.count():,})")
```
{% endcodefile %}

```text
With -99 left in: mean -11.7 (n = 3,297)
With -99 set to missing: mean 8.3 (n = 2,682)
```

A negative mean debt is impossible. Without the codes, the mean is £8,300.

</details>

### Task 2

`Q4.1` asks how many hours a day the respondent watches TV. Put the answers in order with `encode_categorical`.

{% codefile "task_2.py" %}
```python
tv_levels = [
    "I do not watch TV",
    ___,
    ___,
    ___,
    ___,
    "7 hours or more",
]

tv = clean.encode_categorical(**{"Q4.1": tv_levels})
print(tv["Q4.1"].value_counts(sort=False))
```
{% endcodefile %}

<details class="solution">
<summary>Show solution</summary>

{% codefile "task_2_solution.py" %}
```python
tv_levels = [
    "I do not watch TV",
    "Less than 1 hour",
    "1 hour or more, but less than 3 hours",
    "3 hours or more, but less than 5 hours",
    "5 hours or more, but less than 7 hours",
    "7 hours or more",
]

tv = clean.encode_categorical(**{"Q4.1": tv_levels})
print(tv["Q4.1"].value_counts(sort=False))
```
{% endcodefile %}

```text
Q4.1
I do not watch TV                          203
Less than 1 hour                           421
1 hour or more, but less than 3 hours     1410
3 hours or more, but less than 5 hours     906
5 hours or more, but less than 7 hours     239
7 hours or more                             64
Name: count, dtype: int64
```

The order comes from what the answers mean, not from how often each occurs. A misspelt label would show a count of 0.

</details>

### Task 3

In the screened file, `Q10.6` is blank for 1,580 people. Use their answers to `Q10.5` to find out why.

{% codefile "task_3.py" %}
```python
blank = screened[screened["___"].isna()]
show_n(blank, "Q10.6 blank")
print(blank["___"].value_counts(dropna=False))
```
{% endcodefile %}

<details class="solution">
<summary>Show solution</summary>

{% codefile "task_3_solution.py" %}
```python
blank = screened[screened["Q10.6"].isna()]
show_n(blank, "Q10.6 blank")
print(blank["Q10.5"].value_counts(dropna=False))
```
{% endcodefile %}

```text
Q10.6 blank: 1,580 rows
Q10.5
NaN                           1107
I do not support any party     464
-99                              3
Conservative                     2
Other                            2
UK Independence  Party           1
For Britain                      1
Name: count, dtype: int64
```

The 464 who support no party, and the 3 who skipped `Q10.5`, were never asked `Q10.6`. The other 1,113 stopped before answering it. The blanks look the same in the file but mean different things.

</details>

## Where Python differs from Jamovi

- `pd.to_numeric(..., errors="coerce")` turns anything it cannot read into a blank, without telling you. Use it to look, not to clean.
- pandas reads blank cells as missing straight away. `-99` stays until you replace it.
- `value_counts()` hides missing values unless you add `dropna=False`.
- A CSV file does not keep ordered categories. Parquet does, but Jamovi cannot open it.
{% endtab %}
