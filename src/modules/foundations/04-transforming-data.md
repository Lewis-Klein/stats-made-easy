---
title: "Transforming data"
order: 4
status: draft
summary: "Recoding, collapsing categories, building a scale from several items and turning counts into rates."
dataset: extremism
keywords: [transforming data, recode, collapse categories, compute variable, count, rate, log transformation, log(x + 1), rank, ties, scale, reverse-coding, Cronbach's alpha, reliability, extremism score, dichotomise, cut-off, decision map]
practice: "Build the sense-of-self score from the six Q9.1 items. Decide which items to reverse, check Cronbach's alpha before and after, and write one line in your log saying what a high score means."
quiz:
  - q: "You collapse ethnicity from five categories into White and all other groups. A colleague reports that respondents in “all other groups” scored higher on some measure. What can the result tell you?"
    answer: 2
    options:
      - text: "That Asian respondents scored higher than White respondents"
        why: "The merged group holds Asian, Black, Mixed and Other respondents together. A result for the group says nothing about any one of them."
      - text: "Nothing, because collapsing categories is not allowed for a nominal variable"
        why: "Collapsing is allowed for a nominal variable. What changes is what the categories can tell you."
      - text: "That the merged group, taken as a whole, scored higher, and nothing about any single group inside it"
        why: "Right. The new category is a mixture, and the result describes the mixture."
      - text: "That every minority group scored higher than White respondents"
        why: "A group average can be higher while some of the groups inside it are lower."
  - q: "You average the ten violence items without reversing them. A respondent who rejects violence completely gets a score of…"
    answer: 3
    options:
      - text: "0, because the items measure support for violence"
        why: "That is what you want the score to say. In the file as coded, “Strongly disagree” carries the highest number, so this respondent gets the highest score."
      - text: "2, the middle of the scale"
        why: "Only a respondent who answered “Neither agree nor disagree” throughout would score 2."
      - text: "A missing value, because the items need reversing first"
        why: "The software will happily average the items. Nothing warns you that the direction is wrong."
      - text: "4, the top of the scale, so the score reads backwards"
        why: "Right. In the file, “Strongly disagree” is 4. Without reversing, a high score means rejecting violence."
  - q: "For the twenty political leaning items, Cronbach's alpha is 0.50 before reversing seven items and 0.87 after. What does the change tell you?"
    answer: 0
    options:
      - text: "Before reversing, the seven items pulled against the rest. After, all twenty point the same way"
        why: "Right. Alpha rises when items move together. Reversed items that were left as they were cancel out part of the score."
      - text: "Reversing items makes any scale more reliable"
        why: "Reversing the wrong items lowers alpha. It rises only when you reverse the items that run the other way."
      - text: "The scale now measures political leaning without error"
        why: "Alpha says how consistently the items move together. It does not say the score is free of error, or that it measures what it is meant to."
      - text: "Seven items should be dropped"
        why: "Nothing here says to drop items. Reversed in the right direction, they fit the scale well."
  - q: "You transform household debt with log(x + 1). The mean of the new variable is 1.32. What should you report as the average debt?"
    answer: 1
    options:
      - text: "£1,320"
        why: "1.32 is on the log scale, not in thousands of pounds. Read on the original scale, it is about £2,730."
      - text: "The median of the original variable, £2,000, and use the log version only where a method needs it"
        why: "Right. Describe a variable on the scale your reader understands, and keep the log for the analysis that needs it."
      - text: "exp(1.32) − 1, about £2,730, as the mean debt"
        why: "That number is not the mean debt (£8,270) or the median (£2,000). Calling it the mean would mislead your reader."
      - text: "The mean of the original variable, because the log made the data symmetric"
        why: "The log changes the shape of the transformed variable. The original debt values are still right-skewed."
  - q: "You turn the extremism score into yes or no, with yes for a score of 1.2 or above. What happens to two respondents who score 1.1 and 1.2?"
    answer: 2
    options:
      - text: "They stay close together, because the scores are close"
        why: "The yes/no variable keeps only which side of the cut-off each person is on."
      - text: "Both become yes, because 1.1 rounds to 1.2"
        why: "The rule is 1.2 or above. A score of 1.1 is below it."
      - text: "One becomes no and the other yes, as far apart as a 0 and a 4 now are"
        why: "Right. Dichotomising treats everyone on one side of the cut-off as the same and puts a full step between neighbours across it."
      - text: "Neither changes, because a cut-off keeps the original values"
        why: "The yes/no variable replaces the score with one of two categories."
  - q: "Household debt has 1,044 respondents at £0. You rank the 2,682 values. What rank do the zeros get?"
    answer: 1
    options:
      - text: "1, because they are the lowest"
        why: "Giving all 1,044 the rank 1 would leave a gap from 1 to 1,045, and the ranks would no longer add up correctly."
      - text: "522.5, the average of ranks 1 to 1,044"
        why: "Right. Tied values share the mean of the ranks they would have taken."
      - text: "Ranks 1 to 1,044 in the order they appear in the file"
        why: "That would rank people who gave the same answer differently, on the strength of where they sit in the file."
      - text: "0, because they have no debt"
        why: "A rank is a position in the order, not the value."
---

{% tab "concept" %}
The variables you want to study are often not in the file. The survey asked ten questions about using violence to promote one's views, but it has no single column for how far a respondent supports violence. It recorded each respondent's region, but lumps Northern Ireland, with 51 respondents, alongside the South East, with 419. Transforming data means making the variables your question needs from the ones you have.

{% keyidea %}
Every transformation changes what a number means. Write down what the new variable means, and how you made it, before you use it.
{% endkeyidea %}

This lesson works with the 3,674 responses that passed screening in lesson 1.1: over 18, and all four consent statements ticked. You build five variables that later lessons use: a collapsed ethnicity, a UK nation, a count of party activities, a political leaning score and an extremism score with its yes/no version. Each new variable goes into a new column. The original columns stay as they are, so you can check your work and change your mind.

## Recoding and collapsing categories

**Recoding** replaces the values of a variable with new ones by a rule. Lesson 1.1 recoded `-99` to missing. Here you recode to make fewer, larger categories, which is called **collapsing**.

The survey asked about ethnicity in five categories. Of the 3,674 screened responses, 3,261 chose one.

<div class="fig ix" data-ix="picker">
<div class="ix-head"><span class="ix-title">Try it</span><span class="ix-hint">Switch between the original categories and the collapsed ones.</span></div>
<div class="pk-btns"><button data-pick="five">Five categories</button><button data-pick="two">Two categories</button></div>
<div data-panel="five">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 130" role="img" aria-label="Bar chart of ethnicity in five categories. White is by far the longest bar."><text class="ch-lab" x="188" y="24" text-anchor="end">White</text><rect class="ch-bar" x="196" y="11" width="270.0" height="18" rx="2"/><text class="ch-val" x="472.0" y="24">3,159</text><text class="ch-lab" x="188" y="48" text-anchor="end">Other</text><rect class="ch-bar" x="196" y="35" width="4.0" height="18" rx="2"/><text class="ch-val" x="206.0" y="48">47</text><text class="ch-lab" x="188" y="72" text-anchor="end">Mixed or multiple</text><rect class="ch-bar" x="196" y="59" width="3.1" height="18" rx="2"/><text class="ch-val" x="205.1" y="72">36</text><text class="ch-lab" x="188" y="96" text-anchor="end">Asian or Asian British</text><rect class="ch-bar" x="196" y="83" width="1.5" height="18" rx="2"/><text class="ch-val" x="203.5" y="96">17</text><text class="ch-lab" x="188" y="120" text-anchor="end">Black or Black British</text><rect class="ch-bar" x="196" y="107" width="1.5" height="18" rx="2"/><text class="ch-val" x="203.5" y="120">2</text></svg>
</div>
<p>Two respondents chose “Black or Black British” and 17 chose “Asian or Asian British”. A group of 2 has no average worth reporting, and no comparison with a group of 17 is possible.</p>
</div>
<div data-panel="two">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 58" role="img" aria-label="Bar chart of ethnicity in two categories: White and all other groups."><text class="ch-lab" x="188" y="24" text-anchor="end">White</text><rect class="ch-bar" x="196" y="11" width="270.0" height="18" rx="2"/><text class="ch-val" x="472.0" y="24">3,159</text><text class="ch-lab" x="188" y="48" text-anchor="end">All other groups</text><rect class="ch-bar" x="196" y="35" width="8.7" height="18" rx="2"/><text class="ch-val" x="210.7" y="48">102</text></svg>
</div>
<p>Collapsing gives 3,159 White respondents (96.9 per cent) and 102 in all other groups (3.1 per cent). The new group is large enough to analyse, but it treats four very different groups as one. A result for “all other groups” describes that mixture, not any group inside it.</p>
</div>
<p class="figcap">Ethnicity of the 3,261 screened respondents who answered. 413 gave no answer and stay missing in both versions. Counts computed from the data.</p>
</div>

The collapsed variable is still nominal. Collapsing nominal categories never creates an order. With an ordinal variable, merge only neighbouring categories, or the order is lost.

`Region` has fourteen values. Twelve are parts of the UK: the nine English regions, Scotland, Wales and Northern Ireland. The other two, the Isle of Man and Jersey, were given by one respondent each. They are Crown Dependencies, not part of the UK. Collapsing the nine English regions into England gives a new variable, `nation`.

| Nation | Frequency | Valid per cent |
|---|---|---|
| England | 2,715 | 84.7 |
| Scotland | 257 | 8.0 |
| Wales | 182 | 5.7 |
| Northern Ireland | 51 | 1.6 |
| **Total answering** | **3,205** | **100.0** |

The two Crown Dependency answers are set to missing, along with the 467 respondents who gave no region. A separate category of two people would be no use for analysis. That is a decision, so it goes in your log. England now hides nine regions. If a question needs regional detail inside England, a split into North, Midlands and South keeps more of it.

Collapsed variables say something about the sample as well. These respondents are 97 per cent White and 85 per cent living in England. Lesson 1.1 explained that the sample chose itself. Any report on these data has to state who answered.

## Computing new variables

**Computing** makes a new variable from a formula applied to each case. The formula can use one column or several.

Respondents who supported a party saw a list of eight activities, such as canvassing, donating money and standing as a local candidate. Lesson 1.1 recoded each item to 1 (ticked) or 0 (not ticked). Adding the eight items gives a new variable, `pol_count`: the number of activities each respondent did for their party.

<div class="fig">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 290" role="img" aria-label="Bar chart of the number of party activities, 0 to 8. The bars for 0 and 1 are the tallest and the bars fall away after that."><line class="ch-grid" x1="50" y1="234.0" x2="510" y2="234.0"/><text class="ch-tick" x="44" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="50" y1="194.0" x2="510" y2="194.0"/><text class="ch-tick" x="44" y="198.0" text-anchor="end">100</text><line class="ch-grid" x1="50" y1="154.0" x2="510" y2="154.0"/><text class="ch-tick" x="44" y="158.0" text-anchor="end">200</text><line class="ch-grid" x1="50" y1="114.0" x2="510" y2="114.0"/><text class="ch-tick" x="44" y="118.0" text-anchor="end">300</text><line class="ch-grid" x1="50" y1="74.0" x2="510" y2="74.0"/><text class="ch-tick" x="44" y="78.0" text-anchor="end">400</text><line class="ch-grid" x1="50" y1="34.0" x2="510" y2="34.0"/><text class="ch-tick" x="44" y="38.0" text-anchor="end">500</text><rect class="ch-bar" x="58.0" y="72.8" width="35.1" height="161.2" rx="2"/><text class="ch-val" x="75.6" y="66.8" text-anchor="middle">403</text><text class="ch-lab" x="75.6" y="252" text-anchor="middle">0</text><rect class="ch-bar" x="109.1" y="60.8" width="35.1" height="173.2" rx="2"/><text class="ch-val" x="126.7" y="54.8" text-anchor="middle">433</text><text class="ch-lab" x="126.7" y="252" text-anchor="middle">1</text><rect class="ch-bar" x="160.2" y="159.6" width="35.1" height="74.4" rx="2"/><text class="ch-val" x="177.8" y="153.6" text-anchor="middle">186</text><text class="ch-lab" x="177.8" y="252" text-anchor="middle">2</text><rect class="ch-bar" x="211.3" y="195.6" width="35.1" height="38.4" rx="2"/><text class="ch-val" x="228.9" y="189.6" text-anchor="middle">96</text><text class="ch-lab" x="228.9" y="252" text-anchor="middle">3</text><rect class="ch-bar" x="262.4" y="212.8" width="35.1" height="21.2" rx="2"/><text class="ch-val" x="280.0" y="206.8" text-anchor="middle">53</text><text class="ch-lab" x="280.0" y="252" text-anchor="middle">4</text><rect class="ch-bar" x="313.6" y="216.8" width="35.1" height="17.2" rx="2"/><text class="ch-val" x="331.1" y="210.8" text-anchor="middle">43</text><text class="ch-lab" x="331.1" y="252" text-anchor="middle">5</text><rect class="ch-bar" x="364.7" y="221.6" width="35.1" height="12.4" rx="2"/><text class="ch-val" x="382.2" y="215.6" text-anchor="middle">31</text><text class="ch-lab" x="382.2" y="252" text-anchor="middle">6</text><rect class="ch-bar" x="415.8" y="227.2" width="35.1" height="6.8" rx="2"/><text class="ch-val" x="433.3" y="221.2" text-anchor="middle">17</text><text class="ch-lab" x="433.3" y="252" text-anchor="middle">7</text><rect class="ch-bar" x="466.9" y="228.0" width="35.1" height="6.0" rx="2"/><text class="ch-val" x="484.4" y="222.0" text-anchor="middle">15</text><text class="ch-lab" x="484.4" y="252" text-anchor="middle">8</text><line class="ch-axis" x1="50" y1="234" x2="510" y2="234"/><text class="ch-tick" x="280.0" y="278" text-anchor="middle">Number of activities for the party</text></svg>
</div>
<p class="figcap">Number of party activities for the 1,277 screened respondents who answered the list. Counts computed from the data.</p>
</div>

The sum only makes sense for people who answered the list. Respondents who supported no party never saw it. Of those who did see it, 817 left every item blank, and lesson 1.1 showed that the file cannot tell you whether that means none. If you let the software treat those blanks as 0, 817 people get a count of 0 that they never gave. So `pol_count` is missing for them, and the count describes the 1,277 who answered.

<div class="fig">
<p><b>When the variable is a count</b></p>
<p><code>pol_count</code> is a count: whole numbers from 0 to 8, piled up at the low end. 403 respondents did none of the activities and 433 did one. The mean is 1.52 and the median is 1. The variance is 3.06, about twice the mean. In counts of events, a variance well above the mean is common, because a few people do many things while most do few. Lesson 4.4 returns to this when the count becomes the outcome of a regression.</p>
</div>

### Counts to rates

A count answers “how many?”. It cannot answer “how common?”, because a larger group has more chances to produce events. A **rate** divides the count by the number of cases that could have produced it.

Two police forces record hate crimes in a year. Force A records 600 and Force B records 300. Force A serves 1,200,000 people and Force B serves 250,000. Divide each count by the population and multiply by 100,000:

- Force A: 600 ÷ 1,200,000 × 100,000 = 50 per 100,000 people.
- Force B: 300 ÷ 250,000 × 100,000 = 120 per 100,000 people.

Force A records twice as many crimes, yet a person in Force B's area is more than twice as likely to be a victim of a recorded hate crime. The forces and figures here are invented to keep the arithmetic simple.

The number you divide by should be the group that could have produced the event. For burglary that is households, and for vehicle crime it is vehicles. The survey has no such base for its counts. Each respondent answers for themselves, so `pol_count` is already one person's count.

## Changing the shape: the log transformation

Some transformations change the shape of a distribution. Lesson 1.3 showed that household debt is strongly right-skewed: most respondents owe little or nothing, and a few owe a lot. Some methods in later lessons work better when a variable is closer to symmetric. A **log transformation** pulls in the long right tail.

The log turns multiplication into addition. On the log scale, £1,000 to £10,000 is the same distance as £10,000 to £100,000, because each step multiplies by ten. Large values are pulled in much more than small ones. The log of 0 does not exist, and 1,044 respondents owe nothing, so you add 1 first. The transformation is **log(x + 1)**.

<div class="fig ix" data-ix="picker">
<div class="ix-head"><span class="ix-title">Try it</span><span class="ix-hint">Compare debt before and after the transformation.</span></div>
<div class="pk-btns"><button data-pick="raw">Debt in £1,000s</button><button data-pick="log">log(debt + 1)</button></div>
<div data-panel="raw">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 290" role="img" aria-label="Histogram of household debt. A tall bar at zero and a long tail to the right."><line class="ch-grid" x1="50" y1="234.0" x2="506" y2="234.0"/><text class="ch-tick" x="44" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="50" y1="194.0" x2="506" y2="194.0"/><text class="ch-tick" x="44" y="198.0" text-anchor="end">250</text><line class="ch-grid" x1="50" y1="154.0" x2="506" y2="154.0"/><text class="ch-tick" x="44" y="158.0" text-anchor="end">500</text><line class="ch-grid" x1="50" y1="114.0" x2="506" y2="114.0"/><text class="ch-tick" x="44" y="118.0" text-anchor="end">750</text><line class="ch-grid" x1="50" y1="74.0" x2="506" y2="74.0"/><text class="ch-tick" x="44" y="78.0" text-anchor="end">1,000</text><line class="ch-grid" x1="50" y1="34.0" x2="506" y2="34.0"/><text class="ch-tick" x="44" y="38.0" text-anchor="end">1,250</text><rect class="ch-bar" x="50.4" y="34.2" width="8.3" height="199.8"/><rect class="ch-bar" x="59.5" y="189.5" width="8.3" height="44.5"/><rect class="ch-bar" x="68.6" y="198.6" width="8.3" height="35.4"/><rect class="ch-bar" x="77.8" y="212.7" width="8.3" height="21.3"/><rect class="ch-bar" x="86.9" y="215.4" width="8.3" height="18.6"/><rect class="ch-bar" x="96.0" y="213.7" width="8.3" height="20.3"/><rect class="ch-bar" x="105.1" y="223.4" width="8.3" height="10.6"/><rect class="ch-bar" x="114.2" y="220.7" width="8.3" height="13.3"/><rect class="ch-bar" x="123.4" y="229.4" width="8.3" height="4.6"/><rect class="ch-bar" x="132.5" y="228.9" width="8.3" height="5.1"/><rect class="ch-bar" x="141.6" y="225.2" width="8.3" height="8.8"/><rect class="ch-bar" x="150.7" y="231.8" width="8.3" height="2.2"/><rect class="ch-bar" x="159.8" y="227.6" width="8.3" height="6.4"/><rect class="ch-bar" x="169.0" y="231.3" width="8.3" height="2.7"/><rect class="ch-bar" x="178.1" y="231.6" width="8.3" height="2.4"/><rect class="ch-bar" x="187.2" y="229.7" width="8.3" height="4.3"/><rect class="ch-bar" x="196.3" y="232.4" width="8.3" height="1.6"/><rect class="ch-bar" x="205.4" y="230.3" width="8.3" height="3.7"/><rect class="ch-bar" x="214.6" y="232.1" width="8.3" height="1.9"/><rect class="ch-bar" x="223.7" y="232.7" width="8.3" height="1.3"/><rect class="ch-bar" x="232.8" y="231.1" width="8.3" height="2.9"/><rect class="ch-bar" x="241.9" y="233.0" width="8.3" height="1.0"/><rect class="ch-bar" x="251.0" y="233.5" width="8.3" height="0.5"/><rect class="ch-bar" x="260.2" y="233.5" width="8.3" height="0.5"/><rect class="ch-bar" x="269.3" y="232.6" width="8.3" height="1.4"/><rect class="ch-bar" x="278.4" y="231.0" width="8.3" height="3.0"/><rect class="ch-bar" x="287.5" y="233.5" width="8.3" height="0.5"/><rect class="ch-bar" x="296.6" y="233.4" width="8.3" height="0.6"/><rect class="ch-bar" x="305.8" y="233.4" width="8.3" height="0.6"/><rect class="ch-bar" x="314.9" y="233.7" width="8.3" height="0.3"/><rect class="ch-bar" x="324.0" y="233.0" width="8.3" height="1.0"/><rect class="ch-bar" x="333.1" y="233.8" width="8.3" height="0.2"/><rect class="ch-bar" x="342.2" y="233.7" width="8.3" height="0.3"/><rect class="ch-bar" x="360.5" y="233.5" width="8.3" height="0.5"/><rect class="ch-bar" x="369.6" y="233.8" width="8.3" height="0.2"/><rect class="ch-bar" x="378.7" y="233.8" width="8.3" height="0.2"/><rect class="ch-bar" x="387.8" y="233.7" width="8.3" height="0.3"/><rect class="ch-bar" x="397.0" y="233.5" width="8.3" height="0.5"/><rect class="ch-bar" x="406.1" y="233.0" width="8.3" height="1.0"/><rect class="ch-bar" x="415.2" y="233.7" width="8.3" height="0.3"/><rect class="ch-bar" x="433.4" y="233.5" width="8.3" height="0.5"/><rect class="ch-bar" x="442.6" y="233.7" width="8.3" height="0.3"/><rect class="ch-bar" x="469.9" y="233.7" width="8.3" height="0.3"/><rect class="ch-bar" x="479.0" y="233.5" width="8.3" height="0.5"/><rect class="ch-bar" x="488.2" y="233.8" width="8.3" height="0.2"/><rect class="ch-bar" x="497.3" y="231.1" width="8.3" height="2.9"/><line class="ch-axis" x1="50" y1="234" x2="506" y2="234"/><line class="ch-axis" x1="50.0" y1="234" x2="50.0" y2="239"/><text class="ch-tick" x="50.0" y="253" text-anchor="middle">0</text><line class="ch-axis" x1="141.2" y1="234" x2="141.2" y2="239"/><text class="ch-tick" x="141.2" y="253" text-anchor="middle">20</text><line class="ch-axis" x1="232.4" y1="234" x2="232.4" y2="239"/><text class="ch-tick" x="232.4" y="253" text-anchor="middle">40</text><line class="ch-axis" x1="323.6" y1="234" x2="323.6" y2="239"/><text class="ch-tick" x="323.6" y="253" text-anchor="middle">60</text><line class="ch-axis" x1="414.8" y1="234" x2="414.8" y2="239"/><text class="ch-tick" x="414.8" y="253" text-anchor="middle">80</text><line class="ch-axis" x1="506.0" y1="234" x2="506.0" y2="239"/><text class="ch-tick" x="506.0" y="253" text-anchor="middle">100</text><text class="ch-tick" x="278.0" y="278" text-anchor="middle">Household debt, £1,000s</text><line class="ch-mean" x1="87.7" y1="30" x2="87.7" y2="234"/><line class="ch-med" x1="59.1" y1="30" x2="59.1" y2="234"/></svg>
</div>
<p>The original variable. The mean (£8,270) sits far to the right of the median (£2,000), and the tail runs out to £100,000. The skewness is 3.3. Skewness is 0 for a symmetric shape and rises as the right tail gets longer.</p>
</div>
<div data-panel="log">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 290" role="img" aria-label="Histogram of log of debt plus one. Still a tall bar at zero, but the rest is spread more evenly."><line class="ch-grid" x1="50" y1="234.0" x2="506" y2="234.0"/><text class="ch-tick" x="44" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="50" y1="194.0" x2="506" y2="194.0"/><text class="ch-tick" x="44" y="198.0" text-anchor="end">250</text><line class="ch-grid" x1="50" y1="154.0" x2="506" y2="154.0"/><text class="ch-tick" x="44" y="158.0" text-anchor="end">500</text><line class="ch-grid" x1="50" y1="114.0" x2="506" y2="114.0"/><text class="ch-tick" x="44" y="118.0" text-anchor="end">750</text><line class="ch-grid" x1="50" y1="74.0" x2="506" y2="74.0"/><text class="ch-tick" x="44" y="78.0" text-anchor="end">1,000</text><line class="ch-grid" x1="50" y1="34.0" x2="506" y2="34.0"/><text class="ch-tick" x="44" y="38.0" text-anchor="end">1,250</text><rect class="ch-bar" x="50.4" y="67.0" width="8.7" height="167.0"/><rect class="ch-bar" x="107.4" y="201.2" width="8.7" height="32.8"/><rect class="ch-bar" x="145.4" y="210.5" width="8.7" height="23.5"/><rect class="ch-bar" x="173.9" y="213.0" width="8.7" height="21.0"/><rect class="ch-bar" x="202.4" y="217.8" width="8.7" height="16.2"/><rect class="ch-bar" x="211.9" y="214.8" width="8.7" height="19.2"/><rect class="ch-bar" x="230.9" y="222.5" width="8.7" height="11.5"/><rect class="ch-bar" x="240.4" y="224.2" width="8.7" height="9.8"/><rect class="ch-bar" x="249.9" y="223.4" width="8.7" height="10.6"/><rect class="ch-bar" x="268.9" y="209.8" width="8.7" height="24.2"/><rect class="ch-bar" x="278.4" y="229.8" width="8.7" height="4.2"/><rect class="ch-bar" x="287.9" y="227.8" width="8.7" height="6.2"/><rect class="ch-bar" x="297.4" y="229.7" width="8.7" height="4.3"/><rect class="ch-bar" x="306.9" y="220.7" width="8.7" height="13.3"/><rect class="ch-bar" x="316.4" y="229.4" width="8.7" height="4.6"/><rect class="ch-bar" x="325.9" y="228.9" width="8.7" height="5.1"/><rect class="ch-bar" x="335.4" y="225.2" width="8.7" height="8.8"/><rect class="ch-bar" x="344.9" y="231.8" width="8.7" height="2.2"/><rect class="ch-bar" x="354.4" y="226.2" width="8.7" height="7.8"/><rect class="ch-bar" x="363.9" y="231.8" width="8.7" height="2.2"/><rect class="ch-bar" x="373.4" y="227.4" width="8.7" height="6.6"/><rect class="ch-bar" x="382.9" y="229.5" width="8.7" height="4.5"/><rect class="ch-bar" x="392.4" y="230.8" width="8.7" height="3.2"/><rect class="ch-bar" x="401.9" y="230.2" width="8.7" height="3.8"/><rect class="ch-bar" x="411.4" y="232.9" width="8.7" height="1.1"/><rect class="ch-bar" x="420.9" y="229.2" width="8.7" height="4.8"/><rect class="ch-bar" x="430.4" y="232.4" width="8.7" height="1.6"/><rect class="ch-bar" x="439.9" y="232.6" width="8.7" height="1.4"/><rect class="ch-bar" x="449.4" y="233.4" width="8.7" height="0.6"/><rect class="ch-bar" x="458.9" y="232.1" width="8.7" height="1.9"/><rect class="ch-bar" x="468.4" y="232.9" width="8.7" height="1.1"/><rect class="ch-bar" x="477.9" y="232.9" width="8.7" height="1.1"/><rect class="ch-bar" x="487.4" y="231.3" width="8.7" height="2.7"/><line class="ch-axis" x1="50" y1="234" x2="506" y2="234"/><line class="ch-axis" x1="50.0" y1="234" x2="50.0" y2="239"/><text class="ch-tick" x="50.0" y="253" text-anchor="middle">0</text><line class="ch-axis" x1="115.8" y1="234" x2="115.8" y2="239"/><text class="ch-tick" x="115.8" y="253" text-anchor="middle">1</text><line class="ch-axis" x1="181.7" y1="234" x2="181.7" y2="239"/><text class="ch-tick" x="181.7" y="253" text-anchor="middle">3</text><line class="ch-axis" x1="277.8" y1="234" x2="277.8" y2="239"/><text class="ch-tick" x="277.8" y="253" text-anchor="middle">10</text><line class="ch-axis" x1="376.2" y1="234" x2="376.2" y2="239"/><text class="ch-tick" x="376.2" y="253" text-anchor="middle">30</text><line class="ch-axis" x1="488.4" y1="234" x2="488.4" y2="239"/><text class="ch-tick" x="488.4" y="253" text-anchor="middle">100</text><text class="ch-tick" x="278.0" y="278" text-anchor="middle">Household debt, £1,000s, on the log(x + 1) scale</text><line class="ch-mean" x1="175.0" y1="30" x2="175.0" y2="234"/><line class="ch-med" x1="154.4" y1="30" x2="154.4" y2="234"/></svg>
</div>
<p>After log(x + 1), the long tail is gone and the skewness falls to 0.5. The axis is labelled in the original £1,000s, so you can see how the scale has been squeezed: the step from 0 to 1 is as wide as the step from 30 to 100. The spike at 0 is still there, because 1,044 people still owe nothing. No transformation can spread out cases that share one value.</p>
</div>
<div class="ch-key"><span class="k-mean">Mean</span><span class="k-med">Median</span></div>
<p class="figcap">Histograms of household debt for the 2,682 screened respondents who gave an amount. Values computed from the data.</p>
</div>

The log changes what every number means, and three warnings follow from that.

- **Means on the log scale are not means of debt.** The mean of log(debt + 1) is 1.32. Turned back into thousands of pounds, that is about £2,730. This is neither the mean debt (£8,270) nor the median (£2,000). Describe a variable to your reader on its original scale, and keep the log version for the method that needs it.
- **The 1 you add depends on the unit.** Debt is recorded in thousands of pounds, so adding 1 adds £1,000. Recorded in pounds, adding 1 would add £1, and the transformed variable would have a different shape: its skewness would be −0.3, not 0.5. The choice of unit changes the result.
- **A log is for amounts.** It needs a ratio variable where the gaps between large values matter less than the gaps between small ones. It makes no sense for codes, bands or scores with a fixed top and bottom.

{% maths "What the log does to the numbers." %}
The log to base 10 of a number is the power you raise 10 to in order to get that number.

{% formula %}
log₁₀(1,000) = 3, because 10³ = 1,000
{% endformula %}

- Each step of 1 on the log scale multiplies the original value by 10. log₁₀(10) = 1, log₁₀(100) = 2, log₁₀(1,000) = 3.
- Large values are pulled in more. 10 and 100 end up 1 apart, and so do 100 and 1,000.
- Software usually uses the **natural log**, written ln or log, with base *e* (about 2.718) instead of 10. The base changes the size of the numbers but not the shape of the distribution, because every natural log is the log₁₀ multiplied by the same number, about 2.30.
- log(0) does not exist, because no power of 10 gives 0. That is why you add 1 first: log(0 + 1) = 0.

To turn a log value back into the original unit, reverse the steps. For the natural log, the reverse is the exponential, so *x* = e^*y* − 1. The figures above use the natural log, as Jamovi and Python do by default.
{% endmaths %}

## Ranking as a transformation

**Ranking** replaces each value by its position in the order: 1 for the smallest, 2 for the next, and so on. It keeps the order and drops the distances. After ranking, the largest debt is one step above the second largest, however far apart the two amounts were.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Rank seven values, including ties.</span></div>
<div class="figscroll">
<table class="grid">
<tr><th class="rowh"></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr>
<tr><th class="rowh">Debt (£1,000s)</th><td>0</td><td>3</td><td>0</td><td>95</td><td>3</td><td>12</td><td>0</td></tr>
<tr data-step="1"><th class="rowh">In order</th><td>0</td><td>0</td><td>0</td><td>3</td><td>3</td><td>12</td><td>95</td></tr>
<tr data-step="2"><th class="rowh">Position</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr data-step="3"><th class="rowh">Rank</th><td class="ok">2</td><td class="ok">2</td><td class="ok">2</td><td class="ok">4.5</td><td class="ok">4.5</td><td>6</td><td>7</td></tr>
</table>
</div>
<p data-caption="0">Seven households, A to G, and their debt in thousands of pounds.</p>
<p data-caption="1">Put the values in order from smallest to largest.</p>
<p data-caption="2">Number the positions from 1 to 7.</p>
<p data-caption="3">Tied values share the mean of the positions they fill. The three zeros fill positions 1, 2 and 3, so each gets (1 + 2 + 3) ÷ 3 = 2. The two threes fill 4 and 5, so each gets 4.5. The largest debt gets 7, whether it is £95,000 or £13,000.</p>
<p class="figcap">Invented values, chosen to show ties.</p>
</div>

In the survey, the 1,044 respondents with no debt fill positions 1 to 1,044, so each gets rank 522.5. The 15 respondents who reported £100,000 share rank 2,675. A ranked variable is ordinal: it keeps “more than” and drops “how much more”. Lessons 2.2 and 3.5 build methods on this one move: keep the order, drop the distances.

## Building a scale from several items

A single survey question measures an attitude with a lot of noise. One respondent reads a word differently, another clicks the wrong box. Asking several questions about the same attitude and combining the answers gives a steadier measure. The combined variable is a **scale**, and each question in it is an **item**.

{% videos %}
{% video "[CHECK: video title]", "TY0NAPAWR3M", "[CHECK: channel]" %}
{% endvideos %}

Building a scale takes four decisions:

{% steps %}
1. Turn the text answers into numbers, in the order of the answer options.
2. Make every item run the same way, so a high number means the same thing on each.
3. Combine the items, usually by taking the mean.
4. Decide what to do with respondents who skipped some items.
{% endsteps %}

### The extremism score

The ten violence items (`Q5.3_1` to `Q5.3_10`) each give a statement such as “Using violence is justified to protect my views”. Every statement is worded in favour of violence, so agreeing means more support. Each answer runs from “Strongly agree” to “Strongly disagree”. Coded in that order from 0 to 4, as in the clean teaching file, “Strongly disagree” carries the highest number. A high number on each item means rejecting violence.

You want the opposite. The extremism score should rise with support for violence, because that is what later lessons study. So every item has to be **reverse-coded**: 0 becomes 4, 1 becomes 3, 2 stays 2, 3 becomes 1 and 4 becomes 0.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Build one respondent's extremism score.</span></div>
<div class="figscroll">
<table class="grid">
<tr><th class="rowh"></th><th class="var">1</th><th class="var">2</th><th class="var">3</th><th class="var">4</th><th class="var">5</th><th class="var">6</th><th class="var">7</th><th class="var">8</th><th class="var">9</th><th class="var">10</th></tr>
<tr class="case"><th class="rowh">Answer</th><td>SD</td><td>SA</td><td>SD</td><td>N</td><td>SD</td><td>D</td><td>SD</td><td>A</td><td class="bad">–</td><td>SD</td></tr>
<tr data-step="1"><th class="rowh">Code</th><td>4</td><td>0</td><td>4</td><td>2</td><td>4</td><td>3</td><td>4</td><td>1</td><td class="bad">–</td><td>4</td></tr>
<tr data-step="2"><th class="rowh">Reversed</th><td class="ok">0</td><td class="ok">4</td><td class="ok">0</td><td class="ok">2</td><td class="ok">0</td><td class="ok">1</td><td class="ok">0</td><td class="ok">3</td><td class="bad">–</td><td class="ok">0</td></tr>
</table>
</div>
<p data-caption="0">One respondent's answers to the ten items. SA = strongly agree, A = somewhat agree, N = neither, D = somewhat disagree, SD = strongly disagree. Item 9 was skipped.</p>
<p data-caption="1">Code each answer from 0 (strongly agree) to 4 (strongly disagree), the order used in the clean file. The mean of these codes is 26 ÷ 9 = 2.9, which reads as fairly strong rejection of violence.</p>
<p data-caption="2">Reverse each code: reversed = 4 − code. The nine reversed values add up to 10, so the extremism score is 10 ÷ 9 = 1.1. The two items this respondent agreed with now carry the high values. Taking 4 minus the unreversed mean gives the same answer: 4 − 2.9 = 1.1.</p>
<p class="figcap">An invented respondent. The coding is the clean teaching file's.</p>
</div>

The respondent skipped item 9, and the score is the mean of the nine items answered. Jamovi's MEAN function and pandas' `mean()` both work this way by default. Of the 3,674 screened responses, 3,104 answered at least one violence item and get a score. 2,816 answered all ten. Requiring all ten would drop 288 people. Requiring at least, say, eight is a common middle course. Any of these is defensible if you record it. This lesson keeps every respondent who answered at least one item.

The direction is the decision that matters most. If you forget to reverse, the score has a mean of 3.60 and a median of 4, and a high score means rejecting violence. Every result built on it would read backwards, and nothing in the software would warn you.

The extremism score, reversed, has a mean of 0.40, a median of 0 and an SD of 0.67. 1,638 respondents (52.8 per cent) score exactly 0: they strongly disagreed with every statement they answered. The shape is strongly right-skewed, so by lesson 1.3 the median and IQR (0 to 0.6) describe it better than the mean and SD.

{% maths "Reverse-coding on any scale." %}
For an item scored from a lowest value *L* to a highest value *H*, the reversed value is

{% formula %}
*x*ʳ = (*L* + *H*) − *x*
{% endformula %}

- *L* + *H* is the sum of the two ends of the scale. Taking *x* away from it swaps each value with its mirror image.
- On a 0 to 4 scale, *L* + *H* = 4, so *x*ʳ = 4 − *x*. On a 1 to 5 scale, it is 6 − *x*.
- The sense-of-self items in the clean file run from −3 to +3. There *L* + *H* = 0, so *x*ʳ = −*x*: reversing just flips the sign.
- The middle of the scale stays where it is. On 0 to 4, the reversed value of 2 is 2.

Reversing every item and then taking the mean gives the same result as taking the mean and then reversing it, because the mean of (*L* + *H* − *x*) is (*L* + *H*) minus the mean of *x*. That only works when every item needs reversing. When only some do, reverse those items first.
{% endmaths %}

### Mixed directions: political leaning

In the extremism score every item ran the same way. Many scales mix directions on purpose, so that a respondent who agrees with everything does not get an extreme score.

The political leaning scale uses twenty items. Nineteen ask how far the respondent approves of an issue, from “Strongly disapprove” (0) to “Strongly approve” (4). The twentieth asks how far they agree that “My race is superior to all other races”, coded so that “Strongly disagree” is 4. A high score should mean more liberal views. For each item, ask whether the highest number is the liberal answer or the conservative one.

<div class="fig ix" data-ix="classify" data-options="Keep as it is|Reverse">
<div class="ix-head"><span class="ix-title">Your turn: keep or reverse?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Keep as it is" data-why="Approving of gay marriage is the liberal answer, and approval carries the highest number."><div class="cl-q">Gay marriage</div></div>
<div class="cl-item" data-answer="Reverse" data-why="Approving of the death penalty is the conservative answer, so the highest number has to become the lowest."><div class="cl-q">Death penalty</div></div>
<div class="cl-item" data-answer="Keep as it is" data-why="Approving of action on climate change is the liberal answer in this scale."><div class="cl-q">Climate change action</div></div>
<div class="cl-item" data-answer="Reverse" data-why="Approving of tax cuts is the conservative answer in this scale."><div class="cl-q">Tax cuts</div></div>
<div class="cl-item" data-answer="Reverse" data-why="Approving of obedience to authority is the conservative answer."><div class="cl-q">Obedience to authority</div></div>
<div class="cl-item" data-answer="Keep as it is" data-why="This item is coded so that “Strongly disagree” is 4. Disagreeing is the liberal answer, so the highest number already means liberal."><div class="cl-q">My race is superior to all other races</div></div>
</div>
</div>

Seven items need reversing: the death penalty, tax cuts, military spending, searches of people's property without a warrant, small government, free trade and obedience to authority. Some of these are open to argument. Free trade, for instance, has supporters on both left and right. The list follows the original researchers' scale, and the next section gives a way to check it against the data. The political leaning score, `pol_lean`, is the mean of the twenty items with those seven reversed. Among the 3,674 screened responses, 2,598 answered at least one item. Their mean is 2.46 and their SD is 0.59, on a 0 to 4 scale where high means more liberal.

### A first look at reliability

If the items measure one attitude, a respondent who scores high on one should tend to score high on the others. **Reliability** is the extent to which the items move together. The usual measure is **Cronbach's alpha**, which runs up to 1. Values of about 0.7 or above are usually taken as acceptable for a scale used in research. That threshold is a convention, not a law.

Alpha is also a check on reverse-coding. An item left in the wrong direction moves against the others and pulls alpha down.

| Scale | Items | Items reversed | Alpha, nothing reversed | Alpha, after reversing |
|---|---|---|---|---|
| Extremism score | 10 | All 10 | 0.94 | 0.94 |
| Political leaning | 20 | 7 | 0.50 | 0.87 |
| Sense of self | 6 | 2 | 0.34 | 0.69 |

The ten violence items all run the same way in the file, so reversing all of them leaves alpha unchanged at 0.94. For political leaning, reversing the seven items lifts alpha from 0.50 to 0.87, the same value the original researchers reported for this scale. [CHECK: where the original 0.87 was reported.] For sense of self, reversing the two negatively worded items (“I am unsure about the opinion I have for myself” and “I am uncertain about what my future holds”) lifts alpha from 0.34 to 0.69.

A high alpha does not prove that a scale measures what its name says. It shows that the items move together. A scale of twenty questions about one narrow topic can have a high alpha and still miss most of what “political leaning” means. Lesson 5.1 looks at alpha in more detail, including what each item adds and when to drop one. Three political leaning items (freedom of speech, euthanasia and pornography) relate only weakly to the other nineteen, and that lesson asks whether they belong.

{% maths "What Cronbach's alpha compares." %}
{% formula %}
α = *k* ÷ (*k* − 1) × (1 − Σ*s*ᵢ² ÷ *s*ₜ²)
{% endformula %}

- *k* is the number of items.
- *s*ᵢ² is the variance of item *i*, and Σ*s*ᵢ² adds up the variances of all the items.
- *s*ₜ² is the variance of the total score, the sum of the items for each respondent.
- When items move together, a respondent who is high on one is high on the others, so the totals spread out a lot. *s*ₜ² is then much larger than Σ*s*ᵢ², the ratio is small, and α is close to 1.
- When items move independently, their highs and lows cancel out in the total. *s*ₜ² is then close to Σ*s*ᵢ², the ratio is close to 1, and α is close to 0.
- An item in the wrong direction cancels out part of the others, which shrinks *s*ₜ² and lowers α.
- *k* ÷ (*k* − 1) adjusts for the number of items, so that the top value is 1.

Alpha also rises with the number of items. Twenty items that each relate weakly to the others can give a higher alpha than five that relate strongly.
{% endmaths %}

## From a score to yes or no

Later lessons sometimes need the extremism score as two categories: respondents who show some support for violence, and respondents who do not. Turning a score into two categories with a cut-off is called **dichotomising**.

The original researchers set the cut-off at 3 on a version of the score that runs from 0 to 10. On the 0 to 4 scale used here, that is 1.2. A respondent with a score of 1.2 or above is coded yes. [CHECK: confirm that the original researchers documented this cut-off, and where.]

<div class="fig ix" data-ix="guess">
<div class="ix-head"><span class="ix-title">Guess first</span><span class="ix-hint">Enter a guess before you look at the answer.</span></div>
<p>A score of 1.2 or above means, roughly, that a respondent moved off “Strongly disagree” on at least some of the ten statements. What percentage of the 3,104 respondents with an extremism score do you think are coded yes?</p>
<div class="gs-row"><label for="gs-ext">Your guess (%)</label><input id="gs-ext" type="number" inputmode="decimal" step="any"><button type="button" data-go>Show the answer</button></div>
<div data-reveal>
<div class="compare">
<div class="mine"><div class="num" data-mine>?</div><div class="lab">Your guess (%)</div></div>
<div><div class="num">12.1</div><div class="lab">Per cent coded yes: 377 of 3,104</div></div>
</div>
<p>About one respondent in eight scores 1.2 or above. The sample chose itself, so this is a figure for these respondents, not for UK adults. <button type="button" class="linkbtn" data-again>Try again</button></p>
</div>
</div>

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Apply the cut-off to the whole distribution.</span></div>
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 290" role="img" aria-label="Histogram of the extremism score. More than half the respondents score 0, and a thin tail runs up to 4."><line class="ch-grid" x1="50" y1="234.0" x2="506" y2="234.0"/><text class="ch-tick" x="44" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="50" y1="205.4" x2="506" y2="205.4"/><text class="ch-tick" x="44" y="209.4" text-anchor="end">250</text><line class="ch-grid" x1="50" y1="176.9" x2="506" y2="176.9"/><text class="ch-tick" x="44" y="180.9" text-anchor="end">500</text><line class="ch-grid" x1="50" y1="148.3" x2="506" y2="148.3"/><text class="ch-tick" x="44" y="152.3" text-anchor="end">750</text><line class="ch-grid" x1="50" y1="119.7" x2="506" y2="119.7"/><text class="ch-tick" x="44" y="123.7" text-anchor="end">1,000</text><line class="ch-grid" x1="50" y1="91.1" x2="506" y2="91.1"/><text class="ch-tick" x="44" y="95.1" text-anchor="end">1,250</text><line class="ch-grid" x1="50" y1="62.6" x2="506" y2="62.6"/><text class="ch-tick" x="44" y="66.6" text-anchor="end">1,500</text><line class="ch-grid" x1="50" y1="34.0" x2="506" y2="34.0"/><text class="ch-tick" x="44" y="38.0" text-anchor="end">1,750</text><rect class="ch-bar" x="50.4" y="46.8" width="10.3" height="187.2"/><rect class="ch-bar" x="61.5" y="208.7" width="10.3" height="25.3"/><rect class="ch-bar" x="72.6" y="217.0" width="10.3" height="17.0"/><rect class="ch-bar" x="83.8" y="221.1" width="10.3" height="12.9"/><rect class="ch-bar" x="94.9" y="221.7" width="10.3" height="12.3"/><rect class="ch-bar" x="106.0" y="224.6" width="10.3" height="9.4"/><rect class="ch-bar" x="117.1" y="226.0" width="10.3" height="8.0"/><rect class="ch-bar" x="128.3" y="227.5" width="10.3" height="6.5"/><rect class="ch-bar" x="139.4" y="225.2" width="10.3" height="8.8"/><rect class="ch-bar" x="150.5" y="226.6" width="10.3" height="7.4"/><rect class="ch-bar" x="161.6" y="222.2" width="10.3" height="11.8"/><rect class="ch-bar" x="172.7" y="229.1" width="10.3" height="4.9"/><rect class="ch-bar" x="183.9" y="229.4" width="10.3" height="4.6"/><rect class="ch-bar" x="195.0" y="230.1" width="10.3" height="3.9"/><rect class="ch-bar" x="206.1" y="231.5" width="10.3" height="2.5"/><rect class="ch-bar" x="217.2" y="230.9" width="10.3" height="3.1"/><rect class="ch-bar" x="228.4" y="231.5" width="10.3" height="2.5"/><rect class="ch-bar" x="239.5" y="232.7" width="10.3" height="1.3"/><rect class="ch-bar" x="250.6" y="232.3" width="10.3" height="1.7"/><rect class="ch-bar" x="261.7" y="231.6" width="10.3" height="2.4"/><rect class="ch-bar" x="272.8" y="227.3" width="10.3" height="6.7"/><rect class="ch-bar" x="284.0" y="231.5" width="10.3" height="2.5"/><rect class="ch-bar" x="295.1" y="232.6" width="10.3" height="1.4"/><rect class="ch-bar" x="306.2" y="231.5" width="10.3" height="2.5"/><rect class="ch-bar" x="317.3" y="232.3" width="10.3" height="1.7"/><rect class="ch-bar" x="328.4" y="232.9" width="10.3" height="1.1"/><rect class="ch-bar" x="339.6" y="233.2" width="10.3" height="0.8"/><rect class="ch-bar" x="350.7" y="233.1" width="10.3" height="0.9"/><rect class="ch-bar" x="361.8" y="233.1" width="10.3" height="0.9"/><rect class="ch-bar" x="372.9" y="233.7" width="10.3" height="0.3"/><rect class="ch-bar" x="384.1" y="233.2" width="10.3" height="0.8"/><rect class="ch-bar" x="395.2" y="233.8" width="10.3" height="0.2"/><rect class="ch-bar" x="417.4" y="233.8" width="10.3" height="0.2"/><rect class="ch-bar" x="439.7" y="233.9" width="10.3" height="0.1"/><rect class="ch-bar" x="473.0" y="233.9" width="10.3" height="0.1"/><rect class="ch-bar" x="495.3" y="233.2" width="10.3" height="0.8"/><line class="ch-axis" x1="50" y1="234" x2="506" y2="234"/><line class="ch-axis" x1="55.6" y1="234" x2="55.6" y2="239"/><text class="ch-tick" x="55.6" y="253" text-anchor="middle">0</text><line class="ch-axis" x1="166.8" y1="234" x2="166.8" y2="239"/><text class="ch-tick" x="166.8" y="253" text-anchor="middle">1</text><line class="ch-axis" x1="278.0" y1="234" x2="278.0" y2="239"/><text class="ch-tick" x="278.0" y="253" text-anchor="middle">2</text><line class="ch-axis" x1="389.2" y1="234" x2="389.2" y2="239"/><text class="ch-tick" x="389.2" y="253" text-anchor="middle">3</text><line class="ch-axis" x1="500.4" y1="234" x2="500.4" y2="239"/><text class="ch-tick" x="500.4" y="253" text-anchor="middle">4</text><text class="ch-tick" x="278.0" y="278" text-anchor="middle">Extremism score (0 = rejects violence, 4 = supports it)</text><g data-step="1"><line class="ch-cut" x1="183.5" y1="26" x2="183.5" y2="234"/><text class="ch-note" x="189.5" y="22">cut-off 1.2</text></g><g data-step="1"><rect class="ch-bar hi" x="183.9" y="229.4" width="10.3" height="4.6"/><rect class="ch-bar hi" x="195.0" y="230.1" width="10.3" height="3.9"/><rect class="ch-bar hi" x="206.1" y="231.5" width="10.3" height="2.5"/><rect class="ch-bar hi" x="217.2" y="230.9" width="10.3" height="3.1"/><rect class="ch-bar hi" x="228.4" y="231.5" width="10.3" height="2.5"/><rect class="ch-bar hi" x="239.5" y="232.7" width="10.3" height="1.3"/><rect class="ch-bar hi" x="250.6" y="232.3" width="10.3" height="1.7"/><rect class="ch-bar hi" x="261.7" y="231.6" width="10.3" height="2.4"/><rect class="ch-bar hi" x="272.8" y="227.3" width="10.3" height="6.7"/><rect class="ch-bar hi" x="284.0" y="231.5" width="10.3" height="2.5"/><rect class="ch-bar hi" x="295.1" y="232.6" width="10.3" height="1.4"/><rect class="ch-bar hi" x="306.2" y="231.5" width="10.3" height="2.5"/><rect class="ch-bar hi" x="317.3" y="232.3" width="10.3" height="1.7"/><rect class="ch-bar hi" x="328.4" y="232.9" width="10.3" height="1.1"/><rect class="ch-bar hi" x="339.6" y="233.2" width="10.3" height="0.8"/><rect class="ch-bar hi" x="350.7" y="233.1" width="10.3" height="0.9"/><rect class="ch-bar hi" x="361.8" y="233.1" width="10.3" height="0.9"/><rect class="ch-bar hi" x="372.9" y="233.7" width="10.3" height="0.3"/><rect class="ch-bar hi" x="384.1" y="233.2" width="10.3" height="0.8"/><rect class="ch-bar hi" x="395.2" y="233.8" width="10.3" height="0.2"/><rect class="ch-bar hi" x="417.4" y="233.8" width="10.3" height="0.2"/><rect class="ch-bar hi" x="439.7" y="233.9" width="10.3" height="0.1"/><rect class="ch-bar hi" x="473.0" y="233.9" width="10.3" height="0.1"/><rect class="ch-bar hi" x="495.3" y="233.2" width="10.3" height="0.8"/></g></svg>
</div>
<p data-caption="0">The extremism score for 3,104 respondents. The tallest bar, at 0, holds 1,638 people.</p>
<p data-caption="1">The cut-off at 1.2 splits the distribution. Everyone in the dark bars becomes yes, and everyone to the left becomes no. A respondent at 1.1 and a respondent at 1.2 now sit in different categories, while a respondent at 1.2 and one at 4 sit in the same one.</p>
<div class="ch-key"><span class="k-mode">Coded yes</span><span class="k-bar">Coded no</span><span class="k-cut">Cut-off</span></div>
<p class="figcap">Histogram of the extremism score, bars 0.1 wide, for the 3,104 screened respondents who answered at least one violence item. Values computed from the data.</p>
</div>

Dichotomising throws away information. It treats 1.2 and 4 as the same and puts a full step between 1.1 and 1.2. The cut-off also decides the result: 40 respondents score 1.1 and 38 score exactly 1.2. Move the cut-off to 1.0 and 524 respondents (16.9 per cent) are coded yes. Move it to 1.4 and 303 (9.8 per cent) are. Use a dichotomised variable only when the question needs categories, take the cut-off from a source you can name, and report how results change with a different cut-off.

{% example %}
**Building the extremism score and its yes/no version.** Of the 3,674 screened responses, 3,104 answered at least one of the ten violence items.

1. Code each answer from 0 (strongly agree) to 4 (strongly disagree), as in the clean file.
2. Reverse every item, 4 − code, so that a high value means support for violence.
3. Take the mean of the items each respondent answered. The result is the extremism score, from 0 to 4.
4. Check the direction. A respondent who strongly disagreed with every statement must score 0. 1,638 do.
5. Check consistency. Cronbach's alpha for the ten items is 0.94.
6. Describe the score. Median 0, IQR 0 to 0.6. Strongly right-skewed.
7. Make the yes/no version: yes if the score is 1.2 or above. 377 respondents (12.1 per cent) are coded yes.
8. Log every decision: the coding, the reversal, the rule for skipped items and the source of the cut-off.

This lesson keeps every screened respondent who answered at least one item. If you also drop respondents who stopped early, as lesson 1.1 allowed, your numbers will be a little different. [CHECK: the clean teaching file's N for the extremism score, once it is in place.]
{% endexample %}

The violence items make up the outcome that later lessons explain. Never use them as predictors of the extremism score or its yes/no version. A variable cannot explain itself.

## Where this lesson sits on the decision map

The decision map asks two things about a variable: its level of measurement and the shape of its distribution. Transformations change one or both. Before you choose a method, check what your transformation did.

| Transformation | What changes | Level before | Level after |
| --- | --- | --- | --- |
| Collapsing categories | Fewer categories, and the detail inside each merged category is lost | Nominal | Nominal |
| Summing ticked items into a count | A new variable, discrete and often skewed | Nominal items | Ratio (a count) |
| Counts to rates | Comparable across groups of different sizes | Ratio | Ratio |
| log(x + 1) | Shape: the right tail is pulled in | Ratio | Ratio, on a new scale |
| Ranking | The distances between values are dropped | Interval or ratio | Ordinal |
| Mean of several items | A finer, steadier score | Ordinal items | Treated as interval |
| Dichotomising | Everything except the side of the cut-off is dropped | Interval | Two categories |

Treating the mean of ordinal items as interval is a convention, and a debated one. It is common practice in social research when a scale has several items and alpha is acceptable. Lesson 1.2 explained why the gaps between “Somewhat agree” and “Strongly agree” are unknown. Averaging ten such items does not measure those gaps. It assumes that the errors in them roughly cancel out.

<div class="fig ix" data-ix="classify" data-options="Keeps the order and the distances|Keeps the order only|Keeps neither">
<div class="ix-head"><span class="ix-title">Your turn: what survives?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Keeps the order only" data-why="Ranking keeps which value is larger and drops how much larger."><div class="cl-q">Ranking household debt</div></div>
<div class="cl-item" data-answer="Keeps the order and the distances" data-why="Multiplying by 1,000 changes the unit. Every gap is multiplied by the same amount, so their sizes relative to each other stay the same."><div class="cl-q">Turning debt in £1,000s into debt in pounds</div></div>
<div class="cl-item" data-answer="Keeps the order only" data-why="The log keeps the order, but it squeezes large gaps more than small ones."><div class="cl-q">log(debt + 1)</div></div>
<div class="cl-item" data-answer="Keeps neither" data-why="Ethnicity has no order to keep, and merging categories removes the difference between the merged groups."><div class="cl-q">Collapsing ethnicity into two categories</div></div>
<div class="cl-item" data-answer="Keeps the order only" data-why="Everyone at or above 1.2 is now the same, but yes is still above no. The two categories keep the order and lose the distances."><div class="cl-q">Turning the extremism score into yes or no</div></div>
</div>
</div>

Lesson 1.5 adds a transformation that keeps both the order and the distances while changing the unit: the z-score. You will use it on the extremism score you built here.
{% endtab %}

{% tab "jamovi" %}
{% placeholder "[Jamovi steps and annotated screenshot]" %}
{% endtab %}

{% tab "python" %}
{% placeholder "[Python code that reproduces the Jamovi output]" %}
{% endtab %}
