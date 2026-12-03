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

{% videos %}
{% video "Rows, columns and cells: reading a dataset", "", "[YouTube video]" %}
{% video "From raw export to clean file", "", "[YouTube video]" %}
{% endvideos %}

{% keyidea %}
Cleaning decides which rows count as data and what each empty cell means. Make each decision before you calculate anything, and write every decision down.
{% endkeyidea %}

## Where the data came from

Every lesson on this site uses one survey: Extremism, Life Experiences and the Internet. It ran online in 2019, and most responses arrived in August of that year. It asked adults in the UK about their background, their life events, their political views and their attitudes to political violence.

The survey link was shared on Facebook and Twitter, and anyone who saw it could take part. Nobody was picked at random. The people in the file are the people who saw the link and chose to answer. This is a **self-selected sample**.

A self-selected sample is fine for learning methods. It does not describe the UK adult population, and you cannot treat it as if it did. Lesson 1.6 explains what this means for statistical tests.

## Cases, variables and values

A dataset is a grid called a **data matrix**. Each row is a **case**. Each column is a **variable**. Each cell holds one **value**: the answer one case gave to one variable.

<div class="fig">
<div class="figscroll">
<table class="grid" aria-label="A small data matrix with one case, one variable and one value highlighted">
<tr><th></th><th>Q3.1</th><th class="var">Q3.4</th><th>Region</th><th>Q4.1</th></tr>
<tr><th class="rowh">Row 1</th><td>34</td><td class="var">Male</td><td>Wales</td><td>Less than 1 hour</td></tr>
<tr class="case"><th class="rowh">Row 2</th><td>61</td><td class="val">Female</td><td>North East</td><td>I do not watch TV</td></tr>
<tr><th class="rowh">Row 3</th><td>47</td><td class="var">Male</td><td>London</td><td>7 hours or more</td></tr>
</table>
</div>
<div class="legend"><span class="ltag amber">Row = one case</span><span class="ltag teal">Column = one variable</span><span class="ltag night">Cell = one value</span></div>
<p class="figcap">Invented values for illustration. The column names are the ones in the raw export: age, gender, region and hours of television a day.</p>
</div>

In this survey a case is one response to the survey. The variable `Q3.4` records gender, so the cell where a row meets `Q3.4` holds that respondent's answer, for example `Female`. A value has meaning only when you know its row and its column. The value `5` could be an age, a number of hours or a code for a category.

The **unit of analysis** is what one row stands for. Here it is a survey response. Some variables describe something larger than the case. `Region` was derived from each respondent's postcode, so everyone in the same region shares a value. That variable tells you about where people live, and each region counts as one place however many rows it appears on.

## What a raw export looks like

The file in this lesson is the **raw survey export**: the file the survey tool, Qualtrics, produces. It has 94 columns and 4,352 rows. Only 4,350 of those rows are responses.

<div class="fig">
<div class="figscroll">
<table class="grid" aria-label="The top of the raw export: one row of names, two rows that describe the data, then responses">
<tr><th></th><th>Q3.1</th><th>Q3.4</th><th>Q10.6</th></tr>
<tr class="drop"><th class="rowh">Row 2</th><td>What is your age? (Please state numerically - e.g., 35)</td><td>What is your gender? - Selected Choice</td><td>Are you a member of the [QID55-ChoiceGroup-SelectedChoices] Party?</td></tr>
<tr class="drop"><th class="rowh">Row 3</th><td>{"ImportId":"QID21_TEXT"}</td><td>{"ImportId":"QID22"}</td><td>{"ImportId":"QID56"}</td></tr>
<tr><th class="rowh">Row 4</th><td>52</td><td>Female</td><td>No</td></tr>
<tr><th class="rowh">Row 5</th><td class="bad">-99</td><td>Male</td><td class="empty">&nbsp;</td></tr>
</table>
</div>
<div class="legend"><span class="ltag coral">Not data: move to the codebook, then delete</span></div>
<p class="figcap">The header rows are copied from the export. The answers in rows 4 and 5 are invented.</p>
</div>

The first row holds short column names such as `Q3.1`. The second row holds the full question text. The third row holds an internal code from Qualtrics. The second and third rows describe the data. They are not answers. If you leave them in, every column contains text, and the software treats ages and hours as words.

## The codebook

A **codebook** is the document that tells you what each variable means. For every variable it records:

- the variable's name in the file
- the exact question that was asked
- every possible answer, and the number used for each one once you code it
- how missing answers are marked
- who was asked the question

The data matrix holds values. The codebook holds their meaning. Without it, `Q10.6` is a column of words and blanks, and nobody can say what it measured. The second header row shows why the question text matters: `Q10.6` asked about membership of the party the respondent had named in `Q10.5`, which the survey filled in for each person.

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

The raw export in this lesson comes without a codebook, so you build one as you clean. Copy the question text from the second row before you delete it. Each time you turn words into numbers, write the codes down. Once `Female` has become a number in the file, the codebook is the only record of which number it became. Anyone who uses your clean file needs your codebook to read it, and that includes you when you come back to the file months later.

## Who belongs in the data

The survey opened with two screening questions. `Q2.1` asked whether the respondent was over 18. `Q2.2_1` to `Q2.2_4` asked the respondent to tick four consent statements. A person who did not confirm both had not agreed to take part on the survey's terms, and their answers cannot be used.

<div class="fig">
<div class="funnel">
<div class="fstep"><div class="fbar" style="width:100%">All responses in the export</div><div class="fn">4,350</div></div>
<div class="fout">− 152 did not answer “Yes” to being over 18</div>
<div class="fstep"><div class="fbar" style="width:96.5%">Over 18</div><div class="fn">4,198</div></div>
<div class="fout">− 524 did not tick all four consent statements</div>
<div class="fstep"><div class="fbar" style="width:84.5%">Over 18 and consented</div><div class="fn">3,674</div></div>
<div class="fstep"><div class="fbar" style="width:49.8%;background:var(--mint);color:var(--night)">Of these, reached 100 per cent</div><div class="fn">2,165</div></div>
</div>
<p class="figcap">Bar lengths are in proportion to the number of responses.</p>
</div>

The 3,674 remaining responses are not all complete. The variable `Progress` records how far through the survey each person got. Of the 3,674, 2,165 reached 100 per cent. Large groups stopped at 9 per cent (376 people) and at 89 per cent (346 people). A drop-out point shared by hundreds of people usually marks a particular page of the survey, so it is worth finding out what came there.

Whether to keep partial responses is a decision, not a rule. Someone who stopped at 89 per cent answered most questions, and dropping them loses that information. Someone who stopped at 9 per cent answered almost nothing beyond the screening questions. Write your rule down before you apply it, and record how many responses it removes.

## Four kinds of empty

**Missing data** is any cell that does not hold a usable answer. The raw export marks missing data in more than one way, and each way means something different.

<div class="ecards">
<div class="ecard"><div class="cell blank">&nbsp;</div><div><h3>A blank cell</h3><p>The respondent never saw the question. Either they stopped before reaching it, or the survey skipped it for them.</p></div></div>
<div class="ecard"><div class="cell code">-99</div><div><h3>-99</h3><p>The respondent saw the question and moved on without answering. Qualtrics writes <code>-99</code> for this.</p></div></div>
<div class="ecard"><div class="cell">0</div><div><h3>0 in a tick-box column</h3><p>The respondent saw the list and did not tick this item.</p></div></div>
<div class="ecard"><div class="cell code" style="font-size:11px">Please select...</div><div><h3>Text that is not an answer</h3><p>Two age cells hold <code>Please select...</code>.</p></div></div>
</div>

The survey skipped questions on purpose. This is called **skip logic**. `Q10.5` asked which party, if any, the respondent supported. Only supporters were then asked `Q10.6`, whether they were a member. All 464 people who answered "I do not support any party" have a blank in `Q10.6`. Those blanks are correct. The question did not apply to them, which is different from refusing to answer it. The codebook entry above records this in its "Asked of" line.

Tick-box questions take more thought. `Q10.7_1` records whether a party supporter had been canvassing. Each item in the list became its own column, holding the item's text if ticked and `0` if not.

| `Q10.7_1` (canvassing) | What it means | Responses |
|---|---|---|
| `Canvasing` | Ticked | 375 |
| `0` | Saw the list, did not tick this item | 902 |
| `-99` | Saw the list, ticked nothing at all | 817 |
| Blank | Not asked, or stopped earlier | 1,580 |
| **Total** | | **3,674** |

The 817 responses with `-99` have it in every item of the list. That could mean "none of these" or "I skipped this". The file cannot tell you which, so you choose how to treat it and record the choice. The spelling `Canvasing` is how the export stores the item's text.

## Codes that look like numbers

The software cannot tell a missing-value code from a real value. To the software, `-99` in the age column is a person aged minus 99. Every calculation that uses the column includes it.

{% example %}
**Worked example: the mean age.** Among the 3,674 responses that passed screening, 3,263 have a number in the age column `Q3.1`. Of those, 1,039 are `-99`.

<div class="compare">
<div class="wrong"><div class="num">2.9</div><div class="lab">Mean age with <code>-99</code> left in (3,263 values)</div></div>
<div class="right"><div class="num">50.5</div><div class="lab">Mean age with <code>-99</code> set to missing (2,224 values)</div></div>
</div>

The software produced both numbers without any warning. Only the second describes the respondents.
{% endexample %}

Set every missing-value code to missing before you calculate anything. Then check the smallest and largest value in each numeric column, because a leftover code usually shows up at one end.

## Words into numbers

Most answers in the raw export are stored as words, such as `£15,000 - £19,999` for income or `Less than 1 hour` for television. To calculate with these answers, you give each one a numeric code, and you record the codes in the codebook.

For some variables the answers have an order. The income bands run from lowest to highest, so the codes should run in the same order. For other variables there is no order. Coding `Male` as 1 and `Female` as 2 does not make one larger than the other. The numbers are labels. Lesson 1.2 explains which calculations each kind of variable allows.

## Free text

Some questions let people type their own answer. `Q3.5` asked "What country do you live in?" The 3,674 screened responses contain 146 different entries. Many differ only by a capital letter or a space at the start or end. "England" appears in seven forms:

<div class="fig">
<div class="chips">
<span class="chip">England<b>898</b></span><span class="chip">England␣<b>515</b></span><span class="chip">england<b>14</b></span><span class="chip">ENGLAND<b>5</b></span><span class="chip">ENGLAND␣<b>2</b></span><span class="chip">ENgland<b>1</b></span><span class="chip">␣England<b>1</b></span>
<span class="arrow" aria-hidden="true">→</span><span class="chip ok">England<b>1,436</b></span>
</div>
<p class="figcap">␣ marks a space. To the software, each of these seven entries is a different country.</p>
</div>

Removing the extra spaces and ignoring capitals reduces 146 entries to 105.

The rest needs judgement. `UK`, `United Kingdom` and `Great Britain` mean the same thing for most purposes, while `England` and `Wales` carry more detail. Decide what the variable is for before you merge categories. If you only need to know whether a respondent lives in the UK, the merge is simple. If you want the four nations, entries such as `UK` cannot be placed.

## Impossible and suspicious values

Some values cannot be right. Besides the two `Please select...` cells, three age entries are text: `72i`, `5o` and `Sixty Six`. "Sixty Six" has one reading, so you can record it as 66. `5o` might be 50 or 5. When a value has more than one reading, set it to missing. Never guess.

The survey also records how long each person took, in `Duration (in seconds)`. Read a duration together with `Progress`. The 217 screened responses that took less than a minute all stopped at 9 per cent, so their speed reflects leaving early. Among the 2,165 complete responses, the median time was 1,157 seconds, about 19 minutes, and the fastest was 291 seconds, just under 5 minutes. A complete response much faster than the rest is worth checking, because the person may have clicked through without reading. At the other end, 21 complete responses took longer than a day. That usually means someone left the page open and came back, and a long time is not a reason to exclude a response on its own.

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

The Word template below has a cleaning log with this example row and a blank codebook. Fill both in as you work through the Jamovi or Python tab.

{% buttons %}
[Download the cleaning log and codebook template (Word)](/assets/downloads/cleaning-log-template.docx)
{% endbuttons %}

## Respondents are real people

The people in this file answered questions about their politics and about hard events in their lives. Identifying details were removed before the file was released, and the postcode was replaced by `Region`. Even so, a combination of answers can sometimes point to one person. Report results for groups, never for individuals, and never try to work out who someone is.

## Where this lesson sits

Every later lesson asks what kind of variable you have and what that allows. That question only makes sense once each column holds what you think it holds. From lesson 1.2 onward, the site uses the **clean teaching file**, which has been through the steps above and comes with its own codebook. You can download it from the [datasets page](/datasets/#extremism). Your own clean file may differ in places, because some steps are judgement calls. That is acceptable as long as your log explains each one.

{% maths "Skip this if you just want to clean the file." %}
A mean adds every value and divides by how many there are. When some values are a missing-value code, the mean becomes a weighted average of the real values and the code:

{% formula %}
mean with codes = ( *n*<sub>real</sub> × *x̄*<sub>real</sub> + *n*<sub>code</sub> × code ) ÷ ( *n*<sub>real</sub> + *n*<sub>code</sub> )
{% endformula %}

- *n*<sub>real</sub> is the number of real answers, and *x̄*<sub>real</sub> is their mean.
- *n*<sub>code</sub> is the number of cells holding the code.
- The code pulls the mean towards itself in proportion to its share of the cells.

In the age example, 1,039 of 3,263 cells hold `-99`, close to a third. So the result sits about a third of the way from the real mean (50.5) towards −99, which lands near 3. The more often the code appears, and the further it lies from the real values, the larger the damage.
{% endmaths %}
{% endtab %}

{% tab "jamovi" %}
{% placeholder "[Jamovi steps and annotated screenshot]" %}
{% endtab %}

{% tab "python" %}
{% placeholder "[Python code that reproduces the Jamovi output]" %}
{% endtab %}
