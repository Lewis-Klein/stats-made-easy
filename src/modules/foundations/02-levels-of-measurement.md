---
title: "Levels of measurement"
order: 2
status: draft
summary: "Nominal, ordinal, interval and ratio, and why the level of a variable decides what you can do with it."
dataset: extremism
keywords: [level of measurement, nominal, ordinal, interval, ratio, binary, categorical variable, true zero, equal intervals, measure type, decision map, discrete, continuous, scale score]
practice: ""
quiz: []
---

{% tab "concept" %}
Every column in a dataset holds values, and most of those values are numbers once the data are cleaned. Before you calculate anything, you need to know what the numbers in a column stand for. Some are names. Some are positions in an order. Some are amounts. The same arithmetic gives a sensible answer for an amount and a meaningless one for a name, and the software will not warn you which is which.

{% keyidea %}
The level of measurement depends on what the values stand for, not on how they look. It decides which statements about the values make sense.
{% endkeyidea %}

## One number, four meanings

<div class="fig ix" data-ix="picker">
<div class="ix-head"><span class="ix-title">Try it</span><span class="ix-hint">The value 3 appears in four columns. Pick one to see what it tells you.</span></div>
<div class="pk-btns"><button data-pick="region">Region</button><button data-pick="agree">An agreement item</button><button data-pick="income">Income band</button><button data-pick="debt">Debt in £1,000s</button></div>
<div class="pk-out" data-panel="region"><table class="grid"><tr><th>Region</th><th>Meaning</th></tr><tr><td>3</td><td>East Midlands</td></tr></table><p>A name. If East Midlands were coded 7 instead, nothing about any respondent would change. The 3 says which group, and nothing more.</p></div>
<div class="pk-out" data-panel="agree"><table class="grid"><tr><th>Agreement</th><th>Meaning</th></tr><tr><td>3</td><td>Neither agree nor disagree</td></tr></table><p>A position. A 3 sits above “Somewhat disagree” (2) and below “Somewhat agree” (4). Nothing tells you how far apart those answers are in the respondent's mind.</p></div>
<div class="pk-out" data-panel="income"><table class="grid"><tr><th>Income band</th><th>Meaning</th></tr><tr><td>3</td><td>£10,000 – £14,999</td></tr></table><p>A position again. The band is above band 2 and below band 4, but the code does not give anyone's income, and the bands at the two ends have no fixed width.</p></div>
<div class="pk-out" data-panel="debt"><table class="grid"><tr><th>Debt (£1,000s)</th><th>Meaning</th></tr><tr><td>3</td><td>£3,000 of household debt</td></tr></table><p>An amount. A 6 would be twice as much debt, and a 0 means no debt at all.</p></div>
<p class="figcap">The codes for region, agreement and income band are examples of how a clean file might number the answers. The debt value is the respondent's own figure.</p>
</div>

Each column holds the digit 3. What you may do with it differs in every case. The **level of measurement** names that difference. It is a property of the variable, not of the software or the file.

## Four levels, each adding one property

The scheme in common use has four levels: **nominal**, **ordinal**, **interval** and **ratio**. It comes from the psychologist S. S. Stevens, writing in 1946. Each level keeps every property of the level below it and adds one more.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Climb one level at a time.</span></div>
<div class="figscroll">
<table class="grid" aria-label="The four levels of measurement and what each adds">
<tr><th>Level</th><th>Adds</th><th>You can say</th><th>From this dataset</th></tr>
<tr><td><b>Nominal</b></td><td>Categories</td><td>“same or different”</td><td>gender, region, party supported</td></tr>
<tr data-step="1"><td><b>Ordinal</b></td><td>+ an order</td><td>“higher or lower”</td><td>agreement items, income band, TV hours</td></tr>
<tr data-step="2"><td><b>Interval</b></td><td>+ equal gaps</td><td>“10 more than”</td><td>none (see below)</td></tr>
<tr data-step="3"><td><b>Ratio</b></td><td>+ a zero that means none</td><td>“twice as much as”</td><td>debt, age</td></tr>
</table>
</div>
<p data-caption="0">Nominal values are names for groups. You can only say whether two cases are in the same group.</p>
<p data-caption="1">Ordinal values have an order. You can say one is higher than another, but not by how much.</p>
<p data-caption="2">Interval values have equal gaps. A difference of 10 means the same anywhere on the scale.</p>
<p data-caption="3">Ratio values also have a zero that means none of the thing. Only here does “twice as much” make sense.</p>
<p class="figcap">Each level keeps everything the levels above it in the table allow.</p>
</div>

### Nominal: names for groups

A **nominal** variable sorts cases into groups that have no order. In this survey, gender has three answers: Male (2,202 of the 3,674 screened responses), Female (1,063) and Other (19). Region and the party a respondent supports are also nominal. Storing a nominal variable as numbers does not change its level. The test is whether you could swap the codes around and lose nothing. For region you could.

A nominal variable with exactly two categories, such as yes and no, is called **binary**. It is still nominal. Some books and some software call nominal variables **categorical**.

### Ordinal: an order, but unknown gaps

An **ordinal** variable has categories with a natural order. The ten statements about political violence (`Q5.3_1` to `Q5.3_10` in the raw export) each ran from “Strongly disagree” to “Strongly agree”. A respondent who answered “Somewhat agree” agreed more than one who answered “Neither agree nor disagree”. Nobody measured how much more.

The survey asked for some quantities in bands. Television viewing was asked as “Less than 1 hour”, “1 hour or more, but less than 3 hours” and so on. Hours of television are an amount, but the answers in this file are bands, and the bands have an order without equal widths. The question asked decides the level, not the thing being measured.

### Interval: equal gaps, no true zero

An **interval** variable has equal gaps between values, but its zero is a point on the scale rather than an absence. Temperature in degrees Celsius is the standard case. The step from 10°C to 20°C is the same size as the step from 20°C to 30°C. But 0°C is where water freezes, not the absence of heat, so 20°C is not twice as warm as 10°C. Year of birth is another: year 0 is a convention, not the start of time.

Pure interval variables are rare in social research, and this dataset has none. The level matters mainly as the place where adding and subtracting become sensible, while multiplying and dividing do not.

### Ratio: zero means none

A **ratio** variable has equal gaps and a zero that means none of the thing measured. Household debt is ratio: a respondent who reported 0 has no debt, and £10,000 is twice £5,000. Age, numbers of people and amounts of money are ratio. Every calculation is open: counting, ordering, adding, averaging and saying “twice as much”.

{% maths "Which changes to the numbers leave the meaning intact." %}
Stevens defined each level by the changes you can make to the numbers without changing what they say. Call the original value *x* and the new value *y*.

**Nominal.** Any change that gives each category its own code. Swapping 3 and 7 in region loses nothing, because the codes only say which group.

**Ordinal.** Any change that keeps the order. Recoding agreement from 1–5 to 10, 20, 25, 70, 100 keeps every “higher than” statement true. It does not keep averages: the mean of the codes depends on which numbers you chose.

**Interval.** Only changes of the form

{% formula %}
*y* = *a* + *b**x*, with *b* > 0
{% endformula %}

Here *b* stretches the scale and *a* moves the zero. Fahrenheit is Celsius with *b* = 1.8 and *a* = 32. Differences keep their meaning under this change: a 10° rise in Celsius is an 18° rise in Fahrenheit, whichever day you measure. Ratios do not. 20°C ÷ 10°C = 2, but 68°F ÷ 50°F = 1.36. The same two days give a different “times as warm” depending on where the scale puts its zero, so the ratio says nothing about the days.

**Ratio.** Only changes of the form

{% formula %}
*y* = *b**x*, with *b* > 0
{% endformula %}

There is no *a*, because the zero is fixed: none is none in any unit. Debt in pounds is debt in thousands multiplied by 1,000. A respondent with £10,000 has twice the debt of one with £5,000, and 10 ÷ 5 = 10,000 ÷ 5,000 = 2. The ratio survives the change of unit, so it describes the respondents rather than the scale.
{% endmaths %}

## Three questions that decide the level

You can place any variable with three questions, asked in order.

{% steps %}
1. Do the values have a natural order? If not, the variable is nominal.
2. Is the gap between neighbouring values the same everywhere on the scale? If not, it is ordinal.
3. Does zero mean none of the thing measured? If not, it is interval. If it does, it is ratio.
{% endsteps %}

Ask the questions about what the values stand for. A column of numbers can still be nominal, and a column of words can still be ordinal.

<div class="fig ix" data-ix="classify" data-options="Nominal|Ordinal|Interval|Ratio">
<div class="ix-head"><span class="ix-title">Your turn: which level?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Nominal" data-why="The regions have no order. The numbers are labels and could be swapped."><div class="cl-q">Region, stored as the numbers 1 to 13</div></div>
<div class="cl-item" data-answer="Ratio" data-why="Equal steps of £1,000, and 0 means no debt, so twice as much makes sense."><div class="cl-q">Household debt in £1,000s</div></div>
<div class="cl-item" data-answer="Ordinal" data-why="The answers have an order, but nothing shows the steps between them are equal."><div class="cl-q">“Using violence is the most effective way to create a new and better society”, from Strongly disagree to Strongly agree</div></div>
<div class="cl-item" data-answer="Ordinal" data-why="Television time is an amount, but the question asked for bands. The bands have an order and unequal widths."><div class="cl-q">Hours of television a day, as asked in this survey</div></div>
<div class="cl-item" data-answer="Nominal" data-why="Parties have no natural order. Placing them left to right is a separate variable you would have to build."><div class="cl-q">Which political party the respondent supports</div></div>
<div class="cl-item" data-answer="Interval" data-why="Equal steps of one year, but year 0 does not mean no time, so “twice as” has no meaning."><div class="cl-q">Year of birth</div></div>
<div class="cl-item" data-answer="Ratio" data-why="Years since birth: equal steps, and 0 means no time has passed."><div class="cl-q">Age in years</div></div>
<div class="cl-item" data-answer="Nominal" data-why="Two categories with no order. A binary variable is still nominal."><div class="cl-q">Whether the respondent is a member of the party they support: Yes or No</div></div>
</div>
</div>

## Two money variables at different levels

The survey asked about money twice, and the two questions sit at different levels. `income_band` asked respondents to choose a band. `debt_k` asked for household debt, excluding any mortgage, in thousands of pounds.

{% example %}
**`income_band` is ordinal.** It has 21 bands, from “Less than £4,999” to “More than £100,000”. Among the 3,674 screened responses, 3,255 chose a band. Ranked from lowest to highest, the middle respondent falls in the £20,000 to £24,999 band.

- Question 1, order: yes. Each band is higher than the one before.
- Question 2, equal gaps: no. The 19 bands in the middle are £5,000 wide, but the bands at each end are open. “More than £100,000” could hold £101,000 or £1 million.
- So `income_band` is ordinal. You can say a respondent in £30,000 to £34,999 earns more than one in £20,000 to £24,999. You cannot say how much more, or that one earns 1.5 times the other.

**`debt_k` is ratio.** Of the screened responses, 2,682 gave a figure. Of those, 1,044 (39 per cent) reported 0.

- Question 1, order: yes.
- Question 2, equal gaps: yes. Each step is £1,000.
- Question 3, zero means none: yes. A 0 is a household with no debt.
- So `debt_k` is ratio. A respondent who reported 10 owes twice as much as one who reported 5, and the difference between them is £5,000.

[CHECK: these figures come from the 3,674 screened responses in the raw export; confirm they match the clean teaching file.]
{% endexample %}

<div class="fig ix" data-ix="classify" data-options="Makes sense|Does not make sense">
<div class="ix-head"><span class="ix-title">Your turn: does the statement make sense?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Makes sense" data-why="Debt is ratio, so ratios of debt are meaningful."><div class="cl-q">“Respondent A has three times the household debt of respondent B.”</div></div>
<div class="cl-item" data-answer="Does not make sense" data-why="Income band is ordinal. The band codes are positions, so averaging them gives a number with no unit."><div class="cl-q">“The mean income band code was 6.4.”</div></div>
<div class="cl-item" data-answer="Makes sense" data-why="Order is what an ordinal variable gives you."><div class="cl-q">“More respondents fell below the £20,000 to £24,999 band than above it.”</div></div>
<div class="cl-item" data-answer="Does not make sense" data-why="Agreement is ordinal. A 4 is above a 2, but nothing shows it is twice as much agreement."><div class="cl-q">“Answering 4 on an agreement item shows twice the agreement of answering 2.”</div></div>
<div class="cl-item" data-answer="Does not make sense" data-why="Region is nominal. The numbers are labels, so their average describes no place."><div class="cl-q">“The average region code was 5.8, close to the West Midlands.”</div></div>
</div>
<p class="figcap">The values 6.4 and 5.8 are invented to make the point.</p>
</div>

## You can step down a level, never up

You can always turn a variable into one at a lower level. You can never go back up.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Recode one respondent's debt.</span></div>
<div class="figscroll">
<table class="grid" aria-label="One debt value recoded at three levels">
<tr><th>Level</th><th>Value</th></tr>
<tr><td>Ratio</td><td>12 (£12,000)</td></tr>
<tr data-step="1"><td>Ordinal</td><td>£10,000 to £19,999</td></tr>
<tr data-step="2"><td>Nominal</td><td>Has debt: Yes</td></tr>
</table>
</div>
<p data-caption="0">The respondent reported £12,000 of household debt.</p>
<p data-caption="1">Grouped into bands, the value keeps its order but loses its exact amount.</p>
<p data-caption="2">Grouped into yes and no, it keeps only whether there is any debt. From “Yes” you cannot get back to £12,000.</p>
<p class="figcap">An invented respondent. The bands are an example, not the clean file's coding.</p>
</div>

If you design a survey, ask for the most detailed answer people can give, and group it later if you need to. Lesson 1.4 shows how. A survey may ask for a band on purpose, for example when people are less willing to give an exact figure. The cost is that the analysis is limited to what an ordinal variable allows.

## One item or a whole scale

A single agreement item is ordinal. Lesson 1.4 builds scores by adding several items together, including the extremism score from the ten violence items. A sum of ten items, each scored 1 to 5, runs from 10 to 50 and has many possible values. Many researchers treat a score like this as interval. Others object that adding ordinal items does not create equal gaps. Both positions are common in published work. Whichever you take, say which you assumed and why.

## Telling the software

Software cannot see what a column stands for. It sees numbers or text, and it treats numbers as amounts unless you tell it otherwise.

| Level | Jamovi measure type | Python (pandas) |
|---|---|---|
| Nominal | Nominal | `category` |
| Ordinal | Ordinal | `category` with `ordered=True` |
| Interval and ratio | Continuous | numbers (`int` or `float`) |

Both programs put interval and ratio into one type. The difference between them changes what you may say about the numbers, not which analyses the software offers. Region read in as the numbers 1 to 13 is treated as an amount until you change its type. That is how a meaningless average of region codes gets produced without any warning. The Jamovi and Python tabs show how to set each variable's type.

<div class="fig">
<p><b>When the variable is a count</b></p>
<p>A count, such as the number of dependents in a household, is ratio: 0 means none, and 4 is twice 2. But a count takes only whole numbers, and many respondents share the same few values. In this survey the answers stop at “5 or more”, so the top value is open, like the top income band. The level says a mean is allowed. It does not say a mean describes the respondents well. That depends on the shape of the distribution, which lessons 1.3 and 1.5 cover.</p>
</div>

Some books split ratio and interval variables into **discrete** variables, which are counted and take separate values, and **continuous** variables, which are measured and can take any value in a range. Counts are discrete. Age and debt are continuous in principle, though this survey recorded both in whole units.

{% videos %}
{% video "Levels of measurement", "", "[YouTube video]" %}
{% endvideos %}

## Where this lesson sits on the decision map

Every method on this site answers a question about a variable, and two inputs decide which method fits. The level of measurement is the first input. The shape of the distribution is the second, and lessons 1.3 and 1.5 add it.

Take the question “what is a typical value?”

| Level | Typical value | Needs the shape? |
|---|---|---|
| Nominal | the most common category | No |
| Ordinal | the middle value, once the cases are in order | No |
| Interval or ratio | the average, or the middle value if the distribution is lopsided | Yes |

The level rules some answers out. For interval and ratio variables more than one answer is allowed, and the shape decides between them. Debt shows why: 39 per cent of respondents reported none and a few reported a great deal, so the average and the middle value tell different stories. Lesson 1.3 names these summaries and shows when each one misleads. The level says what is allowed. The shape says what is sensible.
{% endtab %}

{% tab "jamovi" %}
{% placeholder "[Jamovi steps and annotated screenshot]" %}
{% endtab %}

{% tab "python" %}
{% placeholder "[Python code that reproduces the Jamovi output]" %}
{% endtab %}
