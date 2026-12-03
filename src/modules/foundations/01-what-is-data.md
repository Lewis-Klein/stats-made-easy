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
{% placeholder "[Python code that reproduces the Jamovi output]" %}
{% endtab %}
