---
title: "Two groups: the t-test"
short: "Two groups: the t-test"
order: 1
status: draft
summary: "Is the difference between two group averages bigger than chance would produce?"
dataset: extremism
keywords: [t-test, welch, mann-whitney, cohen's d, independent samples]
practice: "[run this test on the course dataset and interpret d]"
quiz:
  - q: "An independent t-test compares two groups on their…"
    answer: 0
    options:
      - text: "means"
        why: "The t statistic is built from the difference between the two group means."
      - text: "medians"
        why: "Not quite: medians and ranks are closer to what Mann–Whitney U works with."
      - text: "proportions in each category"
        why: "Proportions call for a chi-square or proportion test, not a t-test."
      - text: "correlation"
        why: "Correlation measures the relationship between two scale variables, not a group difference."
  - q: "Your t-test gives p = .03. Which reading is correct?"
    answer: 1
    options:
      - text: "There is a 3% chance the null hypothesis is true"
        why: "p is calculated by assuming the null is true, so it cannot be the probability that it is true."
      - text: "If there were no real difference, a gap this large or larger would turn up about 3% of the time"
        why: "That is exactly what a p-value describes."
      - text: "The difference between the groups is large"
        why: "p says nothing about size. Check Cohen’s d for that."
      - text: "A replication would succeed 97% of the time"
        why: "p is not a replication probability."
  - q: "Your outcome is heavily skewed and each group has about 15 people. Best choice?"
    answer: 2
    options:
      - text: "Run Student’s t-test anyway"
        why: "With small, skewed samples the normality assumption is doing work it has not earned."
      - text: "Chi-square test of association"
        why: "Chi-square needs a categorical outcome; yours is a scale."
      - text: "Mann–Whitney U"
        why: "Rank-based, so it does not need normally distributed scores."
      - text: "Pearson correlation"
        why: "That would test a relationship between two scale variables, not a group difference."
---

{% tab "concept" %}
You have one outcome measured on a scale and two groups. A t-test asks whether the gap between the two group means is large relative to how much the scores vary within each group. Big gap, little spread: probably a real difference. Small gap, lots of spread: could easily be noise.

{% videos %}
{% video "The t-test in five minutes", "", "[YouTube video]" %}
{% video "Signal, noise and overlapping distributions", "", "[YouTube video — Manim animation]" %}
{% endvideos %}

{% keyidea %}
The t statistic is signal over noise: the difference between means, divided by the uncertainty around that difference.
{% endkeyidea %}

## When to use it

- Outcome is continuous (interval or ratio)
- Exactly two independent groups
- Roughly normal outcome within each group — if not, use Mann–Whitney U

## Reading the result

Report t, degrees of freedom, p and an effect size (Cohen's d). A small p tells you the difference is unlikely to be zero; d tells you whether it is big enough to matter.

{% maths "Skip this if you just want to run and read the test." %}
Welch's t is the difference in means divided by its standard error:

{% formula %}
*t* = ( *x̄*<sub>1</sub> − *x̄*<sub>2</sub> ) ÷ √( *s*<sub>1</sub><sup>2</sup>/*n*<sub>1</sub> + *s*<sub>2</sub><sup>2</sup>/*n*<sub>2</sub> )
{% endformula %}

- *x̄* — each group's mean (the signal is their difference)
- *s*<sup>2</sup> — each group's variance (how noisy the scores are)
- *n* — group size: more people, smaller standard error, larger t

{% example %}
**Worked example (toy numbers).** Means 12 and 10; SDs 4 and 3; 50 people per group.

Standard error = √(16/50 + 9/50) = √0.5 ≈ 0.71, so *t* ≈ 2 ÷ 0.71 ≈ 2.83.

Cohen's *d* = 2 ÷ √((16 + 9)/2) ≈ 0.57 — a medium-sized difference.
{% endexample %}
{% endmaths %}
{% endtab %}

{% tab "jamovi" %}
{% steps %}
1. Open the dataset, then **Analyses → T-Tests → Independent Samples T-Test**.
2. Move your outcome into **Dependent Variables** and your two-level variable into **Grouping Variable**.
3. Tick **Welch's**, **Mann-Whitney U** and **Effect size**; under Assumption Checks tick normality and equality of variances.
{% endsteps %}

{% placeholder "[Annotated Jamovi screenshot or screen-recording video]" %}
{% endtab %}

{% tab "python" %}
Same data, same test. The numbers should match the Jamovi output exactly.

{% codefile "t_test.py" %}
```python
import pandas as pd
from scipy import stats

df = pd.read_csv("[YOUR_DATASET].csv")
a = df.loc[df["group"] == "A", "outcome"]
b = df.loc[df["group"] == "B", "outcome"]

# Welch's t-test: no equal-variance assumption
t, p = stats.ttest_ind(a, b, equal_var=False)
print(f"t = {t:.2f}, p = {p:.3f}")

# Non-parametric alternative
u, p_u = stats.mannwhitneyu(a, b)
```
{% endcodefile %}

{% buttons %}
[Open in Colab](#) [Download notebook](#)
{% endbuttons %}
{% endtab %}
