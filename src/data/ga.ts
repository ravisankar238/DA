import type { Section } from '../types/curriculum';

const r = String.raw;

export const gaSection: Section = {
  id: 'ga',
  number: 8,
  title: 'General Aptitude',
  shortTitle: 'General Aptitude',
  description:
    'Mandatory 15-mark section: Verbal, Quantitative, Analytical, and Spatial Aptitude — strategies, formulas, and high-yield shortcuts.',
  examWeight: '15 Marks (Mandatory)',
  color: '#0d9488',
  colorSoft: 'rgba(13, 148, 136, 0.1)',
  iconName: 'Compass',
  lessons: [
    {
      id: 'ga-verbal',
      sectionId: 'ga',
      number: '8.1',
      title: 'Verbal Aptitude',
      summary:
        'English grammar rules, subject-verb agreement, tenses, prepositions, verbal analogies, sentence completion, reading comprehension, and critical reasoning.',
      estimatedMinutes: 20,
      weightage: 'Core',
      syllabusTags: ['Verbal aptitude', 'Grammar', 'Analogies', 'Reading comprehension'],
      objectives: [
        'Spot subject-verb agreement, modifier, and parallelism errors quickly.',
        'Solve analogy questions by articulating precise bridge sentences.',
        'Eliminate extreme/unsupported options in reading comprehension.',
      ],
      blocks: [
        {
          type: 'list',
          items: [
            '**Subject–Verb Agreement:** Collective nouns take singular verbs when acting as a unit. With *either/or* and *neither/nor*, the verb agrees with the **nearest subject**. Phrases like *along with / as well as / together with* do NOT make a singular subject plural.',
            '**Prepositions & Collocations:** *prefer A **to** B*, *senior **to***, *comply **with***, *abide **by***, *adept **at***, *conducive **to***.',
            '**Verbal Analogies:** Form a crisp bridge sentence linking the given pair (Cause–Effect, Part–Whole, Degree, Antonym, Tool–Worker) and test every option against the exact same direction.',
            '**Reading Comprehension:** Always watch for transition pivots (*however, although, nevertheless, yet*) — the author’s main claim usually sits right after the contrast!',
          ],
        },
      ],
      questions: [
        {
          id: 'ga-v-q1',
          sectionId: 'ga',
          lessonId: 'ga-verbal',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'Choose the grammatically correct sentence completion: "Neither the professor nor the students ___ present at the seminar."',
          options: ['was', 'were', 'has been', 'is'],
          correctAnswer: 1,
          explanation:
            'With *neither…nor*, the verb agrees with the subject closer to it ("the students", plural) → **were**.',
        },
      ],
    },
    {
      id: 'ga-quant',
      sectionId: 'ga',
      number: '8.2',
      title: 'Quantitative Aptitude',
      summary:
        'Percentages, ratios, profit/loss, time-speed-distance, time & work, logarithms, exponents, AP/GP series, geometry, mensuration, and data interpretation.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Quantitative aptitude', 'Ratios', 'Percentages', 'Geometry', 'Series'],
      objectives: [
        'Use successive percentage, ratio, and weighted average shortcuts.',
        'Solve time-speed-distance (relative speed, average speed) and work-rate problems fast.',
        'Recall key AP/GP sums, logarithm identities, and mensuration formulas.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'High-Speed Quant Identities',
          content: r`\text{Successive \%: } a + b + \frac{ab}{100}, \qquad \text{Avg Speed (equal dist.): } \frac{2v_1v_2}{v_1+v_2}, \qquad \log_b(x) = \frac{\ln x}{\ln b}`,
        },
        {
          type: 'table',
          headers: ['Topic', 'Formula'],
          rows: [
            ['AP sum ($n$ terms)', '$S_n = \\frac{n}{2}[2a + (n-1)d]$'],
            ['GP sum ($r \\neq 1$)', '$S_n = a\\frac{r^n - 1}{r - 1}$, infinite $|r|<1$: $\\frac{a}{1-r}$'],
            ['Simple / Compound Interest', '$SI = \\frac{PRT}{100}$, $CI = P(1 + \\frac{R}{100})^T - P$'],
            ['Cylinder / Cone / Sphere Vol.', '$\\pi r^2 h$ / $\\frac{1}{3}\\pi r^2 h$ / $\\frac{4}{3}\\pi r^3$'],
            ['Clock hands angle', '$\\theta = |30H - 5.5M|$'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Unit Digit Cyclicity Shortcut',
          content:
            'Last digits of powers repeat in cycles of **4** (or 1, 2): e.g., $2^1=2, 2^2=4, 2^3=8, 2^4=6, \\dots$ Divide the exponent by 4 and use the remainder (treat remainder 0 as 4)!',
        },
      ],
      questions: [
        {
          id: 'ga-q-q1',
          sectionId: 'ga',
          lessonId: 'ga-quant',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'A price is increased by 20% and then decreased by 20%. What is the net percentage **decrease** (enter positive number)?',
          correctAnswer: 4,
          explanation:
            'Net change $= +20 - 20 + \\frac{(20)(-20)}{100} = -4\\%$, i.e., a **4%** decrease.',
        },
      ],
    },
    {
      id: 'ga-analytical',
      sectionId: 'ga',
      number: '8.3',
      title: 'Analytical Aptitude & Logical Reasoning',
      summary:
        'Syllogisms (Venn diagrams), logical deductions, seating arrangements, blood relations, binary logic (truth-teller/liar), and calendar/puzzle reasoning.',
      estimatedMinutes: 20,
      weightage: 'High',
      syllabusTags: ['Analytical aptitude', 'Syllogisms', 'Deduction', 'Puzzles'],
      objectives: [
        'Solve syllogisms reliably using minimal Venn diagrams (check counterexamples!).',
        'Crack truth-teller / liar puzzles via case assumption and contradiction.',
        'Model linear and circular seating constraints cleanly with anchor symbols.',
      ],
      blocks: [
        {
          type: 'list',
          items: [
            '**Syllogisms:** A conclusion follows *definitely* only if it holds in **every** valid Venn diagram — actively try to draw a counterexample to eliminate false choices!',
            '**Binary Logic (Knights & Knaves):** Assume Person A is a truth-teller; propagate statements; reject immediately upon contradiction.',
            '**Necessary vs Sufficient:** "$P$ only if $Q$" means $P \\to Q$ ($Q$ is necessary, $P$ is sufficient). "Unless $Q$, $P$" means $\\neg Q \\to P$.',
            '**Seating Arrangements:** Fix the most constrained element first; handle "immediate left/right" differently from "left/right of" (which allows gaps).',
          ],
        },
      ],
      questions: [
        {
          id: 'ga-a-q1',
          sectionId: 'ga',
          lessonId: 'ga-analytical',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Medium',
          prompt:
            'Statement: "All engineers are logical. Some logical people are artists." Which conclusion MUST follow?',
          options: [
            'Some engineers are artists',
            'All artists are logical',
            'Some artists are logical',
            'No engineer is an artist',
          ],
          correctAnswer: 2,
          explanation:
            '"Some logical people are artists" directly entails its converse: **"Some artists are logical"**. No link between engineers and artists is forced.',
        },
      ],
    },
    {
      id: 'ga-spatial',
      sectionId: 'ga',
      number: '8.4',
      title: 'Spatial Aptitude',
      summary:
        '2D/3D shape transformations, mirror & water images, paper folding and cutting, cube painting/unfolding (opposite faces), rotation, and pattern assembly.',
      estimatedMinutes: 18,
      weightage: 'Core',
      syllabusTags: ['Spatial aptitude', 'Paper folding', 'Rotation', '2D/3D shapes'],
      objectives: [
        'Unfold paper-cut puzzles by mirroring cuts across each fold line in reverse order.',
        'Identify opposite faces on any unfolded cube net immediately.',
        'Compute painted-face counts on an $n \\times n \\times n$ sliced cube.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Painted $n \\times n \\times n$ Cube cut into $n^3$ unit cubes', 'Formula ($n \\ge 2$)'],
          rows: [
            ['3 faces painted (corners)', 'Always **$8$**'],
            ['2 faces painted (edges)', '$12(n - 2)$'],
            ['1 face painted (face interiors)', '$6(n - 2)^2$'],
            ['0 faces painted (hidden core)', '$(n - 2)^3$'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Paper Folding & Cutting:** Always reverse the folds step-by-step. Each fold acts as a **mirror axis** that doubles holes symmetrically.',
            '**Mirror Image (vertical axis):** flips left $\\leftrightarrow$ right; top/bottom unchanged. **Water Image (horizontal axis):** flips top $\\leftrightarrow$ bottom; left/right unchanged.',
            '**Cube Net Rule:** In any straight row/column of 4 faces, **alternate faces** (1 & 3, 2 & 4) are always opposite. Opposite faces can **never** share an edge or corner when folded!',
          ],
        },
      ],
      questions: [
        {
          id: 'ga-sp-q1',
          sectionId: 'ga',
          lessonId: 'ga-spatial',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'A $4 \\times 4 \\times 4$ cube is painted red on all outer faces and cut into 64 unit cubes. How many unit cubes have **NO** face painted?',
          correctAnswer: 8,
          explanation: 'Interior unpainted cubes $= (n - 2)^3 = (4 - 2)^3 = 2^3 = 8$.',
        },
      ],
    },
  ],
};
