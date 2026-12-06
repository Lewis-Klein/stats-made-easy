---
title: "Describing and visualising data"
order: 3
status: draft
summary: "What is a typical value, how spread out are the values, and which graph shows each summary."
dataset: extremism
keywords: [frequency table, per cent, valid per cent, cumulative per cent, mode, median, mean, range, quartile, interquartile range, IQR, variance, standard deviation, SD, bar chart, histogram, boxplot, outlier, distribution, shape, symmetric, skewed, skew, decision map]
practice: ""
quiz: []
---

{% tab "concept" %}
Descriptive statistics give you basic information about your variables. Before you run any test, you should know three things about each variable you use: what a typical value is, how spread out the values are, and what shape the distribution has. Lesson 1.2 showed that the level of measurement limits which statistics you can calculate. The shape of the distribution then decides which of those statistics describes your data fairly.

{% keyidea %}
The level of measurement decides which descriptive statistics you can use. The shape of the distribution decides which ones you should use.
{% endkeyidea %}

<div class="fig ix" data-ix="guess">
<div class="ix-head"><span class="ix-title">Guess first</span><span class="ix-hint">Enter a guess before you look at the answer.</span></div>
<p>The survey asked people how much household debt they had, not counting a mortgage. 2,682 people gave an amount. What do you think the average household debt was? Enter your guess in pounds.</p>
<div class="gs-row"><label for="gs-debt">Your guess (£)</label><input id="gs-debt" type="number" inputmode="decimal" step="any"><button type="button" data-go>Show the answer</button></div>
<div data-reveal>
<div class="compare">
<div class="mine"><div class="num" data-mine data-prefix="£">?</div><div class="lab">Your guess</div></div>
<div><div class="num">£8,270</div><div class="lab">The mean: add up all 2,682 answers and divide by 2,682</div></div>
<div><div class="num">£2,000</div><div class="lab">The median: the middle answer, once all 2,682 are put in order</div></div>
<div><div class="num">£0</div><div class="lab">The mode: the most common answer, given by 1,044 people</div></div>
</div>
<p>All three are averages, and each one answers a slightly different question. They are far apart here because many people reported no debt at all, while a smaller group reported very large debts. The sections below explain how that pulls the three averages apart. <button type="button" class="linkbtn" data-again>Try again</button></p>
</div>
<p class="figcap">Screened responses, with <code>-99</code> set to missing, as in lesson 1.1. The survey recorded debt in thousands of pounds.</p>
</div>

## Counting categories

With a nominal variable, all you can do is count how many cases fall into each category. A **frequency table** lists each category with its count, called its **frequency**, and that frequency as a percentage.

The survey asked people which party they support. Of the 3,674 screened responses, 2,552 answered the question.

| Party supported | Frequency | Per cent of all | Valid per cent |
|---|---|---|---|
| Labour | 524 | 14.3 | 20.5 |
| I do not support any party | 464 | 12.6 | 18.2 |
| The Brexit Party | 440 | 12.0 | 17.2 |
| Conservative | 381 | 10.4 | 14.9 |
| Liberal Democrats | 310 | 8.4 | 12.1 |
| Green Party | 128 | 3.5 | 5.0 |
| Other | 100 | 2.7 | 3.9 |
| Scottish National Party | 98 | 2.7 | 3.8 |
| UK Independence Party | 43 | 1.2 | 1.7 |
| Plaid Cymru | 33 | 0.9 | 1.3 |
| Sinn Fein | 7 | 0.2 | 0.3 |
| Democratic Unionist Party | 7 | 0.2 | 0.3 |
| Women's Equality Party | 6 | 0.2 | 0.2 |
| For Britain | 5 | 0.1 | 0.2 |
| Britain First | 4 | 0.1 | 0.2 |
| BNP | 2 | 0.1 | 0.1 |
| Missing | 1,122 | 30.5 | |
| **Total** | **3,674** | **100.0** | **100.0** |

The table has two percentage columns because you can calculate a percentage on two different bases. **Per cent of all** divides by every screened response, including the 1,122 with no answer. **Valid per cent** divides by the 2,552 who answered. Labour is 14.3 per cent of all responses and 20.5 per cent of those who answered. In most cases you should report the valid per cent and say how many cases were missing, because a reader cannot check a percentage without knowing its base. Note that rounded percentages do not always add up to exactly 100.

The category with the highest frequency is the **mode**, which here is Labour. For a nominal variable, the mode is the only average you can use.

<div class="fig">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 398" role="img" aria-label="Bar chart of the party respondents support. Labour is the longest bar."><text class="ch-lab" x="188" y="24" text-anchor="end">Labour</text><rect class="ch-bar hi" x="196" y="11" width="278.0" height="18" rx="2"/><text class="ch-val" x="480.0" y="24">524</text><text class="ch-lab" x="188" y="48" text-anchor="end">No party</text><rect class="ch-bar" x="196" y="35" width="246.2" height="18" rx="2"/><text class="ch-val" x="448.2" y="48">464</text><text class="ch-lab" x="188" y="72" text-anchor="end">Brexit Party</text><rect class="ch-bar" x="196" y="59" width="233.4" height="18" rx="2"/><text class="ch-val" x="435.4" y="72">440</text><text class="ch-lab" x="188" y="96" text-anchor="end">Conservative</text><rect class="ch-bar" x="196" y="83" width="202.1" height="18" rx="2"/><text class="ch-val" x="404.1" y="96">381</text><text class="ch-lab" x="188" y="120" text-anchor="end">Liberal Democrats</text><rect class="ch-bar" x="196" y="107" width="164.5" height="18" rx="2"/><text class="ch-val" x="366.5" y="120">310</text><text class="ch-lab" x="188" y="144" text-anchor="end">Green Party</text><rect class="ch-bar" x="196" y="131" width="67.9" height="18" rx="2"/><text class="ch-val" x="269.9" y="144">128</text><text class="ch-lab" x="188" y="168" text-anchor="end">Other</text><rect class="ch-bar" x="196" y="155" width="53.1" height="18" rx="2"/><text class="ch-val" x="255.1" y="168">100</text><text class="ch-lab" x="188" y="192" text-anchor="end">Scottish National Party</text><rect class="ch-bar" x="196" y="179" width="52.0" height="18" rx="2"/><text class="ch-val" x="254.0" y="192">98</text><text class="ch-lab" x="188" y="216" text-anchor="end">UK Independence Party</text><rect class="ch-bar" x="196" y="203" width="22.8" height="18" rx="2"/><text class="ch-val" x="224.8" y="216">43</text><text class="ch-lab" x="188" y="240" text-anchor="end">Plaid Cymru</text><rect class="ch-bar" x="196" y="227" width="17.5" height="18" rx="2"/><text class="ch-val" x="219.5" y="240">33</text><text class="ch-lab" x="188" y="264" text-anchor="end">Sinn Fein</text><rect class="ch-bar" x="196" y="251" width="3.7" height="18" rx="2"/><text class="ch-val" x="205.7" y="264">7</text><text class="ch-lab" x="188" y="288" text-anchor="end">Democratic Unionist Party</text><rect class="ch-bar" x="196" y="275" width="3.7" height="18" rx="2"/><text class="ch-val" x="205.7" y="288">7</text><text class="ch-lab" x="188" y="312" text-anchor="end">Women's Equality Party</text><rect class="ch-bar" x="196" y="299" width="3.2" height="18" rx="2"/><text class="ch-val" x="205.2" y="312">6</text><text class="ch-lab" x="188" y="336" text-anchor="end">For Britain</text><rect class="ch-bar" x="196" y="323" width="2.7" height="18" rx="2"/><text class="ch-val" x="204.7" y="336">5</text><text class="ch-lab" x="188" y="360" text-anchor="end">Britain First</text><rect class="ch-bar" x="196" y="347" width="2.1" height="18" rx="2"/><text class="ch-val" x="204.1" y="360">4</text><text class="ch-lab" x="188" y="384" text-anchor="end">BNP</text><rect class="ch-bar" x="196" y="371" width="1.1" height="18" rx="2"/><text class="ch-val" x="203.1" y="384">2</text><line class="ch-axis" x1="196" y1="8" x2="196" y2="392"/></svg>
</div>
<div class="ch-key"><span class="k-mode">Mode</span><span class="k-bar">Other categories</span></div>
<p class="figcap">Bar chart of the party supported by the 2,552 screened respondents who answered. “No party” is the answer “I do not support any party”. Counts computed from the data.</p>
</div>

A **bar chart** shows a frequency table as a graph. Each bar is one category, and the length of the bar is its frequency. The bars do not touch, because there is nothing between two categories. With a nominal variable you can put the bars in any order you like. Sorting them by frequency, as here, makes the mode and the ranking easy to read.

## Categories with an order

An ordinal variable gets the same frequency table, but the categories stay in their order. Because the categories have an order, you can add one more column. The **cumulative per cent** adds up the valid per cent from the lowest category to the current one.

| Hours of TV a day | Frequency | Valid per cent | Cumulative per cent |
|---|---|---|---|
| I do not watch TV | 203 | 6.3 | 6.3 |
| Less than 1 hour | 421 | 13.0 | 19.2 |
| 1 hour or more, but less than 3 hours | 1,410 | 43.5 | 62.7 |
| 3 hours or more, but less than 5 hours | 906 | 27.9 | 90.7 |
| 5 hours or more, but less than 7 hours | 239 | 7.4 | 98.0 |
| 7 hours or more | 64 | 2.0 | 100.0 |
| **Total answering** | **3,243** | **100.0** | |

The cumulative per cent passes 50 in the third row. If you put all 3,243 respondents in order of how much television they watch, the person in the middle falls in “1 hour or more, but less than 3 hours”. That middle value is the **median**, and unlike a nominal variable, an ordinal variable has one. Here the median and the mode happen to be the same band.

<div class="fig">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 282" role="img" aria-label="Bar chart of hours of TV watched a day, bars in order from none to 7 hours or more. The 1 to 3 hours bar is the tallest."><line class="ch-grid" x1="44" y1="234.0" x2="510" y2="234.0"/><text class="ch-tick" x="38" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="44" y1="198.5" x2="510" y2="198.5"/><text class="ch-tick" x="38" y="202.5" text-anchor="end">250</text><line class="ch-grid" x1="44" y1="163.1" x2="510" y2="163.1"/><text class="ch-tick" x="38" y="167.1" text-anchor="end">500</text><line class="ch-grid" x1="44" y1="127.6" x2="510" y2="127.6"/><text class="ch-tick" x="38" y="131.6" text-anchor="end">750</text><line class="ch-grid" x1="44" y1="92.2" x2="510" y2="92.2"/><text class="ch-tick" x="38" y="96.2" text-anchor="end">1000</text><line class="ch-grid" x1="44" y1="56.7" x2="510" y2="56.7"/><text class="ch-tick" x="38" y="60.7" text-anchor="end">1250</text><rect class="ch-bar" x="58.8" y="205.2" width="48.2" height="28.8" rx="2"/><text class="ch-val" x="82.8" y="199.2" text-anchor="middle">203</text><text class="ch-lab" x="82.8" y="252" text-anchor="middle">None</text><rect class="ch-bar" x="136.4" y="174.3" width="48.2" height="59.7" rx="2"/><text class="ch-val" x="160.5" y="168.3" text-anchor="middle">421</text><text class="ch-lab" x="160.5" y="252" text-anchor="middle">Under 1</text><rect class="ch-bar hi" x="214.1" y="34.0" width="48.2" height="200.0" rx="2"/><text class="ch-val" x="238.2" y="28.0" text-anchor="middle">1,410</text><text class="ch-lab" x="238.2" y="252" text-anchor="middle">1 to 3</text><rect class="ch-bar" x="291.8" y="105.5" width="48.2" height="128.5" rx="2"/><text class="ch-val" x="315.8" y="99.5" text-anchor="middle">906</text><text class="ch-lab" x="315.8" y="252" text-anchor="middle">3 to 5</text><rect class="ch-bar" x="369.4" y="200.1" width="48.2" height="33.9" rx="2"/><text class="ch-val" x="393.5" y="194.1" text-anchor="middle">239</text><text class="ch-lab" x="393.5" y="252" text-anchor="middle">5 to 7</text><rect class="ch-bar" x="447.1" y="224.9" width="48.2" height="9.1" rx="2"/><text class="ch-val" x="471.2" y="218.9" text-anchor="middle">64</text><text class="ch-lab" x="471.2" y="252" text-anchor="middle">7 or more</text><line class="ch-axis" x1="44" y1="234" x2="510" y2="234"/><text class="ch-tick" x="277.0" y="274" text-anchor="middle">Hours of TV a day</text></svg>
</div>
<div class="ch-key"><span class="k-mode">Mode (and median band)</span><span class="k-bar">Other categories</span></div>
<p class="figcap">Bar chart of hours of television watched a day by the 3,243 screened respondents who answered. Labels are shortened: “1 to 3” is “1 hour or more, but less than 3 hours”. Counts computed from the data.</p>
</div>

In a bar chart of an ordinal variable, the bars stay in the order of the categories, not in order of frequency. Sorting these bars by height would hide the pattern: most people watch between one and five hours, and fewer and fewer watch more than that.

## Three kinds of typical value

When a variable measures an amount, such as debt or age, you can calculate all three averages.

- The **mode** is the most common value.
- The **median** is the middle value once every value is in order. Half the cases sit at or below it, and half at or above it. With an even number of cases, the median is halfway between the two middle values.
- The **mean** is the total divided by the number of cases. It is the balance point of the values: put them on a line as weights, and the mean is where the line balances.

The median only uses the order of the values, whereas the mean uses their size. This difference explains why the two react so differently to an extreme value.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Find each typical value, then change one number.</span></div>
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 150" role="img" aria-label="Nine invented debt values on a number line from 0 to 40."><line class="ch-axis" x1="24" y1="100" x2="496" y2="100"/><line class="ch-axis" x1="24.0" y1="100" x2="24.0" y2="105"/><text class="ch-tick" x="24.0" y="120" text-anchor="middle">0</text><line class="ch-axis" x1="83.0" y1="100" x2="83.0" y2="105"/><text class="ch-tick" x="83.0" y="120" text-anchor="middle">5</text><line class="ch-axis" x1="142.0" y1="100" x2="142.0" y2="105"/><text class="ch-tick" x="142.0" y="120" text-anchor="middle">10</text><line class="ch-axis" x1="201.0" y1="100" x2="201.0" y2="105"/><text class="ch-tick" x="201.0" y="120" text-anchor="middle">15</text><line class="ch-axis" x1="260.0" y1="100" x2="260.0" y2="105"/><text class="ch-tick" x="260.0" y="120" text-anchor="middle">20</text><line class="ch-axis" x1="319.0" y1="100" x2="319.0" y2="105"/><text class="ch-tick" x="319.0" y="120" text-anchor="middle">25</text><line class="ch-axis" x1="378.0" y1="100" x2="378.0" y2="105"/><text class="ch-tick" x="378.0" y="120" text-anchor="middle">30</text><line class="ch-axis" x1="437.0" y1="100" x2="437.0" y2="105"/><text class="ch-tick" x="437.0" y="120" text-anchor="middle">35</text><line class="ch-axis" x1="496.0" y1="100" x2="496.0" y2="105"/><text class="ch-tick" x="496.0" y="120" text-anchor="middle">40</text><circle class="ch-dot" cx="35.8" cy="91" r="6"/><circle class="ch-dot ch-modepick" cx="47.6" cy="91" r="6"/><circle class="ch-dot ch-modepick" cx="47.6" cy="76" r="6"/><circle class="ch-dot" cx="59.4" cy="91" r="6"/><circle class="ch-dot" cx="71.2" cy="91" r="6"/><circle class="ch-dot" cx="83.0" cy="91" r="6"/><circle class="ch-dot" cx="106.6" cy="91" r="6"/><circle class="ch-dot" cx="130.2" cy="91" r="6"/><circle class="ch-dot" cx="165.6" cy="91" r="6" data-until="4"/><g data-step="1"><circle class="ch-ring" cx="47.6" cy="84" r="18"/><text class="ch-note" x="57.6" y="58" text-anchor="end">mode 2</text></g><g data-step="2"><line class="ch-med" x1="71.2" y1="34" x2="71.2" y2="100"/><text class="ch-note med" x="76.2" y="30">median 4</text></g><g data-step="3" data-until="4"><path class="ch-fulcrum" d="M83.0,101 l-7,12 h14 z"/><text class="ch-note mean" x="93.0" y="140">mean 5</text></g><g data-step="4"><circle class="ch-dot ch-new" cx="484.2" cy="91" r="6"/><text class="ch-note" x="484.2" y="78" text-anchor="middle">39</text><path class="ch-fulcrum" d="M118.4,101 l-7,12 h14 z"/><text class="ch-note mean" x="128.4" y="140">mean 8</text></g></svg>
</div>
<p data-caption="0">Nine households and their debt in £1,000s: 1, 2, 2, 3, 4, 5, 7, 9 and 12.</p>
<p data-caption="1">The mode is 2, the only value that appears twice.</p>
<p data-caption="2">The median is 4. It is the fifth of the nine values, with four below it and four above it.</p>
<p data-caption="3">The mean is 5. The nine values add up to 45, and 45 ÷ 9 = 5. The line balances at 5.</p>
<p data-caption="4">The largest debt changes from 12 to 39. The median stays at 4, because the order of the values is the same. The total rises to 72, so the mean rises to 8. Seven of the nine households now owe less than the mean.</p>
<p class="figcap">Invented values, chosen to keep the arithmetic simple.</p>
</div>

Changing one value moved the mean but left the median where it was. The mean is **sensitive** to extreme values, and the median is not. This does not make the mean wrong. It answers a different question: how much each case would have if the total were shared out equally.

{% maths "The mean written as a formula." %}
{% formula %}
*x̄* = Σ*x* ÷ *n*
{% endformula %}

- *x* stands for each value in turn.
- Σ, the Greek capital sigma, means “add up”. Σ*x* is the total of all the values.
- *n* is the number of values.
- *x̄*, said “x-bar”, is the mean of a sample.

For the nine households, Σ*x* = 1 + 2 + 2 + 3 + 4 + 5 + 7 + 9 + 12 = 45 and *n* = 9, so *x̄* = 45 ÷ 9 = 5.

The mean adds the values, so the values must be amounts that can be added. That is why the mean needs an interval or ratio variable.
{% endmaths %}

{% videos %}
{% video "Mean, median and mode", "01WLS9X3FhY", "LearnFree" %}
{% endvideos %}

## How spread out are the values

An average on its own only tells you half the story. Two groups can have the same median and still differ completely in how spread out their values are. You will come across four measures of spread.

- The **range** is the largest value minus the smallest. Age runs from 18 to 85, a range of 67 years. The range depends on two cases only, the most extreme at each end.
- The **quartiles** split the ordered values into four equal parts. A quarter of the cases sit at or below the **lower quartile** (Q1), and a quarter sit at or above the **upper quartile** (Q3). The median is the middle quartile.
- The **interquartile range** (IQR) is Q3 minus Q1. It is the width of the middle half of the cases. For age, Q1 is 39 and Q3 is 63, so the IQR is 24 years. Because it ignores the top and bottom quarters, extreme values do not move it.
- The **standard deviation** (SD) is the typical distance of a value from the mean. It goes with the mean, as the IQR goes with the median. For age it is 16.3 years.

The **variance** is the SD squared. You will rarely report it, because its units are squared: the variance of age is 264.8 years squared. It matters because the SD is calculated from it.

A **boxplot** draws the median and the quartiles. The stepper below builds one for household debt.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Build a boxplot of household debt one part at a time.</span></div>
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 168" role="img" aria-label="Boxplot of household debt, built one part at a time."><line class="ch-axis" x1="24" y1="122" x2="496" y2="122"/><line class="ch-axis" x1="24.0" y1="122" x2="24.0" y2="127"/><text class="ch-tick" x="24.0" y="141" text-anchor="middle">0</text><line class="ch-axis" x1="71.2" y1="122" x2="71.2" y2="127"/><text class="ch-tick" x="71.2" y="141" text-anchor="middle">10</text><line class="ch-axis" x1="118.4" y1="122" x2="118.4" y2="127"/><text class="ch-tick" x="118.4" y="141" text-anchor="middle">20</text><line class="ch-axis" x1="165.6" y1="122" x2="165.6" y2="127"/><text class="ch-tick" x="165.6" y="141" text-anchor="middle">30</text><line class="ch-axis" x1="212.8" y1="122" x2="212.8" y2="127"/><text class="ch-tick" x="212.8" y="141" text-anchor="middle">40</text><line class="ch-axis" x1="260.0" y1="122" x2="260.0" y2="127"/><text class="ch-tick" x="260.0" y="141" text-anchor="middle">50</text><line class="ch-axis" x1="307.2" y1="122" x2="307.2" y2="127"/><text class="ch-tick" x="307.2" y="141" text-anchor="middle">60</text><line class="ch-axis" x1="354.4" y1="122" x2="354.4" y2="127"/><text class="ch-tick" x="354.4" y="141" text-anchor="middle">70</text><line class="ch-axis" x1="401.6" y1="122" x2="401.6" y2="127"/><text class="ch-tick" x="401.6" y="141" text-anchor="middle">80</text><line class="ch-axis" x1="448.8" y1="122" x2="448.8" y2="127"/><text class="ch-tick" x="448.8" y="141" text-anchor="middle">90</text><line class="ch-axis" x1="496.0" y1="122" x2="496.0" y2="127"/><text class="ch-tick" x="496.0" y="141" text-anchor="middle">100</text><text class="ch-tick" x="260.0" y="160" text-anchor="middle">Household debt, £1,000s</text><g data-step="1"><line class="ch-boxmed" x1="33.4" y1="40" x2="33.4" y2="108"/><text class="ch-note" x="29.4" y="36">median 2</text></g><g data-step="2"><rect class="ch-box" x="24.0" y="66" width="47.2" height="34"/><line class="ch-boxmed" x1="33.4" y1="66" x2="33.4" y2="100"/><text class="ch-note" x="71.2" y="58" text-anchor="middle">Q3 = 10</text></g><g data-step="3"><line class="ch-whisk" x1="71.2" y1="83.0" x2="142.0" y2="83.0"/><line class="ch-whisk" x1="142.0" y1="72" x2="142.0" y2="94"/><text class="ch-note" x="142.0" y="58" text-anchor="middle">25</text></g><g data-step="4"><circle class="ch-out" cx="146.7" cy="83.0" r="4"/><circle class="ch-out" cx="151.4" cy="83.0" r="4"/><circle class="ch-out" cx="156.2" cy="83.0" r="4"/><circle class="ch-out" cx="160.9" cy="83.0" r="4"/><circle class="ch-out" cx="165.6" cy="83.0" r="4"/><circle class="ch-out" cx="170.3" cy="83.0" r="4"/><circle class="ch-out" cx="175.0" cy="83.0" r="4"/><circle class="ch-out" cx="179.8" cy="83.0" r="4"/><circle class="ch-out" cx="184.5" cy="83.0" r="4"/><circle class="ch-out" cx="189.2" cy="83.0" r="4"/><circle class="ch-out" cx="193.9" cy="83.0" r="4"/><circle class="ch-out" cx="198.6" cy="83.0" r="4"/><circle class="ch-out" cx="203.4" cy="83.0" r="4"/><circle class="ch-out" cx="208.1" cy="83.0" r="4"/><circle class="ch-out" cx="212.8" cy="83.0" r="4"/><circle class="ch-out" cx="217.5" cy="83.0" r="4"/><circle class="ch-out" cx="222.2" cy="83.0" r="4"/><circle class="ch-out" cx="227.0" cy="83.0" r="4"/><circle class="ch-out" cx="231.7" cy="83.0" r="4"/><circle class="ch-out" cx="236.4" cy="83.0" r="4"/><circle class="ch-out" cx="241.1" cy="83.0" r="4"/><circle class="ch-out" cx="245.8" cy="83.0" r="4"/><circle class="ch-out" cx="250.6" cy="83.0" r="4"/><circle class="ch-out" cx="255.3" cy="83.0" r="4"/><circle class="ch-out" cx="260.0" cy="83.0" r="4"/><circle class="ch-out" cx="264.7" cy="83.0" r="4"/><circle class="ch-out" cx="269.4" cy="83.0" r="4"/><circle class="ch-out" cx="274.2" cy="83.0" r="4"/><circle class="ch-out" cx="278.9" cy="83.0" r="4"/><circle class="ch-out" cx="283.6" cy="83.0" r="4"/><circle class="ch-out" cx="288.3" cy="83.0" r="4"/><circle class="ch-out" cx="293.0" cy="83.0" r="4"/><circle class="ch-out" cx="297.8" cy="83.0" r="4"/><circle class="ch-out" cx="302.5" cy="83.0" r="4"/><circle class="ch-out" cx="307.2" cy="83.0" r="4"/><circle class="ch-out" cx="321.4" cy="83.0" r="4"/><circle class="ch-out" cx="330.8" cy="83.0" r="4"/><circle class="ch-out" cx="345.0" cy="83.0" r="4"/><circle class="ch-out" cx="349.7" cy="83.0" r="4"/><circle class="ch-out" cx="354.4" cy="83.0" r="4"/><circle class="ch-out" cx="368.6" cy="83.0" r="4"/><circle class="ch-out" cx="378.0" cy="83.0" r="4"/><circle class="ch-out" cx="382.7" cy="83.0" r="4"/><circle class="ch-out" cx="387.4" cy="83.0" r="4"/><circle class="ch-out" cx="392.2" cy="83.0" r="4"/><circle class="ch-out" cx="396.9" cy="83.0" r="4"/><circle class="ch-out" cx="406.3" cy="83.0" r="4"/><circle class="ch-out" cx="425.2" cy="83.0" r="4"/><circle class="ch-out" cx="429.9" cy="83.0" r="4"/><circle class="ch-out" cx="434.6" cy="83.0" r="4"/><circle class="ch-out" cx="458.2" cy="83.0" r="4"/><circle class="ch-out" cx="463.0" cy="83.0" r="4"/><circle class="ch-out" cx="467.7" cy="83.0" r="4"/><circle class="ch-out" cx="472.4" cy="83.0" r="4"/><circle class="ch-out" cx="481.8" cy="83.0" r="4"/><circle class="ch-out" cx="486.6" cy="83.0" r="4"/><circle class="ch-out" cx="491.3" cy="83.0" r="4"/><circle class="ch-out" cx="496.0" cy="83.0" r="4"/></g></svg>
</div>
<p data-caption="0">2,682 answers, from £0 to £100,000.</p>
<p data-caption="1">The median is £2,000: half the respondents owe £2,000 or less.</p>
<p data-caption="2">The box runs from Q1 to Q3. Q1 is £0, because more than a quarter of respondents reported no debt. Q3 is £10,000. The IQR is therefore £10,000, and the middle half of respondents owe between £0 and £10,000.</p>
<p data-caption="3">The whisker reaches the largest value within 1.5 IQRs of the box. 1.5 × £10,000 = £15,000, and £10,000 + £15,000 = £25,000, so the whisker stops at £25,000. There is no lower whisker, because the box already starts at the smallest value, £0.</p>
<p data-caption="4">Each circle marks a value beyond the whisker. 239 respondents reported more than £25,000. Many share a value, so there are fewer circles than respondents.</p>
<p class="figcap">Values computed from the data. The 1.5 IQR rule is a convention introduced by John Tukey. Most software uses it.</p>
</div>

A value beyond the whiskers is usually called an **outlier**. The rule only tells you that the value is far from the middle half of the data. It does not tell you whether the value is an error, a rare case or simply part of a long tail. To decide that, you have to look at the data, as in lesson 1.1. Here, the 239 respondents with large debts are part of the distribution, not mistakes. Fifteen respondents gave £100,000, the largest value in the file. [CHECK: was 100 the top of the answer scale for the debt question, so that 100 means “100 or more”?]

{% maths "Variance and standard deviation, worked by hand." %}
The variance of a sample is

{% formula %}
*s*² = Σ(*x* − *x̄*)² ÷ (*n* − 1)
{% endformula %}

and the standard deviation is its square root, *s* = √*s*².

- *x* − *x̄* is the **deviation** of each value: how far it sits from the mean, and on which side.
- The deviations always add up to 0, so they are squared first. Squaring makes every distance positive and gives large distances more weight.
- Σ adds up the squared deviations.
- Dividing by *n* − 1 rather than *n* gives the variance of a sample. The values in a sample sit closer to their own mean than to the mean of the population they come from, and dividing by one less corrects for that. Software reports the sample version by default.
- The square root returns the result to the units of the data.

{% example %}
**Worked example (invented values).** Five households owe 2, 4, 4, 5 and 10 thousand pounds.

| Value *x* | Deviation *x* − *x̄* | Squared deviation |
|---|---|---|
| 2 | −3 | 9 |
| 4 | −1 | 1 |
| 4 | −1 | 1 |
| 5 | 0 | 0 |
| 10 | 5 | 25 |
| **Total** | **0** | **36** |

1. Mean: (2 + 4 + 4 + 5 + 10) ÷ 5 = 25 ÷ 5 = 5.
2. Deviations from 5, then squared: the table. The deviations add up to 0, as they always do.
3. Variance: 36 ÷ (5 − 1) = 9. The unit is thousands of pounds squared.
4. Standard deviation: √9 = 3. The typical household is about £3,000 away from the mean.
{% endexample %}

You would only calculate an SD by hand for a handful of values. For 2,682 values, you let the software do it.
{% endmaths %}

{% videos %}
{% video "Quantiles and percentiles", "IFKQLDmRK0Y", "StatQuest with Josh Starmer" %}
{% video "Calculating the mean, variance and standard deviation", "SzZ6GpcfoQY", "StatQuest with Josh Starmer" %}
{% endvideos %}

## Shape: symmetric and skewed

The shape of a distribution describes how the values are spread along the scale, and a **histogram** shows it. A histogram looks like a bar chart, but each bar stands for a range of values on a continuous scale, so the bars touch. The height of each bar is the number of cases in that range.

You describe a shape in words by saying where most of the values sit and which way the longer tail runs.

- **Symmetric**: the two sides of the peak mirror each other. The mean and the median are close together.
- **Right-skewed** (positively skewed): most values are low and a long tail runs out to the high values. The mean sits above the median.
- **Left-skewed** (negatively skewed): most values are high and the long tail runs down to the low values. The mean sits below the median.

The mean is pulled towards the long tail, because it adds up the size of every value, including the extreme ones. The median stays with the bulk of the cases.

<div class="fig ix" data-ix="picker">
<div class="ix-head"><span class="ix-title">Try it</span><span class="ix-hint">Pick a variable. Compare the mean, the median and the SD band.</span></div>
<div class="pk-btns"><button data-pick="age">Age</button><button data-pick="debt">Household debt</button></div>
<div data-panel="age">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 346" role="img" aria-label="Histogram and boxplot of age."><g class="ch-sdg"><rect class="ch-sd" x="159.3" y="30" width="202.2" height="204"/><text class="ch-note sd" x="260.4" y="22" text-anchor="middle">mean ± 1 SD</text></g><rect class="ch-bar" x="40.4" y="179.4" width="30.3" height="54.6"/><rect class="ch-bar" x="71.5" y="147.8" width="30.3" height="86.2"/><rect class="ch-bar" x="102.5" y="173.0" width="30.3" height="61.0"/><rect class="ch-bar" x="133.6" y="190.1" width="30.3" height="43.9"/><rect class="ch-bar" x="164.7" y="179.4" width="30.3" height="54.6"/><rect class="ch-bar" x="195.7" y="179.9" width="30.3" height="54.1"/><rect class="ch-bar" x="226.8" y="148.4" width="30.3" height="85.6"/><rect class="ch-bar" x="257.9" y="80.9" width="30.3" height="153.1"/><rect class="ch-bar" x="288.9" y="44.0" width="30.3" height="190.0"/><rect class="ch-bar" x="320.0" y="60.6" width="30.3" height="173.4"/><rect class="ch-bar" x="351.1" y="106.1" width="30.3" height="127.9"/><rect class="ch-bar" x="382.1" y="156.9" width="30.3" height="77.1"/><rect class="ch-bar" x="413.2" y="212.6" width="30.3" height="21.4"/><rect class="ch-bar" x="444.3" y="227.0" width="30.3" height="7.0"/><rect class="ch-bar" x="475.3" y="233.5" width="30.3" height="0.5"/><line class="ch-axis" x1="40" y1="234" x2="506" y2="234"/><text class="ch-tick" x="34" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="40" y1="234.0" x2="506" y2="234.0"/><text class="ch-tick" x="34" y="211.2" text-anchor="end">50</text><line class="ch-grid" x1="40" y1="207.2" x2="506" y2="207.2"/><text class="ch-tick" x="34" y="184.5" text-anchor="end">100</text><line class="ch-grid" x1="40" y1="180.5" x2="506" y2="180.5"/><text class="ch-tick" x="34" y="157.7" text-anchor="end">150</text><line class="ch-grid" x1="40" y1="153.7" x2="506" y2="153.7"/><text class="ch-tick" x="34" y="131.0" text-anchor="end">200</text><line class="ch-grid" x1="40" y1="127.0" x2="506" y2="127.0"/><text class="ch-tick" x="34" y="104.2" text-anchor="end">250</text><line class="ch-grid" x1="40" y1="100.2" x2="506" y2="100.2"/><text class="ch-tick" x="34" y="77.4" text-anchor="end">300</text><line class="ch-grid" x1="40" y1="73.4" x2="506" y2="73.4"/><text class="ch-tick" x="34" y="50.7" text-anchor="end">350</text><line class="ch-grid" x1="40" y1="46.7" x2="506" y2="46.7"/><line class="ch-mean" x1="260.4" y1="30" x2="260.4" y2="234"/><line class="ch-med" x1="288.5" y1="30" x2="288.5" y2="234"/><line class="ch-whisk" x1="58.6" y1="273.0" x2="474.9" y2="273.0"/><line class="ch-whisk" x1="58.6" y1="265" x2="58.6" y2="281"/><line class="ch-whisk" x1="474.9" y1="265" x2="474.9" y2="281"/><rect class="ch-box" x="189.1" y="260" width="149.1" height="26"/><line class="ch-boxmed" x1="288.5" y1="260" x2="288.5" y2="286"/><line class="ch-axis" x1="40" y1="300" x2="506" y2="300"/><line class="ch-axis" x1="71.1" y1="300" x2="71.1" y2="305"/><text class="ch-tick" x="71.1" y="319" text-anchor="middle">20</text><line class="ch-axis" x1="133.2" y1="300" x2="133.2" y2="305"/><text class="ch-tick" x="133.2" y="319" text-anchor="middle">30</text><line class="ch-axis" x1="195.3" y1="300" x2="195.3" y2="305"/><text class="ch-tick" x="195.3" y="319" text-anchor="middle">40</text><line class="ch-axis" x1="257.5" y1="300" x2="257.5" y2="305"/><text class="ch-tick" x="257.5" y="319" text-anchor="middle">50</text><line class="ch-axis" x1="319.6" y1="300" x2="319.6" y2="305"/><text class="ch-tick" x="319.6" y="319" text-anchor="middle">60</text><line class="ch-axis" x1="381.7" y1="300" x2="381.7" y2="305"/><text class="ch-tick" x="381.7" y="319" text-anchor="middle">70</text><line class="ch-axis" x1="443.9" y1="300" x2="443.9" y2="305"/><text class="ch-tick" x="443.9" y="319" text-anchor="middle">80</text><line class="ch-axis" x1="506.0" y1="300" x2="506.0" y2="305"/><text class="ch-tick" x="506.0" y="319" text-anchor="middle">90</text><text class="ch-tick" x="273.0" y="338" text-anchor="middle">Age in years</text></svg>
</div>
<p>Age is <b>left-skewed</b>. The tallest bars are in the fifties and sixties, and a thinner tail runs down to 18, with a smaller group in their early twenties. The mean (50.5) sits below the median (55). The SD band, 34.2 to 66.7, holds about two-thirds of respondents (64.7 per cent) and stays within the ages in the data. For age, the mean and SD give a fair picture, as long as you report that the sample leans towards older people.</p>
</div>
<div data-panel="debt">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 346" role="img" aria-label="Histogram and boxplot of household debt."><g class="ch-sdg"><rect class="ch-sd" x="90.1" y="30" width="119.4" height="204"/><text class="ch-note sd" x="149.8" y="22" text-anchor="middle">mean ± 1 SD</text></g><rect class="ch-neg" x="90.1" y="30" width="27.6" height="204"/><rect class="ch-bar" x="118.1" y="44.0" width="3.1" height="190.0"/><rect class="ch-bar" x="122.0" y="196.7" width="3.1" height="37.3"/><rect class="ch-bar" x="125.8" y="207.2" width="3.1" height="26.8"/><rect class="ch-bar" x="129.7" y="210.2" width="3.1" height="23.8"/><rect class="ch-bar" x="133.6" y="215.6" width="3.1" height="18.4"/><rect class="ch-bar" x="137.5" y="212.2" width="3.1" height="21.8"/><rect class="ch-bar" x="141.4" y="220.9" width="3.1" height="13.1"/><rect class="ch-bar" x="145.3" y="222.9" width="3.1" height="11.1"/><rect class="ch-bar" x="149.1" y="222.0" width="3.1" height="12.0"/><rect class="ch-bar" x="153.0" y="224.9" width="3.1" height="9.1"/><rect class="ch-bar" x="156.9" y="215.6" width="3.1" height="18.4"/><rect class="ch-bar" x="160.8" y="229.3" width="3.1" height="4.7"/><rect class="ch-bar" x="164.7" y="226.9" width="3.1" height="7.1"/><rect class="ch-bar" x="168.6" y="229.1" width="3.1" height="4.9"/><rect class="ch-bar" x="172.4" y="230.0" width="3.1" height="4.0"/><rect class="ch-bar" x="176.3" y="222.9" width="3.1" height="11.1"/><rect class="ch-bar" x="180.2" y="231.1" width="3.1" height="2.9"/><rect class="ch-bar" x="184.1" y="231.6" width="3.1" height="2.4"/><rect class="ch-bar" x="188.0" y="230.9" width="3.1" height="3.1"/><rect class="ch-bar" x="191.9" y="231.3" width="3.1" height="2.7"/><rect class="ch-bar" x="195.7" y="226.4" width="3.1" height="7.6"/><rect class="ch-bar" x="199.6" y="231.6" width="3.1" height="2.4"/><rect class="ch-bar" x="203.5" y="232.7" width="3.1" height="1.3"/><rect class="ch-bar" x="207.4" y="232.7" width="3.1" height="1.3"/><rect class="ch-bar" x="211.3" y="232.0" width="3.1" height="2.0"/><rect class="ch-bar" x="215.2" y="228.7" width="3.1" height="5.3"/><rect class="ch-bar" x="219.0" y="232.4" width="3.1" height="1.6"/><rect class="ch-bar" x="222.9" y="232.5" width="3.1" height="1.5"/><rect class="ch-bar" x="226.8" y="232.9" width="3.1" height="1.1"/><rect class="ch-bar" x="230.7" y="232.4" width="3.1" height="1.6"/><rect class="ch-bar" x="234.6" y="230.4" width="3.1" height="3.6"/><rect class="ch-bar" x="238.4" y="232.7" width="3.1" height="1.3"/><rect class="ch-bar" x="242.3" y="233.1" width="3.1" height="0.9"/><rect class="ch-bar" x="246.2" y="233.1" width="3.1" height="0.9"/><rect class="ch-bar" x="250.1" y="232.0" width="3.1" height="2.0"/><rect class="ch-bar" x="254.0" y="231.8" width="3.1" height="2.2"/><rect class="ch-bar" x="257.9" y="232.4" width="3.1" height="1.6"/><rect class="ch-bar" x="261.8" y="233.5" width="3.1" height="0.5"/><rect class="ch-bar" x="265.6" y="233.5" width="3.1" height="0.5"/><rect class="ch-bar" x="269.5" y="233.1" width="3.1" height="0.9"/><rect class="ch-bar" x="273.4" y="232.0" width="3.1" height="2.0"/><rect class="ch-bar" x="277.3" y="232.7" width="3.1" height="1.3"/><rect class="ch-bar" x="281.2" y="233.3" width="3.1" height="0.7"/><rect class="ch-bar" x="285.0" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="288.9" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="292.8" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="296.7" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="300.6" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="304.5" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="308.3" y="232.5" width="3.1" height="1.5"/><rect class="ch-bar" x="312.2" y="231.1" width="3.1" height="2.9"/><rect class="ch-bar" x="316.1" y="233.5" width="3.1" height="0.5"/><rect class="ch-bar" x="320.0" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="323.9" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="327.8" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="331.6" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="335.5" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="339.4" y="233.5" width="3.1" height="0.5"/><rect class="ch-bar" x="343.3" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="347.2" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="351.1" y="232.9" width="3.1" height="1.1"/><rect class="ch-bar" x="362.7" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="370.5" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="382.1" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="386.0" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="389.9" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="401.6" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="409.3" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="413.2" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="417.1" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="421.0" y="233.5" width="3.1" height="0.5"/><rect class="ch-bar" x="424.8" y="233.5" width="3.1" height="0.5"/><rect class="ch-bar" x="432.6" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="448.1" y="233.5" width="3.1" height="0.5"/><rect class="ch-bar" x="452.0" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="455.9" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="475.3" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="479.2" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="483.1" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="487.0" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="494.7" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="498.6" y="233.8" width="3.1" height="0.2"/><rect class="ch-bar" x="502.5" y="233.6" width="3.1" height="0.4"/><rect class="ch-bar" x="506.4" y="231.3" width="3.1" height="2.7"/><line class="ch-axis" x1="40" y1="234" x2="506" y2="234"/><text class="ch-tick" x="34" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="40" y1="234.0" x2="506" y2="234.0"/><text class="ch-tick" x="34" y="201.6" text-anchor="end">200</text><line class="ch-grid" x1="40" y1="197.6" x2="506" y2="197.6"/><text class="ch-tick" x="34" y="165.2" text-anchor="end">400</text><line class="ch-grid" x1="40" y1="161.2" x2="506" y2="161.2"/><text class="ch-tick" x="34" y="128.8" text-anchor="end">600</text><line class="ch-grid" x1="40" y1="124.8" x2="506" y2="124.8"/><text class="ch-tick" x="34" y="92.4" text-anchor="end">800</text><line class="ch-grid" x1="40" y1="88.4" x2="506" y2="88.4"/><text class="ch-tick" x="34" y="56.0" text-anchor="end">1000</text><line class="ch-grid" x1="40" y1="52.0" x2="506" y2="52.0"/><line class="ch-mean" x1="149.8" y1="30" x2="149.8" y2="234"/><line class="ch-med" x1="125.4" y1="30" x2="125.4" y2="234"/><line class="ch-whisk" x1="117.7" y1="273.0" x2="214.8" y2="273.0"/><line class="ch-whisk" x1="117.7" y1="265" x2="117.7" y2="281"/><line class="ch-whisk" x1="214.8" y1="265" x2="214.8" y2="281"/><rect class="ch-box" x="117.7" y="260" width="38.8" height="26"/><line class="ch-boxmed" x1="125.4" y1="260" x2="125.4" y2="286"/><circle class="ch-out" cx="218.6" cy="273.0" r="3.5"/><circle class="ch-out" cx="222.5" cy="273.0" r="3.5"/><circle class="ch-out" cx="226.4" cy="273.0" r="3.5"/><circle class="ch-out" cx="230.3" cy="273.0" r="3.5"/><circle class="ch-out" cx="234.2" cy="273.0" r="3.5"/><circle class="ch-out" cx="238.0" cy="273.0" r="3.5"/><circle class="ch-out" cx="241.9" cy="273.0" r="3.5"/><circle class="ch-out" cx="245.8" cy="273.0" r="3.5"/><circle class="ch-out" cx="249.7" cy="273.0" r="3.5"/><circle class="ch-out" cx="253.6" cy="273.0" r="3.5"/><circle class="ch-out" cx="257.5" cy="273.0" r="3.5"/><circle class="ch-out" cx="261.4" cy="273.0" r="3.5"/><circle class="ch-out" cx="265.2" cy="273.0" r="3.5"/><circle class="ch-out" cx="269.1" cy="273.0" r="3.5"/><circle class="ch-out" cx="273.0" cy="273.0" r="3.5"/><circle class="ch-out" cx="276.9" cy="273.0" r="3.5"/><circle class="ch-out" cx="280.8" cy="273.0" r="3.5"/><circle class="ch-out" cx="284.6" cy="273.0" r="3.5"/><circle class="ch-out" cx="288.5" cy="273.0" r="3.5"/><circle class="ch-out" cx="292.4" cy="273.0" r="3.5"/><circle class="ch-out" cx="296.3" cy="273.0" r="3.5"/><circle class="ch-out" cx="300.2" cy="273.0" r="3.5"/><circle class="ch-out" cx="304.1" cy="273.0" r="3.5"/><circle class="ch-out" cx="307.9" cy="273.0" r="3.5"/><circle class="ch-out" cx="311.8" cy="273.0" r="3.5"/><circle class="ch-out" cx="315.7" cy="273.0" r="3.5"/><circle class="ch-out" cx="319.6" cy="273.0" r="3.5"/><circle class="ch-out" cx="323.5" cy="273.0" r="3.5"/><circle class="ch-out" cx="327.4" cy="273.0" r="3.5"/><circle class="ch-out" cx="331.2" cy="273.0" r="3.5"/><circle class="ch-out" cx="335.1" cy="273.0" r="3.5"/><circle class="ch-out" cx="339.0" cy="273.0" r="3.5"/><circle class="ch-out" cx="342.9" cy="273.0" r="3.5"/><circle class="ch-out" cx="346.8" cy="273.0" r="3.5"/><circle class="ch-out" cx="350.7" cy="273.0" r="3.5"/><circle class="ch-out" cx="362.3" cy="273.0" r="3.5"/><circle class="ch-out" cx="370.1" cy="273.0" r="3.5"/><circle class="ch-out" cx="381.7" cy="273.0" r="3.5"/><circle class="ch-out" cx="385.6" cy="273.0" r="3.5"/><circle class="ch-out" cx="389.5" cy="273.0" r="3.5"/><circle class="ch-out" cx="401.2" cy="273.0" r="3.5"/><circle class="ch-out" cx="408.9" cy="273.0" r="3.5"/><circle class="ch-out" cx="412.8" cy="273.0" r="3.5"/><circle class="ch-out" cx="416.7" cy="273.0" r="3.5"/><circle class="ch-out" cx="420.6" cy="273.0" r="3.5"/><circle class="ch-out" cx="424.4" cy="273.0" r="3.5"/><circle class="ch-out" cx="432.2" cy="273.0" r="3.5"/><circle class="ch-out" cx="447.8" cy="273.0" r="3.5"/><circle class="ch-out" cx="451.6" cy="273.0" r="3.5"/><circle class="ch-out" cx="455.5" cy="273.0" r="3.5"/><circle class="ch-out" cx="474.9" cy="273.0" r="3.5"/><circle class="ch-out" cx="478.8" cy="273.0" r="3.5"/><circle class="ch-out" cx="482.7" cy="273.0" r="3.5"/><circle class="ch-out" cx="486.6" cy="273.0" r="3.5"/><circle class="ch-out" cx="494.3" cy="273.0" r="3.5"/><circle class="ch-out" cx="498.2" cy="273.0" r="3.5"/><circle class="ch-out" cx="502.1" cy="273.0" r="3.5"/><circle class="ch-out" cx="506.0" cy="273.0" r="3.5"/><line class="ch-axis" x1="40" y1="300" x2="506" y2="300"/><line class="ch-axis" x1="40.0" y1="300" x2="40.0" y2="305"/><text class="ch-tick" x="40.0" y="319" text-anchor="middle">-20</text><line class="ch-axis" x1="117.7" y1="300" x2="117.7" y2="305"/><text class="ch-tick" x="117.7" y="319" text-anchor="middle">0</text><line class="ch-axis" x1="195.3" y1="300" x2="195.3" y2="305"/><text class="ch-tick" x="195.3" y="319" text-anchor="middle">20</text><line class="ch-axis" x1="273.0" y1="300" x2="273.0" y2="305"/><text class="ch-tick" x="273.0" y="319" text-anchor="middle">40</text><line class="ch-axis" x1="350.7" y1="300" x2="350.7" y2="305"/><text class="ch-tick" x="350.7" y="319" text-anchor="middle">60</text><line class="ch-axis" x1="428.3" y1="300" x2="428.3" y2="305"/><text class="ch-tick" x="428.3" y="319" text-anchor="middle">80</text><line class="ch-axis" x1="506.0" y1="300" x2="506.0" y2="305"/><text class="ch-tick" x="506.0" y="319" text-anchor="middle">100</text><text class="ch-tick" x="273.0" y="338" text-anchor="middle">Household debt, £1,000s</text></svg>
</div>
<p>Debt is <b>right-skewed</b>, with a spike at £0. The mean (£8,270) is four times the median (£2,000), and 72.6 per cent of respondents owe less than the mean. The SD band runs from −£7,110 to £23,650. Its lower end, shaded grey, is below zero, and no household owes less than nothing. When mean − SD falls outside the possible values, the mean and SD are the wrong summaries. Report the median and the IQR.</p>
</div>
<div class="ch-key"><span class="k-mean">Mean</span><span class="k-med">Median</span><span class="k-sd">Mean ± 1 SD</span><span class="k-box">Boxplot: Q1 to Q3</span></div>
<p class="figcap">Histograms of the screened respondents who gave a number: 2,224 for age (bars five years wide) and 2,682 for debt (one bar per £1,000). The boxplot under each histogram shares its scale. All values computed from the data.</p>
</div>

The debt histogram also shows taller bars at £5,000, £10,000, £15,000 and £20,000, because people round their answers to familiar numbers. This **heaping** is common in survey questions that ask for an amount.

This is why you should always look at the histogram before choosing your descriptive statistics. Age and debt have similar SDs (16.3 years and £15,380), yet the SD describes age well and debt badly.

## What is allowed, and what is sensible

The level of measurement sets which descriptive statistics you can use. Each level allows everything the level below it allows, plus something extra.

| Descriptive statistic | Nominal | Ordinal | Interval or ratio |
|---|---|---|---|
| Frequencies and percentages, mode | Yes | Yes | Yes |
| Cumulative per cent, median, quartiles, IQR | No | Yes | Yes |
| Mean, variance, SD | No | No | Yes |

Just because you can calculate a statistic does not mean you should. For an interval or ratio variable, the shape decides. If the distribution is roughly symmetric, report the mean and the SD. If it is clearly skewed, report the median and the IQR, and add the mean only if your reader needs the total shared out equally.

<div class="fig ix" data-ix="classify" data-options="Allowed and sensible|Allowed, but misleading here|Not allowed">
<div class="ix-head"><span class="ix-title">Your turn: allowed and sensible?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Not allowed" data-why="Party supported is nominal. The codes are labels, so their mean describes nothing."><div class="cl-q">The mean of the codes for the party supported</div></div>
<div class="cl-item" data-answer="Allowed and sensible" data-why="Income band is ordinal, so the bands can be put in order and the middle one found."><div class="cl-q">The median income band</div></div>
<div class="cl-item" data-answer="Allowed, but misleading here" data-why="Debt is ratio, so the mean is allowed. But the distribution is right-skewed, and 72.6 per cent of respondents owe less than the mean of £8,270."><div class="cl-q">The mean household debt, reported as what a typical respondent owes</div></div>
<div class="cl-item" data-answer="Allowed and sensible" data-why="Debt is skewed, and the median and IQR are not moved by the long tail."><div class="cl-q">The median and IQR of household debt</div></div>
<div class="cl-item" data-answer="Allowed and sensible" data-why="The mode needs only categories, and TV hours has an order as well."><div class="cl-q">The most common band of TV hours</div></div>
<div class="cl-item" data-answer="Not allowed" data-why="The SD needs equal gaps between values. The TV bands have an order but unequal widths."><div class="cl-q">The SD of the TV hours bands, coded 1 to 6</div></div>
</div>
</div>

## Each summary with its graph

Each descriptive statistic has a graph that shows it, and in a report you should present the two together.

| Variable | Typical value | Spread | Graph |
|---|---|---|---|
| Nominal | Mode | Frequencies and percentages | Bar chart, sorted by frequency |
| Ordinal | Median (and mode) | Quartiles, or the range of categories used | Bar chart, in the order of the categories |
| Interval or ratio, roughly symmetric | Mean | SD | Histogram, with the mean and SD |
| Interval or ratio, skewed | Median | IQR | Histogram and boxplot, with the median and IQR |

Bar charts are for categories, and histograms are for continuous scales. A histogram of party codes would place the parties along a number line and give them an order they do not have.

<div class="fig">
<p><b>When the variable is a count</b></p>
<p>Counts are often right-skewed, because many cases have none or one, and a few have many. The survey asked supporters of a party which of eight activities they had done for it, such as canvassing or donating. Of the 1,277 who answered the list, 403 reported none and 433 reported one. The mean is 1.5 activities and the median is 1. The SD is 1.75, larger than the mean, so mean − SD is below zero. A typical supporter did one activity or none. The mean of 1.5 describes the total shared out equally, not a typical supporter. A further 817 left the whole list blank, and lesson 1.1 showed that the file cannot tell you whether that means none. Lesson 1.4 builds this count as a variable.</p>
</div>

## Where this lesson sits on the decision map

Lesson 1.2 gave the decision map its first input, the level of measurement. The second input is the shape of the distribution. Together they tell you how to describe a variable.

| Level | Shape | Describe with |
|---|---|---|
| Nominal | not needed | frequencies, percentages, mode, bar chart |
| Ordinal | not needed | frequencies, cumulative per cent, median, bar chart |
| Interval or ratio | roughly symmetric | mean, SD, histogram |
| Interval or ratio | skewed | median, IQR, histogram and boxplot |

“Roughly symmetric” is judged by eye from the histogram here. Lesson 1.5 gives it a reference shape, the normal distribution, and shows what the mean and SD allow you to say about a variable that has it. Lesson 1.4 shows how to change a variable's level or shape on purpose, by grouping values or transforming them.

For more worked examples, see the [descriptive statistics guide](https://www.statsmadeasy.com/stats-concepts/4-descriptive-statistics) on the earlier version of this site.
{% endtab %}

{% tab "jamovi" %}
{% placeholder "[Jamovi steps and annotated screenshot]" %}
{% endtab %}

{% tab "python" %}
{% placeholder "[Python code that reproduces the Jamovi output]" %}
{% endtab %}
