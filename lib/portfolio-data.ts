export interface SaiPullRequest {
  taskId: string;
  taskNumberLabel: string;
  taskTitle: string;
  prNumber: number;
  prUrl: string;
  issueUrl: string;
  repoName: string;
  status: "Open" | "Merged" | "Submitted";
  simpleWhatWeDid: string;
  goalAndContract: string;
  filesModified: string[];
  testCommand: string;
  whyItMatters: string;
  tags: string[];
}

export interface SkillWithEvidence {
  name: string;
  category: "Programming Languages" | "Core Concepts & Problem Solving" | "Developer Tools & Systems";
  level: "Proficient" | "Working Knowledge" | "Learning";
  evidenceText: string;
  evidenceUrl: string;
}

export interface ProjectDetail {
  id: string;
  title: string;
  badge: string;
  category: string;
  repoUrl: string;
  docsUrl: string;
  problemStatement: string;
  solutionArchitecture: string;
  techStack: string[];
  individualContribution: string;
  features: string[];
}

export interface AchievementItem {
  title: string;
  organization: string;
  date: string;
  category: "Certification" | "Academic";
  description: string;
  credentialId?: string;
  verificationUrl: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Sahil",
    tagline: "First-Year B.Tech CSE (AI & ML) Student · Newton School of Technology, Pune",
    headline: "Building Intelligent Things. Learning From First Principles.",
    bioParagraph:
      "I am a first-year undergraduate student pursuing B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence & Machine Learning at Newton School of Technology, Pune. My technical focus is on core Python programming, data structures, writing clean unit tests, and understanding how software works from first principles. My professional objective is to grow as a software engineer and secure early engineering internships where I can contribute to real-world codebases.",
    institution: "Newton School of Technology, Pune",
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    expectedGraduation: "June 2030",
    academicYear: "Year 1 (Freshman)",
    email: "sahil.example@gmail.com",
    githubUsername: "sahil-example",
    githubUrl: "https://github.com/sahil-example",
    linkedinUrl: "https://linkedin.com/in/sahil-example",
    saiRepoName: "S-AI-Projects/30-Days-Of-Python",
    saiRepoUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python",
  },

  skills: [
    {
      name: "Python 3",
      category: "Programming Languages",
      level: "Proficient",
      evidenceText: "Applied in S&AI PR #90, PR #92, PR #91, PR #97, and PR #95 with unit tests",
      evidenceUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/90",
    },
    {
      name: "HTML / CSS",
      category: "Programming Languages",
      level: "Working Knowledge",
      evidenceText: "Applied in responsive web user interfaces and structured layout pages",
      evidenceUrl: "https://github.com/sahil-example",
    },
    {
      name: "C / C++",
      category: "Programming Languages",
      level: "Learning",
      evidenceText: "Applied in college coursework: foundational memory concepts and syntax",
      evidenceUrl: "https://github.com/sahil-example",
    },
    {
      name: "JavaScript",
      category: "Programming Languages",
      level: "Learning",
      evidenceText: "Applied in interactive UI controls and event-driven web scripts",
      evidenceUrl: "https://github.com/sahil-example",
    },
    {
      name: "Problem Solving",
      category: "Core Concepts & Problem Solving",
      level: "Proficient",
      evidenceText: "Applied in S&AI boundary handling, dictionary state invariants, and comprehensions",
      evidenceUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/92",
    },
    {
      name: "Data Structures (Dictionaries, Lists)",
      category: "Core Concepts & Problem Solving",
      level: "Proficient",
      evidenceText: "Applied in S&AI PR #92 (inventory state tracking) and PR #97 (even number mappings)",
      evidenceUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/97",
    },
    {
      name: "Git Version Control",
      category: "Developer Tools & Systems",
      level: "Proficient",
      evidenceText: "Applied in branch management, commit messages, and automated PR submissions",
      evidenceUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pulls",
    },
    {
      name: "GitHub Workflow & Pull Requests",
      category: "Developer Tools & Systems",
      level: "Proficient",
      evidenceText: "Applied across 5 completed S&AI pull requests on the organization repository",
      evidenceUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pulls",
    },
    {
      name: "VS Code & Debugging",
      category: "Developer Tools & Systems",
      level: "Proficient",
      evidenceText: "Primary environment used for writing code, running unit tests, and linting",
      evidenceUrl: "https://github.com/sahil-example",
    },
    {
      name: "Linux & Terminal / CLI",
      category: "Developer Tools & Systems",
      level: "Working Knowledge",
      evidenceText: "Applied in terminal navigation, running automated unittest discovery commands",
      evidenceUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/95",
    },
  ] as SkillWithEvidence[],

  saiContributions: [
    {
      taskId: "R27-T032",
      taskNumberLabel: "Task 2 of 10",
      taskTitle: "Day 1: Arithmetic Report (Boundary-Focused Lab)",
      prNumber: 90,
      prUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/90",
      issueUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/issues/34",
      repoName: "S-AI-Projects/30-Days-Of-Python",
      status: "Submitted",
      simpleWhatWeDid:
        "We built a simple, reliable Python function that takes two numbers and calculates their sum, difference (subtraction), and product (multiplication). The most important part was handling tricky boundary inputs: for example, when passing (7, 3) it returns sum 10, difference 4, and product 21; and when passing zeroes (0, 0), it safely outputs all zeroes without errors.",
      goalAndContract:
        "Return sum, difference and product for two integers. For (7,3), return {sum:10, difference:4, product:21}; for (0,0), all values are 0. Focus on boundary checks and empty inputs.",
      filesModified: [
        "./applied-labs/r27-t032/example.py",
        "./applied-labs/r27-t032/test_example.py",
        "./applied-labs/r27-t032/README.md",
        "readme.md",
      ],
      testCommand: 'python3 -m unittest discover -s ./applied-labs/r27-t032 -p "test_*.py"',
      whyItMatters:
        "Beginners often write math code that breaks when zeroes or negative numbers are passed. This task taught us how to write clean functions with automated unit tests that verify every edge case.",
      tags: ["Python", "Arithmetic", "Boundary Testing", "Unittest"],
    },
    {
      taskId: "R27-T034",
      taskNumberLabel: "Task 4 of 10",
      taskTitle: "Day 8: Inventory Mapping (State / Invariant Lab)",
      prNumber: 92,
      prUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/92",
      issueUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/issues/36",
      repoName: "S-AI-Projects/30-Days-Of-Python",
      status: "Submitted",
      simpleWhatWeDid:
        "We created an inventory tracker for a store using Python dictionaries. It adds new stock or subtracts sold stock. Most importantly, it enforces a golden rule: stock can never become negative! For example, starting with 3 teas and applying changes (-2 tea, +4 coffee) leaves 1 tea and 4 coffee. But if someone tries to remove 4 teas, the code raises an error and keeps the original inventory completely safe.",
      goalAndContract:
        "Apply signed stock changes to a dictionary and reject changes that would make stock negative. {tea:3} + {tea:-2,coffee:4} yields {tea:1,coffee:4}; {tea:-4} raises an error and leaves original unchanged.",
      filesModified: [
        "08_Day_Dictionaries/applied-labs/r27-t034/example.py",
        "08_Day_Dictionaries/applied-labs/r27-t034/test_example.py",
        "08_Day_Dictionaries/applied-labs/r27-t034/README.md",
        "08_Day_Dictionaries/08_dictionaries.md",
      ],
      testCommand: 'python3 -m unittest discover -s 08_Day_Dictionaries/applied-labs/r27-t034 -p "test_*.py"',
      whyItMatters:
        "In real businesses, inventory data should never show negative items. This lab taught us how to use Python dictionaries safely and protect data integrity.",
      tags: ["Python Dictionaries", "State Invariants", "Inventory Logic", "Unittest"],
    },
    {
      taskId: "R27-T033",
      taskNumberLabel: "Task 3 of 10",
      taskTitle: "Day 3: Discount Calculation (Reference Comparison Lab)",
      prNumber: 91,
      prUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/91",
      issueUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/issues/35",
      repoName: "S-AI-Projects/30-Days-Of-Python",
      status: "Submitted",
      simpleWhatWeDid:
        "We built a store discount calculator that calculates exact prices and rounds to two decimal places (cents/paise) using Python's Decimal library. For example, a $100 item with a 15% discount becomes $85.00. If 0% is given, the price stays unchanged. If an impossible percentage is entered (like -10% or 150%), the function safely rejects it.",
      goalAndContract:
        "Calculate a percentage discount using Decimal and round currency to two decimals. 100.00 at 15% gives 85.00; 0% leaves amount unchanged; percentages outside 0..100 are rejected.",
      filesModified: [
        "03_Day_Operators/applied-labs/r27-t033/example.py",
        "03_Day_Operators/applied-labs/r27-t033/test_example.py",
        "03_Day_Operators/applied-labs/r27-t033/README.md",
        "03_Day_Operators/03_operators.md",
      ],
      testCommand: 'python3 -m unittest discover -s 03_Day_Operators/applied-labs/r27-t033 -p "test_*.py"',
      whyItMatters:
        "Normal computer floating point math can cause strange penny rounding errors in shopping carts. Using Python's Decimal library ensures financial calculations are 100% exact.",
      tags: ["Python Decimal", "Operators", "Financial Rounding", "Validation"],
    },
    {
      taskId: "R27-T039",
      taskNumberLabel: "Task 9 of 10",
      taskTitle: "Day 13: Filtered Comprehension (Input-Scale Experiment Lab)",
      prNumber: 97,
      prUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/97",
      issueUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/issues/41",
      repoName: "S-AI-Projects/30-Days-Of-Python",
      status: "Submitted",
      simpleWhatWeDid:
        "We wrote an elegant Python comprehension that scans a list of numbers, picks out only the even numbers, and maps each number to its squared value inside a dictionary. For example, [-2, -1, 0, 1, 2] becomes {-2: 4, 0: 0, 2: 4}. If you give it only odd numbers like [1, 3, 5], it cleanly returns an empty dictionary {} without changing the original list.",
      goalAndContract:
        "Build a mapping from even integers to their squares without modifying the input. [-2,-1,0,1,2] -> {-2:4, 0:0, 2:4}; odd-only input gives {}. Check input sizes and assert correctness.",
      filesModified: [
        "13_Day_List_comprehension/applied-labs/r27-t039/example.py",
        "13_Day_List_comprehension/applied-labs/r27-t039/test_example.py",
        "13_Day_List_comprehension/applied-labs/r27-t039/README.md",
        "13_Day_List_comprehension/13_list_comprehension.md",
      ],
      testCommand: 'python3 -m unittest discover -s 13_Day_List_comprehension/applied-labs/r27-t039 -p "test_*.py"',
      whyItMatters:
        "Comprehensions are one of Python's best features for writing short, readable, and fast code to filter and transform lists without clunky manual loops.",
      tags: ["List Comprehension", "Dictionary Mapping", "Filtering", "Pure Functions"],
    },
    {
      taskId: "R27-T037",
      taskNumberLabel: "Task 7 of 10",
      taskTitle: "Day 17: Keyword Merging (Executable Lesson Example Lab)",
      prNumber: 95,
      prUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/pull/95",
      issueUrl: "https://github.com/S-AI-Projects/30-Days-Of-Python/issues/39",
      repoName: "S-AI-Projects/30-Days-Of-Python",
      status: "Submitted",
      simpleWhatWeDid:
        "We built a configuration manager that takes default app settings and allows users to override them with custom options, while strictly checking for typos. For example, if default settings are limit=10 and reverse=False, and the user passes limit=3, the settings become limit=3 and reverse=False. But if the user accidentally types a typo like limt=3, the function catches it and throws a clear error.",
      goalAndContract:
        "Merge defaults with keyword overrides using an explicit allowed-key set. defaults={limit:10, reverse:False}, override limit=3 yields {limit:3, reverse:False}; unknown key limt is rejected.",
      filesModified: [
        "17_Day_Exception_handling/applied-labs/r27-t037/example.py",
        "17_Day_Exception_handling/applied-labs/r27-t037/test_example.py",
        "17_Day_Exception_handling/applied-labs/r27-t037/README.md",
        "17_Day_Exception_handling/17_exception_handling.md",
      ],
      testCommand: 'python3 -m unittest discover -s 17_Day_Exception_handling/applied-labs/r27-t037 -p "test_*.py"',
      whyItMatters:
        "When people write software, spelling errors in configuration settings can cause silent bugs that are hard to find. This lab teaches how to validate inputs and catch errors immediately.",
      tags: ["Exception Handling", "Keyword Arguments", "Config Validation", "Safe Defaults"],
    },
  ] as SaiPullRequest[],

  projects: [
    {
      id: "project-1",
      title: "OmniCLI: Command-Line Task Automation Tool",
      badge: "Python & Automation",
      category: "Systems & CLI",
      repoUrl: "https://github.com/sahil-example/OmniCLI",
      docsUrl: "https://github.com/sahil-example/OmniCLI#readme",
      problemStatement:
        "Students and developers spend too much repetitive time organizing project folders, searching through large text log files, and checking code directories manually.",
      solutionArchitecture:
        "Built a modular command-line utility in pure Python. It uses standard library tools so it runs fast on any computer (Mac, Windows, or Linux) with zero extra setup. It includes commands to batch-inspect folders, filter files with search patterns, and print clear summaries.",
      techStack: ["Python 3", "Argparse", "Pathlib", "PyTest"],
      individualContribution:
        "Designed and wrote the complete Python program, organized the command structure, and created automated unit tests to verify that every command works correctly.",
      features: [
        "Fast command-line tool with zero third-party installation needed.",
        "Automatic file pattern search and folder summary generator.",
        "Clean error handling with user-friendly error messages.",
        "Thorough automated test suite covering all options.",
      ],
    },
    {
      id: "project-2",
      title: "Personal Interactive 3D Developer Portfolio",
      badge: "Web Engineering",
      category: "Web Development",
      repoUrl: "https://github.com/sahil-example/portfolio_1",
      docsUrl: "https://github.com/sahil-example/portfolio_1#readme",
      problemStatement:
        "Traditional resume pages are static text documents that don't effectively show a student's actual work, interactive coding abilities, or project links.",
      solutionArchitecture:
        "Designed and engineered a modern web application using Next.js with an interactive 3D hero scene, 3D tilt cards, and clean sections detailing coursework contributions, code evidence, and academic background.",
      techStack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
      individualContribution:
        "Built the complete web application from scratch, organized the component structure, added the 3D canvas interaction, and connected all project and coursework pull request evidence.",
      features: [
        "Interactive 3D geometric mesh reacting to cursor motion.",
        "3D perspective cards with dynamic hover glow.",
        "Direct hyper-links connecting skills to real pull requests.",
        "Fully responsive layout across mobile, tablet, and desktop.",
      ],
    },
  ] as ProjectDetail[],

  educationAndAchievements: {
    education: {
      degree: "B.Tech in Computer Science and Engineering (AI & ML)",
      institution: "Newton School of Technology, Pune",
      duration: "2026 – 2030 (Expected June 2030)",
      location: "Pune, Maharashtra, India",
      academicYear: "First-Year Undergraduate (Year 1)",
      coursework: [
        "Problem Solving & Computational Thinking",
        "Python for Software Engineering",
        "Discrete Mathematics & Logic",
        "Data Structures Fundamentals",
        "Computer Systems Architecture",
      ],
      description:
        "Enrolled in the flagship Computer Science and Engineering undergraduate program at Newton School of Technology, Pune. Curriculum emphasizes practical coding, weekly applied labs, git workflows, and building strong computational fundamentals from first principles.",
    },
    priorEducation: {
      degree: "Higher Secondary Certificate (Class XII / Senior Secondary)",
      stream: "Science (Physics, Chemistry, Mathematics)",
      duration: "2024 – 2026",
      details: "Completed senior secondary school with strong quantitative focus in mathematics and sciences.",
    },
    achievements: [
      {
        title: "Python for Data Science & Applied Programming",
        organization: "Coursera / IBM Skills Network",
        date: "September 2026",
        category: "Certification",
        description:
          "Completed comprehensive coursework on Python programming fundamentals, data structures, writing modular functions, and basic data processing.",
        credentialId: "CERT-IBM-PY-884920",
        verificationUrl: "https://www.coursera.org",
      },
      {
        title: "Version Control with Git & GitHub",
        organization: "Meta Professional Certificate",
        date: "July 2026",
        category: "Certification",
        description:
          "Completed hands-on practical training covering git branching, resolving merge conflicts, preparing pull requests, and collaborative code reviews on GitHub.",
        credentialId: "META-GIT-VERIFIED-4921",
        verificationUrl: "https://www.coursera.org",
      },
    ] as AchievementItem[],
  },

  checklistItems: [
    { id: "about", title: "About Me", detail: "Concise paragraph detailing degree, year, technical focus, and career goals.", anchor: "#about" },
    { id: "skills", title: "Technical Skills", detail: "Categorized skills, with each skill linked to code or pull request evidence.", anchor: "#skills" },
    { id: "sai-contributions", title: "S&AI Open-Source Contributions", detail: "Repository link + 5 pull requests with Task IDs, clear descriptions, and rationales.", anchor: "#sai-contributions" },
    { id: "projects", title: "Technical Projects", detail: "Detailed project overviews covering problem, solution, tech stack, and contribution.", anchor: "#projects" },
    { id: "education", title: "Education & Achievements", detail: "Degree details at NST Pune + verified certifications with dates and links.", anchor: "#education" },
    { id: "contact", title: "Contact Information", detail: "Direct email, GitHub profile, and LinkedIn profile.", anchor: "#contact" },
  ],
};
