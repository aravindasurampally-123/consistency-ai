export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'curriculum', label: 'Curriculum', href: '#curriculum' },
  { id: 'weekly-plan', label: 'Weekly Plan', href: '#weekly-plan' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const PYTHON_WEEKS = [
  {
    week: '01',
    days: 'Days 1–7',
    title: 'Python Introduction and Setup',
    tag: 'Foundation',
    summary: 'Install Python, configure your editor, and write your first clean scripts.',
  },
  {
    week: '02',
    days: 'Days 8–14',
    title: 'Variables and Data Types',
    tag: 'Foundation',
    summary: 'Work with integers, floats, booleans, strings, type casting, and I/O.',
  },
  {
    week: '03',
    days: 'Days 15–21',
    title: 'Operators and Conditional Statements',
    tag: 'Logic',
    summary: 'Master arithmetic, logical, and comparison operators with branching flows.',
  },
  {
    week: '04',
    days: 'Days 22–28',
    title: 'Loops and Iterations',
    tag: 'Logic',
    summary: 'Solve repetitive problems using for/while loops, break, continue, and patterns.',
  },
  {
    week: '05',
    days: 'Days 29–35',
    title: 'Strings and String Methods',
    tag: 'Data',
    summary: 'Slicing, formatting, searching, parsing, and text manipulation techniques.',
  },
  {
    week: '06',
    days: 'Days 36–42',
    title: 'Lists and Tuples',
    tag: 'Data',
    summary: 'Ordered collections, indexing, slicing, comprehensions, and immutability.',
  },
  {
    week: '07',
    days: 'Days 43–49',
    title: 'Sets and Dictionaries',
    tag: 'Data',
    summary: 'Fast lookups, key-value modeling, unique collections, and hashing basics.',
  },
  {
    week: '08',
    days: 'Days 50–56',
    title: 'Functions and Modules',
    tag: 'Modular',
    summary: 'Write reusable code with parameters, scopes, recursion basics, and imports.',
  },
  {
    week: '09',
    days: 'Days 57–63',
    title: 'Object-Oriented Programming',
    tag: 'Design',
    summary: 'Classes, objects, encapsulation, inheritance, polymorphism, and clean design.',
  },
  {
    week: '10',
    days: 'Days 64–70',
    title: 'File Handling and Exception Handling',
    tag: 'Robustness',
    summary: 'Read and write files safely while handling runtime errors gracefully.',
  },
  {
    week: '11',
    days: 'Days 71–77',
    title: 'Advanced Python Concepts',
    tag: 'Deep Dive',
    summary: 'Decorators, generators, iterators, lambda helpers, and Pythonic idioms.',
  },
  {
    week: '12',
    days: 'Days 78–84',
    title: 'Python Projects and Revision',
    tag: 'Capstone',
    summary: 'Consolidate all concepts through guided mini-projects and full revision.',
  },
];

export const DSA_TOPICS = [
  { index: '01', title: 'Arrays and Strings' },
  { index: '02', title: 'Searching and Sorting' },
  { index: '03', title: 'Linked Lists' },
  { index: '04', title: 'Stacks and Queues' },
  { index: '05', title: 'Recursion and Backtracking' },
  { index: '06', title: 'Trees and Binary Search Trees' },
  { index: '07', title: 'Graphs' },
  { index: '08', title: 'Dynamic Programming' },
  { index: '09', title: 'Time and Space Complexity' },
  { index: '10', title: 'Interview Problem Solving' },
];

export const WEEKLY_SCHEDULE = [
  {
    day: 'Monday',
    short: 'Mon',
    type: 'Learning + Practice',
    description: 'Learn programming concepts and strengthen your skills through coding practice.',
    category: 'weekday',
    focus: 'Concepts & Syntax',
    icon: 'BookOpen',
  },
  {
    day: 'Tuesday',
    short: 'Tue',
    type: 'Learning + Practice',
    description: 'Learn programming concepts and strengthen your skills through coding practice.',
    category: 'weekday',
    focus: 'Core Exercises',
    icon: 'Code2',
  },
  {
    day: 'Wednesday',
    short: 'Wed',
    type: 'Learning + Practice',
    description: 'Learn programming concepts and strengthen your skills through coding practice.',
    category: 'weekday',
    focus: 'Guided Drills',
    icon: 'Layers',
  },
  {
    day: 'Thursday',
    short: 'Thu',
    type: 'Learning + Practice',
    description: 'Learn programming concepts and strengthen your skills through coding practice.',
    category: 'weekday',
    focus: 'Applied Logic',
    icon: 'Cpu',
  },
  {
    day: 'Friday',
    short: 'Fri',
    type: 'Learning + Practice',
    description: 'Learn programming concepts and strengthen your skills through coding practice.',
    category: 'weekday',
    focus: 'Weekly Challenge',
    icon: 'Terminal',
  },
  {
    day: 'Saturday',
    short: 'Sat',
    type: 'Interview Day',
    description: 'Prepare for technical interviews and practise problem-solving questions.',
    category: 'saturday',
    focus: 'Mock Interviews & Problem Solving',
    icon: 'BriefcaseBusiness',
  },
  {
    day: 'Sunday',
    short: 'Sun',
    type: 'Aptitude Practice',
    description: 'Improve numerical ability, logical reasoning and aptitude skills.',
    category: 'sunday',
    focus: 'Quant & Logical Reasoning',
    icon: 'Brain',
  },
];

export const BENEFITS = [
  {
    title: 'Structured Learning',
    description: 'Follow a clear roadmap.',
    detail: 'Every week builds intentionally on the last, removing guesswork about what to study next.',
    icon: 'Map',
  },
  {
    title: 'Daily Practice',
    description: 'Improve your programming skills through hands-on exercises.',
    detail: 'Short, focused coding sessions turn theory into reliable muscle memory day by day.',
    icon: 'Flame',
  },
  {
    title: 'Interview Preparation',
    description: 'Build confidence for technical interviews.',
    detail: 'Dedicated Saturday sessions pair problem-solving practice with real interview framing.',
    icon: 'Target',
  },
  {
    title: 'Consistent Growth',
    description: 'Develop strong learning habits.',
    detail: 'A sustainable 7-day rhythm helps you show up steadily and finish what you start.',
    icon: 'TrendingUp',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'what-is-consistency-ai',
    question: 'What is Consistency.AI?',
    answer:
      'Consistency.AI is a structured AI and programming learning journey designed to help students build strong foundations in Python, Data Structures and Algorithms (DSA), and Aptitude. Instead of overwhelming cramming, it breaks preparation into a disciplined, repeatable weekly rhythm so you become steadily interview-ready.',
  },
  {
    id: 'python-duration',
    question: 'How long is the Python learning phase?',
    answer:
      'The Python Fundamentals phase spans 12 full weeks (Days 1–84). It progresses step by step from environment setup, variables, loops, and data structures through functions, object-oriented programming, file and exception handling, advanced Python concepts, and hands-on capstone revision projects.',
  },
  {
    id: 'dsa-start',
    question: 'When does DSA start?',
    answer:
      'Data Structures and Algorithms begins immediately after the Python phase, starting in Week 13. By then, you will already be comfortable writing clean Python code, allowing you to focus directly on arrays, strings, searching and sorting, linked lists, stacks, queues, trees, graphs, dynamic programming, complexity analysis, and interview problem solving.',
  },
  {
    id: 'weekly-schedule',
    question: 'What is the weekly learning schedule?',
    answer:
      'Each week follows a balanced 7-day structure: Monday through Friday combine focused concept learning with coding practice, Saturday is dedicated to Interview Day with technical problem solving and interview preparation, and Sunday focuses on Aptitude Practice covering numerical ability and logical reasoning.',
  },
  {
    id: 'prior-knowledge',
    question: 'Do I need prior Python knowledge?',
    answer:
      'No prior Python experience is required. Week 01 starts right at the beginning with Python introduction and setup, gradually building your understanding through hands-on exercises each day. All you need is curiosity, a laptop, and the commitment to stay consistent.',
  },
  {
    id: 'how-to-join',
    question: 'How can I join the course?',
    answer:
      'Scroll down to the registration section on this page and fill in your full name, email address, and a valid 10-digit Indian mobile number (with optional +91 prefix). Clicking "Join Consistency.AI" validates your details right in the browser. Note that this is a frontend-only demonstration project, so no details are sent to an external server.',
  },
];
