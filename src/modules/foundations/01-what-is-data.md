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

The survey link was shared on social media, and anyone who saw it could take part. [CHECK: name the platforms and how the link was promoted.] Nobody was picked at random. The people in the file are the people who saw the link and chose to answer. This is a **self-selected sample**.

A self-selected sample is fine for learning methods. It does not describe the UK adult population, and you cannot treat it as if it did. Lesson 1.6 explains what this means for statistical tests.

## Cases, variables and values

A dataset is a grid called a **data matrix**. Each row is a **case**. Each column is a **variable**. Each cell holds one **value**: the answer one case gave to one variable.

In this survey a case is one response to the survey. The variable `Q3.4` records gender, so the cell where a row meets `Q3.4` holds that respondent's answer, for example `Female`. A value has meaning only when you know its row and its column. The value `5` could be an age, a number of hours or a code for a category.

The **unit of analysis** is what one row stands for. Here it is a survey response. Some variables describe something larger than the case. `Region` was derived from each respondent's postcode, so everyone in the same region shares a value. That variable tells you about where people live, and each region counts as one place however many rows it appears on.

## What a raw export looks like

The file in this lesson is the **raw survey export**: the file the survey tool, Qualtrics, produces. It has 94 columns and 4,352 rows. Only 4,350 of those rows are responses.

The first row holds short column names such as `Q3.1`. The second row holds the full question text, such as "What is your age?". The third row holds an internal code from Qualtrics. The second and third rows describe the data. They are not answers. If you leave them in, every column contains text, and the software treats ages and hours as words.

The question text is still useful. It is your record of what each column asked. Keep it in a separate document, called a **codebook**, before you delete those rows from the data.

## Who belongs in the data

The survey opened with two screening questions. `Q2.1` asked whether the respondent was over 18. `Q2.2_1` to `Q2.2_4` asked the respondent to tick four consent statements. A person who did not confirm both had not agreed to take part on the survey's terms, and their answers cannot be used.

| Step | Responses left |
|---|---|
| All responses in the export | 4,350 |
| Remove those who did not answer "Yes" to being over 18 (152) | 4,198 |
| Remove those who did not tick all four consent statements (524) | 3,674 |

The 3,674 remaining responses are not all complete. The variable `Progress` records how far through the survey each person got. Of the 3,674, 2,165 reached 100 per cent. Large groups stopped at 9 per cent (376 people) and at 89 per cent (346 people). A drop-out point shared by hundreds of people usually marks a particular page of the survey, so it is worth finding out what came there.

Whether to keep partial responses is a decision, not a rule. Someone who stopped at 89 per cent answered most questions, and dropping them loses that information. Someone who stopped at 9 per cent answered almost nothing beyond the screening questions. Write your rule down before you apply it, and record how many responses it removes.

## Four kinds of empty

**Missing data** is any cell that does not hold a usable answer. The raw export marks missing data in more than one way, and each way means something different.

1. **A blank cell.** The respondent never saw the question. Either they stopped before reaching it, or the survey skipped it for them.
2. **`-99`.** The respondent saw the question and moved on without answering. Qualtrics writes `-99` for this.
3. **`0` in a tick-box column.** The respondent saw the list and did not tick this item.
4. **Text that is not an answer.** Two age cells hold `Please select...`.

The survey skipped questions on purpose. This is called **skip logic**. `Q10.5` asked which party, if any, the respondent supported. Only supporters were then asked `Q10.6`, whether they were a member. All 464 people who answered "I do not support any party" have a blank in `Q10.6`. Those blanks are correct. The question did not apply to them, which is different from refusing to answer it.

Tick-box questions take more thought. `Q10.7_1` records whether a party supporter had been canvassing. Each item in the list became its own column, holding the item's text if ticked and `0` if not. Among the 3,674 responses, 375 ticked it and 902 have `0`. Another 817 have `-99` in every item of the list, because they saw the list and ticked nothing. That could mean "none of these" or "I skipped this". The file cannot tell you which, so you choose how to treat it and record the choice.

## Codes that look like numbers

The software cannot tell a missing-value code from a real value. To the software, `-99` in the age column is a person aged minus 99. Every calculation that uses the column includes it.

{% example %}
**Worked example: the mean age.** Among the 3,674 responses that passed screening, 3,263 have a number in the age column `Q3.1`. Of those, 1,039 are `-99`.

With `-99` left in, the mean age is 2.9 years.

With `-99` set to missing, the mean age of the 2,224 people who gave their age is 50.5 years.

The software produced both numbers without any warning. Only the second describes the respondents.
{% endexample %}

Set every missing-value code to missing before you calculate anything. Then check the smallest and largest value in each numeric column, because a leftover code usually shows up at one end.

## Words into numbers

Most answers in the raw export are stored as words, such as `£15,000 - £19,999` for income or `Less than 1 hour` for television. To calculate with these answers, you give each one a numeric code.

For some variables the answers have an order. The income bands run from lowest to highest, so the codes should run in the same order. For other variables there is no order. Coding `Male` as 1 and `Female` as 2 does not make one larger than the other. The numbers are labels. Lesson 1.2 explains which calculations each kind of variable allows.

## Free text

Some questions let people type their own answer. `Q3.5` asked "What country do you live in?" The 3,674 screened responses contain 146 different entries. Many differ only by a capital letter or a space at the end: "England" appears in seven forms, including `England`, `England ` and `ENGLAND`. Removing the extra spaces and ignoring capitals reduces 146 entries to 105.

The rest needs judgement. `UK`, `United Kingdom` and `Great Britain` mean the same thing for most purposes, while `England` and `Wales` carry more detail. Decide what the variable is for before you merge categories. If you only need to know whether a respondent lives in the UK, the merge is simple. If you want the four nations, entries such as `UK` cannot be placed.

## Impossible and suspicious values

Some values cannot be right. Besides the two `Please select...` cells, three age entries are text: `72i`, `5o` and `Sixty Six`. "Sixty Six" has one reading, so you can record it as 66. `5o` might be 50 or 5. When a value has more than one reading, set it to missing. Never guess.

The survey also records how long each person took, in `Duration (in seconds)`. Read a duration together with `Progress`. The 217 screened responses that took less than a minute all stopped at 9 per cent, so their speed reflects leaving early. Among the 2,165 complete responses, the median time was 1,157 seconds, about 19 minutes, and the fastest was 291 seconds, just under 5 minutes. A complete response much faster than the rest is worth checking, because the person may have clicked through without reading. At the other end, 21 complete responses took longer than a day. That usually means someone left the page open and came back, and a long time is not a reason to exclude a response on its own.

## The cleaning log

Cleaning follows the same order for any file.

1. Keep the raw file untouched. Work on a copy.
2. Move the question text into a codebook and delete the extra header rows.
3. Apply your exclusion rules, written down before you apply them.
4. Set missing-value codes to missing, and decide what each kind of empty means.
5. Code text answers as numbers, in a sensible order where one exists.
6. Tidy free text, and set impossible values to missing.
7. Check the result: the smallest and largest value of each variable, and the number of missing cells.

The **cleaning log** records each decision, the reason for it and how many cases it affected. With the raw file and the log, another person can rebuild your clean file exactly. Without the log, nobody can check your results, including you six months later.

## Respondents are real people

The people in this file answered questions about their politics and about hard events in their lives. Identifying details were removed before the file was released, and the postcode was replaced by `Region`. Even so, a combination of answers can sometimes point to one person. Report results for groups, never for individuals, and never try to work out who someone is.

## Where this lesson sits

Every later lesson asks what kind of variable you have and what that allows. That question only makes sense once each column holds what you think it holds. From lesson 1.2 onward, the site uses the **clean teaching file**, which has been through the steps above. You can download it from the [datasets page](/datasets/#extremism). Your own clean file may differ in places, because some steps are judgement calls. That is acceptable as long as your log explains each one.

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
