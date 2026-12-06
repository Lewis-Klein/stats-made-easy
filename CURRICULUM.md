# Curriculum

The lesson plan for Stats Made Easy. Each lesson below is one file in `src/modules/<module>/`. Write lessons in order, because later lessons build on earlier ones.

Modules 1 to 4 follow the sequence of a ten-chapter introductory course: Foundations (chapters 1–6), Categorical data (7), Correlation and regression (8–9) and Yes/no and count outcomes (10). Modules 5 to 7 go further.

Every lesson uses the extremism dataset (see `CLAUDE.md`, "The dataset"). Variable names refer to the clean teaching file unless a lesson says otherwise.

## Principles that run through every lesson

- **The decision map.** Each lesson adds to one question: what kind of variable do I have, and what does that allow? Level of measurement and the shape of the distribution are the inputs. Each method is introduced as the answer for a particular combination of them. The map is complete at lesson 4.1.
- **Ranks are one idea.** Rank-based methods are one move: keep the order of the values and drop the distances between them. They trade power for fewer assumptions. They are not a fallback for when things go wrong.
- **Significance is not size.** From lesson 1.6 onward, every test is reported with an effect size. Lessons keep the two questions apart: is there a difference, and how big is it?
- **Counts.** Where counts behave differently from continuous data, the lesson includes a short "When the variable is a count" box.
- **Self-selected sample.** The dataset comes from a self-selected online sample. Any lesson that runs a test on it says what a p-value can and cannot tell us about such a sample.

## Module 1: Foundations

### 1.1 What is data? Datasets, variables and cleaning
- Cases, variables and the data matrix. Missing data.
- Uses the **raw survey export**, not the clean file. Readers clean it: remove the extra header rows, exclude non-consenting and ineligible respondents, treat `-99` as missing, recode checkbox items, deal with skip logic and free-text answers, and log every decision.
- Introduces how the data were collected (an online survey promoted on social media) and flags the self-selected sample. Lesson 1.6 returns to it.
- Ends by pointing to the clean teaching file used from 1.2 onward.

### 1.2 Levels of measurement
- Nominal, ordinal, interval and ratio.
- Introduces the decision map: level of measurement is one input, distribution shape (1.3 and 1.5) is the other.
- Data: classify the dataset's variables. Contrast `income_band` (ordinal) with `debt_k` (ratio).
- Counts box: counts are ratio-level but discrete, so the level alone does not decide the method.

### 1.3 Describing and visualising data
- Frequency tables. Mean, median and mode. Range, IQR, variance and SD.
- What each measure is allowed for (level of measurement) and what is sensible (shape).
- Each summary with its graph: histogram with mean and SD, boxplot with median and IQR, bar chart with mode and frequencies.
- Shape in words: symmetric and skewed, and what skew does to the mean.
- Worked example (in the maths box): mean, variance and SD on a small set of values.
- Data: `age` against `debt_k` (skewed, spike at zero); bar chart of `party_support`.
- Counts box: skewed counts make the mean misleading.

### 1.4 Transforming data
- Recoding, collapsing categories, computing new variables.
- Building a scale from several items, including reverse-coding and a first look at reliability.
- Counts to rates. log(x + 1), with a warning about interpretation.
- Ranking as a transformation (used again in 3.1 and 5.5).
- Data: collapse `ethnicity` and `region`; sum the `pol_*` items into a count; build the political leaning and sense-of-self scales; build the **extremism score** from the violence items and its yes/no version. Later lessons use these.

### 1.5 Z-scores, the normal distribution and standard error
- z as distance from the mean in SDs. The normal distribution. The standard error as the spread of a statistic across repeated samples.
- Decision map input: is the variable roughly normal?
- Worked example: z-scores.
- Data: standardise the extremism score.
- Counts box: small counts are not normal.

### 1.6 Sampling logic and hypothesis testing
- Random sampling, and what a test can say when the sample is self-selected.
- Confidence intervals as estimate ± about 2 SE.
- A test statistic as difference ÷ SE. What a p-value is, and its three common misreadings.
- Significance is not size: the idea of an effect size, using the difference in points. Named effect sizes start in 2.3.
- No named test yet.
- Data: extremism score by `gender`.

## Module 2: Categorical data

### 2.1 Crosstabs and percentages
- Reading a crosstab: row, column and total percentages, and which question each answers.
- Percentaging within the explanatory variable. Percentage points against per cent.
- A third variable as layers: does the association hold, shrink or differ between groups? Sets up "holding constant" in 3.4.
- Data: `party_support` (collapsed) × extremism yes/no.

### 2.2 Chi-square and residuals
- Chi-square as observed against expected, following the logic of 1.6. Expected counts and Σ(O − E)² ÷ E, with what each part does.
- Standardised residuals, read like z-scores, to see where an association lies.
- Goodness-of-fit: one variable against a benchmark.
- Expected counts below 5 as a small-count problem. Fisher's exact test and McNemar named only.
- Chi-square works on frequencies of categories, which is not the same as a count variable.
- Data: as 2.1.

### 2.3 How strong is the association?
- Significance is not size: phi and Cramér's V as the first named effect sizes.
- The odds ratio from a 2×2 table (sets up 4.1).
- Kendall's tau-b for ordinal × ordinal: uses the order chi-square ignores.
- Decision map rows: chi-square and V for nominal × nominal; tau-b for ordinal × ordinal; goodness-of-fit for one variable against a benchmark.
- Data: as 2.1; tau-b with `income_band`.

## Module 3: Correlation and regression

### 3.1 Correlation
- Pearson's r. Spearman's rho as Pearson's r on ranks (ranking from 1.4). Kendall's tau named.
- r is both the test result and the effect size.
- Correlation is not causation: confounding, reverse causation, chance. Motivates 3.4.
- Decision map rows: Pearson for interval-ratio, Spearman for ordinal or skewed.
- Data: political leaning against extremism score; Spearman with `income_band`.

### 3.2 The regression line
- Intercept (and when it is meaningless), slope, prediction, residuals, least squares, R² (= r² with one predictor).
- Adjusted R² pointed out and deferred to 3.4.
- Data: extremism score on political leaning.

### 3.3 Categorical predictors
- Dummy coding and reference categories.
- A group comparison as regression: with one dummy, the slope is the difference in means and its t is the t-test.
- The named tests as regression: independent t-test, one-way ANOVA; rank-based versions behave like regression on ranks. Cohen's d. Module 5 takes these further.
- Data: extremism score on `party_support` dummies; check the t-test against the dummy regression.

### 3.4 A second predictor
- Holding a predictor constant. A raw group difference that shrinks once a confounder is added.
- Adjusted R².
- Counts box: a straight line fits counts badly (sets up 4.2).
- Data: extremism score on `party_support` dummies and political leaning.

## Module 4: Yes/no and count outcomes

### 4.1 Logistic regression
- Why a straight line fails for yes/no outcomes. Odds and odds ratios, starting from the 2×2 odds ratio in 2.3. Adjusted odds ratios.
- The model family: continuous outcome, linear regression; yes/no, logistic; count, Poisson or negative binomial (4.2); ordered or unordered categories (4.3).
- The decision map completed.
- Data: extremism yes/no as the outcome. Never use the violence items as predictors.

### 4.2 Count outcomes
- Poisson and negative binomial regression. Overdispersion.
- Data: the `pol_*` count built in 1.4.

### 4.3 Ordered and unordered categorical outcomes
- Ordinal logistic regression and multinomial logistic regression.
- [DECIDE] Depth: a short overview or a full lesson with worked output. Confirm before writing.

## Module 5: Comparing groups in depth

### 5.1 Two groups: the t-test
- Student's and Welch's t-tests, Mann–Whitney U, Cohen's d.
- The file contains an earlier draft written for another dataset. Rewrite it for the extremism data and link it to 3.3.

### 5.2 Paired samples
- Paired t-test and Wilcoxon signed-rank.
- [DECIDE] The dataset has no before-and-after measures. Possible pairing: two items answered by the same person on the same scale. Confirm before writing.

### 5.3 Three or more groups: one-way ANOVA
- F-test, post hoc comparisons, Welch's ANOVA, Kruskal–Wallis. Link to 3.3.

### 5.4 Two factors: factorial ANOVA
- Main effects and interactions. Data: extremism score by `gender` and `party_support`.

### 5.5 Ranks instead of values
- The rank-based tests together as one idea, with when to choose them.

### 5.6 Effect sizes and power
- Cohen's d, eta squared, r, Cramér's V, odds ratios side by side. Power and sample size.

## Module 6: Regression in depth

### 6.1 Assumptions and diagnostics
- Linearity, residual plots, influential cases, multicollinearity.

### 6.2 Interactions
- When the effect of one predictor depends on another. Data: political leaning × `gender` on the extremism score.

### 6.3 Comparing models
- Nested models, change in R², F-test, information criteria.

### 6.4 Reporting a regression
- What a reader needs to check a model: table, text and the self-selected sample caveat.

## Module 7: Measurement and data reduction

### 7.1 Reliability and Cronbach's alpha
- Alpha, item–rest correlations, reverse-coded items, dropping items. Data: political leaning (`pv_*`) and sense of self (`pers_*`).

### 7.2 Principal component analysis
- Components, eigenvalues, how many to keep.

### 7.3 Exploratory factor analysis
- Factors, extraction, rotation, loadings. Data: the violence items, where the original researchers found one factor.

## Planned content

Not yet a numbered module. Shown on the site as a "Planned content" card (`src/_data/planned.json`). Candidates: multilevel models and longitudinal data.
