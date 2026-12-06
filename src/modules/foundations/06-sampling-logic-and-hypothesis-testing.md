---
title: "Sampling logic and hypothesis testing"
order: 6
status: draft
summary: "Confidence intervals, test statistics and p-values, what they can tell you, and why significance is not size."
dataset: extremism
keywords: [sample, population, statistic, parameter, random sample, self-selected sample, confidence interval, 95 per cent, margin of error, null hypothesis, alternative hypothesis, two-sided test, significance level, alpha, test statistic, standard error of a difference, p-value, statistical significance, 0.05, reject, fail to reject, Type I error, Type II error, power, shuffling, permutation, effect size, Cohen's d, significance is not size, decision map]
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
  - q: "In samples of 100 men and 100 women, men score 0.11 points higher on average. The SE of the difference is 0.081. What can you conclude?"
    answer: 1
    options:
      - text: "Men and women score the same, because the difference is not significant"
        why: "A non-significant result means the sample cannot tell the difference apart from chance. The full data show that the difference is real for these respondents."
      - text: "The test statistic is 1.34, below about 2, so this sample cannot rule out chance as the explanation"
        why: "Right. The difference is 1.34 SEs from zero. Shuffling gave a difference this large in 18.3 per cent of shuffles."
      - text: "Men score 0.11 points higher, so there is a difference"
        why: "0.11 is the difference in this sample. With an SE of 0.081, a difference of this size turns up often by chance alone."
      - text: "The test statistic is 0.081 ÷ 0.11 = 0.74"
        why: "The test statistic is the difference divided by its SE, not the other way round."
  - q: "In samples of 25 men and 25 women, the p-value for the difference in extremism scores is 0.019. What does 0.019 mean?"
    answer: 0
    options:
      - text: "If men and women scored the same on average, a difference at least this large would turn up in about 1.9 per cent of samples of this size"
        why: "Right. A p-value starts from the null hypothesis and asks how surprising the data would be if it were true."
      - text: "There is a 1.9 per cent chance that men and women score the same"
        why: "This is the most common misreading. A p-value assumes the null hypothesis is true. It cannot also give the chance that it is true."
      - text: "There is a 98.1 per cent chance that the difference is real"
        why: "This is the same misreading turned round. The p-value is not the probability of any hypothesis."
      - text: "Men score 1.9 per cent higher than women"
        why: "The p-value says nothing about the size of the difference. The difference here is 0.42 points."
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

You can build that answer without any formula, by shuffling. If gender made no difference to the extremism score, the gender labels could be swapped between respondents without changing anything. So keep every respondent and every score as they are, and hand the labels "man" and "woman" out again at random, in the same numbers as before. Then compute the difference between the two shuffled groups. One shuffle gives one difference. Repeat the shuffle many times, here 5,000, and you get 5,000 differences that chance alone produced. The 5,000 is a choice, not a count of respondents: the same respondents are reshuffled each time, and more shuffles only make the histogram smoother. The p-value is the share of shuffles that give a difference at least as large as the real one, in either direction.

The figure does this three times. Two panels take a random subset of the respondents, as a smaller study would. The third uses everyone.

<div class="fig ix" data-ix="picker">
<div class="ix-head"><span class="ix-title">Try it</span><span class="ix-hint">Each bar counts shuffles. Compare the shuffled differences with the real one.</span></div>
<div class="pk-btns"><button data-pick="n25">25 men, 25 women</button><button data-pick="n100">100 men, 100 women</button><button data-pick="full">All 3,080</button></div>
<div data-panel="n25">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 290" role="img" aria-label="Histogram of 5,000 differences between men and women after shuffling the gender labels, samples of 25 men and 25 women, with the observed difference marked on both sides."><line class="ch-grid" x1="50" y1="234.0" x2="506" y2="234.0"/><text class="ch-tick" x="44" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="50" y1="167.3" x2="506" y2="167.3"/><text class="ch-tick" x="44" y="171.3" text-anchor="end">100</text><line class="ch-grid" x1="50" y1="100.7" x2="506" y2="100.7"/><text class="ch-tick" x="44" y="104.7" text-anchor="end">200</text><line class="ch-grid" x1="50" y1="34.0" x2="506" y2="34.0"/><text class="ch-tick" x="44" y="38.0" text-anchor="end">300</text><rect class="ch-bar hi" x="59.2" y="233.3" width="8.0" height="0.7"/><rect class="ch-bar hi" x="76.7" y="231.3" width="8.0" height="2.7"/><rect class="ch-bar hi" x="94.2" y="229.3" width="8.0" height="4.7"/><rect class="ch-bar hi" x="103.0" y="227.3" width="8.0" height="6.7"/><rect class="ch-bar hi" x="111.8" y="230.7" width="8.0" height="3.3"/><rect class="ch-bar hi" x="120.6" y="221.3" width="8.0" height="12.7"/><rect class="ch-bar" x="129.3" y="218.7" width="8.0" height="15.3"/><rect class="ch-bar" x="138.1" y="210.0" width="8.0" height="24.0"/><rect class="ch-bar" x="146.9" y="212.0" width="8.0" height="22.0"/><rect class="ch-bar" x="155.6" y="187.3" width="8.0" height="46.7"/><rect class="ch-bar" x="164.4" y="186.7" width="8.0" height="47.3"/><rect class="ch-bar" x="173.2" y="171.3" width="8.0" height="62.7"/><rect class="ch-bar" x="181.9" y="170.0" width="8.0" height="64.0"/><rect class="ch-bar" x="190.7" y="150.7" width="8.0" height="83.3"/><rect class="ch-bar" x="199.5" y="142.0" width="8.0" height="92.0"/><rect class="ch-bar" x="208.2" y="132.7" width="8.0" height="101.3"/><rect class="ch-bar" x="217.0" y="107.3" width="8.0" height="126.7"/><rect class="ch-bar" x="225.8" y="125.3" width="8.0" height="108.7"/><rect class="ch-bar" x="234.6" y="76.7" width="8.0" height="157.3"/><rect class="ch-bar" x="243.3" y="58.0" width="8.0" height="176.0"/><rect class="ch-bar" x="252.1" y="52.7" width="8.0" height="181.3"/><rect class="ch-bar" x="260.9" y="56.0" width="8.0" height="178.0"/><rect class="ch-bar" x="269.6" y="66.7" width="8.0" height="167.3"/><rect class="ch-bar" x="278.4" y="40.7" width="8.0" height="193.3"/><rect class="ch-bar" x="287.2" y="72.0" width="8.0" height="162.0"/><rect class="ch-bar" x="295.9" y="74.7" width="8.0" height="159.3"/><rect class="ch-bar" x="304.7" y="72.0" width="8.0" height="162.0"/><rect class="ch-bar" x="313.5" y="61.3" width="8.0" height="172.7"/><rect class="ch-bar" x="322.2" y="96.7" width="8.0" height="137.3"/><rect class="ch-bar" x="331.0" y="128.7" width="8.0" height="105.3"/><rect class="ch-bar" x="339.8" y="138.7" width="8.0" height="95.3"/><rect class="ch-bar" x="348.6" y="153.3" width="8.0" height="80.7"/><rect class="ch-bar" x="357.3" y="167.3" width="8.0" height="66.7"/><rect class="ch-bar" x="366.1" y="175.3" width="8.0" height="58.7"/><rect class="ch-bar" x="374.9" y="170.0" width="8.0" height="64.0"/><rect class="ch-bar" x="383.6" y="180.7" width="8.0" height="53.3"/><rect class="ch-bar" x="392.4" y="189.3" width="8.0" height="44.7"/><rect class="ch-bar" x="401.2" y="204.7" width="8.0" height="29.3"/><rect class="ch-bar" x="409.9" y="217.3" width="8.0" height="16.7"/><rect class="ch-bar" x="418.7" y="216.7" width="8.0" height="17.3"/><rect class="ch-bar hi" x="427.5" y="222.7" width="8.0" height="11.3"/><rect class="ch-bar hi" x="436.2" y="226.7" width="8.0" height="7.3"/><rect class="ch-bar hi" x="445.0" y="226.0" width="8.0" height="8.0"/><rect class="ch-bar hi" x="453.8" y="232.0" width="8.0" height="2.0"/><rect class="ch-bar hi" x="462.6" y="233.3" width="8.0" height="0.7"/><rect class="ch-bar hi" x="471.3" y="233.3" width="8.0" height="0.7"/><line class="ch-axis" x1="50" y1="234" x2="506" y2="234"/><line class="ch-axis" x1="67.5" y1="234" x2="67.5" y2="239"/><text class="ch-tick" x="67.5" y="253" text-anchor="middle">−0.6</text><line class="ch-axis" x1="137.7" y1="234" x2="137.7" y2="239"/><text class="ch-tick" x="137.7" y="253" text-anchor="middle">−0.4</text><line class="ch-axis" x1="207.8" y1="234" x2="207.8" y2="239"/><text class="ch-tick" x="207.8" y="253" text-anchor="middle">−0.2</text><line class="ch-axis" x1="278.0" y1="234" x2="278.0" y2="239"/><text class="ch-tick" x="278.0" y="253" text-anchor="middle">0</text><line class="ch-axis" x1="348.2" y1="234" x2="348.2" y2="239"/><text class="ch-tick" x="348.2" y="253" text-anchor="middle">0.2</text><line class="ch-axis" x1="418.3" y1="234" x2="418.3" y2="239"/><text class="ch-tick" x="418.3" y="253" text-anchor="middle">0.4</text><line class="ch-axis" x1="488.5" y1="234" x2="488.5" y2="239"/><text class="ch-tick" x="488.5" y="253" text-anchor="middle">0.6</text><text class="ch-tick" x="278" y="278" text-anchor="middle">Difference in mean extremism score, men minus women, after shuffling</text><line class="ch-cut" x1="425.0" y1="26" x2="425.0" y2="234"/><text class="ch-note" x="430.0" y="22" text-anchor="start">0.42</text><line class="ch-cut" x1="131.0" y1="26" x2="131.0" y2="234"/><text class="ch-note" x="126.0" y="22" text-anchor="end">−0.42</text></svg>
</div>
<p>In this subset, men average 0.60 and women 0.18: a difference of 0.42 points. Shuffled differences spread widely, from −0.60 to 0.56. 102 of the 5,000 shuffles, 2.0 per cent, give a difference of 0.42 or more in either direction. The formula gives a test statistic of 2.35 and a p-value of 0.019. The two methods agree.</p>
</div>
<div data-panel="n100">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 290" role="img" aria-label="Histogram of 5,000 differences between men and women after shuffling the gender labels, samples of 100 men and 100 women, with the observed difference marked on both sides."><line class="ch-grid" x1="50" y1="234.0" x2="506" y2="234.0"/><text class="ch-tick" x="44" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="50" y1="134.0" x2="506" y2="134.0"/><text class="ch-tick" x="44" y="138.0" text-anchor="end">500</text><line class="ch-grid" x1="50" y1="34.0" x2="506" y2="34.0"/><text class="ch-tick" x="44" y="38.0" text-anchor="end">1,000</text><rect class="ch-bar hi" x="173.2" y="233.4" width="8.0" height="0.6"/><rect class="ch-bar hi" x="181.9" y="233.2" width="8.0" height="0.8"/><rect class="ch-bar hi" x="190.7" y="232.4" width="8.0" height="1.6"/><rect class="ch-bar hi" x="199.5" y="230.0" width="8.0" height="4.0"/><rect class="ch-bar hi" x="208.2" y="224.4" width="8.0" height="9.6"/><rect class="ch-bar hi" x="217.0" y="215.0" width="8.0" height="19.0"/><rect class="ch-bar hi" x="225.8" y="207.0" width="8.0" height="27.0"/><rect class="ch-bar hi" x="234.6" y="187.4" width="8.0" height="46.6"/><rect class="ch-bar" x="243.3" y="164.2" width="8.0" height="69.8"/><rect class="ch-bar" x="252.1" y="136.4" width="8.0" height="97.6"/><rect class="ch-bar" x="260.9" y="129.8" width="8.0" height="104.2"/><rect class="ch-bar" x="269.6" y="117.0" width="8.0" height="117.0"/><rect class="ch-bar" x="278.4" y="109.6" width="8.0" height="124.4"/><rect class="ch-bar" x="287.2" y="125.6" width="8.0" height="108.4"/><rect class="ch-bar" x="295.9" y="140.4" width="8.0" height="93.6"/><rect class="ch-bar" x="304.7" y="168.8" width="8.0" height="65.2"/><rect class="ch-bar hi" x="313.5" y="187.4" width="8.0" height="46.6"/><rect class="ch-bar hi" x="322.2" y="201.4" width="8.0" height="32.6"/><rect class="ch-bar hi" x="331.0" y="217.0" width="8.0" height="17.0"/><rect class="ch-bar hi" x="339.8" y="225.2" width="8.0" height="8.8"/><rect class="ch-bar hi" x="348.6" y="230.4" width="8.0" height="3.6"/><rect class="ch-bar hi" x="357.3" y="232.6" width="8.0" height="1.4"/><rect class="ch-bar hi" x="366.1" y="233.6" width="8.0" height="0.4"/><rect class="ch-bar hi" x="383.6" y="233.8" width="8.0" height="0.2"/><line class="ch-axis" x1="50" y1="234" x2="506" y2="234"/><line class="ch-axis" x1="67.5" y1="234" x2="67.5" y2="239"/><text class="ch-tick" x="67.5" y="253" text-anchor="middle">−0.6</text><line class="ch-axis" x1="137.7" y1="234" x2="137.7" y2="239"/><text class="ch-tick" x="137.7" y="253" text-anchor="middle">−0.4</text><line class="ch-axis" x1="207.8" y1="234" x2="207.8" y2="239"/><text class="ch-tick" x="207.8" y="253" text-anchor="middle">−0.2</text><line class="ch-axis" x1="278.0" y1="234" x2="278.0" y2="239"/><text class="ch-tick" x="278.0" y="253" text-anchor="middle">0</text><line class="ch-axis" x1="348.2" y1="234" x2="348.2" y2="239"/><text class="ch-tick" x="348.2" y="253" text-anchor="middle">0.2</text><line class="ch-axis" x1="418.3" y1="234" x2="418.3" y2="239"/><text class="ch-tick" x="418.3" y="253" text-anchor="middle">0.4</text><line class="ch-axis" x1="488.5" y1="234" x2="488.5" y2="239"/><text class="ch-tick" x="488.5" y="253" text-anchor="middle">0.6</text><text class="ch-tick" x="278" y="278" text-anchor="middle">Difference in mean extremism score, men minus women, after shuffling</text><line class="ch-cut" x1="316.0" y1="26" x2="316.0" y2="234"/><text class="ch-note" x="321.0" y="22" text-anchor="start">0.11</text><line class="ch-cut" x1="240.0" y1="26" x2="240.0" y2="234"/><text class="ch-note" x="235.0" y="22" text-anchor="end">−0.11</text></svg>
</div>
<p>In this subset, men average 0.36 and women 0.25: a difference of 0.11 points. 916 of the 5,000 shuffles, 18.3 per cent, give a difference that large. The test statistic is 1.34 and the p-value is 0.18. This sample cannot tell its difference apart from chance, even though the full data show a clear difference between men and women. The section on making a decision shows how unusual this sample is.</p>
</div>
<div data-panel="full">
<div class="figscroll">
<svg class="chart" viewBox="0 0 520 290" role="img" aria-label="Histogram of 5,000 differences between men and women after shuffling the gender labels, all 3,080 respondents, with the observed difference marked on both sides."><line class="ch-grid" x1="50" y1="234.0" x2="506" y2="234.0"/><text class="ch-tick" x="44" y="238.0" text-anchor="end">0</text><line class="ch-grid" x1="50" y1="184.0" x2="506" y2="184.0"/><text class="ch-tick" x="44" y="188.0" text-anchor="end">500</text><line class="ch-grid" x1="50" y1="134.0" x2="506" y2="134.0"/><text class="ch-tick" x="44" y="138.0" text-anchor="end">1,000</text><line class="ch-grid" x1="50" y1="84.0" x2="506" y2="84.0"/><text class="ch-tick" x="44" y="88.0" text-anchor="end">1,500</text><line class="ch-grid" x1="50" y1="34.0" x2="506" y2="34.0"/><text class="ch-tick" x="44" y="38.0" text-anchor="end">2,000</text><rect class="ch-bar" x="243.3" y="233.0" width="8.0" height="1.0"/><rect class="ch-bar" x="252.1" y="222.2" width="8.0" height="11.8"/><rect class="ch-bar" x="260.9" y="163.3" width="8.0" height="70.7"/><rect class="ch-bar" x="269.6" y="71.1" width="8.0" height="162.9"/><rect class="ch-bar" x="278.4" y="67.4" width="8.0" height="166.6"/><rect class="ch-bar" x="287.2" y="160.4" width="8.0" height="73.6"/><rect class="ch-bar" x="295.9" y="221.4" width="8.0" height="12.6"/><rect class="ch-bar" x="304.7" y="233.2" width="8.0" height="0.8"/><line class="ch-axis" x1="50" y1="234" x2="506" y2="234"/><line class="ch-axis" x1="67.5" y1="234" x2="67.5" y2="239"/><text class="ch-tick" x="67.5" y="253" text-anchor="middle">−0.6</text><line class="ch-axis" x1="137.7" y1="234" x2="137.7" y2="239"/><text class="ch-tick" x="137.7" y="253" text-anchor="middle">−0.4</text><line class="ch-axis" x1="207.8" y1="234" x2="207.8" y2="239"/><text class="ch-tick" x="207.8" y="253" text-anchor="middle">−0.2</text><line class="ch-axis" x1="278.0" y1="234" x2="278.0" y2="239"/><text class="ch-tick" x="278.0" y="253" text-anchor="middle">0</text><line class="ch-axis" x1="348.2" y1="234" x2="348.2" y2="239"/><text class="ch-tick" x="348.2" y="253" text-anchor="middle">0.2</text><line class="ch-axis" x1="418.3" y1="234" x2="418.3" y2="239"/><text class="ch-tick" x="418.3" y="253" text-anchor="middle">0.4</text><line class="ch-axis" x1="488.5" y1="234" x2="488.5" y2="239"/><text class="ch-tick" x="488.5" y="253" text-anchor="middle">0.6</text><text class="ch-tick" x="278" y="278" text-anchor="middle">Difference in mean extremism score, men minus women, after shuffling</text><line class="ch-cut" x1="387.0" y1="26" x2="387.0" y2="234"/><text class="ch-note" x="392.0" y="22" text-anchor="start">0.31</text><line class="ch-cut" x1="169.0" y1="26" x2="169.0" y2="234"/><text class="ch-note" x="164.0" y="22" text-anchor="end">−0.31</text></svg>
</div>
<p>With all 3,080 respondents, the shuffled differences bunch tightly around 0. The largest of 5,000 lies 0.10 from 0. None comes near the real difference of 0.31. The test statistic is 14.6, and the p-value is far below 0.001.</p>
</div>
<div class="ch-key"><span class="k-bar">Shuffled differences</span><span class="k-mode">At least as large as the real one</span><span class="k-cut">Real difference, both directions</span></div>
<p class="figcap">Each histogram shows the results of 5,000 shuffles of the same respondents: 50 in the first panel, 200 in the second and 3,080 in the third. Each shuffle reassigns the gender labels at random and gives one difference in mean extremism score. The two subsets were drawn at random from the 2,079 men and 1,001 women with a fixed seed. Bars 0.025 wide, on the same scale in all three panels. Values computed from the data.</p>
</div>

### Making a decision

Compare the p-value with the significance level. If the p-value is below α, **reject** the null hypothesis: the result is **statistically significant**. If it is not, you **fail to reject** the null hypothesis. Failing to reject is not the same as accepting it. The sample has not shown that there is no difference. It has only failed to rule chance out.

With α = 0.05, the decision matches the "about 2 SEs" rule: a test statistic beyond 1.96 gives a p-value below 0.05. The cut-off is a convention, not a law of nature. A p-value of 0.049 and one of 0.051 carry almost the same evidence, so report the p-value itself and not only which side of 0.05 it falls on.

A decision made this way can be wrong in two ways. "Real" here means a difference in the population.

| Decision | No real difference | A real difference |
|---|---|---|
| Reject H₀ | **Type I error** (false positive) | Correct |
| Fail to reject H₀ | Correct | **Type II error** (false negative) |

The significance level is the Type I error rate you accept. When the null hypothesis is true, a test at α = 0.05 rejects it in about 5 of every 100 samples. A simulation shows this. Draw both groups at random from all 3,080 respondents, so that gender plays no part by construction, and test the difference. Of 5,000 pairs of samples of 25, 5.5 per cent came out significant. Of 5,000 pairs of samples of 100, 5.1 per cent did.

The chance of a Type II error depends on how big the real difference is and on the size of the sample. The chance of detecting a difference that is really there is called **power**. Treat the 3,080 respondents as the population again. There, men really do score 0.31 points higher. Of 5,000 random samples of 25 men and 25 women, 47.1 per cent gave a significant difference. Samples of this size miss a difference this large more often than they find it. Of 5,000 samples of 100 men and 100 women, 96.3 per cent found it. The subset of 100 each in the shuffling figure, with p = 0.18, made a Type II error: it is one of the 3.7 per cent of samples of that size that miss. Lesson 5.6 shows how to work out the sample size a study needs.

{% videos %}
{% video "Hypothesis Testing and The Null Hypothesis, Clearly Explained!!!", "0oc49DyA3hU", "StatQuest with Josh Starmer" %}
{% endvideos %}

### Three common misreadings

A p-value is a statement about the data on the assumption that the null hypothesis is true. Each of the common misreadings turns it into something else.

1. **It is not the probability that the null hypothesis is true.** p = 0.019 does not mean a 1.9 per cent chance that men and women score the same. The p-value is worked out by assuming they do, so it cannot also give the chance that they do.
2. **A p-value above 0.05 does not show that there is no difference.** The subset of 100 men and 100 women gave p = 0.18, yet the full data show a difference of 0.31 points. A non-significant result means the sample could not tell the difference apart from chance. That sample was unlucky, but samples of 25 each miss this difference more often than they find it.
3. **A small p-value does not mean a large or important difference.** The p-value depends on the size of the difference and on the size of the sample. With enough respondents, a trivial difference gives a tiny p-value. The next section shows how.

<div class="fig ix" data-ix="classify" data-options="Correct reading|Misreading">
<div class="ix-head"><span class="ix-title">Your turn: correct reading or misreading?</span><span class="ix-hint" data-score></span></div>
<div class="cl-list">
<div class="cl-item" data-answer="Misreading" data-why="This is misreading 1. The p-value assumes no difference. It cannot give the probability that there is none."><div class="cl-q">p = 0.019, so there is a 1.9 per cent chance that men and women score the same.</div></div>
<div class="cl-item" data-answer="Correct reading" data-why="This is what a p-value measures: how often chance alone would produce a difference this large if the null hypothesis were true."><div class="cl-q">If men and women scored the same on average, a difference of 0.42 or more would turn up in about 1.9 per cent of random samples of 25 each.</div></div>
<div class="cl-item" data-answer="Misreading" data-why="This is misreading 2. The sample of 100 each could not tell the difference apart from chance. The full data show a clear difference."><div class="cl-q">p = 0.18 in the samples of 100 each, so men and women score the same.</div></div>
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

The three samples from the shuffling figure show the two questions coming apart.

| Sample | Difference (points) | 95% interval | Cohen's d | Test statistic | p-value |
|---|---|---|---|---|---|
| 25 men, 25 women | 0.42 | 0.07 to 0.77 | 0.66 | 2.35 | 0.019 |
| 100 men, 100 women | 0.11 | −0.05 to 0.27 | 0.19 | 1.34 | 0.18 |
| **All 3,080** | **0.31** | **0.27 to 0.35** | **0.48** | **14.6** | **< 0.001** |

The p-value tracks the sample size as much as the difference. The small subsets give widely different estimates, and their intervals are wide. Only the full sample pins the difference down. Report the two answers together: the effect size with its confidence interval says how big the difference is, and the p-value says whether chance could explain it.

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
6. Compute the test statistic and the p-value: 0.31 ÷ 0.021 = 14.6, so p is far below 0.001. Shuffling the gender labels 5,000 times never produced a difference of this size. The p-value is below α, so reject the null hypothesis.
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
