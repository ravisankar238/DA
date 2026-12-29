import type { Section } from '../types/curriculum';

const r = String.raw;

export const probStatsSection: Section = {
  id: 'prob-stats',
  number: 1,
  title: 'Probability and Statistics',
  shortTitle: 'Prob & Stats',
  description:
    'Counting, probability axioms, Bayes theorem, discrete & continuous distributions, expectation, covariance, CLT, and hypothesis testing.',
  examWeight: '15–20% (High)',
  color: '#2563eb',
  colorSoft: 'rgba(37, 99, 235, 0.1)',
  iconName: 'Sigma',
  lessons: [
    {
      id: 'ps-counting',
      sectionId: 'prob-stats',
      number: '1.1',
      title: 'Counting, Permutations & Combinations',
      summary:
        'Fundamental counting principles, permutations with/without repetition, circular arrangements, combinations, stars-and-bars, and inclusion-exclusion.',
      estimatedMinutes: 20,
      weightage: 'Core',
      syllabusTags: ['Counting', 'Permutations', 'Combinations'],
      objectives: [
        'Apply the product rule and sum rule cleanly without double-counting.',
        'Distinguish between ordered arrangements (permutations) and unordered selections (combinations).',
        'Solve distribution problems using stars-and-bars and derangements.',
      ],
      blocks: [
        { type: 'heading', content: 'Fundamental Principles of Counting' },
        {
          type: 'paragraph',
          content:
            'Every probability problem over a finite sample space begins with counting favorable outcomes and total outcomes. Two rules govern everything:',
        },
        {
          type: 'list',
          items: [
            '**Rule of Product (AND):** If task A can happen in $m$ ways and for *each* outcome task B can happen in $n$ ways, then doing A followed by B has $m \\times n$ ways.',
            '**Rule of Sum (OR, mutually exclusive):** If task A has $m$ ways and task B has $n$ ways with no overlap, choosing either A or B has $m + n$ ways.',
            '**Inclusion–Exclusion Principle:** When events overlap, $|A \\cup B| = |A| + |B| - |A \\cap B|$. For three sets: $|A \\cup B \\cup C| = \\sum|A| - \\sum|A \\cap B| + |A \\cap B \\cap C|$.',
          ],
        },
        { type: 'heading', content: 'Permutations & Combinations' },
        {
          type: 'math',
          title: 'Core Combinatorial Formulas',
          content: r`P(n, r) = \frac{n!}{(n-r)!}, \qquad C(n, r) = \binom{n}{r} = \frac{n!}{r!(n-r)!}`,
        },
        {
          type: 'table',
          headers: ['Scenario', 'Order Matters?', 'Repetition?', 'Formula'],
          rows: [
            ['Arrange $r$ distinct from $n$', 'Yes', 'No', '$\\frac{n!}{(n-r)!}$'],
            ['$r$-length strings from $n$ symbols', 'Yes', 'Yes', '$n^r$'],
            ['Choose $r$ distinct from $n$', 'No', 'No', '$\\binom{n}{r}$'],
            ['Distribute $r$ identical balls into $n$ distinct bins', 'No', 'Yes', '$\\binom{n+r-1}{r}$'],
            ['Circular arrangement of $n$ distinct items', 'Cyclic', 'No', '$(n-1)!$'],
            ['Permutations of multiset $(n_1, n_2, \\dots, n_k)$', 'Yes', 'Multiset', '$\\frac{n!}{n_1!n_2!\\cdots n_k!}$'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'GATE Shortcut — Stars and Bars',
          content: r`Number of **non-negative** integer solutions ($x_i \ge 0$) to $x_1 + x_2 + \cdots + x_k = n$ is $\binom{n + k - 1}{k - 1}$. Number of **positive** integer solutions ($x_i \ge 1$) is $\binom{n - 1}{k - 1}$.`,
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Common Trap — Necklace vs Round Table',
          content:
            'For a round table (clockwise ≠ anticlockwise), distinct arrangements are $(n-1)!$. For a necklace/beaded bracelet (can be flipped over), divide by 2: $\\frac{(n-1)!}{2}$ for $n \\ge 3$.',
        },
        {
          type: 'heading',
          content: 'Derangements & Pigeonhole Principle',
        },
        {
          type: 'math',
          title: 'Derangements (no element in its original position)',
          content: r`D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!} \approx \frac{n!}{e} \quad (D_1=0, D_2=1, D_3=2, D_4=9, D_5=44)`,
        },
        {
          type: 'example',
          title: 'Worked Example — Constrained Selection',
          problem:
            'A committee of 4 must be formed from 6 men and 5 women such that at least 1 woman is included. How many distinct committees are possible?',
          solution:
            'Total ways to pick 4 from 11: $\\binom{11}{4} = 330$.\nSubtract committees with **0 women** (all 4 men): $\\binom{6}{4} = 15$.\nValid committees = $330 - 15 = 315$.',
          answer: '315',
        },
        {
          type: 'key-points',
          items: [
            'Always check **at least one** using complement counting: Total − None.',
            'Binomial identities: $\\sum_{k=0}^n \\binom{n}{k} = 2^n$, $\\binom{n}{k} = \\binom{n}{n-k}$, Pascal’s rule $\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$.',
            'Probability of a random permutation being a derangement converges rapidly to $1/e \\approx 0.3679$.',
          ],
        },
      ],
      questions: [
        {
          id: 'ps-c-q1',
          sectionId: 'prob-stats',
          lessonId: 'ps-counting',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'How many positive integer solutions $(x_1, x_2, x_3)$ satisfy $x_1 + x_2 + x_3 = 10$?',
          correctAnswer: 36,
          explanation:
            'For positive integer solutions ($x_i \\ge 1$), use stars-and-bars: $\\binom{n-1}{k-1} = \\binom{10-1}{3-1} = \\binom{9}{2} = \\frac{9 \\times 8}{2} = 36$.',
        },
        {
          id: 'ps-c-q2',
          sectionId: 'prob-stats',
          lessonId: 'ps-counting',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Medium',
          prompt:
            'Four letters are placed randomly into four addressed envelopes. What is the probability that NO letter goes into its correct envelope?',
          options: ['$1/4$', '$3/8$', '$1/2$', '$5/12$'],
          correctAnswer: 1,
          explanation:
            'Number of derangements of 4 items is $D_4 = 4!(1 - 1 + 1/2 - 1/6 + 1/24) = 9$. Total permutations = $4! = 24$. Probability = $9/24 = 3/8$.',
        },
      ],
    },
    {
      id: 'ps-axioms',
      sectionId: 'prob-stats',
      number: '1.2',
      title: 'Probability Axioms, Independence & Conditional Probability',
      summary:
        'Kolmogorov axioms, sample space, mutually exclusive vs independent events, conditional probability, and multiplication rule.',
      estimatedMinutes: 22,
      weightage: 'High',
      syllabusTags: ['Probability axioms', 'Sample space', 'Independence', 'Conditional probability'],
      objectives: [
        'Verify and apply Kolmogorov’s three axioms to derive union and complement rules.',
        'Clearly distinguish mutually exclusive events from independent events.',
        'Compute conditional probabilities and chain rule products.',
      ],
      blocks: [
        { type: 'heading', content: 'Sample Space & Kolmogorov Axioms' },
        {
          type: 'paragraph',
          content:
            'The **sample space** $\\Omega$ is the set of all possible outcomes of an experiment. An **event** $A \\subseteq \\Omega$ is a measurable subset of outcomes. Kolmogorov’s three axioms define every valid probability measure $P$:',
        },
        {
          type: 'math',
          title: 'Kolmogorov Axioms',
          content: r`1.\; P(A) \ge 0 \qquad 2.\; P(\Omega) = 1 \qquad 3.\; A_i \cap A_j = \emptyset \implies P\!\left(\bigcup_i A_i\right) = \sum_i P(A_i)`,
        },
        {
          type: 'list',
          items: [
            '**Complement:** $P(A^c) = 1 - P(A)$.',
            '**Addition Rule:** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
            '**Monotonicity:** If $A \\subseteq B$, then $P(A) \\le P(B)$.',
            '**Union Bound (Boole’s Inequality):** $P(\\bigcup_i A_i) \\le \\sum_i P(A_i)$ — extremely useful in GATE proofs and ML bounds.',
          ],
        },
        { type: 'heading', content: 'Conditional Probability & Independence' },
        {
          type: 'math',
          title: 'Conditional Probability & Chain Rule',
          content: r`P(A \mid B) = \frac{P(A \cap B)}{P(B)} \quad (P(B)>0), \qquad P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B)`,
        },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Statistical Independence',
          content:
            'Two events $A$ and $B$ are **independent** iff $P(A \\cap B) = P(A)P(B)$. Equivalently (when $P(B)>0$), $P(A\\mid B) = P(A)$. Note: **Pairwise independence** does NOT imply **mutual independence** for 3+ events — for mutual independence you must also check $P(A\\cap B\\cap C) = P(A)P(B)P(C)$.',
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Classic GATE Trap — Mutually Exclusive vs Independent',
          content:
            'If $P(A) > 0$ and $P(B) > 0$, then **mutually exclusive** ($P(A\\cap B) = 0$) and **independent** ($P(A\\cap B) = P(A)P(B) > 0$) are *impossible to satisfy simultaneously*! Mutually exclusive events are strongly dependent: knowing $A$ occurred guarantees $B$ did NOT.',
        },
        {
          type: 'example',
          title: 'Worked Example — Pairwise vs Mutual Independence',
          problem:
            'Two fair coins are tossed. Let $A$ = first coin Heads, $B$ = second coin Heads, $C$ = both coins show the same face. Are $A, B, C$ mutually independent?',
          solution:
            'Sample space $\\{HH, HT, TH, TT\\}$. $P(A)=P(B)=P(C)=1/2$.\n$P(A\\cap B)=P(\\{HH\\})=1/4=P(A)P(B)$.\n$P(A\\cap C)=P(\\{HH\\})=1/4=P(A)P(C)$.\n$P(B\\cap C)=P(\\{HH\\})=1/4=P(B)P(C)$.\nSo they are **pairwise independent**. However, $P(A\\cap B\\cap C)=P(\\{HH\\})=1/4 \\neq (1/2)^3 = 1/8$. Therefore they are **NOT mutually independent**.',
          answer: 'Pairwise independent, NOT mutually independent.',
        },
      ],
      questions: [
        {
          id: 'ps-ax-q1',
          sectionId: 'prob-stats',
          lessonId: 'ps-axioms',
          type: 'MSQ',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'Let $A$ and $B$ be two independent events with $P(A) = 0.4$ and $P(B) = 0.5$. Which of the following statements are TRUE?',
          options: [
            '$P(A \\cap B) = 0.2$',
            '$P(A \\cup B) = 0.7$',
            '$A^c$ and $B^c$ are independent',
            '$A$ and $B$ are mutually exclusive',
          ],
          correctAnswer: [0, 1, 2],
          explanation:
            '$P(A\\cap B)=0.4\\times 0.5=0.2$ (True). $P(A\\cup B)=0.4+0.5-0.2=0.7$ (True). Independence implies complements are also independent (True). Since $P(A\\cap B)=0.2\\neq 0$, they are not mutually exclusive (False).',
        },
      ],
    },
    {
      id: 'ps-bayes',
      sectionId: 'prob-stats',
      number: '1.3',
      title: 'Bayes’ Theorem, Marginal, Joint & Conditional Probability',
      summary:
        'Law of total probability, Bayes’ theorem, prior/likelihood/posterior intuition, joint distributions, and marginalization.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Bayes Theorem', 'Joint probability', 'Marginal probability', 'Total probability'],
      objectives: [
        'Use the law of total probability to compute evidence denominators.',
        'Apply Bayes’ theorem fluently to diagnostic tests, urns, and spam filtering.',
        'Extract marginal probabilities from joint probability tables by summing/integrating.',
      ],
      blocks: [
        { type: 'heading', content: 'Joint, Marginal & Conditional Probability' },
        {
          type: 'paragraph',
          content:
            'Given a joint distribution $P(X=x, Y=y)$, **marginalization** eliminates one variable by summing over all its possible values:',
        },
        {
          type: 'math',
          title: 'Marginalization & Law of Total Probability',
          content: r`P(X = x) = \sum_{y} P(X=x, Y=y), \qquad P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i)`,
        },
        { type: 'heading', content: 'Bayes’ Theorem' },
        {
          type: 'paragraph',
          content:
            'If $\\{B_1, B_2, \\dots, B_k\\}$ forms a partition of the sample space $\\Omega$, Bayes’ theorem flips the conditioning direction:',
        },
        {
          type: 'math',
          title: 'Bayes’ Theorem',
          content: r`P(B_j \mid A) = \frac{P(A \mid B_j)\,P(B_j)}{\sum_{i=1}^{k} P(A \mid B_i)\,P(B_i)} \qquad \left(\text{Posterior} = \frac{\text{Likelihood} \times \text{Prior}}{\text{Evidence}}\right)`,
        },
        {
          type: 'lab',
          labId: 'prob-dist',
          title: 'Interactive Lab — Switch to "Bayes\' Theorem Visualizer" tab!',
        },
        {
          type: 'example',
          title: 'Worked Example — Medical Test (Base-Rate Fallacy)',
          problem:
            'A rare disease affects $1\\%$ of a population. A test has sensitivity $P(+\\mid D) = 0.95$ and specificity $P(-\\mid \\neg D) = 0.90$. If a random person tests positive, what is $P(D\\mid +)$?',
          solution:
            'False positive rate $P(+\\mid \\neg D) = 1 - 0.90 = 0.10$.\nTotal probability of positive test:\n$P(+) = (0.95)(0.01) + (0.10)(0.99) = 0.0095 + 0.099 = 0.1085$.\nBy Bayes’ theorem:\n$P(D\\mid +) = \\frac{0.0095}{0.1085} \\approx 0.0876$ (only **8.76%**!).',
          answer: '0.0876 (8.76%)',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Exam Speed Tip — Use a Frequency Table of 10,000',
          content:
            'When percentages feel confusing under exam pressure, imagine 10,000 samples. Split into diseased/healthy, fill TP/FN/FP/TN counts, and read $P(D\\mid +) = \\frac{TP}{TP + FP}$.',
        },
      ],
      questions: [
        {
          id: 'ps-by-q1',
          sectionId: 'prob-stats',
          lessonId: 'ps-bayes',
          type: 'NAT',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'Box 1 has 2 red and 3 blue balls. Box 2 has 4 red and 1 blue ball. A box is chosen uniformly at random and a ball drawn is red. What is the probability it came from Box 2? (Answer rounded to 2 decimal places.)',
          correctAnswer: 0.67,
          natTolerance: 0.02,
          explanation:
            '$P(R\\mid B_1) = 2/5$, $P(R\\mid B_2) = 4/5$. Since priors are $1/2$ each, $P(B_2\\mid R) = \\frac{4/5}{2/5 + 4/5} = \\frac{4}{6} = 0.667$.',
        },
      ],
    },
    {
      id: 'ps-discrete',
      sectionId: 'prob-stats',
      number: '1.4',
      title: 'Discrete Random Variables & Standard PMFs',
      summary:
        'PMF, CDF, Discrete Uniform, Bernoulli, Binomial, Geometric, and Poisson distributions — formulas, mean, variance, and properties.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Discrete RV', 'PMF', 'Bernoulli', 'Binomial', 'Poisson', 'Uniform'],
      objectives: [
        'Validate a valid PMF ($p(x) \\ge 0$ and $\\sum p(x) = 1$).',
        'Identify which discrete distribution models a given word problem.',
        'Recall mean, variance, and additivity properties of Binomial and Poisson.',
      ],
      blocks: [
        {
          type: 'paragraph',
          content:
            'A **discrete random variable** $X$ maps outcomes in $\\Omega$ to a countable set of real numbers. Its **probability mass function (PMF)** is $p(x) = P(X=x)$, satisfying $p(x) \\ge 0$ and $\\sum_x p(x) = 1$. The **CDF** is $F(x) = P(X \\le x) = \\sum_{t \\le x} p(t)$, which is non-decreasing and right-continuous.',
        },
        {
          type: 'table',
          headers: ['Distribution', 'PMF $P(X=k)$', 'Support', 'Mean $E[X]$', 'Variance $\\text{Var}(X)$'],
          rows: [
            ['Uniform $\\{1,\\dots,n\\}$', '$\\frac{1}{n}$', '$1,\\dots,n$', '$\\frac{n+1}{2}$', '$\\frac{n^2-1}{12}$'],
            ['Bernoulli$(p)$', '$p^k(1-p)^{1-k}$', '$\\{0,1\\}$', '$p$', '$p(1-p)$'],
            ['Binomial$(n,p)$', '$\\binom{n}{k}p^k(1-p)^{n-k}$', '$0,\\dots,n$', '$np$', '$np(1-p)$'],
            ['Poisson$(\\lambda)$', '$\\frac{e^{-\\lambda}\\lambda^k}{k!}$', '$0,1,2,\\dots$', '$\\lambda$', '$\\lambda$'],
            ['Geometric$(p)$ (trials)', '$(1-p)^{k-1}p$', '$1,2,3,\\dots$', '$\\frac{1}{p}$', '$\\frac{1-p}{p^2}$'],
          ],
        },
        {
          type: 'callout',
          variant: 'theorem',
          title: 'Key Additivity & Limit Properties',
          content:
            '1. If $X_1 \\sim \\text{Bin}(n_1,p)$ and $X_2 \\sim \\text{Bin}(n_2,p)$ are independent, then $X_1+X_2 \\sim \\text{Bin}(n_1+n_2, p)$.\n2. If $X_1 \\sim \\text{Pois}(\\lambda_1)$ and $X_2 \\sim \\text{Pois}(\\lambda_2)$ are independent, then $X_1+X_2 \\sim \\text{Pois}(\\lambda_1+\\lambda_2)$.\n3. **Poisson approximation:** As $n\\to\\infty, p\\to 0$ with $np = \\lambda$ fixed, $\\text{Bin}(n,p) \\to \\text{Pois}(\\lambda)$.\n4. **Memorylessness (Geometric):** $P(X > m + n \\mid X > m) = P(X > n)$.',
        },
        {
          type: 'example',
          title: 'Worked Example — Poisson Rate Scaling',
          problem:
            'Queries arrive at a database server as a Poisson process with rate $3$ per minute. What is the probability of receiving **at least 1** query in a 20-second window?',
          solution:
            '20 seconds = $1/3$ minute, so $\\lambda_{\\text{window}} = 3 \\times (1/3) = 1$.\n$P(X \\ge 1) = 1 - P(X = 0) = 1 - \\frac{e^{-1} 1^0}{0!} = 1 - e^{-1} \\approx 0.6321$.',
          answer: '1 − 1/e ≈ 0.6321',
        },
      ],
      questions: [
        {
          id: 'ps-d-q1',
          sectionId: 'prob-stats',
          lessonId: 'ps-discrete',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'For a Binomial random variable $X \\sim \\text{Bin}(n, p)$, its mean is $6$ and variance is $2.4$. Find the value of $n$.',
          correctAnswer: 10,
          explanation:
            '$E[X] = np = 6$ and $\\text{Var}(X) = np(1-p) = 2.4$. Dividing gives $1-p = 2.4/6 = 0.4 \\implies p = 0.6$. Hence $n = 6/0.6 = 10$.',
        },
      ],
    },
    {
      id: 'ps-continuous',
      sectionId: 'prob-stats',
      number: '1.5',
      title: 'Continuous Random Variables, PDF, CDF & Standard Distributions',
      summary:
        'PDF vs CDF, conditional PDF, Uniform, Exponential, Normal, Standard Normal, Student-t, and Chi-Squared distributions.',
      estimatedMinutes: 30,
      weightage: 'High',
      syllabusTags: ['Continuous RV', 'PDF', 'CDF', 'Conditional PDF', 'Exponential', 'Normal', 't-distribution', 'Chi-squared'],
      objectives: [
        'Convert between PDF and CDF via integration and differentiation.',
        'Compute conditional PDFs $f_{X|Y}(x|y)$ from joint PDFs.',
        'Use properties of Normal, Exponential, Student-$t$, and $\\chi^2$ distributions.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'PDF, CDF & Conditional PDF',
          content: r`\int_{-\infty}^{\infty} f(x)\,dx = 1, \quad F(x) = \int_{-\infty}^{x} f(t)\,dt, \quad f(x) = F'(x), \quad f_{X\mid Y}(x\mid y) = \frac{f_{X,Y}(x,y)}{f_Y(y)}`,
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Important Fact About Continuous RVs',
          content:
            'For any continuous RV, $P(X = c) = 0$! Therefore $P(a \\le X \\le b) = P(a < X < b) = F(b) - F(a)$. Also, $f(x)$ is a *density*, NOT a probability — it **can exceed 1** (e.g., $U(0, 0.5)$ has $f(x) = 2$).',
        },
        {
          type: 'table',
          headers: ['Distribution', 'PDF $f(x)$', 'Mean', 'Variance', 'Key GATE Property'],
          rows: [
            ['Uniform $U(a,b)$', '$\\frac{1}{b-a}$ on $[a,b]$', '$\\frac{a+b}{2}$', '$\\frac{(b-a)^2}{12}$', 'Constant density'],
            ['Exponential$(\\lambda)$', '$\\lambda e^{-\\lambda x},\\, x\\ge 0$', '$\\frac{1}{\\lambda}$', '$\\frac{1}{\\lambda^2}$', 'Memoryless: $P(X>s+t\\mid X>s)=P(X>t)$'],
            ['Normal $N(\\mu,\\sigma^2)$', '$\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$', '$\\mu$', '$\\sigma^2$', '68–95–99.7 rule; closed under linear combos'],
            ['Student-$t(\\nu)$', 'Symmetric bell, heavier tails', '$0\\;(\\nu>1)$', '$\\frac{\\nu}{\\nu-2}\\;(\\nu>2)$', 'Approaches $N(0,1)$ as $\\nu\\to\\infty$'],
            ['Chi-Squared $\\chi^2(k)$', 'Sum of $k$ indep. $Z_i^2$', '$k$', '$2k$', 'Right-skewed, $x\\ge 0$; additive'],
          ],
        },
        {
          type: 'lab',
          labId: 'prob-dist',
          title: 'Interactive Lab — Explore PDF, Area (CDF), Mean & Variance',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Empirical Rule for Standard Normal $Z \\sim N(0,1)$',
          content:
            '$P(|Z| \\le 1) \\approx 68.27\\%$, $P(|Z| \\le 2) \\approx 95.45\\%$, $P(|Z| \\le 3) \\approx 99.73\\%$. Also $Z = \\frac{X-\\mu}{\\sigma}$ standardizes any Normal variable.',
        },
      ],
      questions: [
        {
          id: 'ps-cnt-q1',
          sectionId: 'prob-stats',
          lessonId: 'ps-continuous',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'If $Z_1, Z_2, Z_3, Z_4$ are independent standard normal $N(0,1)$ variables, what is the variance of $W = Z_1^2 + Z_2^2 + Z_3^2 + Z_4^2$?',
          correctAnswer: 8,
          explanation:
            '$W \\sim \\chi^2(4)$ (chi-squared with $k=4$ degrees of freedom). For $\\chi^2(k)$, mean $= k = 4$ and variance $= 2k = 8$.',
        },
      ],
    },
    {
      id: 'ps-stats',
      sectionId: 'prob-stats',
      number: '1.6',
      title: 'Expectation, Variance, Covariance, Correlation & Summary Stats',
      summary:
        'Linearity of expectation, LOTUS, conditional expectation/variance (Laws of Total Expectation & Variance), mean/median/mode, covariance, and Pearson correlation.',
      estimatedMinutes: 26,
      weightage: 'High',
      syllabusTags: ['Expectation', 'Variance', 'Conditional expectation', 'Covariance', 'Correlation', 'Mean/Median/Mode'],
      objectives: [
        'Use linearity of expectation (works even for dependent RVs!).',
        'Apply the Law of Total Expectation and Law of Total Variance.',
        'Compute covariance, Pearson correlation $\\rho$, and interpret $\\rho = 0$ vs independence.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Expectation, Variance & Covariance',
          content: r`E[aX + bY] = aE[X] + bE[Y] \quad (\text{always!}), \qquad \text{Var}(X) = E[X^2] - (E[X])^2`,
        },
        {
          type: 'math',
          title: 'Variance of Sum, Covariance & Correlation',
          content: r`\text{Var}(aX+bY) = a^2\text{Var}(X)+b^2\text{Var}(Y)+2ab\,\text{Cov}(X,Y), \qquad \rho_{X,Y} = \frac{\text{Cov}(X,Y)}{\sigma_X\sigma_Y} \in [-1,1]`,
        },
        {
          type: 'callout',
          variant: 'theorem',
          title: 'Tower Rule & Law of Total Variance',
          content: r`E[X] = E\!\big[E[X \mid Y]\big], \qquad \text{Var}(X) = E\!\big[\text{Var}(X \mid Y)\big] + \text{Var}\!\big(E[X \mid Y]\big)`,
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Uncorrelated ≠ Independent!',
          content:
            'Independent $\\implies \\text{Cov}(X,Y) = 0$ (uncorrelated). The **converse is FALSE** in general! Classic counterexample: $X \\sim U(-1,1)$ and $Y = X^2$. Here $\\text{Cov}(X,Y) = E[X^3] - 0 = 0$, yet $Y$ is completely determined by $X$. *(Exception: Jointly Gaussian variables — uncorrelated DOES imply independent!)*',
        },
        {
          type: 'list',
          items: [
            '**Mean:** minimizes sum of squared errors $\\sum (x_i - c)^2$. Sensitive to outliers.',
            '**Median:** minimizes sum of absolute errors $\\sum |x_i - c|$. Robust to outliers.',
            '**Mode:** most frequent value(s). For moderately skewed data: $\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}$.',
            '**Right-skewed:** Mean > Median > Mode. **Left-skewed:** Mean < Median < Mode.',
          ],
        },
      ],
      questions: [
        {
          id: 'ps-st-q1',
          sectionId: 'prob-stats',
          lessonId: 'ps-stats',
          type: 'MCQ',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'If $\\text{Var}(X) = 4$, $\\text{Var}(Y) = 9$, and $\\text{Cov}(X, Y) = -2$, what is $\\text{Var}(2X - Y)$?',
          options: ['$17$', '$25$', '$33$', '$21$'],
          correctAnswer: 2,
          explanation:
            '$\\text{Var}(2X - Y) = 2^2\\text{Var}(X) + (-1)^2\\text{Var}(Y) + 2(2)(-1)\\text{Cov}(X,Y) = 4(4) + 9 - 4(-2) = 16 + 9 + 8 = 33$.',
        },
      ],
    },
    {
      id: 'ps-inference',
      sectionId: 'prob-stats',
      number: '1.7',
      title: 'Central Limit Theorem, Confidence Intervals & Hypothesis Testing',
      summary:
        'CLT, sampling distribution of sample mean, confidence intervals, null/alternative hypotheses, p-value, Type I/II errors, z-test, t-test, and Chi-squared test.',
      estimatedMinutes: 28,
      weightage: 'High',
      syllabusTags: ['Central Limit Theorem', 'Confidence intervals', 'z-test', 't-test', 'Chi-squared test'],
      objectives: [
        'State and apply the Central Limit Theorem to approximate probabilities of sample sums/means.',
        'Construct $z$ and $t$ confidence intervals and know what affects width.',
        'Select and compute the test statistic for $z$-test, $t$-test, and $\\chi^2$ test.',
      ],
      blocks: [
        {
          type: 'heading',
          content: 'Central Limit Theorem (CLT)',
        },
        {
          type: 'paragraph',
          content:
            'If $X_1, \\dots, X_n$ are i.i.d. random variables from **any** distribution with finite mean $\\mu$ and finite variance $\\sigma^2$, then for large $n$ (typically $n \\ge 30$):',
        },
        {
          type: 'math',
          title: 'CLT Standardized Form',
          content: r`\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i \;\xrightarrow{d}\; N\!\left(\mu, \frac{\sigma^2}{n}\right), \qquad \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \xrightarrow{d} N(0, 1)`,
        },
        {
          type: 'heading',
          content: 'Confidence Intervals',
        },
        {
          type: 'math',
          title: 'Confidence Interval for Population Mean',
          content: r`\text{Known }\sigma:\; \bar{x} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \qquad\qquad \text{Unknown }\sigma:\; \bar{x} \pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt{n}}`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Common Critical Values',
          content: '90% CI: $z_{0.05} = 1.645$ · 95% CI: $z_{0.025} = 1.96$ · 99% CI: $z_{0.005} = 2.576$. Quadrupling $n$ cuts CI width in **half**.',
        },
        {
          type: 'heading',
          content: 'Hypothesis Testing Framework',
        },
        {
          type: 'table',
          headers: ['Decision \\ Truth', '$H_0$ is True', '$H_0$ is False'],
          rows: [
            ['Fail to reject $H_0$', 'Correct Decision ($1-\\alpha$)', '**Type II Error ($\\beta$)** — False Negative'],
            ['Reject $H_0$', '**Type I Error ($\\alpha$)** — False Positive', 'Correct / **Power ($1-\\beta$)**'],
          ],
        },
        {
          type: 'table',
          headers: ['Test', 'Use Case', 'Test Statistic', 'Null Distribution'],
          rows: [
            ['One-sample $z$-test', 'Mean test, $\\sigma$ known / large $n$', '$z = \\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}$', '$N(0,1)$'],
            ['One-sample $t$-test', 'Mean test, $\\sigma$ unknown', '$t = \\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}}$', '$t_{n-1}$'],
            ['$\\chi^2$ Goodness-of-Fit', 'Observed vs expected frequencies', '$\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$', '$\\chi^2_{k-1}$'],
            ['$\\chi^2$ Independence', '$r \\times c$ contingency table', '$\\chi^2 = \\sum \\frac{(O - E)^2}{E}$', '$\\chi^2_{(r-1)(c-1)}$'],
          ],
        },
        {
          type: 'paragraph',
          content:
            '**Decision rule:** Reject $H_0$ if $p\\text{-value} < \\alpha$ (significance level) or if $|\\text{test statistic}| > \\text{critical value}$.',
        },
      ],
      questions: [
        {
          id: 'ps-inf-q1',
          sectionId: 'prob-stats',
          lessonId: 'ps-inference',
          type: 'NAT',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'In a $\\chi^2$ test of independence on a $3 \\times 4$ contingency table, how many degrees of freedom does the test statistic have?',
          correctAnswer: 6,
          explanation:
            'Degrees of freedom for an $r \\times c$ contingency table is $(r - 1)(c - 1) = (3 - 1)(4 - 1) = 2 \\times 3 = 6$.',
        },
      ],
    },
  ],
};
