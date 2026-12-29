import type { Section } from '../types/curriculum';

const r = String.raw;

export const mlSection: Section = {
  id: 'ml',
  number: 6,
  title: 'Machine Learning',
  shortTitle: 'Machine Learning',
  description:
    'Linear/multiple/ridge/logistic regression, KNN, Naive Bayes, LDA, SVM, Decision Trees, Bias-Variance, Cross-Validation, MLP/Neural Networks, Clustering & PCA.',
  examWeight: '15–18% (High)',
  color: '#e11d48',
  colorSoft: 'rgba(225, 29, 72, 0.1)',
  iconName: 'BrainCircuit',
  lessons: [
    {
      id: 'ml-regression',
      sectionId: 'ml',
      number: '6.1',
      title: 'Linear, Multiple & Ridge Regression',
      summary:
        'OLS closed-form normal equations, geometric interpretation, R² & adjusted R², multicollinearity, Ridge (L2) vs Lasso (L1) regularization.',
      estimatedMinutes: 26,
      weightage: 'High',
      syllabusTags: ['Simple linear regression', 'Multiple linear regression', 'Ridge regression'],
      objectives: [
        'Derive and apply OLS estimates for simple and multiple regression.',
        'Explain how Ridge regularization resolves singularity and reduces variance.',
        'Compute MSE, RMSE, $R^2$, and analyze residual properties.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'OLS Normal Equations & Ridge Closed-Form Solution',
          content: r`\hat{w}_{\text{OLS}} = (X^T X)^{-1} X^T y \qquad\qquad \hat{w}_{\text{Ridge}} = (X^T X + \lambda I)^{-1} X^T y \quad (\lambda > 0)`,
        },
        {
          type: 'lab',
          labId: 'ml-playground',
          title: 'Interactive Lab — Click Points & Adjust Ridge λ Live!',
        },
        {
          type: 'list',
          items: [
            '**Simple Linear Regression:** $\\hat{w}_1 = \\frac{\\text{Cov}(x,y)}{\\text{Var}(x)} = r\\frac{s_y}{s_x}$, and $\\hat{w}_0 = \\bar{y} - \\hat{w}_1\\bar{x}$. The regression line **always passes through $(\\bar{x}, \\bar{y})$**!',
            '**Coefficient of Determination:** $R^2 = 1 - \\frac{SS_{\\text{res}}}{SS_{\\text{tot}}} \\in [0, 1]$ (on training data with intercept). Adding any feature never decreases training $R^2$.',
            '**Ridge ($L_2$) penalty $\\lambda\\|w\\|_2^2$:** guarantees $X^TX + \\lambda I$ is **strictly positive definite & invertible**, shrinks weights smoothly toward zero (never exact zero). Equivalent to a **Gaussian prior** on $w$ (MAP estimate).',
            '**Lasso ($L_1$) penalty $\\lambda\\|w\\|_1$:** produces **sparse** weights (feature selection) due to diamond constraint corners. Equivalent to a **Laplace prior**.',
          ],
        },
      ],
      questions: [
        {
          id: 'ml-reg-q1',
          sectionId: 'ml',
          lessonId: 'ml-regression',
          type: 'MCQ',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'In Ridge regression, as the regularization parameter $\\lambda \\to \\infty$, what happens to bias and variance?',
          options: [
            'Bias decreases, variance decreases',
            'Bias increases, variance decreases',
            'Bias decreases, variance increases',
            'Bias increases, variance increases',
          ],
          correctAnswer: 1,
          explanation:
            'As $\\lambda \\to \\infty$, weights shrink toward 0 (constant/underfit model). That severely increases **bias** while reducing **variance** toward 0.',
        },
      ],
    },
    {
      id: 'ml-logreg-knn-nb',
      sectionId: 'ml',
      number: '6.2',
      title: 'Logistic Regression, KNN & Naive Bayes Classifier',
      summary:
        'Sigmoid function, binary cross-entropy loss, gradient update, decision boundary, KNN distance metrics & curse of dimensionality, Naive Bayes conditional independence & Laplace smoothing.',
      estimatedMinutes: 28,
      weightage: 'High',
      syllabusTags: ['Logistic regression', 'KNN', 'Naive Bayes'],
      objectives: [
        'Compute logistic probabilities, log-odds, and cross-entropy gradients.',
        'Trace how $k$ affects bias-variance in KNN.',
        'Solve Naive Bayes classification problems numerically including Laplace smoothing.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Logistic Regression (Sigmoid & Binary Cross-Entropy)',
          content: r`\sigma(z) = \frac{1}{1 + e^{-z}}, \qquad \ln\frac{p}{1-p} = w^Tx + b, \qquad \mathcal{L} = -\sum_i \big[y_i \ln \hat{p}_i + (1-y_i)\ln(1-\hat{p}_i)\big]`,
        },
        {
          type: 'paragraph',
          content:
            'Binary cross-entropy loss is **convex** in $w$ (no bad local minima!). Its gradient is remarkably clean: $\\nabla_w \\mathcal{L} = X^T(\\hat{p} - y)$. Decision boundary at $p = 0.5$ is the linear hyperplane $w^Tx + b = 0$.',
        },
        {
          type: 'list',
          items: [
            '**KNN (Non-parametric, lazy learner):** $O(1)$ train, $O(nd)$ test. Small $k$ (e.g., $k=1$) → low bias, **high variance** (0% training error!). Large $k$ → high bias, low variance. **Always normalize/scale features** before computing Euclidean distance.',
            '**Naive Bayes:** Assumes features are **conditionally independent given the class label**: $P(y\\mid x) \\propto P(y)\\prod_{j=1}^d P(x_j\\mid y)$. Fast, works well with small data and high-dim text.',
            '**Laplace smoothing (+1):** prevents zero-probability wipeout when an unseen word appears: $\\hat{P}(x_j \\mid y) = \\frac{\\text{count}(x_j, y) + 1}{\\text{count}(y) + |V|}$.',
          ],
        },
      ],
      questions: [
        {
          id: 'ml-lkn-q1',
          sectionId: 'ml',
          lessonId: 'ml-logreg-knn-nb',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'A 1-Nearest Neighbor (1-NN) classifier is trained on 100 distinct points with no duplicate feature vectors. What is its training error percentage (%)?',
          correctAnswer: 0,
          explanation:
            'Each training point is its own closest neighbor at distance 0, so 1-NN predicts every training point correctly: 0% training error.',
        },
      ],
    },
    {
      id: 'ml-lda-svm',
      sectionId: 'ml',
      number: '6.3',
      title: 'Linear Discriminant Analysis (LDA) & Support Vector Machines (SVM)',
      summary:
        'Fisher’s LDA criterion (between-class vs within-class scatter), hard/soft-margin SVM, margin width 2/||w||, KKT support vectors, and the kernel trick.',
      estimatedMinutes: 28,
      weightage: 'High',
      syllabusTags: ['LDA', 'SVM', 'Support Vector Machines'],
      objectives: [
        'Explain Fisher’s LDA projection objective and max dimensionality ($C - 1$).',
        'Compute SVM geometric margin $\\frac{2}{\\|w\\|}$, slack penalties, and role of hyperparameter $C$.',
        'Verify valid Mercer kernels (Linear, Polynomial, RBF/Gaussian).',
      ],
      blocks: [
        { type: 'heading', content: 'Linear Discriminant Analysis (LDA)' },
        {
          type: 'paragraph',
          content:
            '**Supervised** dimensionality reduction & classification. Assumes Gaussian class-conditional densities with a **shared covariance matrix $\\Sigma$** (which gives a linear boundary!). Fisher’s criterion maximizes **between-class scatter** relative to **within-class scatter**:',
        },
        {
          type: 'math',
          title: 'Fisher Criterion',
          content: r`J(w) = \frac{w^T S_B w}{w^T S_W w}, \qquad \text{max LDA components} = \min(d, C - 1)`,
        },
        { type: 'heading', content: 'Support Vector Machines (SVM)' },
        {
          type: 'math',
          title: 'Hard & Soft-Margin SVM Primal Objective',
          content: r`\min_{w,b,\xi}\; \frac{1}{2}\|w\|^2 + C \sum_{i=1}^{n} \xi_i \quad \text{s.t.}\; y_i(w^Tx_i + b) \ge 1 - \xi_i,\; \xi_i \ge 0`,
        },
        {
          type: 'list',
          items: [
            '**Total Margin Width:** $\\frac{2}{\\|w\\|}$. Maximizing margin $\\iff$ minimizing $\\frac{1}{2}\\|w\\|^2$.',
            '**Support Vectors:** only points with dual multiplier $\\alpha_i > 0$ (on margin or inside/misclassified). Removing non-support vectors does **NOT** change the hyperplane!',
            '**Hyperparameter $C$:** Large $C$ → hard penalty on errors → narrow margin (risk overfitting). Small $C$ → wider margin, more tolerance for violations.',
            '**Kernel Trick:** $K(x,z) = \\phi(x)^T\\phi(z)$ must be symmetric & PSD (Mercer’s theorem). **RBF kernel:** $K(x,z) = \\exp(-\\gamma\\|x-z\\|^2)$ maps to an **infinite-dimensional** space!',
          ],
        },
      ],
      questions: [
        {
          id: 'ml-ls-q1',
          sectionId: 'ml',
          lessonId: 'ml-lda-svm',
          type: 'NAT',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'In a binary hard-margin SVM, the optimal separating hyperplane is $3x_1 + 4x_2 - 5 = 0$ with support vectors on $3x_1 + 4x_2 - 5 = \\pm 1$. What is the total margin width between the two supporting hyperplanes?',
          correctAnswer: 0.4,
          natTolerance: 0.01,
          explanation:
            'Total margin width $= \\frac{2}{\\|w\\|} = \\frac{2}{\\sqrt{3^2 + 4^2}} = \\frac{2}{5} = 0.4$.',
        },
      ],
    },
    {
      id: 'ml-trees-cv',
      sectionId: 'ml',
      number: '6.4',
      title: 'Decision Trees, Bias-Variance Trade-off & Cross-Validation',
      summary:
        'Entropy, Information Gain, Gini impurity, overfitting & pruning, bias-variance decomposition, k-fold & Leave-One-Out (LOO) cross-validation.',
      estimatedMinutes: 26,
      weightage: 'High',
      syllabusTags: ['Decision trees', 'Bias-variance trade-off', 'Cross-validation', 'LOO', 'k-folds'],
      objectives: [
        'Compute Entropy, Gini impurity, and Information Gain for candidate splits.',
        'Decompose expected test error into Bias², Variance, and Irreducible Noise.',
        'Compare $k$-fold CV vs LOOCV in terms of bias, variance, and compute cost.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Impurity Measures (for class proportions pₖ)',
          content: r`H(S) = -\sum_{k=1}^{C} p_k \log_2 p_k \qquad\qquad \text{Gini}(S) = 1 - \sum_{k=1}^{C} p_k^2 \qquad\qquad \text{IG}(S, A) = H(S) - \sum_{v}\frac{|S_v|}{|S|}H(S_v)`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Quick Ranges (Binary Classification)',
          content:
            'Pure node ($p=0$ or $1$): Entropy = $0$, Gini = $0$. Max impurity ($p=0.5$): Entropy = **$1.0$**, Gini = **$0.5$**. Decision trees are invariant to **monotonic feature scaling** (no normalization needed!).',
        },
        {
          type: 'math',
          title: 'Bias–Variance Decomposition (Squared Error)',
          content: r`\mathbb{E}\big[(y - \hat{f}(x))^2\big] = \underbrace{\big(\mathbb{E}[\hat{f}(x)] - f(x)\big)^2}_{\text{Bias}^2 \text{ (underfitting)}} + \underbrace{\text{Var}\big(\hat{f}(x)\big)}_{\text{Variance (overfitting)}} + \underbrace{\sigma^2}_{\text{Irreducible Noise}}`,
        },
        {
          type: 'list',
          items: [
            '**$k$-fold Cross-Validation:** Trains $k$ models, each using $\\frac{k-1}{k}$ of data. Common choice: $k = 5$ or $10$.',
            '**Leave-One-Out (LOO-CV):** Special case $k = n$. Very **low bias** (trains on $n-1$ samples), potentially **high variance** (training folds are nearly identical), and high compute ($n$ fits).',
          ],
        },
      ],
      questions: [
        {
          id: 'ml-tr-q1',
          sectionId: 'ml',
          lessonId: 'ml-trees-cv',
          type: 'NAT',
          marks: 2,
          difficulty: 'Easy',
          prompt:
            'A node contains 6 positive and 2 negative examples. What is its Gini impurity? (Round to 3 decimal places.)',
          correctAnswer: 0.375,
          natTolerance: 0.01,
          explanation:
            '$p_+ = 6/8 = 0.75$, $p_- = 2/8 = 0.25$. $\\text{Gini} = 1 - (0.75^2 + 0.25^2) = 1 - (0.5625 + 0.0625) = 0.375$.',
        },
      ],
    },
    {
      id: 'ml-nn',
      sectionId: 'ml',
      number: '6.5',
      title: 'Neural Networks: MLP & Feed-Forward Networks',
      summary:
        'Single perceptron (XOR limitation), multi-layer perceptron (MLP), activation functions (ReLU, sigmoid, tanh, softmax), parameter counting, and backpropagation.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Multi-layer perceptron', 'Feed-forward neural networks'],
      objectives: [
        'Count exact trainable parameters (weights + biases) in any MLP architecture.',
        'Compute forward pass outputs and backpropagation chain-rule gradients.',
        'Compare activation functions and vanishing gradient behavior.',
      ],
      blocks: [
        {
          type: 'list',
          items: [
            '**Single-layer Perceptron:** linear separator only — can solve AND, OR, NOT, but **CANNOT solve XOR**!',
            '**Universal Approximation Theorem:** An MLP with a single hidden layer of sufficient width and a non-linear activation can approximate any continuous function on a compact set.',
            '**Parameter count** between layer of size $n_{\\text{in}}$ and layer of size $n_{\\text{out}}$ (with biases): $(n_{\\text{in}} + 1) \\times n_{\\text{out}}$.',
          ],
        },
        {
          type: 'table',
          headers: ['Activation', 'Formula', 'Range', 'Derivative / Note'],
          rows: [
            ['**Sigmoid**', '$\\frac{1}{1+e^{-z}}$', '$(0, 1)$', '$\\sigma(1-\\sigma) \\le 0.25$ → **vanishing gradient**!'],
            ['**Tanh**', '$\\frac{e^z - e^{-z}}{e^z + e^{-z}}$', '$(-1, 1)$', 'Zero-centered; max deriv $1$'],
            ['**ReLU**', '$\\max(0, z)$', '$[0, \\infty)$', 'Deriv $1$ for $z>0$; risk of *dying ReLU*'],
            ['**Softmax**', '$\\frac{e^{z_k}}{\\sum_j e^{z_j}}$', '$(0,1), \\sum=1$', 'Multiclass output layer probabilities'],
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Removing Non-Linear Activations Collapses Depth',
          content:
            'A 100-layer neural network with only *linear* (identity) activations computes $W_{100}\\cdots W_1 x = W_{\\text{eff}} x$ — strictly equivalent to a **single linear layer**!',
        },
      ],
      questions: [
        {
          id: 'ml-nn-q1',
          sectionId: 'ml',
          lessonId: 'ml-nn',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'How many total trainable parameters (weights **and** biases) are in a fully connected MLP with architecture `4 → 6 → 3 → 2`?',
          correctAnswer: 59,
          explanation:
            'Layer 1: $(4 \\times 6) + 6 = 30$. Layer 2: $(6 \\times 3) + 3 = 21$. Layer 3: $(3 \\times 2) + 2 = 8$. Total $= 30 + 21 + 8 = 59$.',
        },
      ],
    },
    {
      id: 'ml-unsupervised',
      sectionId: 'ml',
      number: '6.6',
      title: 'Unsupervised Learning: Clustering & PCA',
      summary:
        'K-means, K-medoids, hierarchical clustering (agglomerative vs divisive, single/complete/average linkage), dendrograms, and Principal Component Analysis (PCA).',
      estimatedMinutes: 28,
      weightage: 'High',
      syllabusTags: ['K-means', 'K-medoids', 'Hierarchical clustering', 'Single-linkage', 'Complete-linkage', 'PCA'],
      objectives: [
        'Trace K-means iterations and compare K-means vs K-medoids (robustness to outliers).',
        'Build dendrograms using single-linkage (min), complete-linkage (max), and average-linkage.',
        'Compute principal components, eigenvalues, and explained variance ratio for PCA.',
      ],
      blocks: [
        {
          type: 'lab',
          labId: 'ml-playground',
          title: 'Interactive Lab — Switch to K-Means Clustering or PCA Principal Axis!',
        },
        {
          type: 'table',
          headers: ['Clustering Method', 'Cluster Distance / Center', 'Strengths / Weaknesses'],
          rows: [
            ['**K-Means**', 'Mean centroid; minimizes WCSS', 'Fast $O(nKId)$; sensitive to outliers & init; spherical clusters only'],
            ['**K-Medoids (PAM)**', 'Actual data point (**medoid**)', '**Robust to outliers**; works with any distance metric; slower'],
            ['**Single Linkage**', '$\\min_{a\\in A, b\\in B} d(a,b)$', 'Finds non-spherical shapes; suffers from **chaining effect**'],
            ['**Complete Linkage**', '$\\max_{a\\in A, b\\in B} d(a,b)$', 'Compact spherical clusters; sensitive to outliers'],
            ['**Average Linkage**', 'Mean pairwise distance', 'Balanced compromise between single & complete'],
          ],
        },
        {
          type: 'heading',
          content: 'Principal Component Analysis (PCA)',
        },
        {
          type: 'math',
          title: 'PCA Covariance & Explained Variance Ratio',
          content: r`\Sigma = \frac{1}{n} X_c^T X_c, \qquad \Sigma v_i = \lambda_i v_i, \qquad \text{EVR}(k) = \frac{\sum_{i=1}^{k} \lambda_i}{\sum_{j=1}^{d} \lambda_j}`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'PCA Golden Rules',
          content:
            '1. Always **mean-center** data first (and standardize if features have different units/scales!).\n2. Principal components are **pairwise orthogonal** unit eigenvectors of the covariance matrix.\n3. Maximizing projected variance $\\iff$ **minimizing orthogonal reconstruction error**!\n4. Total variance is preserved: $\\text{tr}(\\Sigma) = \\sum_{i=1}^d \\lambda_i$.',
        },
      ],
      questions: [
        {
          id: 'ml-un-q1',
          sectionId: 'ml',
          lessonId: 'ml-unsupervised',
          type: 'NAT',
          marks: 2,
          difficulty: 'Easy',
          prompt:
            'The eigenvalues of a $4 \\times 4$ covariance matrix are $5, 3, 1.5,$ and $0.5$. What percentage (%) of total variance is retained by the first **2** principal components?',
          correctAnswer: 80,
          explanation:
            'Total variance $= 5 + 3 + 1.5 + 0.5 = 10$. Top 2 capture $5 + 3 = 8$. Explained variance ratio $= (8/10) \\times 100\\% = 80\\%$.',
        },
      ],
    },
  ],
};
