import { Question } from "@/app/type/quiz";

export const codingQuestions: Question[] = [

  
  // =====================================
  // EASY — 1 to 50
  // =====================================

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does HTML stand for?",
    correct_answer: "HyperText Markup Language",
    incorrect_answers: [
      "HighText Machine Language",
      "Hyperlink Text Management Language",
      "Home Tool Markup Language",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does CSS stand for?",
    correct_answer: "Cascading Style Sheets",
    incorrect_answers: [
      "Computer Style Syntax",
      "Creative Styling System",
      "Colorful Style Sheets",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which language is primarily used to make web pages interactive?",
    correct_answer: "JavaScript",
    incorrect_answers: ["Python", "SQL", "Java"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which keyword declares a variable that can be reassigned in JavaScript?",
    correct_answer: "let",
    incorrect_answers: ["const", "varName", "define"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which keyword declares a constant in JavaScript?",
    correct_answer: "const",
    incorrect_answers: ["constant", "let", "static"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which symbol starts a single-line comment in JavaScript?",
    correct_answer: "//",
    incorrect_answers: ["#", "<!--", "**"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which method adds an item to the end of an array?",
    correct_answer: "push()",
    incorrect_answers: ["pop()", "shift()", "add()"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which method removes the last item from an array?",
    correct_answer: "pop()",
    incorrect_answers: ["push()", "shift()", "remove()"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which method removes the first item from an array?",
    correct_answer: "shift()",
    incorrect_answers: ["pop()", "push()", "removeFirst()"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which method adds an item to the beginning of an array?",
    correct_answer: "unshift()",
    incorrect_answers: ["push()", "prepend()", "addFirst()"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which JavaScript operator checks strict equality?",
    correct_answer: "===",
    incorrect_answers: ["=", "==", "!=="],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which JavaScript value represents a missing value?",
    correct_answer: "undefined",
    incorrect_answers: ["empty", "missing", "voidValue"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which data type represents true or false?",
    correct_answer: "Boolean",
    incorrect_answers: ["String", "Number", "Array"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which data type is used to store text?",
    correct_answer: "String",
    incorrect_answers: ["Boolean", "Number", "Object"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which data type is used for numbers in JavaScript?",
    correct_answer: "Number",
    incorrect_answers: ["Numeric", "IntegerOnly", "Digit"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which HTML tag creates a paragraph?",
    correct_answer: "<p>",
    incorrect_answers: ["<paragraph>", "<text>", "<para>"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which HTML tag creates the largest heading?",
    correct_answer: "<h1>",
    incorrect_answers: ["<h6>", "<heading>", "<head>"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which HTML tag creates a hyperlink?",
    correct_answer: "<a>",
    incorrect_answers: ["<link>", "<href>", "<url>"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which HTML tag displays an image?",
    correct_answer: "<img>",
    incorrect_answers: ["<image>", "<picture>", "<src>"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which CSS property changes text color?",
    correct_answer: "color",
    incorrect_answers: ["text-color", "font-color", "foreground"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which CSS property changes the background color?",
    correct_answer: "background-color",
    incorrect_answers: ["bg-color", "background", "color-background"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which CSS property changes the size of text?",
    correct_answer: "font-size",
    incorrect_answers: ["text-size", "size", "font-scale"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does API stand for?",
    correct_answer: "Application Programming Interface",
    incorrect_answers: [
      "Application Process Internet",
      "Advanced Programming Input",
      "Application Program Integration",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does JSON stand for?",
    correct_answer: "JavaScript Object Notation",
    incorrect_answers: [
      "JavaScript Online Network",
      "Java Source Object Notation",
      "JavaScript Object Network",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does URL stand for?",
    correct_answer: "Uniform Resource Locator",
    incorrect_answers: [
      "Universal Resource Link",
      "Uniform Reference Location",
      "Universal Routing Locator",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which Git command creates a copy of a remote repository?",
    correct_answer: "git clone",
    incorrect_answers: ["git copy", "git download", "git fork"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which Git command uploads local commits to a remote repository?",
    correct_answer: "git push",
    incorrect_answers: ["git upload", "git send", "git publish"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which Git command downloads changes from a remote repository?",
    correct_answer: "git pull",
    incorrect_answers: ["git download", "git fetch-all", "git sync"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is React?",
    correct_answer: "A JavaScript library for building user interfaces",
    incorrect_answers: [
      "A database",
      "A CSS preprocessor",
      "A programming language",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is Next.js?",
    correct_answer: "A React framework",
    incorrect_answers: [
      "A database",
      "A CSS library",
      "A programming language",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is TypeScript?",
    correct_answer: "A typed superset of JavaScript",
    incorrect_answers: [
      "A database",
      "A CSS framework",
      "A browser",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is npm?",
    correct_answer: "A package manager for JavaScript",
    incorrect_answers: [
      "A database",
      "A browser",
      "A CSS framework",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which command starts a typical Next.js development server?",
    correct_answer: "npm run dev",
    incorrect_answers: [
      "npm start-dev",
      "next development",
      "npm run next",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is a React component?",
    correct_answer: "A reusable piece of UI",
    incorrect_answers: [
      "A database table",
      "A Git branch",
      "A CSS property",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What are props in React?",
    correct_answer: "Data passed to a component",
    incorrect_answers: [
      "Database records",
      "CSS classes",
      "Git commands",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which React hook is used to manage state?",
    correct_answer: "useState",
    incorrect_answers: ["useData", "useValue", "useManage"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which React hook is commonly used for side effects?",
    correct_answer: "useEffect",
    incorrect_answers: ["useSide", "useAction", "useEffectData"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does JSX allow developers to do?",
    correct_answer: "Write HTML-like syntax inside JavaScript",
    incorrect_answers: [
      "Write SQL inside CSS",
      "Create databases",
      "Run Git commands",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which symbol is used to create an arrow function?",
    correct_answer: "=>",
    incorrect_answers: ["->", "::", "==>"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which method creates a new array by transforming each item?",
    correct_answer: "map()",
    incorrect_answers: ["filter()", "reduce()", "forEachOnly()"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which method creates an array containing items that pass a condition?",
    correct_answer: "filter()",
    incorrect_answers: ["map()", "findAll()", "select()"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which keyword is used to define a function?",
    correct_answer: "function",
    incorrect_answers: ["method", "define", "func"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which operator is used to assign a value?",
    correct_answer: "=",
    incorrect_answers: ["==", "===", "=>"],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which file commonly contains npm project information?",
    correct_answer: "package.json",
    incorrect_answers: [
      "project.json",
      "npm.config",
      "package.config",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does HTTP stand for?",
    correct_answer: "HyperText Transfer Protocol",
    incorrect_answers: [
      "HyperText Testing Protocol",
      "High Transfer Text Protocol",
      "Hyperlink Transfer Program",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does a 404 HTTP status usually mean?",
    correct_answer: "Resource not found",
    incorrect_answers: [
      "Request successful",
      "Server error",
      "Authentication successful",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What does a 200 HTTP status usually mean?",
    correct_answer: "The request was successful",
    incorrect_answers: [
      "Resource not found",
      "Server error",
      "Unauthorized request",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is a variable?",
    correct_answer: "A named place for storing a value",
    incorrect_answers: [
      "A CSS selector",
      "A Git repository",
      "A database server",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is a function?",
    correct_answer: "A reusable block of code",
    incorrect_answers: [
      "A CSS property",
      "A database",
      "A Git branch",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is an array?",
    correct_answer: "A collection of values",
    incorrect_answers: [
      "A CSS selector",
      "A function only",
      "A Git command",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is a string?",
    correct_answer: "A sequence of characters",
    incorrect_answers: [
      "A Boolean value",
      "A CSS rule",
      "A Git repository",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "Which command is commonly used to install project dependencies?",
    correct_answer: "npm install",
    incorrect_answers: [
      "npm setup",
      "npm dependencies",
      "npm download",
    ],
  },

  {
    category: "Coding",
    difficulty: "easy",
    question: "What is Git mainly used for?",
    correct_answer: "Version control",
    incorrect_answers: [
      "Styling websites",
      "Creating databases",
      "Running JavaScript",
    ],
  },


  // =====================================
// MEDIUM — 51 to 100
// =====================================

{
  category: "Coding",
  difficulty: "medium",
  question: "What does the map() method return in JavaScript?",
  correct_answer: "A new array",
  incorrect_answers: [
    "The original array only",
    "A string",
    "A Boolean",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does the filter() method do?",
  correct_answer: "Creates a new array containing elements that pass a condition",
  incorrect_answers: [
    "Changes every element automatically",
    "Deletes the original array",
    "Converts the array to a string",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does the reduce() method commonly do?",
  correct_answer: "Reduces an array to a single value",
  incorrect_answers: [
    "Creates a CSS file",
    "Removes every element",
    "Converts an array into HTML",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the difference between == and === in JavaScript?",
  correct_answer: "=== checks value and type",
  incorrect_answers: [
    "== always checks type",
    "=== only checks value",
    "There is no difference",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does the spread operator (...) do?",
  correct_answer: "Expands elements from an iterable",
  incorrect_answers: [
    "Deletes an array",
    "Creates a database",
    "Stops a function",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is destructuring in JavaScript?",
  correct_answer: "Extracting values from arrays or objects",
  incorrect_answers: [
    "Deleting variables",
    "Creating CSS classes",
    "Compiling JavaScript",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does object destructuring allow you to extract?",
  correct_answer: "Properties from an object",
  incorrect_answers: [
    "CSS selectors",
    "Git branches",
    "HTML tags only",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does an async function return?",
  correct_answer: "A Promise",
  incorrect_answers: [
    "A CSS object",
    "A number only",
    "An HTML element",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What keyword is used to wait for a Promise inside an async function?",
  correct_answer: "await",
  incorrect_answers: ["wait", "pause", "promise"],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is a Promise in JavaScript?",
  correct_answer: "An object representing the eventual result of an asynchronous operation",
  incorrect_answers: [
    "A CSS rule",
    "A database table",
    "A React component",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does Promise.all() do?",
  correct_answer: "Waits for multiple Promises to complete",
  incorrect_answers: [
    "Cancels all Promises",
    "Creates a new React component",
    "Converts Promises to strings",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the purpose of try...catch in JavaScript?",
  correct_answer: "To handle errors",
  incorrect_answers: [
    "To create arrays",
    "To style elements",
    "To install packages",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does typeof do in JavaScript?",
  correct_answer: "Returns the type of a value",
  incorrect_answers: [
    "Converts every value to a string",
    "Deletes a variable",
    "Creates a function",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the purpose of an arrow function?",
  correct_answer: "To provide a shorter function syntax",
  incorrect_answers: [
    "To create databases",
    "To style HTML",
    "To manage Git branches",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is scope in JavaScript?",
  correct_answer: "The area where a variable can be accessed",
  incorrect_answers: [
    "The size of a website",
    "The number of Git branches",
    "The browser window size",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the purpose of let compared with var?",
  correct_answer: "let is block-scoped",
  incorrect_answers: [
    "let can only store numbers",
    "var is block-scoped",
    "There is no difference",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the purpose of const in JavaScript?",
  correct_answer: "To declare a variable that cannot be reassigned",
  incorrect_answers: [
    "To create a function",
    "To create an HTML element",
    "To declare only strings",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is an interface in TypeScript?",
  correct_answer: "A way to describe the shape of an object",
  incorrect_answers: [
    "A database",
    "A CSS framework",
    "A Git command",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is a type alias in TypeScript?",
  correct_answer: "A custom name for a type",
  incorrect_answers: [
    "A React component",
    "A database table",
    "An npm package",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is a union type in TypeScript?",
  correct_answer: "A type that allows multiple possible types",
  incorrect_answers: [
    "A type that only accepts strings",
    "A type that removes all properties",
    "A type that creates arrays only",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "Which symbol represents a union type in TypeScript?",
  correct_answer: "|",
  incorrect_answers: ["&", ":", "=>"],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "Which symbol represents an intersection type in TypeScript?",
  correct_answer: "&",
  incorrect_answers: ["|", ":", "&&"],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the purpose of a TypeScript generic?",
  correct_answer: "To create reusable code that works with different types",
  incorrect_answers: [
    "To remove type checking",
    "To create CSS styles",
    "To replace JavaScript",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does Partial<T> do in TypeScript?",
  correct_answer: "Makes all properties optional",
  incorrect_answers: [
    "Makes all properties required",
    "Deletes the properties",
    "Converts properties to strings",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does Required<T> do in TypeScript?",
  correct_answer: "Makes all properties required",
  incorrect_answers: [
    "Makes all properties optional",
    "Deletes all properties",
    "Converts properties to numbers",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does Readonly<T> do in TypeScript?",
  correct_answer: "Makes properties read-only",
  incorrect_answers: [
    "Deletes properties",
    "Makes every property optional",
    "Converts properties to strings",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does keyof do in TypeScript?",
  correct_answer: "Produces a union of an object's property keys",
  incorrect_answers: [
    "Deletes object keys",
    "Creates a new interface",
    "Converts keys into numbers",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the purpose of useState in React?",
  correct_answer: "To manage component state",
  incorrect_answers: [
    "To create API routes",
    "To style components",
    "To connect directly to Git",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does useEffect allow a React component to perform?",
  correct_answer: "Side effects",
  incorrect_answers: [
    "Only CSS styling",
    "Only HTML rendering",
    "Git operations",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "Why is a key prop used when rendering React lists?",
  correct_answer: "To help React identify list items",
  incorrect_answers: [
    "To encrypt the items",
    "To style each item",
    "To create a database key",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is prop drilling in React?",
  correct_answer: "Passing props through multiple component levels",
  incorrect_answers: [
    "Deleting component props",
    "Creating API requests",
    "Rendering CSS files",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What problem can React Context help solve?",
  correct_answer: "Sharing data between components without passing props through every level",
  incorrect_answers: [
    "Compiling TypeScript",
    "Creating CSS animations",
    "Managing Git branches",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does useMemo return?",
  correct_answer: "A memoized value",
  incorrect_answers: [
    "A new component",
    "A Promise automatically",
    "A CSS class",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does useCallback return?",
  correct_answer: "A memoized function",
  incorrect_answers: [
    "A CSS property",
    "A database",
    "A React component automatically",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is conditional rendering in React?",
  correct_answer: "Rendering UI based on a condition",
  incorrect_answers: [
    "Rendering every component twice",
    "Deleting unused CSS",
    "Creating a database condition",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is a controlled input in React?",
  correct_answer: "An input whose value is controlled by React state",
  incorrect_answers: [
    "An input controlled by CSS",
    "An input controlled by Git",
    "An input that cannot receive text",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the purpose of an event handler in React?",
  correct_answer: "To respond to user interactions",
  incorrect_answers: [
    "To create databases",
    "To compile TypeScript",
    "To install packages",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is the App Router in Next.js?",
  correct_answer: "A routing system based on the app directory",
  incorrect_answers: [
    "A database system",
    "A CSS framework",
    "A Git feature",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What file is commonly used to define a page in the Next.js App Router?",
  correct_answer: "page.tsx",
  incorrect_answers: ["route.tsx", "index.route", "screen.tsx"],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What file is commonly used for a shared layout in Next.js App Router?",
  correct_answer: "layout.tsx",
  incorrect_answers: ["shared.tsx", "main.tsx", "template.css"],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does 'use client' indicate in a Next.js component?",
  correct_answer: "The component should run as a Client Component",
  incorrect_answers: [
    "The component is a database",
    "The component is an API route",
    "The component can only use CSS",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is a dynamic route in Next.js?",
  correct_answer: "A route that uses dynamic URL segments",
  incorrect_answers: [
    "A route that only works offline",
    "A CSS route",
    "A database route",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does the Link component in Next.js help with?",
  correct_answer: "Client-side navigation",
  incorrect_answers: [
    "Database connections",
    "CSS compilation",
    "Git commits",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is Tailwind CSS?",
  correct_answer: "A utility-first CSS framework",
  incorrect_answers: [
    "A JavaScript runtime",
    "A database",
    "A Git service",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does git status show?",
  correct_answer: "The current state of the working tree",
  incorrect_answers: [
    "The contents of a database",
    "The website design",
    "The npm package list",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does git add do?",
  correct_answer: "Stages changes for a commit",
  incorrect_answers: [
    "Uploads code to GitHub",
    "Deletes a branch",
    "Creates a database",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does git commit do?",
  correct_answer: "Records staged changes in the repository",
  incorrect_answers: [
    "Uploads files automatically",
    "Deletes the repository",
    "Installs dependencies",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does git branch do?",
  correct_answer: "Manages branches in a Git repository",
  incorrect_answers: [
    "Installs Git",
    "Creates a database",
    "Runs a React application",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does localStorage store?",
  correct_answer: "Data in the browser",
  incorrect_answers: [
    "Data directly on GitHub",
    "Data only on a server",
    "CSS files on npm",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What is an environment variable commonly used for?",
  correct_answer: "Storing configuration values",
  incorrect_answers: [
    "Creating React components",
    "Writing CSS",
    "Creating Git branches",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does fetch() commonly do in JavaScript?",
  correct_answer: "Makes HTTP requests",
  incorrect_answers: [
    "Creates CSS styles",
    "Creates Git commits",
    "Compiles TypeScript",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does response.json() commonly do?",
  correct_answer: "Parses a response body as JSON",
  incorrect_answers: [
    "Creates a JSON file automatically",
    "Uploads data to GitHub",
    "Converts CSS to JSON",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does an HTTP 401 status usually indicate?",
  correct_answer: "Authentication is required or failed",
  incorrect_answers: [
    "The request succeeded",
    "The resource was deleted",
    "The server created a new page",
  ],
},

{
  category: "Coding",
  difficulty: "medium",
  question: "What does an HTTP 500 status usually indicate?",
  correct_answer: "An internal server error",
  incorrect_answers: [
    "Successful request",
    "Resource found",
    "Authentication successful",
  ],
},


// =====================================
// HARD — 101 to 150
// =====================================

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a closure in JavaScript?",
  correct_answer: "A function that retains access to its outer scope",
  incorrect_answers: [
    "A function that cannot return a value",
    "A CSS property",
    "A database connection",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is the event loop in JavaScript responsible for?",
  correct_answer: "Managing asynchronous callbacks and execution",
  incorrect_answers: [
    "Creating HTML elements",
    "Compiling CSS",
    "Managing Git branches",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is the call stack in JavaScript?",
  correct_answer: "A structure that tracks function execution",
  incorrect_answers: [
    "A database table",
    "A CSS layout system",
    "A Git repository",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is hoisting in JavaScript?",
  correct_answer: "The behavior of declarations being processed before execution",
  incorrect_answers: [
    "Moving HTML elements upward",
    "Uploading code to GitHub",
    "Increasing CSS specificity",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is lexical scope?",
  correct_answer: "Scope determined by where code is written",
  incorrect_answers: [
    "Scope determined by browser size",
    "A CSS rule",
    "A Git feature",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What does the this keyword generally refer to?",
  correct_answer: "The execution context of a function",
  incorrect_answers: [
    "Always the global object",
    "Always the parent function",
    "The current CSS element",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is prototypal inheritance in JavaScript?",
  correct_answer: "Objects can inherit properties and methods through prototypes",
  incorrect_answers: [
    "Classes inherit CSS styles",
    "Functions inherit Git branches",
    "Arrays inherit HTML elements",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a higher-order function?",
  correct_answer: "A function that takes or returns another function",
  incorrect_answers: [
    "A function that only uses numbers",
    "A function that creates HTML",
    "A function that runs only once",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is currying in functional programming?",
  correct_answer: "Transforming a function with multiple arguments into a sequence of functions",
  incorrect_answers: [
    "Converting JavaScript to CSS",
    "Removing function arguments",
    "Creating database tables",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is memoization?",
  correct_answer: "Caching the results of expensive function calls",
  incorrect_answers: [
    "Deleting function results",
    "Creating a database",
    "Compiling TypeScript",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is debouncing?",
  correct_answer: "Delaying a function until a period of inactivity",
  incorrect_answers: [
    "Running a function continuously",
    "Deleting an event",
    "Stopping the browser",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is throttling?",
  correct_answer: "Limiting how often a function can execute",
  incorrect_answers: [
    "Deleting repeated events",
    "Increasing API requests",
    "Stopping JavaScript execution",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is immutability in programming?",
  correct_answer: "Data is not directly modified after creation",
  incorrect_answers: [
    "Data is always deleted",
    "Data is stored only in databases",
    "Data cannot be read",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a pure function?",
  correct_answer: "A function that produces the same output for the same input without side effects",
  incorrect_answers: [
    "A function that only returns strings",
    "A function that modifies global state",
    "A function that always uses async",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is recursion?",
  correct_answer: "A function calling itself",
  incorrect_answers: [
    "A function calling CSS",
    "A loop that cannot stop",
    "A database query",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is the time complexity of accessing an array element by index?",
  correct_answer: "O(1)",
  incorrect_answers: ["O(n)", "O(log n)", "O(n²)"],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is the typical time complexity of binary search?",
  correct_answer: "O(log n)",
  incorrect_answers: ["O(n)", "O(n²)", "O(1)"],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What data structure follows the First In, First Out principle?",
  correct_answer: "Queue",
  incorrect_answers: ["Stack", "Tree", "Graph"],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What data structure follows the Last In, First Out principle?",
  correct_answer: "Stack",
  incorrect_answers: ["Queue", "Graph", "Heap"],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a hash table commonly used for?",
  correct_answer: "Fast key-value lookups",
  incorrect_answers: [
    "Rendering HTML",
    "Styling CSS",
    "Managing Git commits",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is an algorithm?",
  correct_answer: "A step-by-step procedure for solving a problem",
  incorrect_answers: [
    "A programming language",
    "A CSS framework",
    "A database",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is TypeScript's Partial<T> utility type used for?",
  correct_answer: "Making all properties of T optional",
  incorrect_answers: [
    "Making all properties required",
    "Removing all properties",
    "Converting T into a string",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What does TypeScript's Pick<T, K> utility type do?",
  correct_answer: "Creates a type containing selected properties from T",
  incorrect_answers: [
    "Deletes selected properties",
    "Makes every property optional",
    "Converts properties into functions",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What does TypeScript's Omit<T, K> utility type do?",
  correct_answer: "Creates a type without selected properties",
  incorrect_answers: [
    "Adds new properties",
    "Makes all properties required",
    "Converts the type into an array",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What does TypeScript's Record<K, T> utility type create?",
  correct_answer: "An object type with keys K and values T",
  incorrect_answers: [
    "A React component",
    "A database",
    "A tuple only",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is type narrowing in TypeScript?",
  correct_answer: "Reducing a broader type to a more specific type",
  incorrect_answers: [
    "Deleting a type",
    "Making every property optional",
    "Removing TypeScript from a project",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a type guard in TypeScript?",
  correct_answer: "A check that helps TypeScript determine a more specific type",
  incorrect_answers: [
    "A Git security feature",
    "A CSS selector",
    "A database constraint",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What does the never type represent in TypeScript?",
  correct_answer: "Values that never occur",
  incorrect_answers: [
    "Any possible value",
    "Only string values",
    "Optional values",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What does the unknown type mean in TypeScript?",
  correct_answer: "A value whose type is not known yet",
  incorrect_answers: [
    "A value that can never exist",
    "A value that must be a string",
    "A deleted value",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is an intersection type in TypeScript?",
  correct_answer: "A type that combines multiple types",
  incorrect_answers: [
    "A type that removes properties",
    "A type that only accepts strings",
    "A type that creates an array",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is the purpose of a React reducer?",
  correct_answer: "To manage state transitions through actions",
  incorrect_answers: [
    "To style components",
    "To create API routes",
    "To fetch CSS files",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is useReducer useful for in React?",
  correct_answer: "Managing complex state logic",
  incorrect_answers: [
    "Creating HTML files",
    "Installing packages",
    "Styling buttons",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is React reconciliation?",
  correct_answer: "The process React uses to determine necessary UI updates",
  incorrect_answers: [
    "Creating a database",
    "Compiling TypeScript",
    "Installing React",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is the virtual DOM?",
  correct_answer: "An in-memory representation of the UI",
  incorrect_answers: [
    "A database",
    "A CSS framework",
    "A Git repository",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "Why should React state generally be treated as immutable?",
  correct_answer: "To make state updates predictable and allow React to detect changes",
  incorrect_answers: [
    "Because JavaScript cannot modify objects",
    "Because CSS requires it",
    "Because Git prevents mutation",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a stale closure in React?",
  correct_answer: "A function using outdated values from a previous render",
  incorrect_answers: [
    "A closed browser tab",
    "A deleted component",
    "A CSS animation",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a dependency array in useEffect used for?",
  correct_answer: "Controlling when the effect runs",
  incorrect_answers: [
    "Creating component props",
    "Styling the component",
    "Creating API routes",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What happens when an empty dependency array is passed to useEffect?",
  correct_answer: "The effect runs after the initial render",
  incorrect_answers: [
    "It runs on every state update",
    "It never runs",
    "It runs only when the component is deleted",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a cleanup function in useEffect used for?",
  correct_answer: "Cleaning up subscriptions, timers, or other resources",
  incorrect_answers: [
    "Deleting React",
    "Removing CSS",
    "Deleting component props",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is a Server Component in Next.js?",
  correct_answer: "A component that can render on the server by default",
  incorrect_answers: [
    "A component that only runs in the browser",
    "A CSS component",
    "A database table",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "Why would a Next.js component use 'use client'?",
  correct_answer: "To enable client-side features such as state and event handlers",
  incorrect_answers: [
    "To create a database",
    "To enable CSS",
    "To create Git branches",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is server-side rendering?",
  correct_answer: "Generating HTML on the server before sending it to the browser",
  incorrect_answers: [
    "Rendering only with CSS",
    "Rendering only inside localStorage",
    "Rendering without HTML",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is an API route used for?",
  correct_answer: "Handling requests and returning data or responses",
  incorrect_answers: [
    "Styling a webpage",
    "Creating Git commits",
    "Defining CSS variables",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is middleware in a web application?",
  correct_answer: "Logic that runs between a request and its final response",
  incorrect_answers: [
    "A CSS framework",
    "A database table",
    "A React hook",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is CORS?",
  correct_answer: "A browser security mechanism controlling cross-origin requests",
  incorrect_answers: [
    "A JavaScript data type",
    "A CSS property",
    "A Git command",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is REST?",
  correct_answer: "An architectural style commonly used for web APIs",
  incorrect_answers: [
    "A JavaScript framework",
    "A CSS language",
    "A database engine",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is authentication?",
  correct_answer: "Verifying the identity of a user or system",
  incorrect_answers: [
    "Checking CSS styles",
    "Creating a Git branch",
    "Formatting JSON",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is authorization?",
  correct_answer: "Determining what an authenticated user is allowed to access",
  incorrect_answers: [
    "Verifying HTML syntax",
    "Creating passwords automatically",
    "Installing npm packages",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is the purpose of an HTTP 403 status code?",
  correct_answer: "The server understood the request but refuses access",
  incorrect_answers: [
    "The resource was successfully created",
    "The resource was not found",
    "The server is starting",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is caching?",
  correct_answer: "Storing data temporarily so it can be accessed faster",
  incorrect_answers: [
    "Deleting server data",
    "Compiling CSS",
    "Creating Git commits",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is lazy loading?",
  correct_answer: "Loading resources only when they are needed",
  incorrect_answers: [
    "Loading everything immediately",
    "Deleting unused files",
    "Disabling JavaScript",
  ],
},

{
  category: "Coding",
  difficulty: "hard",
  question: "What is code splitting?",
  correct_answer: "Breaking application code into smaller bundles that can be loaded separately",
  incorrect_answers: [
    "Deleting half of the code",
    "Splitting CSS properties",
    "Creating multiple Git repositories",
  ],
},
];