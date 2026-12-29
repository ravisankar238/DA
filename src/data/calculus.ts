import type { Section } from '../types/curriculum';

const r = String.raw;

export const calculusSection: Section = {
  id: 'calculus',
  number: 3,
  title: 'Calculus and Optimization',
  shortTitle: 'Calculus & Opt',
  description:
    'Single-variable functions, limits, continuity, differentiability, Taylor series, maxima/minima, convexity, and optimization algorithms.',
  examWeight: '8–10% (Core)',
  color: '#059669',
  colorSoft: 'rgba(5, 150, 105, 0.1)',
  iconName: 'TrendingUp',
  lessons: [
    {
      id: 'cal-limits',
      sectionId: 'calculus',
      number: '3.1',
      title: 'Limits, Continuity & Differentiability',
      summary:
        'Indeterminate forms, L’Hôpital’s rule, standard limits, continuity conditions, differentiability, and key theorems (Rolle’s, MVT).',
      estimatedMinutes: 22,
      weightage: 'Core',
      syllabusTags: ['Functions of single variable', 'Limit', 'Continuity', 'Differentiability'],
      objectives: [
        'Evaluate tricky $0/0$, $\\infty/\\infty$, and $1^\\infty$ limits cleanly.',
        'Check continuity and differentiability at piecewise boundary points.',
        'Apply Mean Value Theorem and Rolle’s Theorem.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'High-Frequency GATE Standard Limits',
          content: r`\lim_{x\to 0}\frac{\sin x}{x} = 1, \quad \lim_{x\to 0}\frac{e^x - 1}{x} = 1, \quad \lim_{x\to 0}\frac{\ln(1+x)}{x} = 1, \quad \lim_{x\to\infty}\left(1 + \frac{a}{x}\right)^{bx} = e^{ab}`,
        },
        {
          type: 'callout',
          variant: 'theorem',
          title: 'L’Hôpital’s Rule (only for 0/0 or ∞/∞)',
          content:
            'If $\\lim_{x\\to c} f(x) = \\lim_{x\\to c} g(x) = 0$ (or both $\\pm\\infty$), then $\\lim_{x\\to c}\\frac{f(x)}{g(x)} = \\lim_{x\\to c}\\frac{f\'(x)}{g\'(x)}$, provided the RHS limit exists. Always verify the form is indeterminate before differentiating!',
        },
        {
          type: 'list',
          items: [
            '**Continuity at $c$:** $\\lim_{x\\to c^-} f(x) = \\lim_{x\\to c^+} f(x) = f(c)$.',
            '**Differentiability at $c$:** LHD = RHD = finite number. **Differentiable $\\implies$ Continuous**, but converse is FALSE (e.g., $|x|$ at $x=0$ is continuous but NOT differentiable).',
            '**Mean Value Theorem (MVT):** If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, $\\exists c \\in (a,b)$ with $f\'(c) = \\frac{f(b)-f(a)}{b-a}$.',
          ],
        },
      ],
      questions: [
        {
          id: 'cal-l-q1',
          sectionId: 'calculus',
          lessonId: 'cal-limits',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt: 'Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos(2x)}{x^2}$.',
          correctAnswer: 2,
          explanation:
            'Since $1 - \\cos(2x) = 2\\sin^2(x)$, the limit is $\\lim_{x\\to 0} 2\\left(\\frac{\\sin x}{x}\\right)^2 = 2(1)^2 = 2$.',
        },
      ],
    },
    {
      id: 'cal-taylor',
      sectionId: 'calculus',
      number: '3.2',
      title: 'Taylor & Maclaurin Series Expansions',
      summary:
        'Expanding functions around a point, standard Maclaurin series, error remainders, and using Taylor series to evaluate limits and approximations.',
      estimatedMinutes: 20,
      weightage: 'High',
      syllabusTags: ['Taylor series'],
      objectives: [
        'Write down the Taylor polynomial of degree $n$ around $x = a$.',
        'Recall Maclaurin expansions for $e^x, \\sin x, \\cos x, \\ln(1+x), (1-x)^{-1}$.',
        'Use Taylor expansions to solve indeterminate limits faster than L’Hôpital.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Taylor Series Around x = a',
          content: r`f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x-a)^n = f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`,
        },
        {
          type: 'table',
          headers: ['Function', 'Maclaurin Series ($a=0$)', 'Radius of Convergence'],
          rows: [
            ['$e^x$', '$1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$', 'All $x \\in \\mathbb{R}$'],
            ['$\\sin x$', '$x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$', 'All $x \\in \\mathbb{R}$'],
            ['$\\cos x$', '$1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots$', 'All $x \\in \\mathbb{R}$'],
            ['$\\ln(1+x)$', '$x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$', '$-1 < x \\le 1$'],
            ['$\\frac{1}{1-x}$', '$1 + x + x^2 + x^3 + \\cdots$', '$|x| < 1$'],
          ],
        },
        {
          type: 'lab',
          labId: 'calculus-opt',
          title: 'Interactive Lab — Switch to "Taylor / Maclaurin Approximation" tab!',
        },
      ],
      questions: [
        {
          id: 'cal-t-q1',
          sectionId: 'calculus',
          lessonId: 'cal-taylor',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Medium',
          prompt: 'What is the coefficient of $x^3$ in the Maclaurin expansion of $e^x \\sin x$?',
          options: ['$0$', '$1/3$', '$1/6$', '$1/2$'],
          correctAnswer: 1,
          explanation:
            '$(1 + x + \\frac{x^2}{2} + \\cdots)(x - \\frac{x^3}{6} + \\cdots)$. Coefficient of $x^3$ is $1(-\\frac{1}{6}) + \\frac{1}{2}(1) = \\frac{1}{3}$.',
        },
      ],
    },
    {
      id: 'cal-extrema',
      sectionId: 'calculus',
      number: '3.3',
      title: 'Maxima, Minima, Inflection Points & Convexity',
      summary:
        'Stationary points, first and second derivative tests, saddle/inflection points, global extrema on closed intervals, and convex functions.',
      estimatedMinutes: 22,
      weightage: 'High',
      syllabusTags: ['Maxima and minima', 'Convexity'],
      objectives: [
        'Classify stationary points using the second derivative test and higher-order derivatives.',
        'Check endpoints to find true global maxima and minima on $[a,b]$.',
        'Verify convexity via $f\'\'(x) \\ge 0$ (and PSD Hessian in higher dimensions).',
      ],
      blocks: [
        {
          type: 'list',
          items: [
            '**Critical point:** $f\'(c) = 0$ or $f\'(c)$ does not exist.',
            '**Second Derivative Test (at $f\'(c)=0$):** $f\'\'(c) > 0 \\implies$ **local minimum**; $f\'\'(c) < 0 \\implies$ **local maximum**; $f\'\'(c) = 0 \\implies$ inconclusive (check sign change or first non-zero higher derivative: even order = extremum, odd order = inflection point!).',
            '**Convex function:** $f(\\theta x + (1-\\theta)y) \\le \\theta f(x) + (1-\\theta)f(y)$. For twice-differentiable functions: $f\'\'(x) \\ge 0$. **Crucial ML property:** Every local minimum of a convex function is a **global minimum**!',
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Do Not Forget Endpoints!',
          content:
            'On a closed interval $[a, b]$, the global max/min can occur at **boundary points** $a$ or $b$ even when $f\'(a) \\neq 0$. Always compare $f$ at all critical points AND both endpoints.',
        },
      ],
      questions: [
        {
          id: 'cal-e-q1',
          sectionId: 'calculus',
          lessonId: 'cal-extrema',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt: 'Find the minimum value of $f(x) = x^2 - 6x + 14$ over all real $x$.',
          correctAnswer: 5,
          explanation:
            '$f\'(x) = 2x - 6 = 0 \\implies x = 3$. Since $f\'\'(x) = 2 > 0$, it is the global minimum: $f(3) = 9 - 18 + 14 = 5$.',
        },
      ],
    },
    {
      id: 'cal-opt',
      sectionId: 'calculus',
      number: '3.4',
      title: 'Single-Variable & Gradient-Based Optimization',
      summary:
        'Unconstrained optimization, gradient descent step size analysis, Newton’s method, and constrained optimization with Lagrange multipliers.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Optimization', 'Gradient descent', 'Newton method'],
      objectives: [
        'Run iterations of gradient descent and determine the stability range for learning rate $\\eta$.',
        'Perform Newton–Raphson optimization updates.',
        'Solve equality-constrained optimization problems with Lagrange multipliers.',
      ],
      blocks: [
        {
          type: 'math',
          title: 'Gradient Descent & Newton’s Method Updates',
          content: r`\text{Gradient Descent: } x_{t+1} = x_t - \eta f'(x_t) \qquad\qquad \text{Newton: } x_{t+1} = x_t - \frac{f'(x_t)}{f''(x_t)}`,
        },
        {
          type: 'lab',
          labId: 'calculus-opt',
          title: 'Interactive Lab — Tune Learning Rate η in Gradient Descent',
        },
        {
          type: 'callout',
          variant: 'theorem',
          title: 'Stability Condition for Quadratic $f(x) = \\frac{1}{2}ax^2$',
          content:
            'Gradient descent gives $x_{t+1} = (1 - \\eta a)x_t$. It converges iff $|1 - \\eta a| < 1 \\iff \\mathbf{0 < \\eta < \\frac{2}{a}}$. For $0 < \\eta < 1/a$ convergence is smooth/monotonic; for $1/a < \\eta < 2/a$ it oscillates while shrinking; for $\\eta > 2/a$ it **diverges**!',
        },
        {
          type: 'math',
          title: 'Lagrange Multipliers (Equality Constraint g(x) = 0)',
          content: r`\mathcal{L}(x, \lambda) = f(x) + \lambda g(x) \implies \nabla f(x) = -\lambda \nabla g(x), \quad g(x) = 0`,
        },
      ],
      questions: [
        {
          id: 'cal-o-q1',
          sectionId: 'calculus',
          lessonId: 'cal-opt',
          type: 'MCQ',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'For $f(x) = 3x^2 - 12x + 5$, what is the maximum learning rate $\\eta$ below which gradient descent converges for any starting point $x_0$?',
          options: ['$1/6$', '$1/3$', '$2/3$', '$1$'],
          correctAnswer: 1,
          explanation:
            '$f\'\'(x) = 6 = a$. Gradient descent update is $x_{t+1} - 2 = (1 - 6\\eta)(x_t - 2)$. Convergence requires $|1 - 6\\eta| < 1 \\implies 0 < \\eta < 2/6 = 1/3$.',
        },
      ],
    },
  ],
};
