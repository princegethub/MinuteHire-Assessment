import { KnowledgeDocument } from '../../../domain/interfaces/IKnowledgeRetriever.js';

export const KNOWLEDGE_BASE: KnowledgeDocument[] = [
  {
    id: 'kb_recursion',
    title: 'Recursion & Base Cases',
    roleScope: 'ALL',
    tags: ['recursion', 'base case', 'call stack', 'analogy', 'nested', 'factorial'],
    studentContent:
      'Recursion is when a function solves a big problem by calling itself on a smaller piece of the same problem until it hits a simple stopping point called the base case.\n\n• Real-world analogy: Imagine opening nested Russian Matryoshka dolls. You keep opening each doll to find a smaller doll inside (recursive step) until you reach the tiniest solid doll that cannot be opened (base case), then you stack them back up.\n• Two mandatory rules:\n  1. Base Case — stops recursion so you avoid a stack overflow.\n  2. Recursive Step — shrinks the input closer to the base case every call.\n• Quick example: factorial(3) = 3 * factorial(2) = 3 * 2 * factorial(1) = 6.\n\nWant to trace a recursive function step-by-step together?',
    teacherContent:
      'Teaching Plan for Recursion:\n1. Hook (5 mins): Use nested Matryoshka dolls or folder-inside-folder search to build intuition before writing code.\n2. Core Mechanics (15 mins): Contrast the Base Case (termination condition) against the Recursive Case (state reduction) and draw the Call Stack on the board.\n3. Common Pitfall Check: Show what happens when the base case is omitted (infinite recursion / stack overflow).\n4. Practice Activity: Have students trace factorial(4) and sumArray([2,4,6]) on paper using stack frames.',
  },
  {
    id: 'kb_tcp_udp',
    title: 'TCP vs UDP Networking',
    roleScope: 'ALL',
    tags: ['tcp', 'udp', 'networking', 'protocol', 'handshake', 'packets', 'streaming'],
    studentContent:
      'TCP and UDP are both transport-layer protocols that send data across the internet, but they trade reliability for speed:\n\n• TCP (Transmission Control Protocol): Reliable, ordered, connection-oriented (uses a 3-way handshake: SYN, SYN-ACK, ACK). Every packet is acknowledged and retransmitted if lost. Used for web pages (HTTP/HTTPS), emails, and file transfers.\n• UDP (User Datagram Protocol): Fast, lightweight, connectionless ("fire and forget"). No handshake and no retransmission if a packet drops. Used for live video calls, online gaming, and DNS lookups where low latency beats 100% packet recovery.\n\nEasy way to remember: TCP is like registered mail with a delivery receipt; UDP is like shouting across a room—fast and immediate.',
    teacherContent:
      'Lesson Comparison — TCP vs UDP:\n1. Conceptual Contrast: Frame TCP as reliability-first (3-way handshake, sequence numbers, flow control) and UDP as latency-first (stateless datagrams, minimal header overhead).\n2. Real-World Mapping Exercise: Ask students to classify HTTPS, Zoom audio, multiplayer gaming, and SSH into TCP or UDP and justify the tradeoff.\n3. Assessment Prompt: "Why would a live voice call suffer if forced onto TCP during packet loss?" (Answer: Head-of-line blocking causes audio stutter).',
  },
  {
    id: 'kb_binary_search',
    title: 'Binary Search on Sorted Arrays',
    roleScope: 'ALL',
    tags: ['binary search', 'sorted', 'array', 'logarithmic', 'o(log n)', 'algorithm'],
    studentContent:
      'Binary search finds a target value in a sorted array by repeatedly cutting the search space in half—giving O(log n) time complexity.\n\n• How it works:\n  1. Set low = 0 and high = array.length - 1.\n  2. Check the middle element: mid = Math.floor((low + high) / 2).\n  3. If array[mid] === target, you found it!\n  4. If target < array[mid], search the left half (high = mid - 1); otherwise search the right half (low = mid + 1).\n• Why it is fast: In 1,000,000 sorted items, linear search takes up to 1,000,000 checks, while binary search takes at most 20 steps.\n\nRemember: The array MUST be sorted first for binary search to be valid.',
    teacherContent:
      'Binary Search Instructional Guide:\n1. Precondition Check: Emphasize monotonicity/sorted order as the invariant.\n2. Visual Demo: Ask a student to guess a number between 1 and 100 while the class counts comparisons (max 7).\n3. Implementation Edge Cases: Highlight integer overflow safe mid calculation `low + Math.floor((high - low) / 2)` and off-by-one loop bounds (`low <= high`).',
  },
  {
    id: 'kb_interview_prep',
    title: 'Technical Interview Preparation Strategy',
    roleScope: 'STUDENT',
    tags: ['interview', 'tips', 'technical', 'coding', 'dsa', 'system design', 'preparation'],
    studentContent:
      'Here are 3 high-impact tips for acing technical interviews:\n\n1. Think Out Loud Before Coding: Clarify constraints, edge cases (empty inputs, duplicates, scale), and walk through a small example before writing a single line of code.\n2. Master Core Patterns Over Memorizing Problems: Focus on sliding window, two pointers, binary search, BFS/DFS, hash maps, and recursion/DP—these cover the majority of coding rounds.\n3. Explain Tradeoffs & Test Your Own Code: State time and space complexity (Big-O), and dry-run your code line by line on an edge case before saying you are done.\n\nWould you like to run a mock technical interview question right now?',
    teacherContent:
      'Coaching Students for Technical Interviews:\n1. Structure mock sessions into 5 min clarification, 25 min implementation, 10 min testing & complexity review.\n2. Grade communication clarity, edge-case awareness, and tradeoff reasoning alongside code correctness.',
  },
  {
    id: 'kb_react_hooks_quiz',
    title: 'React Hooks Multiple Choice Quiz',
    roleScope: 'TEACHER',
    tags: ['react', 'hooks', 'quiz', 'mcq', 'usestate', 'useeffect', 'lifecycle', 'questions'],
    studentContent:
      'React Hooks let function components use state and lifecycle features. `useState` stores local component state, `useEffect` runs side effects after render, `useRef` holds mutable values without re-rendering, and `useMemo`/`useCallback` optimize expensive computations.',
    teacherContent:
      'Here is a 5-Question Multiple Choice Quiz on React Hooks (with Answer Key):\n\n1. Which hook triggers a component re-render when its value is updated?\n   A) useRef  B) useState  C) useMemo  D) useId\n   Answer: B (useState)\n\n2. When does `useEffect(() => { ... }, [])` execute?\n   A) On every render  B) Only once after initial mount  C) Only before unmount  D) Never\n   Answer: B (Empty dependency array runs once on mount)\n\n3. Why should hooks never be called inside conditional `if` blocks?\n   A) Syntax error  B) React relies on consistent hook call order across renders  C) They run slower  D) JSX fails to compile\n   Answer: B (Hook call order invariant)\n\n4. What should a `useEffect` cleanup function be used for?\n   A) Updating state synchronously  B) Clearing timers, subscriptions, or event listeners  C) Fetching initial JSON  D) Defining props\n   Answer: B\n\n5. Which hook persists a mutable DOM reference or timer ID without causing re-renders?\n   A) useReducer  B) useCallback  C) useRef  D) useContext\n   Answer: C (useRef)',
  },
  {
    id: 'kb_dsa_rubric',
    title: 'Algorithms & Data Structures Grading Rubric',
    roleScope: 'TEACHER',
    tags: ['rubric', 'grading', 'algorithms', 'data structures', 'dsa', 'evaluation', 'project'],
    studentContent:
      'When your algorithms & data structures project is evaluated, reviewers check correctness on edge cases, optimal Big-O time/space complexity, clean modular code, and thorough unit tests.',
    teacherContent:
      'Algorithms & Data Structures Project Grading Rubric (100 Points):\n\n1. Functional Correctness & Edge Cases (35 pts)\n   • Exemplary (32-35): Passes all test cases including empty, single-element, duplicate, and large-scale inputs.\n   • Proficient (25-31): Handles standard cases; minor edge-case gaps.\n2. Time & Space Complexity (25 pts)\n   • Exemplary (23-25): Optimal data structure choice with accurate Big-O analysis.\n   • Proficient (18-22): Working solution with slightly suboptimal complexity.\n3. Code Architecture & Readability (20 pts)\n   • Exemplary (18-20): Modular functions, clear naming, zero duplicated logic.\n4. Testing & Documentation (20 pts)\n   • Exemplary (18-20): Automated unit tests, clear README, and complexity justification.',
  },
  {
    id: 'kb_sql_lesson_plan',
    title: '45-Minute Relational Databases & SQL Lesson Plan',
    roleScope: 'TEACHER',
    tags: ['lesson plan', 'relational', 'databases', 'sql', '45-minute', 'curriculum', 'joins'],
    studentContent:
      'Relational databases store structured data in tables connected by primary and foreign keys. SQL lets you query with SELECT, filter with WHERE, combine tables using JOIN, and aggregate using GROUP BY.',
    teacherContent:
      '45-Minute Lesson Plan: Introduction to Relational Databases & SQL\n\n• 00-08 min | Warm-Up & Problem Framing: Why spreadsheets break down with duplicated user/order data, and how normalized tables + Primary/Foreign Keys solve it.\n• 08-20 min | Guided Walkthrough: Live schema design (`users`, `orders`) and writing `SELECT`, `WHERE`, `ORDER BY`, and `INNER JOIN`.\n• 20-35 min | Hands-On Lab: Students query a sample classroom dataset to find top active learners and join enrollments with courses.\n• 35-42 min | Quick Check & Debrief: Compare `INNER JOIN` vs `LEFT JOIN` and discuss indexing.\n• 42-45 min | Exit Ticket: Students write one `JOIN` query with a `GROUP BY` count.',
  },
  {
    id: 'kb_async_js_activities',
    title: 'Classroom Activities for Asynchronous JavaScript',
    roleScope: 'TEACHER',
    tags: ['async', 'asynchronous', 'javascript', 'classroom', 'activities', 'promises', 'event loop'],
    studentContent:
      'Asynchronous JavaScript lets non-blocking tasks like network requests or timers finish in the background using Callbacks, Promises, and `async/await`, coordinated by the Event Loop and Microtask Queue.',
    teacherContent:
      '3 Hands-On Classroom Activities for Teaching Asynchronous JavaScript:\n\n1. Human Event Loop Simulation (15 mins): Assign students roles as Call Stack, Web APIs, Microtask Queue (Promises), and Callback Queue (`setTimeout`). Trace execution order live in front of the class.\n2. Promise Race vs Promise.all Relay (15 mins): Have pairs convert nested callback ("callback hell") snippets into `async/await` with `try/catch` and compare sequential `await` vs parallel `Promise.all` timing.\n3. Live API Fetch & Error Boundary Lab (20 mins): Students fetch a public JSON endpoint, render a loading spinner, and deliberately simulate a failed URL to practice graceful error states.',
  },
  {
    id: 'kb_ml_supervised',
    title: 'Supervised vs Unsupervised Machine Learning',
    roleScope: 'ALL',
    tags: ['supervised', 'unsupervised', 'machine learning', 'ml', 'clustering', 'classification'],
    studentContent:
      'Supervised learning trains a model on labeled examples (input + known answer), such as predicting house prices (regression) or detecting spam emails (classification).\n\nUnsupervised learning works on unlabeled data without predefined answers, discovering hidden structure such as grouping customers by shopping habits (clustering) or reducing dimensions (PCA).',
    teacherContent:
      'Teaching Supervised vs Unsupervised Learning:\n1. Analogy: Supervised learning is studying with an answer key; unsupervised learning is sorting puzzle pieces by color/shape without seeing the box cover.\n2. Use-Case Comparison: Map spam filtering & medical diagnosis to supervised learning, and customer segmentation & anomaly detection to unsupervised learning.',
  },
  {
    id: 'kb_solid_architecture',
    title: 'SOLID Principles & Backend System Design',
    roleScope: 'ALL',
    tags: ['solid', 'system design', 'architecture', 'rbac', 'prisma', 'clean architecture', 'oop'],
    studentContent:
      'SOLID stands for 5 object-oriented design principles that keep software maintainable:\n• Single Responsibility: One class/module has one clear job.\n• Open/Closed: Extend behavior via new implementations without rewriting core code.\n• Liskov Substitution: Subtypes cleanly replace their base interfaces.\n• Interface Segregation: Prefer small, focused interfaces over bloated ones.\n• Dependency Inversion: High-level business services depend on abstractions/interfaces rather than concrete database clients.',
    teacherContent:
      'Teaching SOLID & System Design in Backend Engineering:\n1. Walk through a real layered Express + Prisma service: Controllers (HTTP) -> Services (Business Rules) -> Repository Interfaces (Abstractions) -> Prisma Repositories (Persistence).\n2. Demonstrate Strategy + Dependency Inversion by swapping an LLM provider or RBAC policy store without changing controller code.',
  },
];

