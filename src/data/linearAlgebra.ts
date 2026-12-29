import type { Section } from '../types/curriculum';

const r = String.raw;

export const linearAlgebraSection: Section = {
  id: 'linear-algebra',
  number: 2,
  title: 'Linear Algebra',
  shortTitle: 'Linear Algebra',
  description:
    'Vector spaces, subspaces, linear independence, projections, special matrices, quadratic forms, Gaussian elimination, rank-nullity, eigenvalues, LU & SVD.',
  examWeight: '12–15% (High)',
  color: '#7c3aed',
  colorSoft: 'rgba(124, 58, 237, 0.1)',
  iconName: 'Grid3x3',
  lessons: [
    {
      id: 'la-vectors',
      sectionId: 'linear-algebra',
      number: '2.1',
      title: 'Vector Spaces, Subspaces, Linear Independence & Projections',
      summary:
        'Vector space axioms, subspace test, span, basis, dimension, inner products, orthogonality, Gram-Schmidt, and orthogonal projections.',
      estimatedMinutes: 25,
      weightage: 'Core',
      syllabusTags: ['Vector spaces', 'Subspaces', 'Linear independence', 'Projections'],
      objectives: [
        'Test whether a subset is a valid subspace in seconds.',
        'Determine linear independence, basis, and dimension of vector sets.',
        'Compute orthogonal projections onto vectors and subspaces.',
      ],
      blocks: [
        { type: 'heading', content: 'Subspace Test' },
        {
          type: 'paragraph',
          content:
            'A non-empty subset $W$ of a vector space $V$ is a **subspace** iff it is closed under addition and scalar multiplication (equivalently: $\\mathbf{0} \\in W$ and $\\alpha u + \\beta v \\in W$ for all $u,v \\in W$ and scalars $\\alpha,\\beta$).',
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Fast Subspace Rejection Test',
          content:
            'Check if the **zero vector $\\mathbf{0}$** is in $W$ first! Affine lines like $x + y = 1$, quadratic constraints like $x^2 + y^2 \\le 1$, or unions of subspaces (e.g., $xy = 0$) are **NOT** subspaces.',
        },
        { type: 'heading', content: 'Linear Independence, Basis & Dimension' },
        {
          type: 'list',
          items: [
            'Vectors $v_1,\\dots,v_k$ are **linearly independent** iff $c_1 v_1 + \\cdots + c_k v_k = \\mathbf{0} \\implies c_1 = \\cdots = c_k = 0$.',
            'A **basis** is a linearly independent set that spans $V$. Every basis of $V$ has the same size, called $\\dim(V)$.',
            'In $\\mathbb{R}^n$, any set of more than $n$ vectors is automatically linearly **dependent**.',
            'For matrices: $n$ vectors in $\\mathbb{R}^n$ form a basis iff $\\det([v_1\\ \\cdots\\ v_n]) \\neq 0$.',
          ],
        },
        { type: 'heading', content: 'Orthogonal Projections' },
        {
          type: 'math',
          title: 'Projection onto a vector a and onto column space C(A)',
          content: r`\text{proj}_{a}(b) = \frac{a^T b}{a^T a}\,a, \qquad p = A\hat{x} = A(A^T A)^{-1} A^T b`,
        },
        {
          type: 'paragraph',
          content:
            'The residual error vector $e = b - p$ is always **orthogonal** to the subspace onto which you projected ($A^T(b - A\\hat{x}) = 0$). This directly yields the **Normal Equations** used in linear regression!',
        },
      ],
      questions: [
        {
          id: 'la-v-q1',
          sectionId: 'linear-algebra',
          lessonId: 'la-vectors',
          type: 'MSQ',
          marks: 1,
          difficulty: 'Easy',
          prompt: 'Which of the following subsets of $\\mathbb{R}^3$ are valid subspaces?',
          options: [
            '$\\{(x, y, z) : 2x - y + 3z = 0\\}$',
            '$\\{(x, y, z) : x + y + z = 1\\}$',
            '$\\{(x, y, z) : x = 2y\\}$',
            '$\\{(x, y, z) : x \\ge 0, y \\ge 0, z \\ge 0\\}$',
          ],
          correctAnswer: [0, 2],
          explanation:
            'Homogeneous linear equations pass through $(0,0,0)$ and are closed under linear combos (0 and 2 are subspaces). Option 1 misses the origin; option 3 fails closure under negative scalar multiplication.',
        },
      ],
    },
    {
      id: 'la-special',
      sectionId: 'linear-algebra',
      number: '2.2',
      title: 'Special Matrices & Quadratic Forms',
      summary:
        'Projection, orthogonal, idempotent, symmetric, skew-symmetric, partition matrices, and definiteness of quadratic forms.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Projection matrix', 'Orthogonal matrix', 'Idempotent matrix', 'Partition matrix', 'Quadratic forms'],
      objectives: [
        'Recognize algebraic and eigenvalue signatures of orthogonal, projection, and idempotent matrices.',
        'Compute block/partition matrix inverses and determinants (Schur complement).',
        'Classify quadratic forms $x^T A x$ as PD, PSD, ND, NSD, or indefinite.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Matrix Type', 'Defining Equation', 'Eigenvalues', 'Key Properties'],
          rows: [
            ['**Symmetric**', '$A^T = A$', 'All **real**', 'Orthogonal eigenvectors for distinct $\\lambda$'],
            ['**Skew-Symmetric**', '$A^T = -A$', '$0$ or purely imaginary', 'Diagonal is all $0$; odd-dim $\\det(A)=0$'],
            ['**Orthogonal**', '$Q^T Q = I$ ($Q^{-1}=Q^T$)', '$|\\lambda| = 1$', 'Preserves norms & angles; $\\det(Q) = \\pm 1$'],
            ['**Idempotent**', '$A^2 = A$', 'Only **$0$ and $1$**', '$\\text{rank}(A) = \\text{tr}(A)$!'],
            ['**Projection (orth.)**', '$P^2 = P$ and $P^T = P$', 'Only **$0$ and $1$**', '$P = A(A^TA)^{-1}A^T$; $I-P$ also projects'],
            ['**Involutory**', '$A^2 = I$', 'Only **$+1$ and $-1$**', '$A^{-1} = A$'],
          ],
        },
        { type: 'heading', content: 'Partition (Block) Matrices' },
        {
          type: 'math',
          title: 'Block Triangular Determinant & Schur Complement',
          content: r`\det\begin{bmatrix} A & B \\ 0 & D \end{bmatrix} = \det(A)\det(D), \qquad \det\begin{bmatrix} A & B \\ C & D \end{bmatrix} = \det(A)\det(D - CA^{-1}B)`,
        },
        { type: 'heading', content: 'Quadratic Forms & Definiteness' },
        {
          type: 'paragraph',
          content:
            'A **quadratic form** is $Q(x) = x^T A x$ where $A$ is replaced by its symmetric part $\\frac{A+A^T}{2}$ without changing $Q(x)$. Definiteness depends on the eigenvalues of symmetric $A$ (or Sylvester’s criterion using leading principal minors $\\Delta_k$):',
        },
        {
          type: 'list',
          items: [
            '**Positive Definite (PD):** $x^T A x > 0\\;\\forall x\\neq 0 \\iff$ all $\\lambda_i > 0 \\iff$ all leading principal minors $\\Delta_k > 0$.',
            '**Positive Semi-Definite (PSD):** $x^T A x \\ge 0 \\iff$ all $\\lambda_i \\ge 0$ (e.g., covariance matrices, $X^T X$, Gram matrices).',
            '**Negative Definite (ND):** all $\\lambda_i < 0 \\iff$ signs of $\\Delta_1, \\Delta_2, \\Delta_3, \\dots$ alternate $-, +, -, +\\dots$',
            '**Indefinite:** both positive and negative eigenvalues (saddle point in optimization!).',
          ],
        },
      ],
      questions: [
        {
          id: 'la-sp-q1',
          sectionId: 'linear-algebra',
          lessonId: 'la-special',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'If $P$ is a $5 \\times 5$ idempotent matrix with $\\text{trace}(P) = 3$, what is the rank of $I - P$?',
          correctAnswer: 2,
          explanation:
            'For an idempotent matrix, $\\text{rank}(P) = \\text{tr}(P) = 3$. Also $I - P$ is idempotent with $\\text{tr}(I - P) = 5 - 3 = 2$, so $\\text{rank}(I - P) = 2$.',
        },
      ],
    },
    {
      id: 'la-systems',
      sectionId: 'linear-algebra',
      number: '2.3',
      title: 'Systems of Linear Equations, Gaussian Elimination & Rank-Nullity',
      summary:
        'Solving Ax = b, consistency conditions (Rouché–Capelli), four fundamental subspaces, and the Rank-Nullity theorem.',
      estimatedMinutes: 22,
      weightage: 'High',
      syllabusTags: ['Systems of linear equations', 'Gaussian elimination', 'Rank', 'Nullity'],
      objectives: [
        'Classify any system $Ax = b$ as no solution, unique solution, or infinitely many solutions.',
        'Apply Gaussian elimination to find Row Echelon Form (REF) and pivot/free variables.',
        'Use Rank-Nullity and the four fundamental subspaces.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Rouché–Capelli Theorem for Ax = b (A is m × n)',
          content: r`\text{Inconsistent: } \text{rank}(A) < \text{rank}([A\mid b]) \qquad\text{Unique: } \text{rank}(A) = \text{rank}([A\mid b]) = n`,
        },
        {
          type: 'paragraph',
          content:
            'When $\\text{rank}(A) = \\text{rank}([A\\mid b]) = r < n$, the system has **infinitely many solutions** with $n - r$ free variables (parameters). For a **homogeneous** system $Ax = 0$, $x=0$ is always a solution; non-trivial solutions exist iff $r < n$.',
        },
        {
          type: 'math',
          title: 'Rank–Nullity Theorem',
          content: r`\text{rank}(A) + \text{nullity}(A) = n \quad (\text{number of columns})`,
        },
        {
          type: 'callout',
          variant: 'definition',
          title: 'The Four Fundamental Subspaces (Strang)',
          content:
            'For an $m \\times n$ matrix $A$ of rank $r$: Column space $C(A)$ has dim $r$; Row space $C(A^T)$ has dim $r$; Null space $N(A)$ has dim $n - r$; Left null space $N(A^T)$ has dim $m - r$. Moreover, $N(A) \\perp C(A^T)$ and $N(A^T) \\perp C(A)$.',
        },
        {
          type: 'list',
          items: [
            '$\\text{rank}(A) = \\text{rank}(A^T) = \\text{rank}(A^T A) = \\text{rank}(A A^T)$.',
            '$\\text{rank}(AB) \\le \\min(\\text{rank}(A), \\text{rank}(B))$.',
            '$\\text{rank}(A + B) \\le \\text{rank}(A) + \\text{rank}(B)$.',
          ],
        },
      ],
      questions: [
        {
          id: 'la-sy-q1',
          sectionId: 'linear-algebra',
          lessonId: 'la-systems',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'A $4 \\times 7$ matrix $A$ has rank $3$. What is the dimension of its null space $\\text{nullity}(A)$?',
          correctAnswer: 4,
          explanation: 'By Rank–Nullity, $\\text{rank}(A) + \\text{nullity}(A) = n = 7 \\implies \\text{nullity}(A) = 7 - 3 = 4$.',
        },
      ],
    },
    {
      id: 'la-eigen',
      sectionId: 'linear-algebra',
      number: '2.4',
      title: 'Determinants, Eigenvalues, Eigenvectors & Diagonalization',
      summary:
        'Properties of determinants, characteristic polynomial, trace/det shortcuts, Cayley-Hamilton theorem, algebraic vs geometric multiplicity.',
      estimatedMinutes: 28,
      weightage: 'High',
      syllabusTags: ['Determinant', 'Eigenvalues', 'Eigenvectors'],
      objectives: [
        'Use trace and determinant identities to solve eigenvalue problems without expanding cubics.',
        'Apply Cayley–Hamilton to compute high powers and inverses of matrices.',
        'Determine when a matrix is diagonalizable (AM vs GM).',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Eigenvalue Equation & Golden Identities',
          content: r`Av = \lambda v, \qquad \det(A - \lambda I) = 0, \qquad \sum_{i=1}^n \lambda_i = \text{tr}(A), \qquad \prod_{i=1}^n \lambda_i = \det(A)`,
        },
        {
          type: 'lab',
          labId: 'linear-algebra',
          title: 'Interactive Lab — 2D Matrix Transform, Eigenvectors & Singular Values',
        },
        {
          type: 'table',
          headers: ['Transformation of $A$', 'New Eigenvalues'],
          rows: [
            ['$A^k$ (integer $k \\ge 1$)', '$\\lambda_i^k$'],
            ['$A^{-1}$ (if invertible)', '$1 / \\lambda_i$'],
            ['$A + cI$', '$\\lambda_i + c$'],
            ['$cA$', '$c\\lambda_i$'],
            ['$A^T$ or $P^{-1}AP$ (similar)', 'Same $\\lambda_i$'],
            ['Rank-1 matrix $uv^T$', '$v^Tu$ (once) and $0$ ($n-1$ times)'],
          ],
        },
        {
          type: 'callout',
          variant: 'theorem',
          title: 'Cayley–Hamilton & Diagonalizability',
          content:
            'Every square matrix satisfies its own characteristic equation $p(A) = 0$. A matrix is **diagonalizable** ($A = PDP^{-1}$) iff it has $n$ linearly independent eigenvectors, i.e., for every eigenvalue, **Geometric Multiplicity (GM) = Algebraic Multiplicity (AM)**. Every symmetric matrix is *orthogonally* diagonalizable: $A = Q\\Lambda Q^T$.',
        },
      ],
      questions: [
        {
          id: 'la-eg-q1',
          sectionId: 'linear-algebra',
          lessonId: 'la-eigen',
          type: 'NAT',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'A $3 \\times 3$ matrix $A$ has eigenvalues $2, -1,$ and $3$. What is the determinant of $A^2 + I$?',
          correctAnswer: 100,
          explanation:
            'Eigenvalues of $A^2 + I$ are $\\lambda_i^2 + 1$: $2^2+1=5$, $(-1)^2+1=2$, $3^2+1=10$. Determinant = product $= 5 \\times 2 \\times 10 = 100$.',
        },
      ],
    },
    {
      id: 'la-decomp',
      sectionId: 'linear-algebra',
      number: '2.5',
      title: 'LU Decomposition & Singular Value Decomposition (SVD)',
      summary:
        'Factoring matrices into L and U via elimination, full vs reduced SVD, relationship to eigenvalues, low-rank approximation (Eckart–Young), and pseudoinverse.',
      estimatedMinutes: 26,
      weightage: 'High',
      syllabusTags: ['LU decomposition', 'SVD', 'Singular Value Decomposition'],
      objectives: [
        'Compute LU factorization of small matrices and know when row pivoting ($PA = LU$) is required.',
        'Compute singular values, left/right singular vectors, and rank from SVD.',
        'Explain SVD’s connection to PCA and optimal low-rank approximation.',
      ],
      blocks: [
        { type: 'heading', content: 'LU Decomposition' },
        {
          type: 'paragraph',
          content:
            'Any square matrix (with non-zero leading principal minors) can be factored as $A = LU$, where $L$ is **unit lower triangular** (1s on diagonal, multipliers below) and $U$ is **upper triangular** (the row echelon form). Solving $Ax = b$ reduces to two fast $O(n^2)$ substitutions: $Ly = b$ (forward) then $Ux = y$ (backward). With partial pivoting, $PA = LU$ exists for every invertible matrix.',
        },
        { type: 'heading', content: 'Singular Value Decomposition (SVD)' },
        {
          type: 'paragraph',
          content:
            'Unlike eigendecomposition (square matrices only), **SVD exists for EVERY real $m \\times n$ matrix** $A$:',
        },
        {
          type: 'math',
          title: 'SVD Factorization',
          content: r`A = U \Sigma V^T = \sum_{i=1}^{r} \sigma_i u_i v_i^T, \qquad \sigma_1 \ge \sigma_2 \ge \cdots \ge \sigma_r > 0`,
        },
        {
          type: 'list',
          items: [
            '$U$ ($m\\times m$) is orthogonal; its columns are eigenvectors of $AA^T$ (**left singular vectors**).',
            '$V$ ($n\\times n$) is orthogonal; its columns are eigenvectors of $A^TA$ (**right singular vectors**).',
            '$\\Sigma$ ($m\\times n$) is diagonal with non-negative **singular values** $\\sigma_i = \\sqrt{\\lambda_i(A^TA)}$.',
            'Number of strictly positive singular values = $\\text{rank}(A)$.',
            '**Frobenius norm:** $\\|A\\|_F = \\sqrt{\\sum_i \\sigma_i^2}$. **Spectral norm (2-norm):** $\\|A\\|_2 = \\sigma_1$.',
            '**Eckart–Young Theorem:** Keeping the top-$k$ terms $A_k = \\sum_{i=1}^k \\sigma_i u_i v_i^T$ gives the best rank-$k$ approximation in both Frobenius and spectral norms!',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'SVD ↔ PCA Connection',
          content:
            'If $X$ is a **mean-centered** data matrix ($n$ samples $\\times$ $d$ features), its SVD $X = U\\Sigma V^T$ gives the covariance matrix $\\frac{1}{n}X^TX = V \\frac{\\Sigma^2}{n} V^T$. So the columns of $V$ are the exact **principal components**!',
        },
      ],
      questions: [
        {
          id: 'la-sv-q1',
          sectionId: 'linear-algebra',
          lessonId: 'la-decomp',
          type: 'NAT',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'A matrix $A$ has non-zero singular values $6$ and $8$. What is the Frobenius norm $\\|A\\|_F$?',
          correctAnswer: 10,
          explanation:
            '$\\|A\\|_F = \\sqrt{\\sigma_1^2 + \\sigma_2^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.',
        },
      ],
    },
  ],
};
