import type { Section } from '../types/curriculum';

const r = String.raw;

export const dsaSection: Section = {
  id: 'dsa',
  number: 4,
  title: 'Programming, Data Structures & Algorithms',
  shortTitle: 'Python, DSA & Algos',
  description:
    'Python programming, stacks, queues, linked lists, trees, hash tables, searching, sorting, divide & conquer, and graph algorithms.',
  examWeight: '15–18% (High)',
  color: '#d97706',
  colorSoft: 'rgba(217, 119, 6, 0.1)',
  iconName: 'Code2',
  lessons: [
    {
      id: 'dsa-python',
      sectionId: 'dsa',
      number: '4.1',
      title: 'Python Programming Essentials for GATE DA',
      summary:
        'Mutability vs immutability, aliasing, slicing, default mutable argument trap, scoping (LEGB), recursion, comprehensions, generators, and OOP.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Programming in Python'],
      objectives: [
        'Predict exact output of Python snippets involving aliasing, slicing, and recursion.',
        'Avoid classic Python traps: mutable default arguments, shallow vs deep copy, late binding closures.',
        'Reason about time complexity of built-in Python operations (`list`, `dict`, `set`).',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Type', 'Mutable?', 'Ordered?', 'Common Operation Cost'],
          rows: [
            ['`list`', 'Yes', 'Yes', 'Index $O(1)$, append amort. $O(1)$, `in` $O(n)$, pop(0) $O(n)$'],
            ['`tuple`', 'No', 'Yes', 'Index $O(1)$, hashable if elements hashable'],
            ['`str`', 'No', 'Yes', 'Index $O(1)$, concat loop $O(n^2)$ (use `"".join`)'],
            ['`dict` / `set`', 'Yes', 'Yes (dict, 3.7+)', 'Avg lookup/insert/delete $O(1)$, worst $O(n)$'],
          ],
        },
        {
          type: 'code',
          language: 'python',
          title: 'Top 3 GATE Python Output Traps',
          content: `# Trap 1: Mutable default argument is evaluated ONCE at function definition!
def add_item(val, bucket=[]):
    bucket.append(val)
    return bucket

print(add_item(1))  # [1]
print(add_item(2))  # [1, 2]  <-- SAME list!

# Trap 2: Shallow multiplication of nested lists
grid = [[0] * 3] * 2
grid[0][1] = 9
print(grid)         # [[0, 9, 0], [0, 9, 0]] <-- rows share same object!

# Trap 3: List slicing creates a NEW list (shallow copy) & never raises IndexError
a = [10, 20, 30, 40]
print(a[::-1])      # [40, 30, 20, 10]
print(a[1:100:2])   # [20, 40]`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'LEGB Scoping & Pass-by-Assignment',
          content:
            'Python resolves names in **L**ocal → **E**nclosing → **G**lobal → **B**uilt-in order. Arguments are passed by **object reference** (call-by-sharing): mutating a passed list updates the caller’s list, whereas rebinding (`x = x + [1]`) creates a new object.',
        },
      ],
      questions: [
        {
          id: 'dsa-py-q1',
          sectionId: 'dsa',
          lessonId: 'dsa-python',
          type: 'MCQ',
          marks: 1,
          difficulty: 'Medium',
          prompt:
            'What does `a = [1, 2, 3]; b = a; b += [4]; print(len(a), a is b)` output?',
          options: ['`3 False`', '`4 True`', '`4 False`', '`Error`'],
          correctAnswer: 1,
          explanation:
            '`b = a` aliases the same list object. For lists, `+=` performs in-place extension (`__iadd__`), so both `a` and `b` now refer to `[1, 2, 3, 4]`: prints `4 True`.',
        },
      ],
    },
    {
      id: 'dsa-linear',
      sectionId: 'dsa',
      number: '4.2',
      title: 'Stacks, Queues & Linked Lists',
      summary:
        'LIFO stacks, FIFO queues, circular queues, deque, singly/doubly linked lists, postfix evaluation, and amortized two-stack queue.',
      estimatedMinutes: 22,
      weightage: 'Core',
      syllabusTags: ['Stacks', 'Queues', 'Linked lists'],
      objectives: [
        'Evaluate postfix/prefix expressions and infix conversions using stacks.',
        'Compare array vs linked-list implementations for time and space.',
        'Detect cycles (Floyd’s tortoise & hare) and reverse linked lists in $O(n)$ time, $O(1)$ space.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Data Structure', 'Insert Front', 'Insert Back', 'Delete Front', 'Random Access'],
          rows: [
            ['Array / Python `list`', '$O(n)$', '$O(1)$ amort.', '$O(n)$', '$O(1)$'],
            ['Singly Linked List (head+tail)', '$O(1)$', '$O(1)$', '$O(1)$', '$O(n)$'],
            ['Stack (array/list top)', '—', '$O(1)$ push', '— ($O(1)$ pop top)', 'Top only'],
            ['Circular Queue', '—', '$O(1)$ enqueue', '$O(1)$ dequeue', 'Front only'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Catalan Numbers & Stack Permutations',
          content:
            'The number of valid output permutations obtainable by pushing $1, 2, \\dots, n$ into a single stack in order (and popping anytime) is the **$n$-th Catalan number**: $C_n = \\frac{1}{n+1}\\binom{2n}{n}$. Values: $C_1=1, C_2=2, C_3=5, C_4=14, C_5=42$. (Same count as structurally distinct BSTs with $n$ keys!)',
        },
      ],
      questions: [
        {
          id: 'dsa-lin-q1',
          sectionId: 'dsa',
          lessonId: 'dsa-linear',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'How many distinct stack permutations are possible for input sequence `1, 2, 3, 4`?',
          correctAnswer: 14,
          explanation:
            'Catalan number $C_4 = \\frac{1}{5}\\binom{8}{4} = \\frac{70}{5} = 14$.',
        },
      ],
    },
    {
      id: 'dsa-trees-hash',
      sectionId: 'dsa',
      number: '4.3',
      title: 'Trees, BSTs, Binary Heaps & Hash Tables',
      summary:
        'Binary tree properties, traversals (inorder/preorder/postorder/level-order), BST operations, heaps (heapify is O(n)!), and hashing collision resolution.',
      estimatedMinutes: 28,
      weightage: 'High',
      syllabusTags: ['Trees', 'Hash tables'],
      objectives: [
        'Reconstruct a unique binary tree from Inorder + Preorder (or Inorder + Postorder).',
        'Build and maintain binary heaps and analyze build-heap complexity.',
        'Solve linear probing, quadratic probing, double hashing, and chaining load factor questions.',
      ],
      blocks: [
        {
          type: 'list',
          items: [
            '**Full binary tree** (every node has 0 or 2 children): Leaves $L = I + 1$ (internal nodes $I$).',
            '**BST Inorder traversal** always yields keys in **sorted ascending** order. Avg search/insert/delete: $O(\\log n)$; worst (skewed): $O(n)$.',
            '**Binary Heap:** Complete binary tree stored in an array (parent $\\lfloor (i-1)/2 \\rfloor$, children $2i+1, 2i+2$). Insert/extract-max: $O(\\log n)$. **Bottom-up Build-Heap: $O(n)$!**',
            '**Unique tree reconstruction:** You MUST have **Inorder** paired with either Preorder or Postorder. Pre + Post alone cannot uniquely identify a general binary tree.',
          ],
        },
        {
          type: 'math',
          title: 'Expected Probes in Hash Tables (Load Factor α = n / m)',
          content: r`\text{Chaining (unsucc.): } 1 + \alpha \qquad \text{Chaining (succ.): } 1 + \frac{\alpha}{2} \qquad \text{Linear probing (unsucc.): } \frac{1}{2}\!\left(1 + \frac{1}{(1-\alpha)^2}\right)`,
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'Linear Probing Clustering',
          content:
            'Linear probing suffers from **primary clustering** (long contiguous occupied runs). Quadratic probing fixes primary clustering but still has **secondary clustering**. Double hashing $h(k,i) = (h_1(k) + i\\cdot h_2(k)) \\bmod m$ avoids both when $\\gcd(h_2(k), m)=1$.',
        },
      ],
      questions: [
        {
          id: 'dsa-th-q1',
          sectionId: 'dsa',
          lessonId: 'dsa-trees-hash',
          type: 'NAT',
          marks: 1,
          difficulty: 'Easy',
          prompt:
            'In a strictly (full) binary tree where every internal node has exactly 2 children, there are $15$ leaf nodes. How many total nodes are in the tree?',
          correctAnswer: 29,
          explanation:
            'Internal nodes $I = L - 1 = 15 - 1 = 14$. Total nodes $= L + I = 15 + 14 = 29$.',
        },
      ],
    },
    {
      id: 'dsa-sort',
      sectionId: 'dsa',
      number: '4.4',
      title: 'Searching, Sorting & Divide-and-Conquer Recurrences',
      summary:
        'Linear/binary search, bubble/selection/insertion/merge/quick sort, stability, in-place property, comparisons, and the Master Theorem.',
      estimatedMinutes: 25,
      weightage: 'High',
      syllabusTags: ['Linear search', 'Binary search', 'Selection sort', 'Bubble sort', 'Insertion sort', 'Mergesort', 'Quicksort'],
      objectives: [
        'Compare best/average/worst time, auxiliary space, and stability of all five sorting algorithms.',
        'Solve divide-and-conquer recurrences using the Master Theorem.',
        'Know exact comparison counts and adversarial cases (e.g., sorted input on naive Quicksort).',
      ],
      blocks: [
        {
          type: 'lab',
          labId: 'dsa-algo',
          title: 'Interactive Lab — Step Through All 5 GATE Sorting Algorithms',
        },
        {
          type: 'math',
          title: 'Master Theorem for T(n) = aT(n/b) + f(n)  (a ≥ 1, b > 1)',
          content: r`\text{Let } c^* = \log_b a.\quad \text{1) } f(n) = O(n^{c^*-\epsilon}) \Rightarrow \Theta(n^{c^*}) \quad \text{2) } f(n) = \Theta(n^{c^*}\log^k n) \Rightarrow \Theta(n^{c^*}\log^{k+1} n) \quad \text{3) } f(n) = \Omega(n^{c^*+\epsilon}) \Rightarrow \Theta(f(n))`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'High-Yield Sorting Facts',
          content:
            '• **Nearly sorted input:** Insertion Sort runs in $O(n)$!\n• **Minimum swaps:** Selection Sort performs at most $n - 1$ swaps total (even in worst case).\n• **Comparison sort lower bound:** Any comparison-based sorting algorithm takes $\\Omega(n \\log n)$ comparisons in the worst case.',
        },
      ],
      questions: [
        {
          id: 'dsa-st-q1',
          sectionId: 'dsa',
          lessonId: 'dsa-sort',
          type: 'MCQ',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'What is the time complexity of the recurrence $T(n) = 2T(n/2) + n \\log n$?',
          options: ['$\\Theta(n \\log n)$', '$\\Theta(n \\log^2 n)$', '$\\Theta(n^2)$', '$\\Theta(n^{3/2})$'],
          correctAnswer: 1,
          explanation:
            '$a=2, b=2 \\implies n^{\\log_2 2} = n$. Here $f(n) = n\\log^1 n = \\Theta(n^{\\log_b a} \\log^k n)$ with $k=1$. By Master Theorem Case 2: $T(n) = \\Theta(n \\log^2 n)$.',
        },
      ],
    },
    {
      id: 'dsa-graphs',
      sectionId: 'dsa',
      number: '4.5',
      title: 'Graph Theory & Core Graph Algorithms',
      summary:
        'Handshaking lemma, adjacency list vs matrix, BFS, DFS, edge classification, topological sort, Dijkstra, Bellman-Ford, Prim & Kruskal MST.',
      estimatedMinutes: 30,
      weightage: 'High',
      syllabusTags: ['Graph theory', 'BFS', 'DFS', 'Shortest paths', 'MST'],
      objectives: [
        'Apply the handshaking lemma and planar/tree graph identities.',
        'Trace BFS, DFS (discovery/finish times), and topological sort.',
        'Choose between Dijkstra, Bellman-Ford, Prim, and Kruskal and state exact complexities.',
      ],
      blocks: [
        {
          type: 'list',
          items: [
            '**Handshaking Lemma:** $\\sum_{v \\in V} \\deg(v) = 2|E|$. Number of odd-degree vertices is always **even**.',
            '**Connected Tree:** $|E| = |V| - 1$, acyclic, unique path between any two vertices.',
            '**Adjacency Matrix:** $O(V^2)$ space; edge check $O(1)$. **Adjacency List:** $O(V + E)$ space (preferred for sparse graphs).',
          ],
        },
        {
          type: 'table',
          headers: ['Algorithm', 'Purpose', 'Time (Adj List + Min-Heap)', 'Negative Edges?'],
          rows: [
            ['BFS (Queue)', 'Unweighted SSSP, level order', '$O(V + E)$', 'Unit weights only'],
            ['DFS (Stack/Rec.)', 'Cycles, Topo sort, SCCs', '$O(V + E)$', 'N/A'],
            ['Dijkstra', 'Non-negative SSSP', '$O((V + E)\\log V)$', '**NO** (greedy fails!)'],
            ['Bellman–Ford', 'General SSSP + neg. cycle', '$O(V \\cdot E)$', '**Yes**'],
            ['Kruskal (DSU)', 'MST (sort edges)', '$O(E \\log E)$', 'Yes'],
            ['Prim (Min-Heap)', 'MST (grow tree)', '$O((V + E)\\log V)$', 'Yes'],
          ],
        },
        {
          type: 'callout',
          variant: 'trap',
          title: 'DFS Edge Types & DAG Test',
          content:
            'A directed graph is a **DAG** (acyclic, has a topological ordering) iff DFS produces **NO back edges**. Note: in an *undirected* graph, DFS only ever produces **tree** and **back** edges (never forward or cross edges).',
        },
      ],
      questions: [
        {
          id: 'dsa-gr-q1',
          sectionId: 'dsa',
          lessonId: 'dsa-graphs',
          type: 'MSQ',
          marks: 2,
          difficulty: 'Medium',
          prompt:
            'Which statements are TRUE about Minimum Spanning Trees (MST) of a connected, undirected, weighted graph $G$?',
          options: [
            'If all edge weights are distinct, the MST is unique.',
            'Adding a constant $c$ to every edge weight does not change which spanning trees are MSTs.',
            'Dijkstra’s algorithm always finds the MST.',
            'Any MST has exactly $|V| - 1$ edges.',
          ],
          correctAnswer: [0, 1, 3],
          explanation:
            'Distinct weights guarantee a unique MST (True). Adding constant $c$ adds $(V-1)c$ to every spanning tree equally (True). Dijkstra finds shortest paths from source, NOT MST (False). Every spanning tree on $V$ vertices has $V-1$ edges (True).',
        },
      ],
    },
  ],
};
