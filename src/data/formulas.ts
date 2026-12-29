import type { FormulaItem } from '../types/curriculum';

const r = String.raw;

export const FORMULAS: FormulaItem[] = [
  // Prob & Stats
  { id: 'f-ps-1', sectionId: 'prob-stats', topic: 'Counting', name: 'Stars and Bars (Non-negative)', latex: r`\binom{n + k - 1}{k - 1}`, note: 'Positive solutions: C(n-1, k-1)' },
  { id: 'f-ps-2', sectionId: 'prob-stats', topic: 'Counting', name: 'Derangements', latex: r`D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!} \approx \frac{n!}{e}` },
  { id: 'f-ps-3', sectionId: 'prob-stats', topic: 'Probability', name: 'Bayes’ Theorem', latex: r`P(B_j \mid A) = \frac{P(A \mid B_j)\,P(B_j)}{\sum_i P(A \mid B_i)\,P(B_i)}` },
  { id: 'f-ps-4', sectionId: 'prob-stats', topic: 'Distributions', name: 'Binomial PMF, Mean & Variance', latex: r`P(X=k)=\binom{n}{k}p^k(1-p)^{n-k},\quad \mu=np,\; \sigma^2=np(1-p)` },
  { id: 'f-ps-5', sectionId: 'prob-stats', topic: 'Distributions', name: 'Poisson PMF, Mean & Variance', latex: r`P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!},\quad \mu=\lambda,\; \sigma^2=\lambda` },
  { id: 'f-ps-6', sectionId: 'prob-stats', topic: 'Distributions', name: 'Exponential PDF & Memorylessness', latex: r`f(x)=\lambda e^{-\lambda x},\quad \mu=\frac{1}{\lambda},\; \sigma^2=\frac{1}{\lambda^2},\; P(X>s+t\mid X>s)=P(X>t)` },
  { id: 'f-ps-7', sectionId: 'prob-stats', topic: 'Distributions', name: 'Normal PDF & Standardization', latex: r`f(x)=\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}},\quad Z=\frac{X-\mu}{\sigma}` },
  { id: 'f-ps-8', sectionId: 'prob-stats', topic: 'Expectation', name: 'Variance & Law of Total Variance', latex: r`\text{Var}(X)=E[\text{Var}(X\mid Y)]+\text{Var}(E[X\mid Y])` },
  { id: 'f-ps-9', sectionId: 'prob-stats', topic: 'Statistics', name: 'Pearson Correlation', latex: r`\rho_{X,Y}=\frac{\text{Cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1,1]` },
  { id: 'f-ps-10', sectionId: 'prob-stats', topic: 'Inference', name: 'CLT & Confidence Interval', latex: r`\frac{\bar{X}-\mu}{\sigma/\sqrt{n}}\xrightarrow{d}N(0,1),\qquad \bar{x}\pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}` },
  { id: 'f-ps-11', sectionId: 'prob-stats', topic: 'Inference', name: 'Chi-Squared Test Statistic', latex: r`\chi^2=\sum\frac{(O-E)^2}{E},\quad \text{df}_{\text{indep}}=(r-1)(c-1)` },

  // Linear Algebra
  { id: 'f-la-1', sectionId: 'linear-algebra', topic: 'Projections', name: 'Projection Matrix onto C(A)', latex: r`P = A(A^TA)^{-1}A^T,\quad P^2=P=P^T` },
  { id: 'f-la-2', sectionId: 'linear-algebra', topic: 'Systems', name: 'Rank–Nullity Theorem', latex: r`\text{rank}(A) + \text{nullity}(A) = n \;\;(\text{columns of } A)` },
  { id: 'f-la-3', sectionId: 'linear-algebra', topic: 'Eigenvalues', name: 'Trace & Determinant Identities', latex: r`\sum_{i=1}^n \lambda_i = \text{tr}(A),\qquad \prod_{i=1}^n \lambda_i = \det(A)` },
  { id: 'f-la-4', sectionId: 'linear-algebra', topic: 'Special Matrices', name: 'Schur Complement Determinant', latex: r`\det\begin{bmatrix}A&B\\C&D\end{bmatrix}=\det(A)\det(D-CA^{-1}B)` },
  { id: 'f-la-5', sectionId: 'linear-algebra', topic: 'Decompositions', name: 'Singular Value Decomposition (SVD)', latex: r`A = U\Sigma V^T = \sum_{i=1}^r \sigma_i u_i v_i^T,\quad \sigma_i=\sqrt{\lambda_i(A^TA)}` },
  { id: 'f-la-6', sectionId: 'linear-algebra', topic: 'Decompositions', name: 'Frobenius & Spectral Norms', latex: r`\|A\|_F = \sqrt{\sum_i \sigma_i^2} = \sqrt{\text{tr}(A^TA)},\qquad \|A\|_2 = \sigma_1` },

  // Calculus & Optimization
  { id: 'f-cal-1', sectionId: 'calculus', topic: 'Limits', name: 'Exponential Limit', latex: r`\lim_{x\to\infty}\left(1+\frac{a}{x}\right)^{bx} = e^{ab}` },
  { id: 'f-cal-2', sectionId: 'calculus', topic: 'Taylor Series', name: 'Taylor Expansion at x = a', latex: r`f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n` },
  { id: 'f-cal-3', sectionId: 'calculus', topic: 'Optimization', name: 'Gradient Descent & Newton Updates', latex: r`x_{t+1}=x_t-\eta f'(x_t),\qquad x_{t+1}=x_t-\frac{f'(x_t)}{f''(x_t)}` },
  { id: 'f-cal-4', sectionId: 'calculus', topic: 'Optimization', name: 'Quadratic GD Stability Bound', latex: r`f(x)=\tfrac{1}{2}ax^2 \implies \text{converges iff } 0 < \eta < \frac{2}{a}` },
  { id: 'f-cal-5', sectionId: 'calculus', topic: 'Optimization', name: 'Lagrange Multiplier Condition', latex: r`\mathcal{L}(x,\lambda)=f(x)+\lambda g(x)\implies \nabla f(x)=-\lambda\nabla g(x)` },

  // DSA
  { id: 'f-dsa-1', sectionId: 'dsa', topic: 'Stacks & Trees', name: 'Catalan Numbers', latex: r`C_n = \frac{1}{n+1}\binom{2n}{n}` },
  { id: 'f-dsa-2', sectionId: 'dsa', topic: 'Hashing', name: 'Expected Probes (Linear Probing, unsucc.)', latex: r`\frac{1}{2}\left(1+\frac{1}{(1-\alpha)^2}\right),\quad \alpha=\frac{n}{m}` },
  { id: 'f-dsa-3', sectionId: 'dsa', topic: 'Recurrences', name: 'Master Theorem', latex: r`T(n)=aT(n/b)+f(n),\quad c^*=\log_b a` },
  { id: 'f-dsa-4', sectionId: 'dsa', topic: 'Graphs', name: 'Handshaking Lemma', latex: r`\sum_{v\in V}\deg(v) = 2|E|` },

  // DBMS & Warehousing
  { id: 'f-db-1', sectionId: 'dbms', topic: 'Relational Algebra', name: 'Division Operator Identity', latex: r`R(X,Y)\div S(Y) = \pi_X(R)-\pi_X\big((\pi_X(R)\times S)-R\big)` },
  { id: 'f-db-2', sectionId: 'dbms', topic: 'Indexing', name: 'B+ Tree Internal Node Order', latex: r`p\cdot P + (p-1)\cdot K \le B` },
  { id: 'f-db-3', sectionId: 'dbms', topic: 'Indexing', name: 'B-Tree Internal Node Order', latex: r`p\cdot P + (p-1)\cdot(K+R) \le B` },
  { id: 'f-db-4', sectionId: 'dbms', topic: 'Normalization', name: 'Min-Max & Z-Score Normalization', latex: r`x'=\frac{x-\min}{\max-\min},\qquad z=\frac{x-\mu}{\sigma}` },

  // Machine Learning
  { id: 'f-ml-1', sectionId: 'ml', topic: 'Regression', name: 'OLS & Ridge Closed-Form', latex: r`\hat{w}_{\text{OLS}}=(X^TX)^{-1}X^Ty,\qquad \hat{w}_{\text{Ridge}}=(X^TX+\lambda I)^{-1}X^Ty` },
  { id: 'f-ml-2', sectionId: 'ml', topic: 'Classification', name: 'Sigmoid & Binary Cross-Entropy', latex: r`\sigma(z)=\frac{1}{1+e^{-z}},\quad \mathcal{L}=-\sum\big[y_i\ln\hat{p}_i+(1-y_i)\ln(1-\hat{p}_i)\big]` },
  { id: 'f-ml-3', sectionId: 'ml', topic: 'SVM', name: 'Total Margin Width', latex: r`\text{Margin} = \frac{2}{\|w\|}` },
  { id: 'f-ml-4', sectionId: 'ml', topic: 'SVM', name: 'RBF (Gaussian) Kernel', latex: r`K(x,z) = \exp\!\big(-\gamma\|x-z\|^2\big)` },
  { id: 'f-ml-5', sectionId: 'ml', topic: 'Decision Trees', name: 'Entropy & Gini Impurity', latex: r`H(S)=-\sum p_k\log_2 p_k,\qquad \text{Gini}(S)=1-\sum p_k^2` },
  { id: 'f-ml-6', sectionId: 'ml', topic: 'Theory', name: 'Bias–Variance Decomposition', latex: r`\mathbb{E}[(y-\hat{f})^2] = \text{Bias}^2 + \text{Var}(\hat{f}) + \sigma^2` },
  { id: 'f-ml-7', sectionId: 'ml', topic: 'Neural Networks', name: 'Dense Layer Parameter Count', latex: r`\text{Params} = (n_{\text{in}} + 1) \times n_{\text{out}}` },
  { id: 'f-ml-8', sectionId: 'ml', topic: 'PCA', name: 'Explained Variance Ratio', latex: r`\text{EVR}(k) = \frac{\sum_{i=1}^k \lambda_i}{\sum_{j=1}^d \lambda_j}` },

  // AI
  { id: 'f-ai-1', sectionId: 'ai', topic: 'Search', name: 'A* Evaluation & Consistency', latex: r`f(n)=g(n)+h(n),\qquad h(n)\le c(n,a,n')+h(n')` },
  { id: 'f-ai-2', sectionId: 'ai', topic: 'Adversarial', name: 'Alpha-Beta Pruning Rule & Best Time', latex: r`\text{Prune when } \alpha \ge \beta,\qquad \text{Best case: } O(b^{m/2})` },
  { id: 'f-ai-3', sectionId: 'ai', topic: 'Bayesian Networks', name: 'Joint Factorization', latex: r`P(X_1,\dots,X_n)=\prod_{i=1}^{n} P(X_i\mid \text{Parents}(X_i))` },

  // General Aptitude
  { id: 'f-ga-1', sectionId: 'ga', topic: 'Quantitative', name: 'Successive % Change & Avg Speed', latex: r`a+b+\frac{ab}{100},\qquad v_{\text{avg}}=\frac{2v_1v_2}{v_1+v_2}` },
  { id: 'f-ga-2', sectionId: 'ga', topic: 'Spatial', name: 'Painted n×n×n Cube Cuts', latex: r`\text{3-face}=8,\; \text{2-face}=12(n-2),\; \text{1-face}=6(n-2)^2,\; \text{0-face}=(n-2)^3` },
  { id: 'f-ga-3', sectionId: 'ga', topic: 'Quantitative', name: 'Clock Hands Angle', latex: r`\theta = |30H - 5.5M|` },
];
