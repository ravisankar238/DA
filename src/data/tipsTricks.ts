import type { TipItem } from '../types/curriculum';

const r = String.raw;

export const TIPS_AND_TRICKS: TipItem[] = [
  // ============ EXAM STRATEGY ============
  {
    id: 'tip-ex-1',
    sectionId: 'exam',
    category: 'Strategy',
    impact: 'Essential',
    title: 'Never Skip MSQ or NAT Questions Blindly',
    summary: 'Zero negative marking applies to all MSQ and NAT questions — always make an educated attempt.',
    detail:
      'In GATE DA, **negative marking applies ONLY to MCQs**: $-1/3$ for 1-mark and $-2/3$ for 2-mark questions. Both **MSQ** (Multiple Select) and **NAT** (Numerical Answer Type) have **0 negative marking**. Even if unsure, eliminate impossible options and pick your best MSQ subset or computed NAT estimate.',
    example: r`Expected value of guessing 1 of 2 remaining MCQ options: $\frac{1}{2}(+2) + \frac{1}{2}(-\frac{2}{3}) = +\frac{2}{3} > 0$!`,
  },
  {
    id: 'tip-ex-2',
    sectionId: 'exam',
    category: 'Time Saver',
    impact: 'Essential',
    title: '3-Pass Paper Solving Method',
    summary: 'Secure 55+ easy/medium marks first instead of getting trapped on one 2-mark puzzle.',
    detail:
      '**Pass 1 (0–55 min):** Solve every direct formula, GA, SQL, and conceptual question you can finish in under 90 seconds. **Pass 2 (55–135 min):** Attack marked medium calculations (Bayes, SVD, B+ tree, SVM, A*). **Pass 3 (135–180 min):** Re-check tricky MSQs, verify rounding/units on NATs, and make informed attempts on remaining hard problems.',
  },
  {
    id: 'tip-ex-3',
    sectionId: 'exam',
    category: 'Trap',
    impact: 'Essential',
    title: 'Read Rounding & Units Twice on NATs',
    summary: 'Most avoidable NAT losses come from entering probabilities instead of percentages or wrong decimals.',
    detail:
      'Always verify whether the prompt asks for a **probability (0.25)** vs **percentage (25)**, **bytes vs KB**, **log base 2 vs natural log**, or **"rounded to two decimal places"**. During calculation, keep at least **4 decimal places** in intermediate steps and only round at the very end.',
  },
  {
    id: 'tip-ex-4',
    sectionId: 'exam',
    category: 'Strategy',
    impact: 'High',
    title: 'General Aptitude Is the Highest-ROI 15 Marks',
    summary: 'Spend the first 20–25 minutes banking 12–15 marks in GA to build calm momentum.',
    detail:
      'GA carries **15 marks (15% of the entire paper)** with usually simpler calculations than core ML/Prob. Practicing mental math, ratios, syllogisms, and spatial folding pays off disproportionately — boosting your rank without competing against deep niche theory.',
    lessonId: 'ga-quant',
  },
  {
    id: 'tip-ex-5',
    sectionId: 'exam',
    category: 'Shortcut',
    impact: 'High',
    title: 'Test Extreme & Toy Cases to Kill Wrong Options',
    summary: 'Plug in n = 0, n = 1, identity matrix I, or p = 0.5 to eliminate options in 10 seconds.',
    detail:
      'When asked for a general closed-form expression in combinatorics, linear algebra, calculus, or algorithms, don’t derive from scratch immediately. Substitute a tiny valid input ($n=1, 2$ or $A=I$ or symmetric $A$) and cross out every option that disagrees.',
    example: r`For $A$ symmetric $2\times 2$ with $\lambda_1=1, \lambda_2=2$, test $A=\text{diag}(1,2)$ instead of solving symbolically!`,
  },
  {
    id: 'tip-ex-6',
    sectionId: 'exam',
    category: 'Time Saver',
    impact: 'High',
    title: 'Master the GATE Virtual Calculator Before Exam Day',
    summary: 'It uses postfix-style input for unary functions — never try it for the first time in the hall.',
    detail:
      'On the official TCS virtual calculator, type the **number FIRST**, then click `ln`, `e^x`, `sqrt`, or `sin`. Practice using `M+`, `MR`, and `MC` memory buttons for multi-term Bayes denominators, variance sums, and entropy calculations ($-p\\log_2 p$).',
  },

  // ============ PROBABILITY & STATISTICS ============
  {
    id: 'tip-ps-1',
    sectionId: 'prob-stats',
    category: 'Shortcut',
    impact: 'Essential',
    title: 'Use a 10,000-Person Table for Bayes Problems',
    summary: 'Replace messy conditional decimals with integer counts (TP, FN, FP, TN).',
    detail:
      'Whenever Bayes’ theorem involves prevalence, sensitivity, and specificity, imagine **10,000 people**. Split them into diseased vs healthy, multiply out TP, FN, FP, TN as whole numbers, then read off $P(D \\mid +) = \\frac{TP}{TP + FP}$. Almost zero chance of denominator mistakes.',
    example: r`1% prevalence → 100 sick, 9900 healthy. 95% sens → 95 TP. 90% spec → 990 FP. $P(D\mid+) = \frac{95}{95+990} \approx 8.76\%$.`,
    lessonId: 'ps-bayes',
  },
  {
    id: 'tip-ps-2',
    sectionId: 'prob-stats',
    category: 'Trap',
    impact: 'Essential',
    title: 'Mutually Exclusive ≠ Independent',
    summary: 'Two positive-probability events can NEVER be both mutually exclusive and independent.',
    detail:
      'If $P(A) > 0$ and $P(B) > 0$: **mutually exclusive** means $P(A \\cap B) = 0$, while **independent** means $P(A \\cap B) = P(A)P(B) > 0$. Also remember: **pairwise independence** for 3 events does NOT imply mutual independence!',
    lessonId: 'ps-axioms',
  },
  {
    id: 'tip-ps-3',
    sectionId: 'prob-stats',
    category: 'Shortcut',
    impact: 'High',
    title: 'Stars & Bars: Non-Negative vs Positive Split',
    summary: 'One quick mental check decides whether to subtract k from n.',
    detail:
      'Count integer solutions to $x_1 + \\cdots + x_k = n$: if **$x_i \\ge 0$**, answer is $\\binom{n+k-1}{k-1}$. If **$x_i \\ge 1$**, give each variable 1 first (leaving $n-k$), giving $\\binom{n-1}{k-1}$.',
    lessonId: 'ps-counting',
  },
  {
    id: 'tip-ps-4',
    sectionId: 'prob-stats',
    category: 'Memory Aid',
    impact: 'High',
    title: 'Memorize Small Derangement Numbers & 1/e Rule',
    summary: 'Avoid expanding alternating factorials under exam pressure.',
    detail:
      'Keep these exact values ready: **$D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$**. For any $n \\ge 4$, $D_n$ is simply the **nearest integer to $n!/e$**, and the probability of a derangement is already $\\approx 0.3679$ ($1/e$).',
    lessonId: 'ps-counting',
  },
  {
    id: 'tip-ps-5',
    sectionId: 'prob-stats',
    category: 'Trap',
    impact: 'Essential',
    title: 'Variance Always Adds — Even When Subtracting!',
    summary: 'For independent X and Y, Var(X − Y) = Var(X) + Var(Y), NOT Var(X) − Var(Y).',
    detail:
      'Because constants square: $\\text{Var}(aX - bY) = a^2\\text{Var}(X) + b^2\\text{Var}(Y) - 2ab\\,\\text{Cov}(X,Y)$. Negative correlation **increases** variance of $X+Y$ and **decreases** variance of $X-Y$ — double-check the sign of $2ab\\,\\text{Cov}(X,Y)$ every time!',
    lessonId: 'ps-stats',
  },
  {
    id: 'tip-ps-6',
    sectionId: 'prob-stats',
    category: 'Trap',
    impact: 'High',
    title: 'Uncorrelated Does NOT Imply Independent',
    summary: 'Zero covariance only measures linear dependence (unless jointly Gaussian!).',
    detail:
      'Keep the classic counterexample in mind: $X \\sim U(-1,1)$ and $Y = X^2$. Then $\\text{Cov}(X,Y) = E[X^3] = 0$, yet $Y$ is 100% determined by $X$. The **only famous exception** in GATE DA: **jointly Gaussian** random variables.',
    lessonId: 'ps-stats',
  },
  {
    id: 'tip-ps-7',
    sectionId: 'prob-stats',
    category: 'Shortcut',
    impact: 'High',
    title: 'CI Width Shrinks as 1/√n (Quadruple n to Halve Width)',
    summary: 'Instant mental answer for sample-size scaling questions.',
    detail:
      'Because margin of error is $z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$, cutting the confidence interval width in **half** requires **$4\\times$** the sample size. Cutting it to $1/3$ requires **$9\\times$** the samples!',
    lessonId: 'ps-inference',
  },
  {
    id: 'tip-ps-8',
    sectionId: 'prob-stats',
    category: 'Memory Aid',
    impact: 'Bonus',
    title: 'Remember Standard Normal 68–95–99.7 & Critical z Values',
    summary: 'Saves time when z-tables aren’t provided.',
    detail:
      '$P(|Z|\\le 1)\\approx 68.3\\%$, $P(|Z|\\le 2)\\approx 95.4\\%$, $P(|Z|\\le 3)\\approx 99.7\\%$. Two-tailed critical values: **90% → 1.645**, **95% → 1.96**, **99% → 2.576**. For $\\chi^2(k)$, mean $= k$ and variance $= 2k$.',
    lessonId: 'ps-continuous',
  },

  // ============ LINEAR ALGEBRA ============
  {
    id: 'tip-la-1',
    sectionId: 'linear-algebra',
    category: 'Shortcut',
    impact: 'Essential',
    title: 'Trace & Determinant Kill 80% of Eigenvalue Problems',
    summary: 'Never expand a 3×3 characteristic cubic before checking sum & product of eigenvalues.',
    detail:
      'Always use **$\\sum \\lambda_i = \\text{tr}(A)$** and **$\\prod \\lambda_i = \\det(A)$**. Plus: row sums all equal $c \\implies \\lambda = c$ with eigenvector $[1,1,\\dots,1]^T$! Column sums all equal $c \\implies \\lambda = c$ too (since $A$ and $A^T$ share eigenvalues).',
    example: r`Matrix $\begin{bmatrix}2&1\\1&2\end{bmatrix}$ has equal row sum $3 \Rightarrow \lambda_1=3$. Trace is $4 \Rightarrow \lambda_2=4-3=1$!`,
    lessonId: 'la-eigen',
  },
  {
    id: 'tip-la-2',
    sectionId: 'linear-algebra',
    category: 'Shortcut',
    impact: 'Essential',
    title: 'Rank-1 Matrix uvᵀ Eigenvalues in 2 Seconds',
    summary: 'One eigenvalue is the dot product vᵀu; all other n−1 eigenvalues are zero.',
    detail:
      'For any outer product $A = uv^T$ ($n\\times n$), $\\text{rank}(A) = 1$, so its eigenvalues are **$v^T u$** (multiplicity 1) and **$0$** (multiplicity $n-1$). Therefore $\\text{tr}(uv^T) = v^T u$ and $\\det(I + uv^T) = 1 + v^T u$!',
    lessonId: 'la-eigen',
  },
  {
    id: 'tip-la-3',
    sectionId: 'linear-algebra',
    category: 'Shortcut',
    impact: 'High',
    title: 'Idempotent & Projection Matrix Instant Facts',
    summary: 'For P² = P, eigenvalues are only 0 or 1, and rank(P) = trace(P)!',
    detail:
      'Computing rank of an idempotent matrix is literally summing its diagonal entries! Also, $I - P$ is idempotent too with $\\text{rank}(I-P) = n - \\text{tr}(P)$. Notice $\\det(P)$ is $0$ unless $P = I$.',
    lessonId: 'la-special',
  },
  {
    id: 'tip-la-4',
    sectionId: 'linear-algebra',
    category: 'Trap',
    impact: 'High',
    title: 'Fast Subspace Check: Always Test the Zero Vector First',
    summary: 'Eliminate non-subspaces in 3 seconds before checking closure.',
    detail:
      'If $\\mathbf{0} \\notin W$ (e.g., $x+y=1$, $x^2+y^2=4$), reject instantly! Next check closure under **negative scalars** (kills quadrants like $x,y \\ge 0$) and **addition** (kills unions of axes like $xy = 0$).',
    lessonId: 'la-vectors',
  },
  {
    id: 'tip-la-5',
    sectionId: 'linear-algebra',
    category: 'Memory Aid',
    impact: 'High',
    title: 'SVD ↔ Eigenvalues ↔ Matrix Norms Cheat Link',
    summary: 'Connect singular values directly to AᵀA, rank, spectral norm, and Frobenius norm.',
    detail:
      'Singular values $\\sigma_i = \\sqrt{\\lambda_i(A^T A)}$. Number of $\\sigma_i > 0$ equals **rank$(A)$**. Spectral norm $\\|A\\|_2 = \\sigma_{\\max}$, and Frobenius norm $\\|A\\|_F = \\sqrt{\\sum \\sigma_i^2} = \\sqrt{\\text{tr}(A^T A)}$.',
    lessonId: 'la-decomp',
  },
  {
    id: 'tip-la-6',
    sectionId: 'linear-algebra',
    category: 'Trap',
    impact: 'High',
    title: 'Rank–Nullity Uses COLUMNS (n), Not Rows (m)',
    summary: 'On rectangular m×n matrices, mixing up m and n is the #1 easy mistake.',
    detail:
      'Always write **$\\text{rank}(A) + \\text{nullity}(A) = n$** (columns, i.e., number of unknowns $x_i$ in $Ax=0$). Left null space $N(A^T)$ uses rows: $\\text{rank}(A) + \\dim N(A^T) = m$.',
    lessonId: 'la-systems',
  },

  // ============ CALCULUS & OPTIMIZATION ============
  {
    id: 'tip-cal-1',
    sectionId: 'calculus',
    category: 'Time Saver',
    impact: 'Essential',
    title: 'Use Taylor Series Instead of Repeated L’Hôpital',
    summary: 'One 2-term substitution avoids messy 3rd-derivative fractions.',
    detail:
      'When evaluating limits like $\\lim_{x\\to 0}\\frac{e^x - 1 - x - x^2/2}{x\\sin^2 x}$, simply plug $\\sin x \\approx x$ and $e^x \\approx 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$. Cancel terms and read the answer in 5 seconds!',
    example: r`$\frac{(1+x+x^2/2+x^3/6)-1-x-x^2/2}{x\cdot x^2} = \frac{x^3/6}{x^3} = \frac{1}{6}$.`,
    lessonId: 'cal-taylor',
  },
  {
    id: 'tip-cal-2',
    sectionId: 'calculus',
    category: 'Shortcut',
    impact: 'High',
    title: '1^∞ Limit Formula in One Line',
    summary: 'Convert any 1^∞ indeterminate form directly into e^{lim g(x)(f(x)-1)}.',
    detail:
      'If $\\lim f(x) = 1$ and $\\lim g(x) = \\infty$, then $\\lim [f(x)]^{g(x)} = \\exp\\!\\big(\\lim g(x)[f(x)-1]\\big)$. Specifically, $\\lim_{x\\to\\infty}(1 + a/x)^{bx} = e^{ab}$.',
    lessonId: 'cal-limits',
  },
  {
    id: 'tip-cal-3',
    sectionId: 'calculus',
    category: 'Trap',
    impact: 'High',
    title: 'Always Check Boundary Endpoints for Global Extrema',
    summary: 'f’(x) = 0 only finds interior candidates — endpoints often win.',
    detail:
      'For maxima/minima on a closed interval $[a, b]$, evaluate $f$ at **all stationary points**, **non-differentiable points** (like $|x|$ at $0$), **AND both endpoints $a$ and $b$** before declaring the global max/min.',
    lessonId: 'cal-extrema',
  },
  {
    id: 'tip-cal-4',
    sectionId: 'calculus',
    category: 'Shortcut',
    impact: 'Essential',
    title: 'Gradient Descent Stability Bound for Quadratics',
    summary: 'Check 0 < η < 2/a immediately (where a = f’’(x) = curvature).',
    detail:
      'For $f(x) = \\frac{1}{2}ax^2 + bx + c$, gradient descent shrinks the error by factor $(1 - \\eta a)$ each step. **Converges smoothly** for $0 < \\eta < 1/a$, **oscillates & converges** for $1/a < \\eta < 2/a$, and **diverges** for $\\eta > 2/a$.',
    lessonId: 'cal-opt',
  },

  // ============ PYTHON, DSA & ALGORITHMS ============
  {
    id: 'tip-dsa-1',
    sectionId: 'dsa',
    category: 'Trap',
    impact: 'Essential',
    title: 'Python Mutable Default Arguments Persist Across Calls',
    summary: 'def f(x, acc=[]): shares the exact same list object on every call!',
    detail:
      'Default parameter expressions are evaluated **once at function definition time**, not on each call. Also watch out for `grid = [[0]*3]*2` (both rows alias the same inner list) and `b = a; b += [4]` (mutates `a` in place, whereas `b = b + [4]` creates a new list!).',
    lessonId: 'dsa-python',
  },
  {
    id: 'tip-dsa-2',
    sectionId: 'dsa',
    category: 'Memory Aid',
    impact: 'High',
    title: 'Catalan Numbers: 1, 2, 5, 14, 42',
    summary: 'Answers stack permutations, distinct BSTs, and valid parentheses instantly.',
    detail:
      'All three classic GATE counts equal $C_n = \\frac{1}{n+1}\\binom{2n}{n}$: (1) valid **stack output permutations** of $1..n$, (2) structurally distinct **BSTs** with $n$ keys, (3) balanced **parenthesis strings** of $n$ pairs. Memorize: $C_1=1, C_2=2, C_3=5, C_4=14, C_5=42$.',
    lessonId: 'dsa-linear',
  },
  {
    id: 'tip-dsa-3',
    sectionId: 'dsa',
    category: 'Trap',
    impact: 'Essential',
    title: 'Bottom-Up Build-Heap Is O(n), NOT O(n log n)!',
    summary: 'Half the nodes are leaves doing 0 work; the geometric sum converges to O(n).',
    detail:
      'Inserting $n$ elements one-by-one into an empty heap takes $O(n\\log n)$, **but** running `heapify` bottom-up on an existing array takes **$\\Theta(n)$**! Also remember: finding the **minimum** in a max-heap takes $O(n)$ (must scan leaves).',
    lessonId: 'dsa-trees-hash',
  },
  {
    id: 'tip-dsa-4',
    sectionId: 'dsa',
    category: 'Shortcut',
    impact: 'High',
    title: 'Sorting Algorithm Quick-Decision Table',
    summary: 'Match question clues directly to the unique algorithm property.',
    detail:
      '• **Almost sorted array** → Insertion Sort runs in **$O(n)$**.\n• **Minimum swaps** → Selection Sort uses at most **$n-1$** swaps.\n• **Worst-case $O(n\\log n)$ + stable** → Merge Sort ($O(n)$ space).\n• **Unstable in-place $O(n\\log n)$ avg** → Quick Sort ($O(n^2)$ on already-sorted input with bad pivot!).',
    lessonId: 'dsa-sort',
  },
  {
    id: 'tip-dsa-5',
    sectionId: 'dsa',
    category: 'Trap',
    impact: 'High',
    title: 'Tree Reconstruction Needs Inorder + (Pre or Post)',
    summary: 'Preorder + Postorder alone does NOT uniquely identify a general binary tree.',
    detail:
      'Exception: Preorder + Postorder uniquely defines a **strictly/full binary tree** (every node has 0 or 2 children). For general binary trees, you MUST know **Inorder** to split left and right subtrees.',
    lessonId: 'dsa-trees-hash',
  },
  {
    id: 'tip-dsa-6',
    sectionId: 'dsa',
    category: 'Trap',
    impact: 'High',
    title: 'Dijkstra Fails on Negative Edges & Doesn’t Find MST',
    summary: 'Use Bellman–Ford for negative edges, Kruskal/Prim for MSTs.',
    detail:
      'Once Dijkstra pops a vertex from the min-heap, it assumes its distance is final — a negative edge later breaks that invariant! Also, adding a constant $+c$ to all edge weights preserves **MSTs**, NOT shortest paths (paths with more edges get penalized more!).',
    lessonId: 'dsa-graphs',
  },

  // ============ DBMS & WAREHOUSING ============
  {
    id: 'tip-db-1',
    sectionId: 'dbms',
    category: 'Trap',
    impact: 'Essential',
    title: 'The Deadly SQL `NOT IN` + `NULL` Trap',
    summary: 'A single NULL inside a subquery causes NOT IN to return ZERO rows!',
    detail:
      '`x NOT IN (1, 2, NULL)` expands to `x <> 1 AND x <> 2 AND x <> NULL`. Because `x <> NULL` is **UNKNOWN**, the whole condition is never TRUE! Always prefer `NOT EXISTS` when NULLs are possible.',
    lessonId: 'db-sql',
  },
  {
    id: 'tip-db-2',
    sectionId: 'dbms',
    category: 'Trap',
    impact: 'High',
    title: '`COUNT(*)` vs `COUNT(col)` with NULLs',
    summary: 'COUNT(*) includes NULL rows; COUNT(col) and SUM/AVG/MIN/MAX skip them.',
    detail:
      'For column values `[10, NULL, 20, NULL, 30]`: `COUNT(*)` returns **5**, `COUNT(col)` returns **3**, and **`AVG(col)`** divides by **3** (= 20), NOT 5! Note: if every value is NULL, `COUNT` returns `0` while `SUM/AVG` return `NULL`.',
    lessonId: 'db-sql',
  },
  {
    id: 'tip-db-3',
    sectionId: 'dbms',
    category: 'Shortcut',
    impact: 'Essential',
    title: 'Candidate Key Finding: Classify Attributes First',
    summary: 'Attributes never on the RHS MUST appear in every candidate key.',
    detail:
      'Split attributes into: **Essential** (never on RHS → mandatory in every key), **Useless** (never on LHS → never in minimal key unless alone), and **Middle** (both sides). Start closures with only Essential attributes first — solves 90% of normalization questions in under 30 seconds!',
    lessonId: 'db-norm',
  },
  {
    id: 'tip-db-4',
    sectionId: 'dbms',
    category: 'Memory Aid',
    impact: 'High',
    title: 'Normalization Shortcuts: 2-Attr = BCNF, 3NF = Always Both',
    summary: 'Remember the exact guarantees without re-deriving.',
    detail:
      '• Any **2-attribute** relation is automatically in **BCNF**.\n• **3NF decomposition:** always **lossless + dependency-preserving**.\n• **BCNF decomposition:** always **lossless**, might lose a dependency.\n• Check **lossless binary split**: $(R_1 \\cap R_2)$ must be a superkey of $R_1$ OR $R_2$.',
    lessonId: 'db-norm',
  },
  {
    id: 'tip-db-5',
    sectionId: 'dbms',
    category: 'Trap',
    impact: 'High',
    title: 'B+ Tree Internal Nodes Have NO Record Pointers (R)',
    summary: 'Forgetting to drop R in B+ tree internal node formula causes off-by-10+ order errors.',
    detail:
      '• **B-Tree node:** $pP + (p-1)(K + R) \\le B$\n• **B+ Tree internal:** $pP + (p-1)K \\le B$ *(no $R$!)*\n• **B+ Tree leaf:** $p_{\\text{leaf}}(K + R) + P \\le B$ *(one sibling pointer $P$)*.\nAlways take the **floor** of $p$!',
    lessonId: 'db-index',
  },
  {
    id: 'tip-db-6',
    sectionId: 'dbms',
    category: 'Memory Aid',
    impact: 'High',
    title: 'OLAP Measures: Can You Combine Chunk Summaries?',
    summary: 'Distributive = direct, Algebraic = fixed helper stats, Holistic = need all raw data.',
    detail:
      '• **Distributive:** `SUM, COUNT, MIN, MAX` (combine chunk results directly).\n• **Algebraic:** `AVG, STDDEV, VARIANCE` (combine constant-size summaries like `(sum, count)`).\n• **Holistic:** `MEDIAN, MODE, RANK, COUNT DISTINCT` (no fixed-size summary suffices!).',
    lessonId: 'db-warehouse',
  },

  // ============ MACHINE LEARNING ============
  {
    id: 'tip-ml-1',
    sectionId: 'ml',
    category: 'Memory Aid',
    impact: 'Essential',
    title: 'L2 (Ridge) vs L1 (Lasso) Prior & Geometry',
    summary: 'Circle shrinks smoothly; diamond hits axes and creates sparsity.',
    detail:
      '• **Ridge ($L_2$):** circular ball → shrinks weights near 0 (rarely exact 0); equivalent to a **Gaussian prior**; ensures $X^TX + \\lambda I$ is strictly PD & invertible.\n• **Lasso ($L_1$):** diamond corners on axes → forces exact **zeros (feature selection)**; equivalent to a **Laplace prior**.',
    lessonId: 'ml-regression',
  },
  {
    id: 'tip-ml-2',
    sectionId: 'ml',
    category: 'Shortcut',
    impact: 'High',
    title: 'MLP Parameter Count Formula: (in + 1) × out',
    summary: 'Don’t forget the +1 bias term per neuron in the output layer!',
    detail:
      'For a fully connected architecture `a → b → c`, total trainable parameters $= (a+1)b + (b+1)c$. Also remember: stacking 100 **linear** layers with no non-linear activation collapses to a single matrix multiply $W_{\\text{eff}}x$!',
    example: '`4 → 6 → 3 → 2`: $(4+1)6 + (6+1)3 + (3+1)2 = 30 + 21 + 8 = 59$.',
    lessonId: 'ml-nn',
  },
  {
    id: 'tip-ml-3',
    sectionId: 'ml',
    category: 'Shortcut',
    impact: 'High',
    title: 'SVM Margin Width & Non-Support Vector Removal',
    summary: 'Total margin = 2 / ||w||; non-support vectors don’t move the boundary.',
    detail:
      'Given $w^Tx + b = 0$ with support vectors on $\\pm 1$, total margin width is **$\\frac{2}{\\|w\\|}$** (each side is $\\frac{1}{\\|w\\|}$). Removing any point with $\\alpha_i = 0$ (strictly outside the margin) leaves the optimal hyperplane **100% unchanged**!',
    lessonId: 'ml-lda-svm',
  },
  {
    id: 'tip-ml-4',
    sectionId: 'ml',
    category: 'Trap',
    impact: 'High',
    title: 'Which Algorithms Need Feature Scaling?',
    summary: 'Distance & gradient models NEED scaling; trees & Naive Bayes do NOT.',
    detail:
      '• **MUST scale:** KNN, SVM, K-Means, PCA, Ridge/Lasso, Gradient Descent / Logistic Reg / MLP.\n• **Invariant (no scaling needed):** Decision Trees, Random Forests, Naive Bayes, unregularized OLS predictions.',
    lessonId: 'ml-trees-cv',
  },
  {
    id: 'tip-ml-5',
    sectionId: 'ml',
    category: 'Shortcut',
    impact: 'High',
    title: 'Quick Impurity Checks & Binary Bounds',
    summary: 'Gini max is 0.5; Entropy max is 1.0 (base 2) — great sanity check!',
    detail:
      'For binary splits, if you compute **Gini > 0.5** or **Entropy > 1.0**, you made an arithmetic error! Remember **1-NN training error** on distinct points is always **0%**, and PCA total variance equals **$\\text{tr}(\\Sigma) = \\sum \\lambda_i$**.',
    lessonId: 'ml-trees-cv',
  },
  {
    id: 'tip-ml-6',
    sectionId: 'ml',
    category: 'Trap',
    impact: 'High',
    title: 'LDA Max Components Is C − 1, Not d',
    summary: 'For binary classification (C=2), LDA can project onto at most 1 axis!',
    detail:
      'Because between-class scatter $S_B$ has rank at most $C - 1$, Fisher’s LDA produces at most **$\\min(d, C - 1)$** discriminant axes (supervised). By contrast, **PCA** (unsupervised) can produce up to **$d$** axes regardless of class count!',
    lessonId: 'ml-lda-svm',
  },

  // ============ ARTIFICIAL INTELLIGENCE ============
  {
    id: 'tip-ai-1',
    sectionId: 'ai',
    category: 'Trap',
    impact: 'Essential',
    title: 'A* Heuristic Combos: MAX Is Admissible, SUM Usually Isn’t',
    summary: 'Taking max(h₁, h₂) preserves admissibility and dominates both!',
    detail:
      'If $h_1$ and $h_2$ are both admissible ($\\le h^*$), then $h_1 + h_2$ can easily overestimate $h^*$ (NOT admissible!). Always pick **$h = \\max(h_1, h_2)$** — it stays admissible and dominates both individually. Also remember: **Consistent $\\implies$ Admissible** (converse is false).',
    lessonId: 'ai-informed',
  },
  {
    id: 'tip-ai-2',
    sectionId: 'ai',
    category: 'Shortcut',
    impact: 'High',
    title: 'Alpha–Beta Pruning: Check α ≥ β & Remember O(b^{m/2})',
    summary: 'Track α (MAX’s floor) going down; β (MIN’s ceiling) going down; cut whenever α ≥ β.',
    detail:
      'Think of a **valid window $[\\alpha, \\beta]$**. Whenever a child collapses or flips the window (**$\\alpha \\ge \\beta$**), stop exploring remaining siblings! The root value is always identical to full Minimax, and ideal ordering cuts time from $O(b^m)$ down to **$O(b^{m/2})$**.',
    lessonId: 'ai-adversarial',
  },
  {
    id: 'tip-ai-3',
    sectionId: 'ai',
    category: 'Memory Aid',
    impact: 'Essential',
    title: 'd-Separation Collider Rule: “Explaining Away”',
    summary: 'Chains & forks block when middle is observed; colliders OPEN when middle is observed!',
    detail:
      '• **Chain** $X \\to Z \\to Y$ & **Fork** $X \\leftarrow Z \\to Y$: **blocked** when $Z$ is observed.\n• **Collider (V-structure)** $X \\to Z \\leftarrow Y$: **blocked when $Z$ (and its descendants) are UNobserved**, and **OPEN when $Z$ or ANY descendant of $Z$ IS observed!**',
    lessonId: 'ai-bnet',
  },
  {
    id: 'tip-ai-4',
    sectionId: 'ai',
    category: 'Memory Aid',
    impact: 'High',
    title: 'FOL Quantifier Pairing: ∀ → and ∃ ∧',
    summary: 'One golden grammar rule eliminates almost every predicate logic MCQ trap.',
    detail:
      '**"All A are B"** always translates to $\\forall x\\,(A(x) \\to B(x))$ (NEVER $\\land$!).\n**"Some A are B"** always translates to $\\exists x\\,(A(x) \\land B(x))$ (NEVER $\\to$!).',
    lessonId: 'ai-logic',
  },
  {
    id: 'tip-ai-5',
    sectionId: 'ai',
    category: 'Shortcut',
    impact: 'High',
    title: 'Variable Elimination Cost = Largest Intermediate Factor',
    summary: 'Eliminate high-degree hub nodes LAST to keep factor sizes small.',
    detail:
      'Don’t confuse VE complexity with the total number of variables $n$ — it is exponential in the size (treewidth) of the **largest factor created** while summing out hidden variables. Always push sums inward and eliminate leaf/low-degree nodes first!',
    lessonId: 'ai-inference',
  },

  // ============ GENERAL APTITUDE ============
  {
    id: 'tip-ga-1',
    sectionId: 'ga',
    category: 'Shortcut',
    impact: 'Essential',
    title: 'Successive % Change: a + b + ab/100',
    summary: 'Increase by 20% then decrease by 20% is ALWAYS a 4% decrease — never 0%!',
    detail:
      'Plug $+a$ for increase and $-b$ for decrease into **$a + b + \\frac{ab}{100}$**. Equal $+x\\%$ and $-x\\%$ always gives a net loss of **$(x/10)^2\\%$**!',
    example: r`$+20\%$ then $-20\% \Rightarrow 20 - 20 - \frac{400}{100} = -4\%$.`,
    lessonId: 'ga-quant',
  },
  {
    id: 'tip-ga-2',
    sectionId: 'ga',
    category: 'Shortcut',
    impact: 'High',
    title: 'Clock Hands Angle & Unit-Digit Cycle of 4',
    summary: 'Two instant GA formulas that save 2+ minutes each.',
    detail:
      '• **Clock angle** at $H:M$: $\\theta = |30H - 5.5M|$ (take $\\min(\\theta, 360-\\theta)$ for reflex angle).\n• **Last digit of $a^n$:** divide $n$ by **4**; use the remainder (treat remainder `0` as `4`).',
    lessonId: 'ga-quant',
  },
  {
    id: 'tip-ga-3',
    sectionId: 'ga',
    category: 'Shortcut',
    impact: 'High',
    title: 'Painted n×n×n Cube & Unfolded Net Rule',
    summary: 'Always 8 corners; alternate faces on a straight strip are opposite.',
    detail:
      'Cut a painted $n\\times n\\times n$ cube into $n^3$ unit cubes: **3-face = $8$**, **2-face = $12(n-2)$**, **1-face = $6(n-2)^2$**, **0-face = $(n-2)^3$**. On any cube net, faces in a row separated by 1 square are **opposite** and can never touch when folded.',
    lessonId: 'ga-spatial',
  },
  {
    id: 'tip-ga-4',
    sectionId: 'ga',
    category: 'Strategy',
    impact: 'High',
    title: 'Syllogisms: Try to Break Every Option With a Counterexample',
    summary: 'A conclusion “follows” ONLY if it survives every legal Venn diagram.',
    detail:
      'Draw the **minimum overlapping** Venn diagram first. Any conclusion that fails in even one valid drawing (e.g., making two sets disjoint or identical when permitted) is immediately **FALSE**.',
    lessonId: 'ga-analytical',
  },
];
