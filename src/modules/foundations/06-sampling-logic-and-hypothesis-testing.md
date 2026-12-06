---
title: "Sampling logic and hypothesis testing"
order: 6
status: draft
summary: "Confidence intervals, test statistics and p-values, what they can tell you, and why significance is not size."
dataset: extremism
keywords: [sample, population, statistic, parameter, random sample, self-selected sample, confidence interval, 95 per cent, margin of error, null hypothesis, alternative hypothesis, two-sided test, significance level, alpha, test statistic, standard error of a difference, p-value, statistical significance, 0.05, reject, fail to reject, Type I error, Type II error, power, effect size, Cohen's d, significance is not size, decision map]
practice: "Compare the extremism score of respondents under 40 with those aged 40 and over. Work out each group's mean and SE, the difference, the SE of the difference and the test statistic. Give a 95 per cent confidence interval for the difference and Cohen's d. Write two sentences: one saying whether there is a difference, and one saying how big it is."
quiz:
  - q: "From a random sample of 100 extremism scores you get a 95 per cent confidence interval of 0.22 to 0.43. Which statement is right?"
    answer: 3
    options:
      - text: "95 per cent of respondents score between 0.22 and 0.43"
        why: "The interval is about the mean, not about individual respondents. Most respondents score 0, outside this interval."
      - text: "There is a 95 per cent chance that the sample mean lies between 0.22 and 0.43"
        why: "The sample mean is known, and it sits in the middle of the interval by construction. The uncertainty is about the population mean."
      - text: "Another sample of 100 would give a mean between 0.22 and 0.43 with 95 per cent certainty"
        why: "Another sample would give a different interval. The 95 per cent describes how often the method captures the population mean, not where the next sample mean falls."
      - text: "The method that made this interval captures the population mean in about 95 of every 100 random samples"
        why: "Right. Any one interval either contains the population mean or does not. The 95 per cent describes the method."
  - q: "A survey of 25 men and 25 women finds that men score 0.31 points higher on average. The SE of the difference is 0.18. What can you conclude?"
    answer: 1
    options:
      - text: "Men and women score the same, because the difference is not significant"
        why: "A non-significant result means the survey cannot tell the difference apart from chance. The full data show the same difference clearly."
      - text: "The test statistic is 1.70, below 1.96, so this survey cannot rule out chance as the explanation"
        why: "Right. The difference is 1.70 SEs from zero, which gives a p-value of 0.09."
      - text: "Men score 0.31 points higher, so there is a difference"
        why: "0.31 is the difference in this survey. With an SE of 0.18, chance alone gives a difference this large in about 9 per cent of samples."
      - text: "The test statistic is 0.18 ÷ 0.31 = 0.58"
        why: "The test statistic is the difference divided by its SE, not the other way round."
  - q: "In a survey of 25 men and 25 women, the p-value for the difference in extremism scores is 0.09. What does 0.09 mean?"
    answer: 0
    options:
      - text: "If men and women scored the same on average, a difference at least this large would turn up in about 9 per cent of samples of this size"
        why: "Right. A p-value starts from the null hypothesis and asks how surprising the data would be if it were true."
      - text: "There is a 9 per cent chance that men and women score the same"
        why: "This is the most common misreading. A p-value assumes the null hypothesis is true. It cannot also give the chance that it is true."
      - text: "There is a 91 per cent chance that the difference is real"
        why: "This is the same misreading turned round. The p-value is not the probability of any hypothesis."
      - text: "Men score 9 per cent higher than women"
        why: "The p-value says nothing about the size of the difference. The difference here is 0.31 points."
  - q: "Study A finds a difference with p < 0.001 and Cohen's d = 0.06. Study B finds a difference with p = 0.03 and d = 0.66. Which statement is right?"
    answer: 2
    options:
      - text: "Study A found the more important difference, because its p-value is smaller"
        why: "A smaller p-value means stronger evidence against no difference. It does not mean a larger difference."
      - text: "The two studies cannot be compared, because they have different p-values"
        why: "Effect sizes can be compared across studies. That is what they are for."
      - text: "Study B found the larger difference. Study A's tiny p-value most likely comes from a very large sample"
        why: "Right. d = 0.06 is a very small difference. In the full extremism data, any difference of 0.06 SDs or more would come out significant."
      - text: "Study A found the larger difference, because both are significant and A is more significant"
        why: "Significance is not size. The effect size is the answer to how big a difference is."
  - q: "Men in the full sample score 0.31 points higher than women, with p < 0.001. The sample chose itself through social media. Which conclusion is justified?"
    answer: 3
    options:
      - text: "Men in the UK score 0.31 points higher than women"
        why: "That would need a random sample of UK adults. This sample chose itself."
      - text: "Nothing, because a p-value cannot be calculated for a self-selected sample"
        why: "The calculation can be done. The question is what the number means."
      - text: "Men in the UK score higher than women, because p < 0.001 rules out chance"
        why: "The p-value deals with chance from random sampling. It cannot correct for who chose to answer."
      - text: "Among these respondents, men score higher, and chance alone is an unlikely explanation. Whether this holds for UK adults depends on who chose to answer"
        why: "Right. The p-value can address chance. Bias from self-selection lies outside what it measures."
  - q: "The 95 per cent confidence interval for the difference between men and women runs from 0.27 to 0.35. What does that say about a test of the null hypothesis of no difference?"
    answer: 1
    options:
      - text: "Nothing: confidence intervals and tests answer unrelated questions"
        why: "Both are built from the same estimate and the same SE, so they always agree."
      - text: "The p-value is below 0.05, because 0 lies outside the interval"
        why: "Right. A difference of 0 is more than about 2 SEs from the estimate, which is the same condition as a p-value below 0.05."
      - text: "The p-value is above 0.05, because the interval is narrow"
        why: "A narrow interval that excludes 0 gives a small p-value, not a large one."
      - text: "The p-value is 0.27, the lower end of the interval"
        why: "The ends of the interval are differences in score points, not probabilities."
---

{% tab "concept" %}
In the survey, men have a mean extremism score of 0.50 and women a mean of 0.19. Two questions follow. Is the difference real, or could a gap like this turn up by chance in whichever people happened to answer? And if it is real, how big is it? This lesson gives you the tools to answer both, and shows you why they are separate questions.

{% keyidea %}
Draw a different sample and you get a different mean. The standard error says how far a sample mean typically lands from the population mean. A confidence interval and a test both measure a result in standard errors, so they allow for chance in who ended up in the sample, and for nothing else.
{% endkeyidea %}

This lesson uses the extremism score built in lesson 1.4 and the standard error from lesson 1.5. It compares the 2,079 men and the 1,001 women who have an extremism score. The survey also offered "Other" and let people skip the question. 18 respondents with a score chose "Other" and 6 skipped it. Eighteen is too few to estimate a group mean with any precision, so this lesson leaves them out. It would be a mistake to read that as saying they do not matter.

## Samples and populations

The **population** is everyone you want to draw conclusions about, for example all UK adults. The **sample** is the people you actually have data from. A number that describes the population, such as the mean extremism score of all UK adults, is a **parameter**. You almost never know it. A number computed from the sample, such as the mean score of these 3,104 respondents, is a **statistic**. You use the statistic to estimate the parameter.

<div class="fig ix" data-ix="classify" data-options="Statistic|Parameter">
<div class="ix-head"><span class="ix-title">Your turn: statistic or parameter?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Statistic" data-why="It is computed from the people who answered, so you know it: 0.40."><div class="cl-q">The mean extremism score of the 3,104 respondents</div></div>
<div class="cl-item" data-answer="Parameter" data-why="It describes everyone in the population. Nobody has measured it."><div class="cl-q">The mean extremism score of all UK adults</div></div>
<div class="cl-item" data-answer="Statistic" data-why="It is computed from the 2,079 men and 1,001 women in the data: 0.31 points."><div class="cl-q">The difference between men and women in the survey</div></div>
<div class="cl-item" data-answer="Parameter" data-why="It is the value the survey difference tries to estimate. It cannot be computed from the data."><div class="cl-q">The difference between all men and all women in the UK</div></div>
</div>
</div>

A statistic would be a fair estimate of a parameter if the sample were drawn at random from the population. In a **random sample**, every member of the population has a known chance of being chosen. Chance then decides who is in the sample, and the size of chance errors can be worked out. That is what the standard error does. Lesson 1.5 showed it with a simulation: the means of random samples centre on the population mean, and the SE measures how far they typically land from it.

This survey is not a random sample. As lesson 1.1 explained, it was promoted on social media and people chose whether to answer. A **self-selected sample** can differ from the population in ways nobody can see from the data. Everything in this lesson works out how big chance errors would be if the sample were random. The last section comes back to what that means for these data.

## Confidence intervals

A sample mean on its own does not say how close it is likely to be to the population mean. A **confidence interval** does. It is a range around the estimate, wide when the SE is large and narrow when it is small.

A 95 per cent confidence interval is the estimate plus and minus about 2 SEs. The exact figure is 1.96, the value from lesson 1.5 that leaves 95 per cent of a normal distribution in the middle. For all 3,104 respondents, the mean extremism score is 0.40 and its SE is 0.012. The interval runs from 0.40 − 1.96 × 0.012 = 0.38 to 0.40 + 1.96 × 0.012 = 0.43.

The 95 per cent describes the method, not any one interval. The figure shows what that means. It treats the 3,104 respondents as the population, as lesson 1.5 did, so the population mean is known: 0.40. It then draws 40 random samples of 100 and gives each its own interval.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Draw 40 samples and see how many intervals capture the mean.</span></div>
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 350" role="img" aria-label="Forty 95% confidence intervals, each from a random sample of 100 extremism scores. Two of them miss the mean of all 3,104 scores."><line class="ch-mean" x1="279.9" y1="24" x2="279.9" y2="296.0"/><text class="ch-note mean" x="285.9" y="20">0.40, the mean of all 3,104</text><line class="ch-ci" x1="144.5" y1="34.0" x2="300.5" y2="34.0"/><circle class="ch-dot" cx="222.5" cy="34.0" r="2.2"/><g data-step="1"><line class="ch-ci" x1="222.9" y1="40.4" x2="422.0" y2="40.4"/><circle class="ch-dot" cx="322.4" cy="40.4" r="2.2"/><line class="ch-ci" x1="185.4" y1="46.8" x2="372.4" y2="46.8"/><circle class="ch-dot" cx="278.9" cy="46.8" r="2.2"/><line class="ch-ci" x1="94.4" y1="53.2" x2="241.7" y2="53.2"/><circle class="ch-dot" cx="168.1" cy="53.2" r="2.2"/><line class="ch-ci" x1="203.2" y1="59.6" x2="437.5" y2="59.6"/><circle class="ch-dot" cx="320.4" cy="59.6" r="2.2"/><line class="ch-ci" x1="170.5" y1="66.0" x2="364.8" y2="66.0"/><circle class="ch-dot" cx="267.7" cy="66.0" r="2.2"/><line class="ch-ci" x1="133.5" y1="72.4" x2="346.3" y2="72.4"/><circle class="ch-dot" cx="239.9" cy="72.4" r="2.2"/><line class="ch-ci" x1="183.9" y1="78.8" x2="370.1" y2="78.8"/><circle class="ch-dot" cx="277.0" cy="78.8" r="2.2"/><line class="ch-ci" x1="195.6" y1="85.2" x2="409.2" y2="85.2"/><circle class="ch-dot" cx="302.4" cy="85.2" r="2.2"/><line class="ch-ci" x1="174.9" y1="91.6" x2="365.0" y2="91.6"/><circle class="ch-dot" cx="270.0" cy="91.6" r="2.2"/><line class="ch-ci" x1="202.5" y1="98.0" x2="404.6" y2="98.0"/><circle class="ch-dot" cx="303.6" cy="98.0" r="2.2"/><line class="ch-ci" x1="249.3" y1="104.4" x2="447.6" y2="104.4"/><circle class="ch-dot" cx="348.4" cy="104.4" r="2.2"/><line class="ch-ci" x1="147.7" y1="110.8" x2="352.1" y2="110.8"/><circle class="ch-dot" cx="249.9" cy="110.8" r="2.2"/><line class="ch-ci" x1="170.4" y1="117.2" x2="344.7" y2="117.2"/><circle class="ch-dot" cx="257.5" cy="117.2" r="2.2"/><line class="ch-ci" x1="162.1" y1="123.6" x2="349.8" y2="123.6"/><circle class="ch-dot" cx="256.0" cy="123.6" r="2.2"/><line class="ch-ci" x1="144.6" y1="130.0" x2="317.3" y2="130.0"/><circle class="ch-dot" cx="231.0" cy="130.0" r="2.2"/><line class="ch-ci" x1="198.4" y1="136.4" x2="422.0" y2="136.4"/><circle class="ch-dot" cx="310.2" cy="136.4" r="2.2"/><line class="ch-ci" x1="119.9" y1="142.8" x2="284.5" y2="142.8"/><circle class="ch-dot" cx="202.2" cy="142.8" r="2.2"/><line class="ch-ci" x1="193.6" y1="149.2" x2="431.4" y2="149.2"/><circle class="ch-dot" cx="312.5" cy="149.2" r="2.2"/><line class="ch-ci" x1="133.8" y1="155.6" x2="302.5" y2="155.6"/><circle class="ch-dot" cx="218.1" cy="155.6" r="2.2"/><line class="ch-ci" x1="245.8" y1="162.0" x2="462.7" y2="162.0"/><circle class="ch-dot" cx="354.3" cy="162.0" r="2.2"/><line class="ch-ci" x1="178.0" y1="168.4" x2="342.1" y2="168.4"/><circle class="ch-dot" cx="260.0" cy="168.4" r="2.2"/><line class="ch-ci" x1="119.5" y1="174.8" x2="307.2" y2="174.8"/><circle class="ch-dot" cx="213.3" cy="174.8" r="2.2"/><line class="ch-ci" x1="204.3" y1="181.2" x2="401.2" y2="181.2"/><circle class="ch-dot" cx="302.8" cy="181.2" r="2.2"/><line class="ch-ci" x1="196.0" y1="187.6" x2="426.5" y2="187.6"/><circle class="ch-dot" cx="311.3" cy="187.6" r="2.2"/><line class="ch-ci" x1="192.7" y1="194.0" x2="394.3" y2="194.0"/><circle class="ch-dot" cx="293.5" cy="194.0" r="2.2"/><line class="ch-ci" x1="175.1" y1="200.4" x2="357.4" y2="200.4"/><circle class="ch-dot" cx="266.3" cy="200.4" r="2.2"/><line class="ch-ci" x1="170.5" y1="206.8" x2="397.2" y2="206.8"/><circle class="ch-dot" cx="283.8" cy="206.8" r="2.2"/><line class="ch-ci" x1="243.3" y1="213.2" x2="470.1" y2="213.2"/><circle class="ch-dot" cx="356.7" cy="213.2" r="2.2"/><line class="ch-ci" x1="172.1" y1="219.6" x2="350.3" y2="219.6"/><circle class="ch-dot" cx="261.2" cy="219.6" r="2.2"/><line class="ch-ci" x1="95.8" y1="226.0" x2="256.7" y2="226.0"/><circle class="ch-dot" cx="176.3" cy="226.0" r="2.2"/><line class="ch-ci" x1="159.4" y1="232.4" x2="329.4" y2="232.4"/><circle class="ch-dot" cx="244.4" cy="232.4" r="2.2"/><line class="ch-ci" x1="208.0" y1="238.8" x2="418.3" y2="238.8"/><circle class="ch-dot" cx="313.1" cy="238.8" r="2.2"/><line class="ch-ci" x1="208.1" y1="245.2" x2="415.1" y2="245.2"/><circle class="ch-dot" cx="311.6" cy="245.2" r="2.2"/><line class="ch-ci" x1="187.6" y1="251.6" x2="364.0" y2="251.6"/><circle class="ch-dot" cx="275.8" cy="251.6" r="2.2"/><line class="ch-ci" x1="189.7" y1="258.0" x2="416.1" y2="258.0"/><circle class="ch-dot" cx="302.9" cy="258.0" r="2.2"/><line class="ch-ci" x1="144.9" y1="264.4" x2="305.2" y2="264.4"/><circle class="ch-dot" cx="225.1" cy="264.4" r="2.2"/><line class="ch-ci" x1="159.0" y1="270.8" x2="319.1" y2="270.8"/><circle class="ch-dot" cx="239.0" cy="270.8" r="2.2"/><line class="ch-ci" x1="217.3" y1="277.2" x2="472.8" y2="277.2"/><circle class="ch-dot" cx="345.0" cy="277.2" r="2.2"/><line class="ch-ci" x1="190.8" y1="283.6" x2="421.4" y2="283.6"/><circle class="ch-dot" cx="306.1" cy="283.6" r="2.2"/></g><g data-step="2"><line class="ch-ci miss" x1="94.4" y1="53.2" x2="241.7" y2="53.2"/><circle class="ch-dot miss" cx="168.1" cy="53.2" r="2.2"/><line class="ch-ci miss" x1="95.8" y1="226.0" x2="256.7" y2="226.0"/><circle class="ch-dot miss" cx="176.3" cy="226.0" r="2.2"/></g><line class="ch-axis" x1="50" y1="296.0" x2="506" y2="296.0"/><line class="ch-axis" x1="50.0" y1="296.0" x2="50.0" y2="301.0"/><text class="ch-tick" x="50.0" y="315.0" text-anchor="middle">0.1</text><line class="ch-axis" x1="126.0" y1="296.0" x2="126.0" y2="301.0"/><text class="ch-tick" x="126.0" y="315.0" text-anchor="middle">0.2</text><line class="ch-axis" x1="202.0" y1="296.0" x2="202.0" y2="301.0"/><text class="ch-tick" x="202.0" y="315.0" text-anchor="middle">0.3</text><line class="ch-axis" x1="278.0" y1="296.0" x2="278.0" y2="301.0"/><text class="ch-tick" x="278.0" y="315.0" text-anchor="middle">0.4</text><line class="ch-axis" x1="354.0" y1="296.0" x2="354.0" y2="301.0"/><text class="ch-tick" x="354.0" y="315.0" text-anchor="middle">0.5</text><line class="ch-axis" x1="430.0" y1="296.0" x2="430.0" y2="301.0"/><text class="ch-tick" x="430.0" y="315.0" text-anchor="middle">0.6</text><line class="ch-axis" x1="506.0" y1="296.0" x2="506.0" y2="301.0"/><text class="ch-tick" x="506.0" y="315.0" text-anchor="middle">0.7</text><text class="ch-tick" x="278" y="340.0" text-anchor="middle">Mean extremism score, with its 95% confidence interval</text></svg>
</div>
<p data-caption="0">One random sample of 100 respondents. Its mean is 0.33, and its interval runs from 0.22 to 0.43. The interval contains 0.40, but the sample alone cannot tell you that.</p>
<p data-caption="1">Forty samples, forty intervals. Each sample gives a different mean and a different interval. Most intervals cross the rust line at 0.40.</p>
<p data-caption="2">Two of the forty miss: 38 of 40 contain the mean, which is 95 per cent. Both misses come from samples with unusually few high scores, so they lie below the line.</p>
<div class="ch-key"><span class="k-ci">95% interval</span><span class="k-miss">Interval that misses</span><span class="k-mean">Mean of all 3,104</span></div>
<p class="figcap">Forty random samples of 100, drawn with replacement from the 3,104 extremism scores. Each interval is the sample mean ± 1.96 SEs. Values computed from the data with a fixed random seed.</p>
</div>

Any one interval either contains the population mean or does not, and in a real study you never find out which. What you know is that the method captures it in about 95 of every 100 random samples. The interval from your one sample is therefore a range of values for the population mean that fit the data, not a guarantee.

The 95 per cent holds exactly only when the sampling distribution of the mean is normal. With the extremism score's strong skew, it falls a little short. Over 10,000 samples of 100, 93.8 per cent of the intervals contained 0.40. Most of the misses lay below it: samples of 100 too often contain few of the rare high scores. With samples of 400 the figure rises to 94.3 per cent. This is the central limit theorem from lesson 1.5 at work: the larger the sample, the closer the means come to normal.

{% maths "The confidence interval as a formula." %}
For a sample mean *x̄* with standard error SE,

{% formula %}
95% CI = *x̄* ± 1.96 × SE, where SE = *s* ÷ √*n*
{% endformula %}

- 1.96 × SE is called the **margin of error**. It is half the width of the interval.
- 1.96 comes from the normal distribution: 95 per cent of its area lies within 1.96 SDs of the mean. A 99 per cent interval uses 2.58 and is wider. A 90 per cent interval uses 1.64 and is narrower.
- Because SE = *s* ÷ √*n*, the interval narrows with the square root of the sample size. Four times the respondents halve its width.
- In small samples, lesson 5.1 replaces 1.96 with a slightly larger value from the *t* distribution. With hundreds of cases the two are almost the same.
{% endmaths %}

{% videos %}
{% video "Confidence Intervals, Clearly Explained!!!", "TqOeMYtOc1w", "StatQuest with Josh Starmer" %}
{% endvideos %}

The same calculation gives an interval for each group.

| Group | Respondents | Mean | SD | SE | 95% confidence interval |
|---|---|---|---|---|---|
| Men | 2,079 | 0.50 | 0.72 | 0.016 | 0.47 to 0.53 |
| Women | 1,001 | 0.19 | 0.45 | 0.014 | 0.16 to 0.22 |

The two intervals are far apart. If the sample were random, the plausible values for men's mean would all lie well above the plausible values for women's. The next sections turn this into a test.

## Hypothesis testing

A confidence interval gives a range of values that fit the data. A **hypothesis test** asks a yes-or-no question instead: could chance alone explain what the sample shows? Every test in the later lessons follows the same five steps.

1. State the null and alternative hypotheses.
2. Choose the significance level, before you look at the result.
3. Compute the test statistic.
4. Find the p-value.
5. Make the decision, and report the effect size with it.

This section works through the steps for men against women.

### The null and alternative hypotheses

The **null hypothesis**, written H₀, is the claim that there is no difference in the population. Here it says that men and women in the population have the same mean extremism score. The **alternative hypothesis**, written H₁, is the claim that they differ.

The test assumes the null hypothesis is true and asks how surprising the sample would then be. It never tests the alternative hypothesis directly. It can only find the null hypothesis hard to believe. The alternative hypothesis here says the groups differ without saying which one scores higher, so the test counts large differences in either direction. This is a **two-sided test**, the default in Jamovi and Python.

### The significance level

The **significance level**, written α (alpha), is how surprising the sample must be before you reject the null hypothesis. The usual choice is 0.05. You choose it before you see the result, so that the result cannot shape the rule used to judge it.

### The test statistic

To judge whether the difference is surprising, measure it in standard errors. The result is the **test statistic**: the difference divided by its SE. It works like a z-score from lesson 1.5, but for a statistic instead of a case. It says how many SEs the observed difference lies from zero, the value the null hypothesis expects.

The SE of a difference combines the SEs of the two means. Each mean varies from sample to sample, so their difference varies more than either one.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Work out the test statistic for men against women.</span></div>
<div class="figscroll">
<table class="grid">
<tr><th class="rowh"></th><th>Men</th><th>Women</th><th>Difference</th></tr>
<tr class="case"><th class="rowh">Mean</th><td>0.500</td><td>0.189</td><td>0.311</td></tr>
<tr data-step="1"><th class="rowh">SE</th><td>0.016</td><td>0.014</td><td>√(0.016² + 0.014²) = 0.021</td></tr>
<tr data-step="2"><th class="rowh">Difference ÷ SE</th><td></td><td></td><td class="ok">0.311 ÷ 0.021 = 14.6</td></tr>
</table>
</div>
<p data-caption="0">Men's mean minus women's mean: 0.311 points. This is the statistic to test.</p>
<p data-caption="1">Each group's SE is its SD divided by the square root of its size. The SE of the difference is the square root of the sum of the two squared SEs: 0.021.</p>
<p data-caption="2">The difference is 14.6 SEs from zero. A test statistic beyond about 2 in either direction is unlikely if the null hypothesis is true. 14.6 is far beyond that. The figures are worked from unrounded values.</p>
<p class="figcap">Means and SEs of the extremism score for the 2,079 men and 1,001 women who have one, computed from the data.</p>
</div>

The rule of "about 2" is the same as for the confidence interval. A 95 per cent interval for the difference is 0.311 ± 1.96 × 0.021, which runs from 0.27 to 0.35. The interval excludes 0 exactly when the test statistic is beyond 1.96. A confidence interval and a test built from the same SE always agree.

{% maths "The SE of a difference." %}
For two independent groups with standard errors SE₁ and SE₂,

{% formula %}
SE(*x̄*₁ − *x̄*₂) = √(SE₁² + SE₂²)
{% endformula %}

- The squared SE is a variance. When two independent quantities are subtracted, their variances add. A difference cannot be less uncertain than either of its parts.
- The square root turns the variance back into an SE.
- The test statistic is (*x̄*₁ − *x̄*₂) ÷ SE(*x̄*₁ − *x̄*₂). Zero is subtracted from the difference first, because zero is what the null hypothesis expects. That step is usually left out of the formula.
- This is the calculation behind Welch's *t*-test, which lesson 5.1 names. With samples this large, the *t* distribution and the normal distribution give the same answer.
{% endmaths %}

### The p-value

The **p-value** turns the test statistic into a probability. It answers one question: if the null hypothesis were true, how often would random sampling alone produce a difference at least as large as the one observed? A small p-value means the observed difference would be rare under the null hypothesis.

For a mean or a difference between means, the answer comes from the normal distribution in lesson 1.5. If the null hypothesis were true, the difference would vary from sample to sample around 0, and the SE would measure how far it typically strays. Measured in SEs, that difference is the test statistic. By the central limit theorem from lesson 1.5, in large samples the test statistic then follows the standard normal curve. The p-value is the area under that curve beyond the test statistic. A two-sided test counts large differences in either direction, so it adds the areas in both tails.

<div class="fig ix" data-ix="stepper">
<div class="ix-head"><span class="ix-title">Step through</span><span class="ix-hint">Turn three test statistics into p-values.</span></div>
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 290" role="img" aria-label="The standard normal curve, with the areas beyond a test statistic of 1, 1.96 and 3 shaded in both tails in turn."><g data-step="1" data-until="2"><polygon class="ch-sd" points="50.0,234 50.0,233.9 52.2,233.9 54.3,233.9 56.5,233.9 58.7,233.9 60.8,233.9 63.0,233.8 65.2,233.8 67.3,233.8 69.5,233.8 71.6,233.7 73.8,233.7 76.0,233.6 78.1,233.6 80.3,233.5 82.5,233.5 84.6,233.4 86.8,233.3 89.0,233.2 91.1,233.1 93.3,233.0 95.5,232.9 97.6,232.7 99.8,232.6 101.9,232.4 104.1,232.2 106.3,232.0 108.4,231.7 110.6,231.5 112.8,231.2 114.9,230.8 117.1,230.5 119.3,230.1 121.4,229.6 123.6,229.2 125.8,228.6 127.9,228.1 130.1,227.4 132.3,226.8 134.4,226.0 136.6,225.2 138.7,224.4 140.9,223.5 143.1,222.5 145.2,221.4 147.4,220.2 149.6,219.0 151.7,217.7 153.9,216.2 156.1,214.7 158.2,213.1 160.4,211.4 162.6,209.6 164.7,207.6 166.9,205.6 169.1,203.4 171.2,201.1 173.4,198.7 175.5,196.2 177.7,193.6 179.9,190.8 182.0,187.9 184.2,184.9 186.4,181.8 188.5,178.6 190.7,175.2 192.9,171.7 195.0,168.1 197.2,164.4 199.4,160.7 201.5,156.8 203.7,152.8 205.8,148.7 208.0,144.6 210.2,140.4 212.3,136.1 214.5,131.8 216.7,127.5 218.8,123.1 221.0,118.8 221.0,234"/><polygon class="ch-sd" points="335.0,234 335.0,118.8 337.2,123.1 339.3,127.5 341.5,131.8 343.7,136.1 345.8,140.4 348.0,144.6 350.2,148.7 352.3,152.8 354.5,156.8 356.6,160.7 358.8,164.4 361.0,168.1 363.1,171.7 365.3,175.2 367.5,178.6 369.6,181.8 371.8,184.9 374.0,187.9 376.1,190.8 378.3,193.6 380.5,196.2 382.6,198.7 384.8,201.1 386.9,203.4 389.1,205.6 391.3,207.6 393.4,209.6 395.6,211.4 397.8,213.1 399.9,214.7 402.1,216.2 404.3,217.7 406.4,219.0 408.6,220.2 410.8,221.4 412.9,222.5 415.1,223.5 417.3,224.4 419.4,225.2 421.6,226.0 423.7,226.8 425.9,227.4 428.1,228.1 430.2,228.6 432.4,229.2 434.6,229.6 436.7,230.1 438.9,230.5 441.1,230.8 443.2,231.2 445.4,231.5 447.6,231.7 449.7,232.0 451.9,232.2 454.1,232.4 456.2,232.6 458.4,232.7 460.5,232.9 462.7,233.0 464.9,233.1 467.0,233.2 469.2,233.3 471.4,233.4 473.5,233.5 475.7,233.5 477.9,233.6 480.0,233.6 482.2,233.7 484.4,233.7 486.5,233.8 488.7,233.8 490.8,233.8 493.0,233.8 495.2,233.9 497.3,233.9 499.5,233.9 501.7,233.9 503.8,233.9 506.0,233.9 506.0,234"/><line class="ch-cut" x1="221.0" y1="40" x2="221.0" y2="234"/><line class="ch-cut" x1="335.0" y1="40" x2="335.0" y2="234"/><text class="ch-note sd" x="215.0" y="200" text-anchor="end">15.9%</text><text class="ch-note sd" x="341.0" y="200" text-anchor="start">15.9%</text><text class="ch-note" x="340.0" y="36">1</text></g><g data-step="2" data-until="3"><polygon class="ch-sd" points="50.0,234 50.0,233.9 51.5,233.9 52.9,233.9 54.4,233.9 55.9,233.9 57.4,233.9 58.8,233.9 60.3,233.9 61.8,233.9 63.2,233.8 64.7,233.8 66.2,233.8 67.7,233.8 69.1,233.8 70.6,233.7 72.1,233.7 73.6,233.7 75.0,233.7 76.5,233.6 78.0,233.6 79.4,233.6 80.9,233.5 82.4,233.5 83.9,233.4 85.3,233.4 86.8,233.3 88.3,233.3 89.7,233.2 91.2,233.1 92.7,233.0 94.2,233.0 95.6,232.9 97.1,232.8 98.6,232.7 100.0,232.5 101.5,232.4 103.0,232.3 104.5,232.2 105.9,232.0 107.4,231.8 108.9,231.7 110.3,231.5 111.8,231.3 113.3,231.1 114.8,230.9 116.2,230.6 117.7,230.4 119.2,230.1 120.7,229.8 122.1,229.5 123.6,229.2 125.1,228.8 126.5,228.4 128.0,228.0 129.5,227.6 131.0,227.2 132.4,226.7 133.9,226.2 135.4,225.7 136.8,225.1 138.3,224.6 139.8,224.0 141.3,223.3 142.7,222.6 144.2,221.9 145.7,221.2 147.1,220.4 148.6,219.5 150.1,218.7 151.6,217.8 153.0,216.8 154.5,215.8 156.0,214.8 157.4,213.7 158.9,212.6 160.4,211.4 161.9,210.2 163.3,208.9 164.8,207.5 166.3,206.2 166.3,234"/><polygon class="ch-sd" points="389.7,234 389.7,206.2 391.2,207.5 392.7,208.9 394.1,210.2 395.6,211.4 397.1,212.6 398.6,213.7 400.0,214.8 401.5,215.8 403.0,216.8 404.4,217.8 405.9,218.7 407.4,219.5 408.9,220.4 410.3,221.2 411.8,221.9 413.3,222.6 414.7,223.3 416.2,224.0 417.7,224.6 419.2,225.1 420.6,225.7 422.1,226.2 423.6,226.7 425.0,227.2 426.5,227.6 428.0,228.0 429.5,228.4 430.9,228.8 432.4,229.2 433.9,229.5 435.3,229.8 436.8,230.1 438.3,230.4 439.8,230.6 441.2,230.9 442.7,231.1 444.2,231.3 445.7,231.5 447.1,231.7 448.6,231.8 450.1,232.0 451.5,232.2 453.0,232.3 454.5,232.4 456.0,232.5 457.4,232.7 458.9,232.8 460.4,232.9 461.8,233.0 463.3,233.0 464.8,233.1 466.3,233.2 467.7,233.3 469.2,233.3 470.7,233.4 472.1,233.4 473.6,233.5 475.1,233.5 476.6,233.6 478.0,233.6 479.5,233.6 481.0,233.7 482.4,233.7 483.9,233.7 485.4,233.7 486.9,233.8 488.3,233.8 489.8,233.8 491.3,233.8 492.8,233.8 494.2,233.9 495.7,233.9 497.2,233.9 498.6,233.9 500.1,233.9 501.6,233.9 503.1,233.9 504.5,233.9 506.0,233.9 506.0,234"/><line class="ch-cut" x1="166.3" y1="40" x2="166.3" y2="234"/><line class="ch-cut" x1="389.7" y1="40" x2="389.7" y2="234"/><text class="ch-note sd" x="160.3" y="200" text-anchor="end">2.5%</text><text class="ch-note sd" x="395.7" y="200" text-anchor="start">2.5%</text><text class="ch-note" x="394.7" y="36">1.96</text></g><g data-step="3"><polygon class="ch-sd" points="50.0,234 50.0,233.9 50.7,233.9 51.4,233.9 52.2,233.9 52.9,233.9 53.6,233.9 54.3,233.9 55.1,233.9 55.8,233.9 56.5,233.9 57.2,233.9 57.9,233.9 58.7,233.9 59.4,233.9 60.1,233.9 60.8,233.9 61.5,233.9 62.3,233.9 63.0,233.8 63.7,233.8 64.4,233.8 65.2,233.8 65.9,233.8 66.6,233.8 67.3,233.8 68.0,233.8 68.8,233.8 69.5,233.8 70.2,233.8 70.9,233.7 71.6,233.7 72.4,233.7 73.1,233.7 73.8,233.7 74.5,233.7 75.3,233.7 76.0,233.6 76.7,233.6 77.4,233.6 78.1,233.6 78.9,233.6 79.6,233.6 80.3,233.5 81.0,233.5 81.7,233.5 82.5,233.5 83.2,233.4 83.9,233.4 84.6,233.4 85.4,233.4 86.1,233.3 86.8,233.3 87.5,233.3 88.2,233.3 89.0,233.2 89.7,233.2 90.4,233.2 91.1,233.1 91.8,233.1 92.6,233.0 93.3,233.0 94.0,233.0 94.7,232.9 95.5,232.9 96.2,232.8 96.9,232.8 97.6,232.7 98.3,232.7 99.1,232.6 99.8,232.6 100.5,232.5 101.2,232.5 101.9,232.4 102.7,232.3 103.4,232.3 104.1,232.2 104.8,232.1 105.6,232.0 106.3,232.0 107.0,231.9 107.0,234"/><polygon class="ch-sd" points="449.0,234 449.0,231.9 449.7,232.0 450.4,232.0 451.2,232.1 451.9,232.2 452.6,232.3 453.3,232.3 454.1,232.4 454.8,232.5 455.5,232.5 456.2,232.6 456.9,232.6 457.7,232.7 458.4,232.7 459.1,232.8 459.8,232.8 460.5,232.9 461.3,232.9 462.0,233.0 462.7,233.0 463.4,233.0 464.2,233.1 464.9,233.1 465.6,233.2 466.3,233.2 467.0,233.2 467.8,233.3 468.5,233.3 469.2,233.3 469.9,233.3 470.6,233.4 471.4,233.4 472.1,233.4 472.8,233.4 473.5,233.5 474.3,233.5 475.0,233.5 475.7,233.5 476.4,233.6 477.1,233.6 477.9,233.6 478.6,233.6 479.3,233.6 480.0,233.6 480.7,233.7 481.5,233.7 482.2,233.7 482.9,233.7 483.6,233.7 484.4,233.7 485.1,233.7 485.8,233.8 486.5,233.8 487.2,233.8 488.0,233.8 488.7,233.8 489.4,233.8 490.1,233.8 490.8,233.8 491.6,233.8 492.3,233.8 493.0,233.8 493.7,233.9 494.5,233.9 495.2,233.9 495.9,233.9 496.6,233.9 497.3,233.9 498.1,233.9 498.8,233.9 499.5,233.9 500.2,233.9 500.9,233.9 501.7,233.9 502.4,233.9 503.1,233.9 503.8,233.9 504.6,233.9 505.3,233.9 506.0,233.9 506.0,234"/><line class="ch-cut" x1="107.0" y1="40" x2="107.0" y2="234"/><line class="ch-cut" x1="449.0" y1="40" x2="449.0" y2="234"/><text class="ch-note sd" x="101.0" y="200" text-anchor="end">0.13%</text><text class="ch-note sd" x="455.0" y="200" text-anchor="start">0.13%</text><text class="ch-note" x="454.0" y="36">3</text></g><polyline class="ch-curve" points="50.0,233.9 52.3,233.9 54.6,233.9 56.9,233.9 59.2,233.9 61.5,233.9 63.7,233.8 66.0,233.8 68.3,233.8 70.6,233.7 72.9,233.7 75.2,233.7 77.5,233.6 79.8,233.6 82.1,233.5 84.4,233.4 86.7,233.3 89.0,233.2 91.2,233.1 93.5,233.0 95.8,232.8 98.1,232.7 100.4,232.5 102.7,232.3 105.0,232.1 107.3,231.9 109.6,231.6 111.9,231.3 114.2,230.9 116.5,230.6 118.7,230.2 121.0,229.7 123.3,229.2 125.6,228.7 127.9,228.1 130.2,227.4 132.5,226.7 134.8,225.9 137.1,225.1 139.4,224.1 141.7,223.1 143.9,222.0 146.2,220.9 148.5,219.6 150.8,218.2 153.1,216.8 155.4,215.2 157.7,213.5 160.0,211.7 162.3,209.8 164.6,207.8 166.9,205.6 169.2,203.3 171.4,200.9 173.7,198.3 176.0,195.6 178.3,192.8 180.6,189.9 182.9,186.8 185.2,183.5 187.5,180.1 189.8,176.6 192.1,173.0 194.4,169.3 196.7,165.4 198.9,161.4 201.2,157.3 203.5,153.1 205.8,148.8 208.1,144.4 210.4,140.0 212.7,135.4 215.0,130.9 217.3,126.3 219.6,121.7 221.9,117.0 224.2,112.4 226.4,107.8 228.7,103.2 231.0,98.7 233.3,94.3 235.6,89.9 237.9,85.7 240.2,81.5 242.5,77.5 244.8,73.7 247.1,70.0 249.4,66.5 251.6,63.3 253.9,60.2 256.2,57.4 258.5,54.8 260.8,52.4 263.1,50.4 265.4,48.6 267.7,47.1 270.0,45.9 272.3,45.0 274.6,44.3 276.9,44.0 279.1,44.0 281.4,44.3 283.7,45.0 286.0,45.9 288.3,47.1 290.6,48.6 292.9,50.4 295.2,52.4 297.5,54.8 299.8,57.4 302.1,60.2 304.4,63.3 306.6,66.5 308.9,70.0 311.2,73.7 313.5,77.5 315.8,81.5 318.1,85.7 320.4,89.9 322.7,94.3 325.0,98.7 327.3,103.2 329.6,107.8 331.8,112.4 334.1,117.0 336.4,121.7 338.7,126.3 341.0,130.9 343.3,135.4 345.6,140.0 347.9,144.4 350.2,148.8 352.5,153.1 354.8,157.3 357.1,161.4 359.3,165.4 361.6,169.3 363.9,173.0 366.2,176.6 368.5,180.1 370.8,183.5 373.1,186.8 375.4,189.9 377.7,192.8 380.0,195.6 382.3,198.3 384.6,200.9 386.8,203.3 389.1,205.6 391.4,207.8 393.7,209.8 396.0,211.7 398.3,213.5 400.6,215.2 402.9,216.8 405.2,218.2 407.5,219.6 409.8,220.9 412.1,222.0 414.3,223.1 416.6,224.1 418.9,225.1 421.2,225.9 423.5,226.7 425.8,227.4 428.1,228.1 430.4,228.7 432.7,229.2 435.0,229.7 437.3,230.2 439.5,230.6 441.8,230.9 444.1,231.3 446.4,231.6 448.7,231.9 451.0,232.1 453.3,232.3 455.6,232.5 457.9,232.7 460.2,232.8 462.5,233.0 464.8,233.1 467.0,233.2 469.3,233.3 471.6,233.4 473.9,233.5 476.2,233.6 478.5,233.6 480.8,233.7 483.1,233.7 485.4,233.7 487.7,233.8 490.0,233.8 492.3,233.8 494.5,233.9 496.8,233.9 499.1,233.9 501.4,233.9 503.7,233.9 506.0,233.9"/><line class="ch-axis" x1="50" y1="234" x2="506" y2="234"/><line class="ch-axis" x1="50.0" y1="234" x2="50.0" y2="239"/><text class="ch-tick" x="50.0" y="253" text-anchor="middle">−4</text><line class="ch-axis" x1="107.0" y1="234" x2="107.0" y2="239"/><text class="ch-tick" x="107.0" y="253" text-anchor="middle">−3</text><line class="ch-axis" x1="164.0" y1="234" x2="164.0" y2="239"/><text class="ch-tick" x="164.0" y="253" text-anchor="middle">−2</text><line class="ch-axis" x1="221.0" y1="234" x2="221.0" y2="239"/><text class="ch-tick" x="221.0" y="253" text-anchor="middle">−1</text><line class="ch-axis" x1="278.0" y1="234" x2="278.0" y2="239"/><text class="ch-tick" x="278.0" y="253" text-anchor="middle">0</text><line class="ch-axis" x1="335.0" y1="234" x2="335.0" y2="239"/><text class="ch-tick" x="335.0" y="253" text-anchor="middle">1</text><line class="ch-axis" x1="392.0" y1="234" x2="392.0" y2="239"/><text class="ch-tick" x="392.0" y="253" text-anchor="middle">2</text><line class="ch-axis" x1="449.0" y1="234" x2="449.0" y2="239"/><text class="ch-tick" x="449.0" y="253" text-anchor="middle">3</text><line class="ch-axis" x1="506.0" y1="234" x2="506.0" y2="239"/><text class="ch-tick" x="506.0" y="253" text-anchor="middle">4</text><text class="ch-tick" x="278" y="278" text-anchor="middle">Test statistic: the difference in standard errors</text></svg>
</div>
<p data-caption="0">The standard normal curve shows how the test statistic would vary across samples if the null hypothesis were true. Most samples give a value near 0.</p>
<p data-caption="1">A test statistic of 1. 15.9 per cent of the area lies beyond it in each tail, so the p-value is 0.32. Chance alone gives a difference this large in about a third of samples.</p>
<p data-caption="2">A test statistic of 1.96. 2.5 per cent lies beyond it in each tail, so the p-value is 0.05.</p>
<p data-caption="3">A test statistic of 3. 0.13 per cent lies beyond it in each tail, so the p-value is 0.003. Chance alone gives a difference this large in about 3 of every 1,000 samples.</p>
<div class="ch-key"><span class="k-curve">Standard normal curve</span><span class="k-sd">Area beyond the test statistic</span></div>
<p class="figcap">The standard normal curve. Areas computed with scipy.</p>
</div>

For men against women, the test statistic is 14.6, far beyond the right end of the axis. The area beyond it is too small to show, and the p-value is reported as p < 0.001.

### Making a decision

Compare the p-value with the significance level. If the p-value is below α, **reject** the null hypothesis: the result is **statistically significant**. If it is not, you **fail to reject** the null hypothesis. Failing to reject is not the same as accepting it. The sample has not shown that there is no difference. It has only failed to rule chance out.

With α = 0.05, the decision matches the "about 2 SEs" rule: a test statistic beyond 1.96 gives a p-value below 0.05. The cut-off is a convention, not a law of nature. A p-value of 0.049 and one of 0.051 carry almost the same evidence, so report the p-value itself and not only which side of 0.05 it falls on.

A decision made this way can be wrong in two ways. "Real" here means a difference in the population.

| Decision | No real difference | A real difference |
|---|---|---|
| Reject H₀ | **Type I error** (false positive) | Correct |
| Fail to reject H₀ | Correct | **Type II error** (false negative) |

The significance level is the Type I error rate you accept. When the null hypothesis is true, a test at α = 0.05 rejects it in about 5 of every 100 samples. A simulation shows this. Draw both groups at random from all 3,080 respondents, so that gender plays no part by construction, and test the difference. Of 5,000 pairs of samples of 25, 5.5 per cent came out significant. Of 5,000 pairs of samples of 100, 5.1 per cent did.

The chance of a Type II error depends on how big the real difference is and on the size of the sample. The chance of detecting a difference that is really there is called **power**. Treat the 3,080 respondents as the population again. There, men really do score 0.31 points higher. Of 5,000 random samples of 25 men and 25 women, 47.1 per cent gave a significant difference. Samples of this size miss a difference this large more often than they find it. Of 5,000 samples of 100 men and 100 women, 96.3 per cent found it. Lesson 5.6 shows how to work out the sample size a study needs.

{% videos %}
{% video "Hypothesis Testing and The Null Hypothesis, Clearly Explained!!!", "0oc49DyA3hU", "StatQuest with Josh Starmer" %}
{% endvideos %}

### Three common misreadings

A p-value is a statement about the data on the assumption that the null hypothesis is true. Each of the common misreadings turns it into something else.

The misreadings are easier to see with a smaller survey. Suppose a survey of 25 men and 25 women found the same difference as the full data, 0.31 points, with the same spread of scores. Its SE would be 0.18, its test statistic 1.70 and its p-value 0.09.

1. **It is not the probability that the null hypothesis is true.** p = 0.09 does not mean a 9 per cent chance that men and women score the same. The p-value is worked out by assuming they do, so it cannot also give the chance that they do.
2. **A p-value above 0.05 does not show that there is no difference.** The smaller survey gives p = 0.09, yet its difference is the same 0.31 points as in the full data. A non-significant result means the sample could not tell the difference apart from chance. As the previous section showed, samples of 25 each miss a difference this large more often than they find it.
3. **A small p-value does not mean a large or important difference.** The p-value depends on the size of the difference and on the size of the sample. With enough respondents, a trivial difference gives a tiny p-value. The next section shows how.

<div class="fig ix" data-ix="classify" data-options="Correct reading|Misreading">
<div class="ix-head"><span class="ix-title">Your turn: correct reading or misreading?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Misreading" data-why="This is misreading 1. The p-value assumes no difference. It cannot give the probability that there is none."><div class="cl-q">The smaller survey gives p = 0.09, so there is a 9 per cent chance that men and women score the same.</div></div>
<div class="cl-item" data-answer="Correct reading" data-why="This is what a p-value measures: how often chance alone would produce a difference this large if the null hypothesis were true."><div class="cl-q">If men and women scored the same on average, a difference of 0.31 or more would turn up in about 9 per cent of random samples of 25 each.</div></div>
<div class="cl-item" data-answer="Misreading" data-why="This is misreading 2. The smaller survey could not tell the difference apart from chance. The full data show the same difference clearly."><div class="cl-q">The smaller survey gives p = 0.09, so men and women score the same.</div></div>
<div class="cl-item" data-answer="Misreading" data-why="This is misreading 3. The size of the difference is a separate question, answered by an effect size."><div class="cl-q">p is far below 0.001 in the full data, so the difference between men and women is large.</div></div>
<div class="cl-item" data-answer="Correct reading" data-why="An interval that excludes 0 corresponds to a p-value below 0.05. Both are built from the same SE."><div class="cl-q">The 95 per cent interval for the difference, 0.27 to 0.35, excludes 0, so p is below 0.05.</div></div>
</div>
</div>

## Significance is not size

A test answers one question: is there a difference, or could chance explain it? It does not answer a second question: how big is the difference? The second question needs an **effect size**.

The test statistic is the difference divided by its SE, and the SE shrinks as the sample grows. So the same difference gives a larger test statistic, and a smaller p-value, in a larger sample. In a large enough sample, almost any difference is significant.

<div class="fig ix" data-ix="guess">
<div class="ix-head"><span class="ix-title">Guess first</span><span class="ix-hint">Enter a guess before you look at the answer.</span></div>
<p>The extremism score runs from 0 to 4. With 2,079 men and 1,001 women, what is the smallest difference in mean score, in points, that would come out significant at 0.05?</p>
<div class="gs-row"><label for="gs-minsig">Your guess (points)</label><input id="gs-minsig" type="number" inputmode="decimal" step="any"><button type="button" data-go>Show the answer</button></div>
<div data-reveal>
<div class="compare">
<div class="mine"><div class="num" data-mine>?</div><div class="lab">Your guess (points)</div></div>
<div><div class="num">0.04</div><div class="lab">Smallest significant difference: 1.96 × the SE of 0.021</div></div>
<div><div class="num">4</div><div class="lab">Width of the whole scale</div></div>
</div>
<p>A difference of a twenty-fifth of a scale point would be significant. That is too small for anyone to notice in a respondent's answers. <button type="button" class="linkbtn" data-again>Try again</button></p>
</div>
</div>

The simplest effect size is the difference itself, in the variable's own unit: men score 0.31 points higher, with a 95 per cent interval of 0.27 to 0.35. When the unit has no natural meaning, as with a 0 to 4 score, the difference can be measured in standard deviations instead. This is **Cohen's d**: the difference between the means divided by the SD of the scores within the groups. Unlike the test statistic, it does not grow with the sample, because the SD of the scores does not shrink as more people answer.

For men against women, the SD within the groups is 0.65, so d = 0.31 ÷ 0.65 = 0.48. The difference between the average man and the average woman is about half the typical spread of scores within either group. Cohen suggested reading d = 0.2 as small, 0.5 as medium and 0.8 as large. He meant these as rough guides for when nothing better is available. A difference matters according to what it means in its field, not according to a fixed label.

The table shows the two questions coming apart. Each row has the same difference, 0.31 points, and the same spread of scores. Only the size of the survey changes.

| Men and women in the survey | Difference (points) | 95% interval | Cohen's d | Test statistic | p-value |
|---|---|---|---|---|---|
| 10 and 10 | 0.31 | −0.26 to 0.88 | 0.48 | 1.07 | 0.28 |
| 25 and 25 | 0.31 | −0.05 to 0.67 | 0.48 | 1.70 | 0.09 |
| 100 and 100 | 0.31 | 0.13 to 0.49 | 0.48 | 3.39 | < 0.001 |
| 1,000 and 1,000 | 0.31 | 0.25 to 0.37 | 0.48 | 10.73 | < 0.001 |
| **2,079 and 1,001 (the survey)** | **0.31** | **0.27 to 0.35** | **0.48** | **14.6** | **< 0.001** |

The first four rows are worked out, not observed. They use the survey's difference and its pooled SD of 0.65 (see the maths box below) with equal numbers of men and women. The last row is the survey itself.

Cohen's d is the same in every row. The p-value falls from 0.28 to far below 0.001 only because the survey grows, and the interval narrows for the same reason. Report the two answers together: the effect size with its confidence interval says how big the difference is, and the p-value says whether chance could explain it.

{% maths "Cohen's d as a formula." %}
For two groups with means *x̄*₁ and *x̄*₂, SDs *s*₁ and *s*₂, and sizes *n*₁ and *n*₂,

{% formula %}
*d* = (*x̄*₁ − *x̄*₂) ÷ *s*ₚ, where *s*ₚ = √( ((*n*₁ − 1)*s*₁² + (*n*₂ − 1)*s*₂²) ÷ (*n*₁ + *n*₂ − 2) )
{% endformula %}

- *s*ₚ is the **pooled SD**: an average of the two groups' variances, weighted by their size, then square-rooted. For men and women it is 0.65.
- *d* uses the SD of the scores, *s*ₚ. The test statistic uses the SE of the difference. That is the whole difference between them. The SE shrinks with √*n*, the SD does not.
- The two are linked: for two groups of equal size *n*, the test statistic is about *d* × √(*n* ÷ 2). The same *d* gives a larger test statistic in a larger sample.
{% endmaths %}

## What a test cannot say about this sample

Every calculation in this lesson asks how big chance errors would be if the respondents were a random sample. They are not. They are the people who saw the survey on social media and chose to answer it.

A self-selected sample can be off in ways that have nothing to do with chance. Suppose men who hold extreme views were more willing to answer a survey about extremism than other men, and women who hold extreme views were not. The sample would then show a gap between men and women larger than the gap among UK adults. The SE, the confidence interval and the p-value would not register any of this. They measure chance, and this error is not chance. A larger sample would not reduce it either: 30,000 self-selected respondents would carry the same bias with a smaller SE.

So read the results in two parts. Among these respondents, men score 0.31 points higher than women, and chance in the selection of respondents is an unlikely explanation. Whether the same holds for UK adults depends on who chose to answer, and the data cannot tell you that. That needs comparisons with random-sample surveys or knowledge of how the sample was recruited.

{% example %}
**The extremism score by gender.** 2,079 men and 1,001 women have an extremism score.

1. State the question and the hypotheses. Do men and women differ in their mean extremism score? The null hypothesis is that in the population their means are equal. The alternative hypothesis is that they differ, in either direction. Set α = 0.05.
2. Describe each group. Men: mean 0.50, SD 0.72. Women: mean 0.19, SD 0.45. 44.1 per cent of men and 71.0 per cent of women score 0.
3. Find each group's SE: 0.72 ÷ √2,079 = 0.016 for men and 0.45 ÷ √1,001 = 0.014 for women.
4. Find the difference and its SE. The difference is 0.31 points. Its SE is √(0.016² + 0.014²) = 0.021.
5. Build the confidence interval: 0.31 ± 1.96 × 0.021, from 0.27 to 0.35.
6. Compute the test statistic and the p-value: 0.31 ÷ 0.021 = 14.6, so p is far below 0.001. The p-value is below α, so reject the null hypothesis.
7. Compute the effect size: d = 0.31 ÷ 0.65 = 0.48, close to Cohen's guide for a medium difference.
8. Write it up: "Men scored higher than women on the extremism score (0.50 against 0.19; difference 0.31 points, 95% CI 0.27 to 0.35, d = 0.48, p < 0.001)."
9. Add the limit. The respondents chose themselves, so the p-value rules out chance in the selection of respondents, not bias in who chose to answer.
{% endexample %}

## Where this lesson sits on the decision map

Lessons 1.2 to 1.5 built the two inputs to the decision map: the level of measurement, and the shape of the distribution. This lesson adds no new input and names no test. It sets out the logic that every test in the later lessons shares: an estimate, its standard error, a test statistic built as estimate ÷ SE, a p-value, and an effect size reported alongside it.

What changes from method to method is the statistic being tested and how its SE is worked out. Lesson 2.2 tests whether two categorical variables are associated, lesson 3.1 tests a correlation, and lesson 5.1 gives the comparison of two means in this lesson its name, the *t*-test. The questions to ask of each result stay the same:

- Is there a difference or association, or could chance explain it? The p-value and the confidence interval answer this.
- How big is it? The effect size answers this.
- Who does it apply to? The way the sample was drawn answers this.
{% endtab %}

{% tab "jamovi" %}
{% placeholder "[Jamovi steps and annotated screenshot]" %}
{% endtab %}

{% tab "python" %}
{% placeholder "[Python code that reproduces the Jamovi output]" %}
{% endtab %}
