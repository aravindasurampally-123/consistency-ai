export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'curriculum', label: 'Curriculum', href: '#curriculum' },
  { id: 'weekly-plan', label: 'Weekly Plan', href: '#weekly-plan' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
]

export const PYTHON_WEEKS = [
  {
    week: '01',
    title: 'Python Introduction and Setup',
    days: 'Days 1–7',
    focus: 'Environment, syntax, first programs',
    progress: 8,
  },
  {
    week: '02',
    title: 'Variables and Data Types',
    days: 'Days 8–14',
    focus: 'Numbers, booleans, casting, I/O',
    progress: 17,
  },
  {
    week: '03',
    title: 'Operators and Conditional Statements',
    days: 'Days 15–21',
    focus: 'Logical branching, if-elif-else flows',
    progress: 25,
  },
  {
    week: '04',
    title: 'Loops and Iterations',
    days: 'Days 22–28',
    focus: 'for, while, patterns, loop control',
    progress: 33,
  },
  {
    week: '05',
    title: 'Strings and String Methods',
    days: 'Days 29–35',
    focus: 'Slicing, formatting, text manipulation',
    progress: 42,
  },
  {
    week: '06',
    title: 'Lists and Tuples',
    days: 'Days 36–42',
    focus: 'Indexing, comprehensions, mutability',
    progress: 50,
  },
  {
    week: '07',
    title: 'Sets and Dictionaries',
    days: 'Days 43–49',
    focus: 'Hashing, lookups, nested mappings',
    progress: 58,
  },
  {
    week: '08',
    title: 'Functions and Modules',
    days: 'Days 50–56',
    focus: 'Arguments, scope, reusable modules',
    progress: 67,
  },
  {
    week: '09',
    title: 'Object-Oriented Programming',
    days: 'Days 57–63',
    focus: 'Classes, inheritance, polymorphism',
    progress: 75,
  },
  {
    week: '10',
    title: 'File Handling and Exception Handling',
    days: 'Days 64–70',
    focus: 'Reading files, CSV/JSON, try-except',
    progress: 83,
  },
  {
    week: '11',
    title: 'Advanced Python Concepts',
    days: 'Days 71–77',
    focus: 'Decorators, generators, lambda, iterators',
    progress: 92,
  },
  {
    week: '12',
    title: 'Python Projects and Revision',
    days: 'Days 78–84',
    focus: 'Capstone builds, recap, readiness check',
    progress: 100,
  },
]

export const DSA_TOPICS = [
  { name: 'Arrays and Strings', level: 'Foundation' },
  { name: 'Searching and Sorting', level: 'Foundation' },
  { name: 'Linked Lists', level: 'Core' },
  { name: 'Stacks and Queues', level: 'Core' },
  { name: 'Recursion and Backtracking', level: 'Intermediate' },
  { name: 'Trees and Binary Search Trees', level: 'Intermediate' },
  { name: 'Graphs', level: 'Advanced' },
  { name: 'Dynamic Programming', level: 'Advanced' },
  { name: 'Time and Space Complexity', level: 'Essential' },
  { name: 'Interview Problem Solving', level: 'Career' },
]

export const WEEKLY_SCHEDULE = [
  {
    day: 'Monday',
    short: 'MON',
    activity: 'Learning + Practice',
    description: 'Learn a concept and strengthen it through hands-on coding practice.',
    type: 'weekday',
  },
  {
    day: 'Tuesday',
    short: 'TUE',
    activity: 'Learning + Practice',
    description: 'Learn a concept and strengthen it through hands-on coding practice.',
    type: 'weekday',
  },
  {
    day: 'Wednesday',
    short: 'WED',
    activity: 'Learning + Practice',
    description: 'Learn a concept and strengthen it through hands-on coding practice.',
    type: 'weekday',
  },
  {
    day: 'Thursday',
    short: 'THU',
    activity: 'Learning + Practice',
    description: 'Learn a concept and strengthen it through hands-on coding practice.',
    type: 'weekday',
  },
  {
    day: 'Friday',
    short: 'FRI',
    activity: 'Learning + Practice',
    description: 'Learn a concept and strengthen it through hands-on coding practice.',
    type: 'weekday',
  },
  {
    day: 'Saturday',
    short: 'SAT',
    activity: 'Interview Day',
    description: 'Test your knowledge with technical interview questions and mock interview practice.',
    type: 'saturday',
  },
  {
    day: 'Sunday',
    short: 'SUN',
    activity: 'Aptitude Practice',
    description: 'Improve numerical ability, logical reasoning and aptitude skills.',
    type: 'sunday',
  },
]

export const BENEFITS = [
  {
    id: 'structured',
    title: 'Structured Learning',
    description: 'Follow a clear learning roadmap without confusion.',
    detail: 'Step-by-step weekly milestones keep you focused on what matters next.',
    icon: 'compass',
  },
  {
    id: 'practice',
    title: 'Daily Practice',
    description: 'Turn theoretical concepts into practical coding skills.',
    detail: 'Reinforce every lesson with real exercises instead of passive watching.',
    icon: 'code',
  },
  {
    id: 'interview',
    title: 'Interview Preparation',
    description: 'Develop the confidence to solve technical questions.',
    detail: 'Dedicated Saturday sessions mirror real campus and industry interviews.',
    icon: 'briefcase',
  },
  {
    id: 'growth',
    title: 'Consistent Growth',
    description: 'Build a daily learning habit and track your progress.',
    detail: 'Measurable weekly momentum compounds into long-term readiness.',
    icon: 'trending',
  },
]

export const FAQ_ITEMS = [
  {
    id: 'faq-what-is',
    question: 'What is Consistency.AI?',
    answer:
      'Consistency.AI is a structured learning program designed to help students strengthen their programming, problem-solving and interview preparation skills.',
  },
  {
    id: 'faq-python-duration',
    question: 'How long is the Python learning phase?',
    answer:
      'The Python learning phase covers 12 weeks, from Day 1 to Day 84.',
  },
  {
    id: 'faq-dsa-start',
    question: 'When does DSA start?',
    answer:
      'DSA begins from Week 13, after completing the 12-week Python foundation.',
  },
  {
    id: 'faq-weekly-schedule',
    question: 'What is the weekly learning schedule?',
    answer:
      'Monday to Friday are dedicated to learning and practice, Saturday is interview day, and Sunday is dedicated to aptitude.',
  },
  {
    id: 'faq-prior-knowledge',
    question: 'Do I need prior Python knowledge?',
    answer:
      'No. The Python learning phase starts with fundamental concepts and gradually moves to advanced topics.',
  },
  {
    id: 'faq-how-to-join',
    question: 'How can I join the course?',
    answer:
      'Fill out the registration form on this page with your name, email address and phone number.',
  },
]
