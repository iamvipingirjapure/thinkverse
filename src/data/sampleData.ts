import type { Question } from "../App";

export const topics = [
  { id: 'all', name: 'All Topics', icon: '📚' },
  { id: 'javascript', name: 'JavaScript', icon: '⚡' },
  { id: 'react', name: 'React', icon: '⚛️' },
  { id: 'nodejs', name: 'Node.js', icon: '🟢' },
  { id: 'mongodb', name: 'MongoDB', icon: '🍃' },
  { id: 'css', name: 'CSS', icon: '🎨' },
  { id: 'html', name: 'HTML', icon: '📄' },
];

export const questions: Question[] = [
  {
    id: 1,
    topic: 'javascript',
    difficulty: 'Easy',
    question: 'What is the difference between let, const, and var in JavaScript?',
    answer: `In JavaScript, there are three ways to declare variables:

• **var**: Function-scoped, can be redeclared and updated. Has hoisting behavior.
• **let**: Block-scoped, cannot be redeclared but can be updated. Introduced in ES6.
• **const**: Block-scoped, cannot be redeclared or updated. Must be initialized at declaration.

Example:
\`\`\`javascript
var x = 1;  // Function scoped
let y = 2;  // Block scoped
const z = 3; // Block scoped, immutable binding
\`\`\`

Best practice: Use const by default, let when you need to reassign, avoid var.`
  },
  {
    id: 2,
    topic: 'javascript',
    difficulty: 'Medium',
    question: 'Explain closures in JavaScript with an example.',
    answer: `A closure is a function that has access to variables in its outer (enclosing) function's scope, even after the outer function has returned.

**Key Points:**
• Closures allow functions to access variables from an outer function
• They enable data privacy and encapsulation
• Commonly used in callbacks, event handlers, and module patterns

**Example:**
\`\`\`javascript
function createCounter() {
  let count = 0;
  
  return {
    increment: function() {
      count++;
      return count;
    },
    decrement: function() {
      count--;
      return count;
    },
    getCount: function() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount());  // 2
\`\`\`

The inner functions have access to the \`count\` variable even after \`createCounter\` has finished executing.`
  },
  {
    id: 3,
    topic: 'react',
    difficulty: 'Easy',
    question: 'What is JSX in React?',
    answer: `JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.

**Key Features:**
• Looks like HTML but is actually JavaScript
• Gets compiled to React.createElement() calls
• Allows embedding JavaScript expressions using curly braces {}
• Makes React code more readable and intuitive

**Example:**
\`\`\`jsx
const element = <h1>Hello, {name}!</h1>;

// The above JSX compiles to:
const element = React.createElement(
  'h1',
  null,
  'Hello, ',
  name,
  '!'
);
\`\`\`

**Rules:**
• Must return a single parent element
• Use className instead of class
• Use camelCase for attributes (onClick, onChange)
• Close all tags (even self-closing ones like <img />)`
  },
  {
    id: 4,
    topic: 'react',
    difficulty: 'Medium',
    question: 'What are React Hooks? Explain useState and useEffect.',
    answer: `React Hooks are functions that let you use state and other React features in functional components.

**useState:**
Allows you to add state to functional components.

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
\`\`\`

**useEffect:**
Performs side effects in functional components (data fetching, subscriptions, DOM manipulation).

\`\`\`jsx
import { useEffect, useState } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    // Runs after render
    fetchUser(userId).then(data => setUser(data));
    
    // Cleanup function (optional)
    return () => {
      // Cleanup code here
    };
  }, [userId]); // Dependency array
  
  return <div>{user?.name}</div>;
}
\`\`\`

**Key Points:**
• Hooks must be called at the top level of components
• Don't call hooks inside loops, conditions, or nested functions
• Dependency array controls when useEffect runs`
  },
  {
    id: 5,
    topic: 'nodejs',
    difficulty: 'Easy',
    question: 'What is Node.js and why is it used?',
    answer: `Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine that allows you to run JavaScript on the server side.

**Key Features:**
• **Asynchronous & Event-Driven**: Non-blocking I/O operations
• **Fast Execution**: Built on V8 engine
• **NPM**: Largest ecosystem of open-source libraries
• **Single Language**: Use JavaScript for both frontend and backend

**Common Use Cases:**
• RESTful APIs and web services
• Real-time applications (chat, gaming)
• Microservices architecture
• Streaming applications
• Command-line tools

**Example:**
\`\`\`javascript
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World!');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

**Advantages:**
• High performance for I/O intensive operations
• Scalable and lightweight
• Large community support
• Cross-platform compatibility`
  },
  {
    id: 6,
    topic: 'nodejs',
    difficulty: 'Medium',
    question: 'Explain the Event Loop in Node.js.',
    answer: `The Event Loop is the mechanism that allows Node.js to perform non-blocking I/O operations despite JavaScript being single-threaded.

**How it Works:**

1. **Call Stack**: Executes synchronous code
2. **Node APIs**: Handles async operations (timers, I/O, etc.)
3. **Callback Queue**: Stores callbacks from completed async operations
4. **Event Loop**: Checks if call stack is empty, then moves callbacks from queue to stack

**Phases of Event Loop:**

1. **Timers**: Executes setTimeout() and setInterval() callbacks
2. **Pending Callbacks**: Executes I/O callbacks deferred to next loop
3. **Idle, Prepare**: Internal use only
4. **Poll**: Retrieves new I/O events
5. **Check**: Executes setImmediate() callbacks
6. **Close Callbacks**: Executes close event callbacks

**Example:**
\`\`\`javascript
console.log('1: Start');

setTimeout(() => {
  console.log('2: Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('3: Promise');
});

console.log('4: End');

// Output:
// 1: Start
// 4: End
// 3: Promise
// 2: Timeout
\`\`\`

**Key Concept**: Microtasks (Promises) have higher priority than macrotasks (setTimeout).`
  },
  {
    id: 7,
    topic: 'mongodb',
    difficulty: 'Easy',
    question: 'What is MongoDB and what are its key features?',
    answer: `MongoDB is a popular NoSQL database that stores data in flexible, JSON-like documents.

**Key Features:**

• **Document-Oriented**: Stores data in BSON (Binary JSON) format
• **Schema-less**: Flexible data structure, no predefined schema
• **Scalable**: Horizontal scaling through sharding
• **High Performance**: Indexing and in-memory processing
• **Rich Query Language**: Supports complex queries and aggregations

**Document Structure:**
\`\`\`json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "address": {
    "street": "123 Main St",
    "city": "New York"
  },
  "hobbies": ["reading", "gaming"]
}
\`\`\`

**Advantages:**
• Flexible schema for evolving data
• Easy to scale horizontally
• Fast read/write operations
• Native JSON support
• Rich ecosystem and tools

**Common Use Cases:**
• Content management systems
• Real-time analytics
• Mobile applications
• Internet of Things (IoT)
• Catalog management`
  },
  {
    id: 8,
    topic: 'mongodb',
    difficulty: 'Medium',
    question: 'What is the difference between SQL and NoSQL databases?',
    answer: `SQL and NoSQL databases differ in structure, scalability, and use cases.

**SQL Databases (Relational):**

**Structure:**
• Table-based with rows and columns
• Predefined schema (rigid structure)
• Relationships using foreign keys

**Examples:** MySQL, PostgreSQL, Oracle

**Advantages:**
• ACID compliance (Atomicity, Consistency, Isolation, Durability)
• Complex queries with JOINs
• Data integrity and consistency
• Mature ecosystem

**Best For:**
• Financial systems
• Applications requiring complex transactions
• Structured data with clear relationships

---

**NoSQL Databases (Non-Relational):**

**Structure:**
• Document, key-value, graph, or column-based
• Flexible schema (dynamic structure)
• No complex relationships

**Examples:** MongoDB, Redis, Cassandra, Neo4j

**Advantages:**
• Horizontal scalability
• Flexible data models
• High performance for specific use cases
• Better for unstructured data

**Best For:**
• Big data applications
• Real-time web applications
• Content management
• Rapidly changing data structures

**Comparison Table:**

| Feature | SQL | NoSQL |
|---------|-----|-------|
| Schema | Fixed | Flexible |
| Scaling | Vertical | Horizontal |
| Queries | Complex JOINs | Simple queries |
| Consistency | Strong | Eventual |
| Transactions | ACID | BASE |

**Choosing Between Them:**
• Use SQL for structured data with complex relationships
• Use NoSQL for flexible schemas and horizontal scaling needs`
  },
  {
    id: 9,
    topic: 'css',
    difficulty: 'Easy',
    question: 'What is the CSS Box Model?',
    answer: `The CSS Box Model describes how elements are rendered on a web page, consisting of content, padding, border, and margin.

**Components (from inside out):**

1. **Content**: The actual content (text, images, etc.)
2. **Padding**: Space between content and border
3. **Border**: Line surrounding the padding
4. **Margin**: Space outside the border

**Visual Representation:**
\`\`\`
┌─────────────────────────────┐
│         Margin              │
│  ┌──────────────────────┐   │
│  │      Border          │   │
│  │  ┌───────────────┐   │   │
│  │  │   Padding     │   │   │
│  │  │  ┌────────┐   │   │   │
│  │  │  │Content │   │   │   │
│  │  │  └────────┘   │   │   │
│  │  └───────────────┘   │   │
│  └──────────────────────┘   │
└─────────────────────────────┘
\`\`\`

**Example:**
\`\`\`css
.box {
  width: 200px;
  height: 100px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}

/* Total width = 200 + (20*2) + (5*2) + (10*2) = 270px */
\`\`\`

**Box-Sizing Property:**
\`\`\`css
/* Default behavior */
box-sizing: content-box;

/* Includes padding and border in width/height */
box-sizing: border-box; /* Recommended */
\`\`\`

**Best Practice:** Use \`box-sizing: border-box\` for easier layout calculations.`
  },
  {
    id: 10,
    topic: 'css',
    difficulty: 'Medium',
    question: 'Explain Flexbox and its main properties.',
    answer: `Flexbox (Flexible Box Layout) is a CSS layout model for creating flexible and responsive layouts.

**Container Properties (Parent):**

\`\`\`css
.container {
  display: flex; /* or inline-flex */
  
  /* Main axis direction */
  flex-direction: row | column | row-reverse | column-reverse;
  
  /* Wrapping */
  flex-wrap: nowrap | wrap | wrap-reverse;
  
  /* Alignment on main axis */
  justify-content: flex-start | flex-end | center | 
                   space-between | space-around | space-evenly;
  
  /* Alignment on cross axis */
  align-items: stretch | flex-start | flex-end | 
               center | baseline;
  
  /* Multi-line alignment */
  align-content: flex-start | flex-end | center | 
                 space-between | space-around | stretch;
  
  /* Gap between items */
  gap: 10px;
}
\`\`\`

**Item Properties (Children):**

\`\`\`css
.item {
  /* Growth factor */
  flex-grow: 0; /* default */
  
  /* Shrink factor */
  flex-shrink: 1; /* default */
  
  /* Base size */
  flex-basis: auto;
  
  /* Shorthand */
  flex: 1; /* flex-grow flex-shrink flex-basis */
  
  /* Individual alignment */
  align-self: auto | flex-start | flex-end | center | baseline | stretch;
  
  /* Order */
  order: 0; /* default */
}
\`\`\`

**Common Patterns:**

**Centering:**
\`\`\`css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\`

**Equal Width Columns:**
\`\`\`css
.item {
  flex: 1;
}
\`\`\`

**Responsive Navigation:**
\`\`\`css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

**Key Benefits:**
• Easy vertical and horizontal centering
• Responsive layouts without media queries
• Equal height columns
• Flexible spacing and ordering`
  },
  {
    id: 11,
    topic: 'html',
    difficulty: 'Easy',
    question: 'What are semantic HTML elements and why are they important?',
    answer: `Semantic HTML elements clearly describe their meaning to both the browser and the developer.

**Common Semantic Elements:**

\`\`\`html
<header>     <!-- Page or section header -->
<nav>        <!-- Navigation links -->
<main>       <!-- Main content -->
<article>    <!-- Independent, self-contained content -->
<section>    <!-- Thematic grouping of content -->
<aside>      <!-- Side content, sidebars -->
<footer>     <!-- Page or section footer -->
<figure>     <!-- Self-contained content like images -->
<figcaption> <!-- Caption for figure -->
<time>       <!-- Date/time -->
<mark>       <!-- Highlighted text -->
\`\`\`

**Example Structure:**
\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Blog</title>
</head>
<body>
  <header>
    <h1>My Blog</h1>
    <nav>
      <a href="#home">Home</a>
      <a href="#about">About</a>
    </nav>
  </header>
  
  <main>
    <article>
      <h2>Article Title</h2>
      <p>Article content...</p>
    </article>
    
    <aside>
      <h3>Related Links</h3>
    </aside>
  </main>
  
  <footer>
    <p>&copy; 2024 My Blog</p>
  </footer>
</body>
</html>
\`\`\`

**Benefits:**

1. **Accessibility**: Screen readers can navigate better
2. **SEO**: Search engines understand content structure
3. **Maintainability**: Code is easier to read and maintain
4. **Consistency**: Standard meaning across websites

**Non-Semantic vs Semantic:**
\`\`\`html
<!-- Non-semantic -->
<div class="header">...</div>
<div class="nav">...</div>

<!-- Semantic -->
<header>...</header>
<nav>...</nav>
\`\`\`

**Best Practice:** Always use semantic elements when appropriate instead of generic \`<div>\` and \`<span>\` tags.`
  },
  {
    id: 12,
    topic: 'html',
    difficulty: 'Medium',
    question: 'What is the difference between <div> and <span> elements?',
    answer: `Both <div> and <span> are generic container elements, but they differ in their display behavior and use cases.

**<div> Element:**

**Characteristics:**
• Block-level element
• Takes up full width available
• Starts on a new line
• Can contain other block and inline elements
• Used for grouping larger sections

**Example:**
\`\`\`html
<div class="container">
  <h1>Title</h1>
  <p>Paragraph</p>
</div>
\`\`\`

**CSS Display:**
\`\`\`css
div {
  display: block; /* default */
  width: 100%;
  margin: 0;
}
\`\`\`

---

**<span> Element:**

**Characteristics:**
• Inline element
• Takes up only as much width as necessary
• Does not start on a new line
• Can only contain inline elements and text
• Used for styling small portions of text

**Example:**
\`\`\`html
<p>This is <span class="highlight">important</span> text.</p>
\`\`\`

**CSS Display:**
\`\`\`css
span {
  display: inline; /* default */
  width: auto;
}
\`\`\`

---

**Comparison:**

| Feature | <div> | <span> |
|---------|-------|--------|
| Display | Block | Inline |
| Width | Full width | Content width |
| New Line | Yes | No |
| Can Contain | Block + Inline | Inline only |
| Use Case | Sections/layouts | Text styling |

**Practical Examples:**

\`\`\`html
<!-- Using div for layout -->
<div class="card">
  <div class="card-header">Header</div>
  <div class="card-body">Content</div>
</div>

<!-- Using span for inline styling -->
<p>
  Price: <span class="currency">$</span>
  <span class="amount">99.99</span>
</p>
\`\`\`

**Best Practice:**
• Use \`<div>\` for structural layout and grouping
• Use \`<span>\` for styling inline text
• Consider semantic alternatives when appropriate (header, nav, section, etc.)`
  },
  {
    id: 13,
    topic: 'javascript',
    difficulty: 'Hard',
    question: 'What is the difference between == and === in JavaScript?',
    answer: `The == (loose equality) and === (strict equality) operators differ in how they compare values.

**== (Loose Equality):**
• Compares values after type coercion
• Converts operands to the same type before comparison
• Can lead to unexpected results

**=== (Strict Equality):**
• Compares both value and type
• No type coercion
• Recommended for most comparisons

**Examples:**

\`\`\`javascript
// Loose Equality (==)
5 == '5'        // true (string '5' converted to number)
0 == false      // true (false converted to 0)
null == undefined // true (special case)
'' == 0         // true (empty string converted to 0)
[] == false     // true (array converted to empty string, then 0)

// Strict Equality (===)
5 === '5'       // false (different types)
0 === false     // false (different types)
null === undefined // false (different types)
'' === 0        // false (different types)
[] === false    // false (different types)

// Same type comparisons
5 === 5         // true
'hello' === 'hello' // true
true === true   // true
\`\`\`

**Type Coercion Rules for ==:**

\`\`\`javascript
// Number comparisons
'123' == 123    // true
true == 1       // true
false == 0      // true

// Object comparisons
[1,2] == '1,2'  // true
({}) == '[object Object]' // true
\`\`\`

**Best Practices:**

1. **Always use ===** unless you specifically need type coercion
2. Use === for predictable, bug-free code
3. ESLint and most style guides recommend ===

**Exception:**
\`\`\`javascript
// Checking for null or undefined
if (value == null) {
  // true for both null and undefined
}

// Equivalent to:
if (value === null || value === undefined) {
  // ...
}
\`\`\`

**Summary:** Use === by default for safer, more predictable comparisons.`
  },
  {
    id: 14,
    topic: 'react',
    difficulty: 'Hard',
    question: 'Explain React Context API and when to use it.',
    answer: `React Context API provides a way to pass data through the component tree without having to pass props manually at every level.

**When to Use Context:**
• Theme data (dark/light mode)
• User authentication state
• Language/localization settings
• Global app configuration
• Avoiding prop drilling

**Creating and Using Context:**

\`\`\`jsx
// 1. Create Context
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

// 2. Create Provider Component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  const value = { theme, toggleTheme };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Create Custom Hook (optional but recommended)
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

// 4. Use in App
function App() {
  return (
    <ThemeProvider>
      <Header />
      <Main />
      <Footer />
    </ThemeProvider>
  );
}

// 5. Consume Context
function Header() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <header className={theme}>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </header>
  );
}
\`\`\`

**Multiple Contexts:**

\`\`\`jsx
function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <MainApp />
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
\`\`\`

**Performance Considerations:**

\`\`\`jsx
// ❌ Bad: Creates new object on every render
<ThemeContext.Provider value={{ theme, toggleTheme }}>

// ✅ Good: Memoize the value
const value = useMemo(
  () => ({ theme, toggleTheme }),
  [theme]
);
<ThemeContext.Provider value={value}>
\`\`\`

**When NOT to Use Context:**
• For frequently changing data (use state management library)
• For component composition (use props)
• For simple prop passing (1-2 levels deep)

**Alternatives:**
• Redux/Zustand for complex state management
• Component composition for simple cases
• Props for direct parent-child communication

**Best Practices:**
1. Split contexts by concern (auth, theme, etc.)
2. Create custom hooks for consuming context
3. Memoize context values to prevent unnecessary rerenders
4. Don't overuse - context makes component reuse harder`
  },
  {
    id: 15,
    topic: 'nodejs',
    difficulty: 'Hard',
    question: 'What is middleware in Express.js? Provide examples.',
    answer: `Middleware functions are functions that have access to the request object (req), response object (res), and the next middleware function in the application's request-response cycle.

**Middleware Signature:**
\`\`\`javascript
function middleware(req, res, next) {
  // Do something
  next(); // Pass control to next middleware
}
\`\`\`

**Types of Middleware:**

**1. Application-Level Middleware:**
\`\`\`javascript
const express = require('express');
const app = express();

// Runs for all routes
app.use((req, res, next) => {
  console.log('Time:', Date.now());
  next();
});

// Runs for specific path
app.use('/user', (req, res, next) => {
  console.log('User route accessed');
  next();
});
\`\`\`

**2. Router-Level Middleware:**
\`\`\`javascript
const router = express.Router();

router.use((req, res, next) => {
  console.log('Router middleware');
  next();
});

router.get('/profile', (req, res) => {
  res.send('Profile page');
});

app.use('/api', router);
\`\`\`

**3. Built-in Middleware:**
\`\`\`javascript
// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));
\`\`\`

**4. Third-Party Middleware:**
\`\`\`javascript
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

app.use(cors());           // Enable CORS
app.use(morgan('dev'));    // Logging
app.use(helmet());         // Security headers
\`\`\`

**5. Error-Handling Middleware:**
\`\`\`javascript
// Must have 4 parameters
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});
\`\`\`

**Custom Middleware Examples:**

**Authentication:**
\`\`\`javascript
function authenticate(req, res, next) {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}

app.get('/protected', authenticate, (req, res) => {
  res.json({ message: 'Protected data', user: req.user });
});
\`\`\`

**Request Validation:**
\`\`\`javascript
function validateUser(req, res, next) {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      error: 'Email and password required'
    });
  }
  
  if (password.length < 6) {
    return res.status(400).json({
      error: 'Password must be at least 6 characters'
    });
  }
  
  next();
}

app.post('/register', validateUser, (req, res) => {
  // Registration logic
});
\`\`\`

**Logging:**
\`\`\`javascript
function logger(req, res, next) {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(\`\${req.method} \${req.url} - \${res.statusCode} - \${duration}ms\`);
  });
  
  next();
}

app.use(logger);
\`\`\`

**Middleware Execution Order:**
\`\`\`javascript
app.use(middleware1);  // Runs first
app.use(middleware2);  // Runs second
app.get('/route', middleware3, handler);  // middleware3 runs before handler
app.use(errorHandler); // Error handler runs last
\`\`\`

**Key Points:**
• Middleware executes in the order it's defined
• Always call \`next()\` unless you're ending the request
• Error-handling middleware must have 4 parameters
• Use \`return\` when sending a response to prevent further execution`
  }
];
