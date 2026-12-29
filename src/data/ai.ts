import type { Section } from '../types/curriculum';

const r = String.raw;

export const aiSection: Section = {
  id: 'ai',
  number: 7,
  title: 'Artificial Intelligence',
  shortTitle: 'Artificial Intel.',
  description:
    'Uninformed search, informed (heuristic) search, adversarial search, propositional & predicate logic, Bayesian networks, variable elimination & sampling.',
  examWeight: '10–12% (High)',
  color: '#4f46e5',
  colorSoft: 'rgba(79, 70, 229, 0.1)',
  iconName: 'Sparkles',
  lessons: [
    {
      id: 'ai-uninformed',
      sectionId: 'ai',
      number: '7.1',
      title: 'Uninformed (Blind) Search Strategies',
      summary:
        'State-space search metrics (completeness, optimality, time, space) for BFS, DFS, DLS, Iterative Deepening (IDS), Uniform Cost Search (UCS), and Bidirectional search.',
      estimatedMinutes: 22,
      weightage: 'High',
      syllabusTags: ['Uninformed search', 'BFS', 'DFS', 'UCS', 'IDS'],
      objectives: [
        'Compare completeness, optimality, time, and space complexities across all blind search strategies.',
        'Explain why IDS achieves BFS optimality with DFS linear space.',
        'Know when BFS is optimal vs when UCS is required.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Strategy', 'Complete?', 'Optimal?', 'Time', 'Space'],
          rows: [
            ['**BFS** (FIFO)', 'Yes ($b$ finite)', 'Yes (unit cost)', '$O(b^d)$', '$O(b^d)$'],
            ['**DFS** (LIFO)', 'No (infinite/cycles)', 'No', '$O(b^m)$', '**$O(bm)$**'],
            ['**DLS** (limit $l$)', 'No (if $d>l$)', 'No', '$O(b^l)$', '$O(bl)$'],
            ['**IDS** (DLS $l=0,1,\\dots$)', 'Yes', 'Yes (unit cost)', '$O(b^d)$', '**$O(bd)$**'],
            ['**UCS** (min $g(n)$)', 'Yes ($\\epsilon>0$)', '**Yes** (any $\\ge 0$ cost)', '$O(b^{1+\\lfloor C^*/\\epsilon\\rfloor})$', '$O(b^{1+\\lfloor C^*/\\epsilon\\rfloor})$'],
            ['**Bidirectional**', 'Yes', 'Yes (unit cost)', '$O(b^{d/2})$', '$O(b^{d/2})$'],
          ],
        },
        {
          type: 'callout',
          variant: 'intuition',
          title: 'Why IDS Is Surprisingly Cheap',
          content:
            'In an exponential tree with branching factor $b$, the vast majority of nodes live on the **bottom level** $d$. Repeating levels $0, 1, \\dots, d-1$ adds only a constant factor (~$\\frac{b}{b-1}$) to runtime while slashing memory from exponential $O(b^d)$ down to linear $O(bd)$!',
        },
      ],
      questions: [
        {
          id: 'ai-u-q1',
          sectionId: 'ai',
          lessonId: 'ai-uninformed',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'Which uninformed search strategy is **both optimal (for general positive edge costs) and complete**?',
          options: ['Depth-First Search (DFS)', 'Depth-Limited Search (DLS)', 'Uniform Cost Search (UCS)', 'Iterative Deepening DFS'],
          correctAnswer: 2,
          explanation:
            'UCS expands nodes in order of lowest cumulative path cost $g(n)$, making it complete and optimal for arbitrary positive step costs.',
        },
      ],
    },
    {
      id: 'ai-informed',
      sectionId: 'ai',
      number: '7.2',
      title: 'Informed (Heuristic) Search: Greedy Best-First & A*',
      summary:
        'Evaluation functions f(n) = g(n) + h(n), admissibility, consistency (monotonicity), heuristic dominance, and tree vs graph A* optimality.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Informed search', 'A* search', 'Admissible heuristic', 'Consistent heuristic'],
      objectives: [
        'Distinguish admissible vs consistent heuristics and prove consistency $\\implies$ admissibility.',
        'Trace A* open/closed sets and explain why A* is optimally efficient.',
        'Compare heuristic dominance ($h_2(n) \\ge h_1(n)$).',
      ],
      blocks: [
        {
          type: 'lab',
          labId: 'ai-search',
          title: 'Interactive Lab — Compare A*, Greedy, BFS & DFS on a Live Grid!',
        },
        {
          type: 'math',
          title: 'Admissibility & Consistency (Triangle Inequality)',
          content: r`\text{Admissible: } 0 \le h(n) \le h^*(n) \qquad\qquad \text{Consistent: } h(n) \le c(n, a, n') + h(n'),\;\; h(G)=0`,
        },
        {
          type: 'list',
          items: [
            '**Greedy Best-First** ($f(n) = h(n)$): fast, but neither complete (in infinite spaces) nor optimal.',
            '**A\\* Tree Search** is optimal if $h(n)$ is **admissible**.',
            '**A\\* Graph Search** (with closed list) is optimal if $h(n)$ is **consistent** (monotonic — $f(n)$ is non-decreasing along every path!).',
            '**Dominance:** If both $h_1, h_2$ are admissible and $h_2(n) \\ge h_1(n)\\;\\forall n$, then $h_2$ **dominates** $h_1$ and expands fewer (or equal) nodes!',
            '**Max of admissible heuristics:** $h(n) = \\max(h_1(n), h_2(n))$ is also admissible and dominates both!',
          ],
        },
      ],
      questions: [
        {
          id: 'ai-inf-q1',
          sectionId: 'ai',
          lessonId: 'ai-informed',
          type: 'MSQ',
          marks: 2,
          difficulty: 'Medium',
          prompt: 'Which statements about A* search heuristics are TRUE?',
          options: [
            'Every consistent heuristic is also admissible.',
            'If $h(n) = 0$ for all $n$, A* reduces to Uniform Cost Search (UCS).',
            'If $h_1$ and $h_2$ are admissible, then $h_1(n) + h_2(n)$ is always admissible.',
            'If $h_1$ and $h_2$ are admissible, then $\\max(h_1(n), h_2(n))$ is always admissible.',
          ],
          correctAnswer: [0, 1, 3],
          explanation:
            'Consistent $\\implies$ admissible (True). $h=0 \\implies f=g \\implies$ UCS (True). Sum can overestimate $h^*$ (False). Max never overestimates $h^*$ (True).',
        },
      ],
    },
    {
      id: 'ai-adversarial',
      sectionId: 'ai',
      number: '7.3',
      title: 'Adversarial Search: Minimax & Alpha-Beta Pruning',
      summary:
        'Zero-sum two-player games, Minimax backups, α-β cutoff rules, move ordering, and best/worst-case node expansion.',
      estimatedMinutes: 24,
      weightage: 'High',
      syllabusTags: ['Adversarial search', 'Minimax', 'Alpha-beta pruning'],
      objectives: [
        'Propagate values upward in Minimax trees accurately.',
        'Trace $\\alpha$ (MAX lower bound) and $\\beta$ (MIN upper bound) and identify every pruned branch.',
        'Know exact best-case time complexity of $\\alpha$-$\\beta$ pruning: $O(b^{m/2})$.',
      ],
      blocks: [
        {
          type: 'list',
          items: [
            '**Minimax:** MAX maximizes utility, MIN minimizes utility. Time $O(b^m)$, Space $O(bm)$.',
            '**$\\alpha$ (Alpha):** best (highest) value found so far along the path for **MAX** (starts at $-\\infty$).',
            '**$\\beta$ (Beta):** best (lowest) value found so far along the path for **MIN** (starts at $+\\infty$).',
            '**Pruning condition:** Stop expanding remaining siblings whenever **$\\alpha \\ge \\beta$**!',
            '**Guarantee:** Alpha-beta pruning always returns the **exact same root value & optimal move** as full Minimax.',
            '**Optimal move ordering:** reduces time from $O(b^m)$ down to **$O(b^{m/2})$** — effectively doubling the searchable depth!',
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Does Pruning Depend on Left-to-Right Leaf Order?',
          content:
            'YES! The *final root minimax value* never changes, but the *number of nodes pruned* depends heavily on the order in which branches are evaluated. Exploring MAX’s highest-value moves and MIN’s lowest-value moves first maximizes pruning.',
        },
      ],
      questions: [
        {
          id: 'ai-adv-q1',
          sectionId: 'ai',
          lessonId: 'ai-adversarial',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'With perfect move ordering, alpha-beta pruning reduces the worst-case time complexity $O(b^m)$ of Minimax to:',
          options: ['$O(b \\log m)$', '$O(b^{m/2})$', '$O((b/2)^m)$', '$O(m^b)$'],
          correctAnswer: 1,
          explanation:
            'With ideal move ordering, $\\alpha$-$\\beta$ pruning examines roughly $O(b^{m/2})$ nodes, doubling the reachable search depth.',
        },
      ],
    },
    {
      id: 'ai-logic',
      sectionId: 'ai',
      number: '7.4',
      title: 'Propositional Logic & Predicate (First-Order) Logic',
      summary:
        'Connectives, tautology/satisfiability/validity, CNF conversion, inference rules (Modus Ponens, Resolution), quantifiers, unification, and Skolemization.',
      estimatedMinutes: 28,
      weightage: 'High',
      syllabusTags: ['Propositional logic', 'Predicate logic'],
      objectives: [
        'Simplify logical formulas using De Morgan’s laws, implication elimination, and contrapositive.',
        'Translate English sentences with $\\forall$ and $\\exists$ accurately into FOL.',
        'Apply resolution refutation and find Most General Unifiers (MGU).',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Essential Logical Equivalences',
          content: r`P \to Q \;\equiv\; \neg P \lor Q \;\equiv\; \neg Q \to \neg P, \qquad \neg(P \land Q) \equiv \neg P \lor \neg Q, \qquad \neg \forall x\, P(x) \equiv \exists x\, \neg P(x)`,
        },
        {
          type: 'list',
          items: [
            '**Validity (Tautology):** true under *all* interpretations. **Satisfiable:** true under *at least one*. **Unsatisfiable:** false under *all*.',
            '**Entailment:** $KB \\models \\alpha \\iff (KB \\land \\neg \\alpha)$ is **unsatisfiable** (basis of **Resolution Refutation**!).',
            '**FOL Translation Rule:** $\\forall$ pairs with **$ \\to $** (implication), whereas $\\exists$ pairs with **$\\land$** (conjunction)! *(Never write $\\forall x (\\text{Dog}(x) \\land \\text{Friendly}(x))$!)*',
            '**Resolution Rule:** From $(A \\lor L)$ and $(B \\lor \\neg L)$, infer $(A \\lor B)$. Deriving the **empty clause $\\square$** proves contradiction.',
            '**Occurs Check in Unification:** $x$ cannot unify with $f(x)$ (would create an infinite term).',
          ],
        },
      ],
      questions: [
        {
          id: 'ai-lg-q1',
          sectionId: 'ai',
          lessonId: 'ai-logic',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'Which formula correctly translates: "Some student likes every course"?',
          options: [
            '$\\forall s\\, \\exists c\\, (\\text{Student}(s) \\land \\text{Course}(c) \\to \\text{Likes}(s,c))$',
            '$\\exists s\\, (\\text{Student}(s) \\land \\forall c\\, (\\text{Course}(c) \\to \\text{Likes}(s,c)))$',
            '$\\forall c\\, (\\text{Course}(c) \\land \\exists s\\, (\\text{Student}(s) \\to \\text{Likes}(s,c)))$',
            '$\\exists s\\, \\exists c\\, (\\text{Student}(s) \\to \\text{Likes}(s,c))$',
          ],
          correctAnswer: 1,
          explanation:
            '"Some student" uses $\\exists s (\\text{Student}(s) \\land \\dots)$ and "every course" uses $\\forall c (\\text{Course}(c) \\to \\text{Likes}(s,c))$.',
        },
      ],
    },
    {
      id: 'ai-bnet',
      sectionId: 'ai',
      number: '7.5',
      title: 'Bayesian Networks, Conditional Independence & d-Separation',
      summary:
        'Factorizing joint distributions via DAGs, Markov blanket, parameter counting savings, and the 3 canonical d-separation triples (chain, fork, collider).',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Conditional independence representation', 'Bayesian networks'],
      objectives: [
        'Write the factorized joint distribution from any Bayesian network DAG.',
        'Count independent CPT parameters saved by a Bayesian network.',
        'Determine active vs blocked trails using **d-separation** (including the V-structure/explaining-away rule!).',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Joint Factorization & Markov Property',
          content: r`P(X_1, \dots, X_n) = \prod_{i=1}^{n} P\big(X_i \mid \text{Parents}(X_i)\big)`,
        },
        {
          type: 'table',
          headers: ['3-Node Structure', 'Edge Pattern', 'Middle Node Unobserved', 'Middle Node Observed ($Z$)'],
          rows: [
            ['**Causal Chain**', '$X \\to Z \\to Y$', 'Active (dependent)', '**Blocked** ($X \\perp Y \\mid Z$)'],
            ['**Common Cause (Fork)**', '$X \\leftarrow Z \\to Y$', 'Active (dependent)', '**Blocked** ($X \\perp Y \\mid Z$)'],
            ['**Common Effect (Collider / V-structure)**', '$X \\to Z \\leftarrow Y$', '**Blocked** ($X \\perp Y$!)', '**ACTIVE!** (explaining away!)'],
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Collider Rule — Observing a Descendant Also Opens the Path!',
          content:
            'In a V-structure $X \\to Z \\leftarrow Y$, $X$ and $Y$ are *marginally independent*, yet observing $Z$ **OR ANY descendant of $Z$** makes $X$ and $Y$ **dependent** (the famous "explaining away" phenomenon).',
        },
        {
          type: 'paragraph',
          content:
            '**Markov Blanket** of node $X$: its **parents**, its **children**, and its **children’s other parents (spouses)**. Conditioned on its Markov blanket, $X$ is independent of the entire rest of the network.',
        },
      ],
      questions: [
        {
          id: 'ai-bn-q1',
          sectionId: 'ai',
          lessonId: 'ai-bnet',
          type: 'NAT',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'A Bayesian network has 5 **boolean** variables. Suppose each node has at most 2 parents: $A$ (0), $B$ (0), $C$ (parents $A,B$), $D$ (parent $C$), $E$ (parent $C$). How many independent probability parameters are needed to specify all CPTs?',
          correctAnswer: 10,
          explanation:
            '$A$: $2^0 = 1$. $B$: $2^0 = 1$. $C$: $2^2 = 4$. $D$: $2^1 = 2$. $E$: $2^1 = 2$. Total $= 1 + 1 + 4 + 2 + 2 = 10$ (vs $2^5 - 1 = 31$ for a full joint table!).',
        },
      ],
    },
    {
      id: 'ai-inference',
      sectionId: 'ai',
      number: '7.6',
      title: 'Exact Inference (Variable Elimination) & Approximate Inference (Sampling)',
      summary:
        'Factor join/marginalization in Variable Elimination, elimination ordering & treewidth, Prior Sampling, Rejection Sampling, Likelihood Weighting, and Gibbs Sampling (MCMC).',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Exact inference', 'Variable elimination', 'Approximate inference', 'Sampling'],
      objectives: [
        'Trace Variable Elimination step-by-step (restrict evidence, join factors, sum out hidden variable).',
        'Compare Prior, Rejection, Likelihood Weighting, and Gibbs sampling.',
        'Explain why Likelihood Weighting beats Rejection Sampling on rare evidence.',
      ],
      blocks: [
        { type: 'heading', content: 'Exact Inference: Variable Elimination (VE)' },
        {
          type: 'paragraph',
          content:
            'Instead of building the giant full joint distribution first, **Variable Elimination** pushes sums *inside* products — multiplying only the factors mentioning a hidden variable $H$ and immediately summing $H$ out. Complexity is exponential in the size of the **largest intermediate factor** (induced treewidth), which depends heavily on **elimination ordering**.',
        },
        { type: 'heading', content: 'Approximate Inference: Sampling Methods' },
        {
          type: 'table',
          headers: ['Sampling Method', 'Handles Evidence?', 'Consistent?', 'Key Limitation'],
          rows: [
            ['**Prior Sampling**', 'No (ignores $e$)', 'Yes', 'Samples full joint in topological order'],
            ['**Rejection Sampling**', 'Discards mismatches', 'Yes', 'Wastes almost all samples if $P(e)$ is **rare**!'],
            ['**Likelihood Weighting**', 'Fixes $E=e$, weights by $\\prod P(e_i\\mid \\text{pa}(e_i))$', 'Yes', 'Evidence only guides *downstream* nodes; weight degeneracy'],
            ['**Gibbs Sampling (MCMC)**', 'Fixes $E=e$, resamples each non-evidence var from its **Markov blanket**', 'Yes (stationary dist)', 'Samples are correlated; needs burn-in'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Markov Blanket Makes Gibbs Sampling Local & Fast',
          content:
            'In Gibbs sampling, updating variable $X_i$ only requires sampling from $P(X_i \\mid \\text{MB}(X_i)) \\propto P(X_i \\mid \\text{parents}(X_i)) \\prod_{Y \\in \\text{children}(X_i)} P(Y \\mid \\text{parents}(Y))$.',
        },
      ],
      questions: [
        {
          id: 'ai-in-q1',
          sectionId: 'ai',
          lessonId: 'ai-inference',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Medium',
          prompt:
            'In a Bayesian network, why is **Likelihood Weighting** generally preferred over **Rejection Sampling** when computing $P(Q \\mid e)$ for rare evidence $e$?',
          options: [
            'Likelihood weighting is an exact inference method',
            'It fixes evidence variables and assigns weights, so NO samples are wasted/discarded',
            'It only needs to sample query variable $Q$',
            'It ignores CPTs of evidence variables completely',
          ],
          correctAnswer: 1,
          explanation:
            'Rejection sampling throws away every sample inconsistent with $e$, wasting almost everything when $P(e)$ is tiny. Likelihood weighting clamps evidence nodes and weights each sample by the likelihood of the evidence.',
        },
      ],
    },
  ],
};
