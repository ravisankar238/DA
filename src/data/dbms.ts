import type { Section } from '../types/curriculum';

const r = String.raw;

export const dbmsSection: Section = {
  id: 'dbms',
  number: 5,
  title: 'Database Management & Warehousing',
  shortTitle: 'DBMS & Warehouse',
  description:
    'ER model, relational model, relational algebra, tuple calculus, SQL, integrity constraints, normal forms, file org/indexing, data transformation & warehousing.',
  examWeight: '10–12% (High)',
  color: '#0891b2',
  colorSoft: 'rgba(8, 145, 178, 0.1)',
  iconName: 'Database',
  lessons: [
    {
      id: 'db-er-ra',
      sectionId: 'dbms',
      number: '5.1',
      title: 'ER Model, Relational Algebra & Tuple Relational Calculus',
      summary:
        'Entities, weak entities, cardinality ratios, ER-to-table reduction rules, relational algebra operators (σ, π, ⋈, ÷), and TRC safety.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['ER-model', 'Relational model', 'Relational algebra', 'Tuple calculus'],
      objectives: [
        'Find the minimum number of tables needed to represent an ER diagram.',
        'Translate complex English queries into Relational Algebra using division ($\\div$) and joins.',
        'Distinguish TRC universal vs existential quantifiers and safe expressions.',
      ],
      blocks: [
        { type: 'heading', content: 'ER-to-Relational Table Reduction Rules' },
        {
          type: 'table',
          headers: ['Relationship Type', 'Participation', 'Minimum Tables'],
          rows: [
            ['$1:1$', 'Partial / Partial', '3 tables (or 2 by merging into one entity)'],
            ['$1:1$', 'Total on one side', '**2 tables** (merge into total-participation side)'],
            ['$1:N$ (many on $N$)', 'Partial on $N$', '**2 tables** (put PK of $1$-side as FK in $N$-side)'],
            ['$M:N$', 'Any', '**3 tables** (junction table holds both PKs)'],
            ['Weak entity $W$ with owner $E$', 'Total on $W$', '**2 tables** (PK of $W$ = PK of $E$ + partial key)'],
            ['Multivalued attribute', '—', 'Separate table (entity PK + attribute)'],
          ],
        },
        { type: 'heading', content: 'Relational Algebra Operators' },
        {
          type: 'list',
          items: [
            '**Selection $\\sigma_P(R)$:** horizontal filter (rows). Commutative: $\\sigma_{P_1}(\\sigma_{P_2}(R)) = \\sigma_{P_2}(\\sigma_{P_1}(R))$.',
            '**Projection $\\pi_A(R)$:** vertical filter (columns). *Set semantics:* automatically removes duplicates!',
            '**Cross Product $R \\times S$:** $|R|\\cdot |S|$ tuples, $\\text{deg}(R)+\\text{deg}(S)$ attributes.',
            '**Natural Join $R \\bowtie S$:** equijoin on common attributes, keeping common columns once.',
            '**Division $R(X,Y) \\div S(Y)$:** returns every $x$ that is paired with **ALL** $y \\in S$! Equivalently: $\\pi_X(R) - \\pi_X((\\pi_X(R) \\times S) - R)$.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Tuple Relational Calculus (TRC) Pattern',
          content:
            'Query form: $\\{t \\mid P(t)\\}$. Remember: **"for all $x$, if $A(x)$ then $B(x)$"** is written $\\forall x (\\neg A(x) \\lor B(x)) = \\neg \\exists x (A(x) \\land \\neg B(x))$. Always check domain independence (safety) so queries return finite tuples.',
        },
      ],
      questions: [
        {
          id: 'db-er-q1',
          sectionId: 'dbms',
          lessonId: 'db-er-ra',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'Which relational algebra operator is best suited to answer: "Find students who have enrolled in **ALL** courses offered by the AI department"?',
          options: ['Natural Join ($\\bowtie$)', 'Projection ($\\pi$)', 'Division ($\\div$)', 'Outer Join'],
          correctAnswer: 2,
          explanation:
            'Universal quantification ("for ALL tuples in $S$") is directly expressed by relational division $R \\div S$.',
        },
      ],
    },
    {
      id: 'db-sql',
      sectionId: 'dbms',
      number: '5.2',
      title: 'SQL Complete Guide & Integrity Constraints',
      summary:
        'Keys, referential integrity (CASCADE/SET NULL), execution order, GROUP BY/HAVING, joins, correlated subqueries, NULL three-valued logic.',
      estimatedMinutes: 26,
      weightage: 'High',
      syllabusTags: ['SQL', 'Integrity constraints'],
      objectives: [
        'Trace SQL logical execution order (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`).',
        'Handle SQL `NULL` semantics in comparisons, aggregates, and `NOT IN` traps.',
        'Predict exact row counts for inner, left, right, and full outer joins.',
      ],
      blocks: [
        {
          type: 'lab',
          labId: 'sql-sandbox',
          title: 'Interactive Lab — Write & Run Live SQL Queries!',
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Three-Valued Logic & NULL Traps in GATE SQL',
          content:
            '• `NULL = NULL` evaluates to **UNKNOWN** (not TRUE!). Always use `IS NULL` / `IS NOT NULL`.\n• `COUNT(*)` counts **all rows including NULLs**; `COUNT(col)` ignores NULLs!\n• **Deadly `NOT IN` trap:** If a subquery returns even ONE `NULL`, `x NOT IN (1, 2, NULL)` returns **0 rows**! Use `NOT EXISTS` instead.\n• `SUM`, `AVG`, `MIN`, `MAX` ignore `NULL`s (except if all rows are NULL, they return NULL).',
        },
        {
          type: 'code',
          language: 'sql',
          title: 'Classic Second Highest Salary & Correlated EXISTS',
          content: `-- Second highest salary (handles duplicates cleanly)
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Departments with average salary > 80000
SELECT dept, COUNT(*) AS emp_cnt, AVG(salary) AS avg_sal
FROM employees
WHERE status = 'ACTIVE'
GROUP BY dept
HAVING AVG(salary) > 80000
ORDER BY avg_sal DESC;`,
        },
      ],
      questions: [
        {
          id: 'db-sql-q1',
          sectionId: 'dbms',
          lessonId: 'db-sql',
          type: 'NAT',
          marks: 1,
          difficulty: 'Medium',
          prompt:
            'A table `T(x)` has 5 rows with values: `10, NULL, 20, NULL, 30`. What is the value returned by `SELECT COUNT(x) + COUNT(*) FROM T;`?',
          correctAnswer: 8,
          explanation: '`COUNT(x)` ignores NULLs → `3`. `COUNT(*)` counts all rows → `5`. Sum = `3 + 5 = 8`.',
        },
      ],
    },
    {
      id: 'db-norm',
      sectionId: 'dbms',
      number: '5.3',
      title: 'Functional Dependencies & Normalization (1NF to BCNF)',
      summary:
        'Attribute closure, candidate keys, minimal/canonical cover, 1NF/2NF/3NF/BCNF definitions, lossless-join test, and dependency preservation.',
      estimatedMinutes: 30,
      weightage: 'High',
      syllabusTags: ['Normal forms', 'Normalization'],
      objectives: [
        'Find ALL candidate keys systematically using LHS/RHS/neither attribute classification.',
        'Check whether a relation schema is in 2NF, 3NF, or BCNF.',
        'Verify lossless-join decomposition and dependency preservation.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Normal Form', 'Eliminates', 'Exact Condition on every non-trivial FD $X \\to Y$'],
          rows: [
            ['**1NF**', 'Non-atomic / multivalued cells', 'All attribute values are atomic'],
            ['**2NF**', 'Partial dependency', 'No proper subset of a candidate key determines a non-prime attribute'],
            ['**3NF**', 'Transitive dependency', '$X$ is a **superkey** OR $Y$ is a **prime attribute**'],
            ['**BCNF**', 'All FD-based redundancy', '$X$ MUST be a **superkey**'],
          ],
        },
        {
          type: 'callout',
          variant: 'theorem',
          title: 'Decomposition Guarantees (Must Memorize!)',
          content:
            '• **Lossless join** for binary split $R \\to (R_1, R_2)$: holds iff $(R_1 \\cap R_2) \\to R_1$ **OR** $(R_1 \\cap R_2) \\to R_2$.\n• **3NF:** Always achieves **BOTH** lossless join AND dependency preservation!\n• **BCNF:** Always achieves **lossless join**, but may **NOT** preserve all dependencies.\n• Every **2-attribute** relation is automatically in **BCNF**!',
        },
        {
          type: 'example',
          title: 'Worked Example — Finding Candidate Keys',
          problem: 'Given $R(A,B,C,D)$ and FDs $A \\to B$, $B \\to C$, $C \\to A$, find all candidate keys.',
          solution:
            'Attribute $D$ never appears on the RHS, so $D$ must be in every candidate key. Check closures: $(AD)^+ = \\{A,B,C,D\\}$, $(BD)^+ = \\{A,B,C,D\\}$, $(CD)^+ = \\{A,B,C,D\\}$. No smaller subset works.',
          answer: '3 candidate keys: AD, BD, CD',
        },
      ],
      questions: [
        {
          id: 'db-nm-q1',
          sectionId: 'dbms',
          lessonId: 'db-norm',
          type: 'MCQ',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'Relation $R(A, B, C)$ has FDs $AB \\to C$ and $C \\to B$. What is the **highest** normal form satisfied by $R$?',
          options: ['1NF', '2NF', '3NF', 'BCNF'],
          correctAnswer: 2,
          explanation:
            'Candidate keys are $AB$ and $AC$ (so $A, B, C$ are all prime attributes!). For $C \\to B$, $C$ is not a superkey (fails BCNF), but $B$ is a prime attribute (satisfies 3NF!). Highest NF = 3NF.',
        },
      ],
    },
    {
      id: 'db-index',
      sectionId: 'dbms',
      number: '5.4',
      title: 'File Organization & Indexing (B-Trees & B+ Trees)',
      summary:
        'Unordered/ordered/hashed files, primary/clustering/secondary indexes, dense vs sparse, block factor calculation, and B-Tree vs B+ Tree order formulas.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['File organization', 'Indexing', 'B+ trees'],
      objectives: [
        'Calculate index block counts for primary, clustering, and secondary indexes.',
        'Derive B-Tree and B+ Tree maximum order $p$ from disk block size, key size, and pointer size.',
        'Compare B-Trees vs B+ Trees for range queries.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Index Type', 'Data Ordering', 'Dense/Sparse', 'Entries in Level-1 Index'],
          rows: [
            ['**Primary**', 'Ordered on key field', 'Sparse', '1 per **data block**'],
            ['**Clustering**', 'Ordered on non-key field', 'Sparse', '1 per **distinct field value**'],
            ['**Secondary**', 'Unordered / other field', 'Dense', '1 per **record**'],
          ],
        },
        {
          type: 'math',
          title: 'B-Tree & B+ Tree Node Order Formulas (Block size B, key K, block ptr P, record ptr R)',
          content: r`\text{B-Tree node: } p\cdot P + (p-1)(K + R) \le B \qquad \text{B+ internal: } p\cdot P + (p-1)K \le B \qquad \text{B+ leaf: } p_{\text{leaf}}(K + R) + P \le B`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Why Databases Prefer B+ Trees',
          content:
            'In a **B+ tree**, internal nodes store **only keys + block pointers** (no record pointers $R$), so branching factor $p$ is much larger → shallower tree → fewer disk I/Os! All data pointers live in **linked leaf nodes**, making range queries (`BETWEEN`) blazingly fast.',
        },
      ],
      questions: [
        {
          id: 'db-ix-q1',
          sectionId: 'dbms',
          lessonId: 'db-index',
          type: 'NAT',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'A B+ tree internal node has block size $B = 512$ bytes, search key size $K = 8$ bytes, and block pointer size $P = 4$ bytes. Find the maximum order $p$ of an internal node.',
          correctAnswer: 43,
          explanation:
            '$p\\cdot P + (p-1)K \\le B \\implies 4p + 8(p-1) \\le 512 \\implies 12p \\le 520 \\implies p \\le 43.33 \\implies p = 43$.',
        },
      ],
    },
    {
      id: 'db-warehouse',
      sectionId: 'dbms',
      number: '5.5',
      title: 'Data Transformation & Data Warehousing',
      summary:
        'Attribute types (nominal/ordinal/interval/ratio), normalization, discretization, sampling, compression, Star/Snowflake/Fact Constellation schemas, concept hierarchies, and OLAP measures.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Data transformation', 'Normalization', 'Discretization', 'Sampling', 'Compression', 'Data warehouse modelling', 'Concept hierarchies', 'Measures'],
      objectives: [
        'Apply min-max, z-score, and decimal-scaling normalization numerically.',
        'Distinguish Star, Snowflake, and Fact Constellation schemas.',
        'Classify OLAP measures as **distributive**, **algebraic**, or **holistic**.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Data Normalization Formulas',
          content: r`\text{Min-Max: } x' = \frac{x - \min}{\max - \min}(\text{new\_max}-\text{new\_min}) + \text{new\_min} \qquad \text{Z-score: } x' = \frac{x - \mu}{\sigma}`,
        },
        {
          type: 'list',
          items: [
            '**Attribute Types:** *Nominal* (ID, color; `=`), *Ordinal* (rank, size; `<,>`), *Interval* (°C, year; `+,-`, no true 0), *Ratio* (height, salary; `×,÷`, true 0).',
            '**Discretization:** binning (equal-width, equal-frequency), entropy-based, clustering.',
            '**Sampling:** SRSWOR (without replacement), SRSWR (with replacement), stratified (preserves class proportions).',
            '**Compression:** lossless (Huffman, run-length) vs lossy (PCA, wavelet transform).',
          ],
        },
        {
          type: 'heading',
          content: 'Multidimensional Data Warehouse Schemas & Measures',
        },
        {
          type: 'table',
          headers: ['Schema', 'Structure', 'Pros / Cons'],
          rows: [
            ['**Star Schema**', '1 central **Fact table** + denormalized **Dimension tables**', 'Fastest queries (fewer joins), slight redundancy'],
            ['**Snowflake Schema**', 'Dimension tables are **normalized** into sub-tables', 'Saves storage, slower queries (more joins)'],
            ['**Fact Constellation (Galaxy)**', 'Multiple fact tables **sharing** dimension tables', 'Supports enterprise multi-process warehousing'],
          ],
        },
        {
          type: 'table',
          headers: ['Measure Category', 'Definition', 'GATE Examples'],
          rows: [
            ['**Distributive**', 'Computed by partitioning & combining same function', '`COUNT`, `SUM`, `MIN`, `MAX`'],
            ['**Algebraic**', 'Fixed-size combo of distributive measures', '`AVG = SUM/COUNT`, `STDDEV`, `VARIANCE`'],
            ['**Holistic**', 'Cannot be computed from fixed-size sub-aggregates', '`MEDIAN`, `MODE`, `RANK`, `COUNT DISTINCT`'],
          ],
        },
        {
          type: 'paragraph',
          content:
            '**OLAP Operations:** *Roll-up* (climb concept hierarchy, aggregate), *Drill-down* (descend to finer detail), *Slice* (fix 1 dimension), *Dice* (subcube across 2+ dimensions), *Pivot* (rotate axes).',
        },
      ],
      questions: [
        {
          id: 'db-wh-q1',
          sectionId: 'dbms',
          lessonId: 'db-warehouse',
          type: 'MSQ',
          marks: 1,
          difficulty: 'Easy',
          prompt: 'Which of the following OLAP measures are **holistic**?',
          options: ['`MEDIAN`', '`AVG`', '`MODE`', '`SUM`'],
          correctAnswer: [0, 2],
          explanation:
            '`SUM` is distributive. `AVG` is algebraic (`SUM/COUNT`). `MEDIAN` and `MODE` require inspecting the full dataset and cannot be bounded by a constant number of sub-aggregates — they are **holistic**.',
        },
      ],
    },
  ],
};
