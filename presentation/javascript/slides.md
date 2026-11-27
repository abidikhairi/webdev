---
marp: true
theme: doodle
paginate: true
html: true
footer: 'Web Dev #4  ·  JavaScript'
---

<!-- _class: title -->
<!-- _footer: "" -->
<!-- _paginate: false -->

# JavaScript

<p class="subtitle">make it move</p>

<div class="row">
<img src="assets/icons/gear.svg" alt="">
<img src="assets/icons/light-bulb.svg" alt="">
<img src="assets/icons/rocket.svg" alt="">
</div>

<p class="big">Turn static pages into <span class="mark">interactive</span> experiences.</p>
<p class="who">Session 4 · a very basic introduction</p>

---

<!-- _class: title -->

# Today's roadmap

<div class="cards four">
<div class="card tint-coral"><h3>1 · JavaScript</h3>What it is and where it runs.</div>
<div class="card tint-blue"><h3>2 · First script</h3>Variables and output.</div>
<div class="card tint-green"><h3>3 · Decisions</h3>Data, operators, <code>if</code>.</div>
<div class="card tint-yellow"><h3>4 · Functions</h3>Reusable code and events.</div>
<div class="card tint-purple"><h3>5 · The DOM</h3>Read and change the page.</div>
<div class="card tint-coral"><h3>6 · Practice</h3>Quiz + build a task list.</div>
</div>

---

<!-- _class: section s1 -->
<!-- _footer: "" -->
<!-- _paginate: false -->

<p class="kicker">SECTION 01</p>

# Meet JavaScript

<p class="sub">HTML is the structure. CSS is the look. JavaScript is the behaviour.</p>

<img class="divider-ico" src="assets/icons/gear.svg" alt="">

---

# Three languages, three jobs

<div class="cols">
<div class="col">

<div class="cards" style="flex-direction: column; gap: 12px;">
<div class="card tint-coral"><h3>HTML</h3>The <b>content</b>: headings, text, images, forms.</div>
<div class="card tint-blue"><h3>CSS</h3>The <b>style</b>: colors, spacing, layout.</div>
<div class="card tint-yellow"><h3>JavaScript</h3>The <b>behaviour</b>: react, calculate, update.</div>
</div>

</div>
<div class="col">

<div class="demo plain">
<div style="border:3px solid #22303f;border-radius:16px;padding:16px;background:#fff;">
<p style="margin:0;font-weight:bold;">My page</p>
<p class="muted" style="margin:4px 0 12px;">a button that does something</p>
<button style="font:inherit;font-weight:bold;background:#f5c518;border:3px solid #22303f;border-radius:40px 12px 38px 12px;padding:6px 22px;cursor:pointer;" onclick="this.textContent = 'Clicked!'">Click me</button>
</div>
</div>

<p class="caveat">That button changed its own text — that is JavaScript.</p>

</div>
</div>

---

# What JavaScript can do

<div class="cards four">
<div class="card tint-blue"><h3>React</h3>Buttons, menus, tabs, dark mode.</div>
<div class="card tint-green"><h3>Calculate</h3>Totals, averages, converters.</div>
<div class="card tint-yellow"><h3>Validate</h3>Check a form before sending it.</div>
<div class="card tint-coral"><h3>Update</h3>Show new data without reloading.</div>
<div class="card tint-purple"><h3>Store</h3>Remember choices in the browser.</div>
<div class="card tint-blue"><h3>Animate</h3>Move, fade, draw on a canvas.</div>
</div>

<blockquote>Every interactive thing on the web — a like button, a map, a chat — is JavaScript at work.</blockquote>

---

# Where does JavaScript run?

<div class="cols">
<div class="col">

- In the **browser**, next to your HTML and CSS
- In the **console** for quick experiments
- On a **server** with Node.js
- In apps, games, robots… it is everywhere

<p class="caveat">Today we stay in the browser.</p>

</div>
<div class="col">

<div class="console">
<p class="dim">// open DevTools with F12, then Console</p>
<p><span class="cmd">&gt;</span> 2 + 3</p>
<p class="ok">5</p>
<p><span class="cmd">&gt;</span> "hello" + " world"</p>
<p class="ok">'hello world'</p>
</div>

<p class="muted">The console is a scratchpad: type code, press <b>Enter</b>, see the result immediately.</p>

</div>
</div>

---

<!-- _class: section s2 -->
<!-- _footer: "" -->
<!-- _paginate: false -->

<p class="kicker">SECTION 02</p>

# Your first script

<p class="sub">Three lines of JavaScript and the page can think.</p>

<img class="divider-ico" src="assets/icons/keyboard.svg" alt="">

---

# Three ways to add JavaScript

<div class="cards">
<div class="card tint-coral"><h3>1 · Inline</h3>An <code>onclick</code> attribute on one tag.<br><span class="pill">avoid</span></div>
<div class="card tint-yellow"><h3>2 · Internal</h3>A <code>&lt;script&gt;</code> block in the page.<br><span class="pill">ok for tests</span></div>
<div class="card tint-green"><h3>3 · External</h3>A separate <code>.js</code> file, linked.<br><span class="pill green">best</span></div>
</div>

```html
<button onclick="alert('Hi!')">Inline</button>

<script>
  alert("Internal");
</script>

<script src="script.js"></script>
```

---

<!-- _class: dense -->

# The best way: an external file

<div class="cols">
<div class="col">

**`index.html`**

```html
<body>
  <h1 id="title">Hello</h1>
  <button id="btn">Click me</button>

  <!-- just before </body> -->
  <script src="script.js"></script>
</body>
```

</div>
<div class="col">

**`script.js`**

```js
const button =
  document.querySelector("#btn");

button.addEventListener("click",
  function () {
    alert("You clicked the button!");
  });
```

</div>
</div>

<blockquote>One <code>.js</code> file can drive <b>every page</b> of a site. Keep HTML, CSS and JS in separate files.</blockquote>

---

# Your first commands

<div class="cols">
<div class="col">

```js
console.log("Hello, world!");

alert("Watch out!");

let name = prompt("Your name?");
console.log("Hi " + name);
```

</div>
<div class="col">

<div class="console">
<p><span class="cmd">&gt;</span> console.log("Hello, world!")</p>
<p class="ok">Hello, world!</p>
<p class="dim">// alert() opens a popup</p>
<p class="dim">// prompt() asks for a value</p>
</div>

<p class="muted"><code>console.log()</code> is your best friend: it prints a value so you can <b>see</b> what the code is doing.</p>

</div>
</div>

---

# Variables: boxes with names

<div class="cols">
<div class="col">

```js
let score = 10;      // can change
score = 15;

const name = "Sara"; // cannot change
const pi = 3.14;

let age;             // empty for now
age = 20;
```

<p class="muted">Use <code>const</code> by default. Use <code>let</code> only when the value must change.</p>

</div>
<div class="col">

<div class="cards wrap">
<div class="card tint-green"><h3><code>const</code></h3>A fixed value. Safer.</div>
<div class="card tint-yellow"><h3><code>let</code></h3>A value you plan to change.</div>
<div class="card tint-coral"><h3><code>var</code></h3>Old style. Forget it.</div>
</div>

<p class="caveat">Choose a clear name: <code>totalPrice</code>, not <code>x</code>.</p>

</div>
</div>

---

<!-- _class: dense -->

# Values have types

<div class="cols">
<div class="col">

```js
const title = "Study list";   // string
const count = 3;              // number
const finished = false;       // boolean
const nothing = null;         // empty on purpose
let later;                    // undefined
```

```js
console.log(typeof title);   // "string"
console.log(typeof count);   // "number"
console.log(typeof finished);// "boolean"
```

</div>
<div class="col">

<div class="cards wrap">
<div class="card tint-blue"><h3>string</h3>Text in quotes: <code>"hello"</code></div>
<div class="card tint-yellow"><h3>number</h3><code>42</code>, <code>3.14</code>, <code>-7</code></div>
<div class="card tint-green"><h3>boolean</h3><code>true</code> or <code>false</code></div>
</div>

<p class="muted">You rarely declare types in JavaScript — the value carries its own type.</p>

</div>
</div>

---

<!-- _class: dense -->

# Joining text: template literals

<div class="cols">
<div class="col">

```js
const name = "Sara";
const score = 18;

console.log("Hi " + name + "!");
// Hi Sara!

console.log(`Hi ${name}, you scored ${score}/20.`);
// Hi Sara, you scored 18/20.
```

<p class="muted">Backticks <code>`</code> let you put values inside text with <code>${...}</code>.</p>

</div>
<div class="col">

<div class="console">
<p><span class="cmd">&gt;</span> const name = "Sara"</p>
<p><span class="cmd">&gt;</span> `Hi ${name}!`</p>
<p class="ok">'Hi Sara!'</p>
<p><span class="cmd">&gt;</span> `2 + 2 = ${2 + 2}`</p>
<p class="ok">'2 + 2 = 4'</p>
</div>

<p class="caveat">Use template literals when you mix text and variables.</p>

</div>
</div>

---

<!-- _class: section s3 -->
<!-- _footer: "" -->
<!-- _paginate: false -->

<p class="kicker">SECTION 03</p>

# Data & decisions

<p class="sub">Do the maths. Compare values. Choose a path.</p>

<img class="divider-ico" src="assets/icons/bullseye.svg" alt="">

---

# Operators

<div class="cols">
<div class="col">

```js
let a = 10;
let b = 3;

a + b    // 13
a - b    // 7
a * b    // 30
a / b    // 3.333...
a % b    // 1  (remainder)
a ** b   // 1000 (power)

"5" + 1  // "51"  text wins
```

</div>
<div class="col">

<div class="cards wrap">
<div class="card tint-blue"><h3><code>+ - * /</code></h3>The usual maths.</div>
<div class="card tint-yellow"><h3><code>%</code></h3>The remainder. Great for even/odd.</div>
<div class="card tint-green"><h3><code>**</code></h3>Power: <code>2 ** 3</code> is 8.</div>
</div>

<p class="caveat"><code>"5" + 1</code> joins text. Convert with <code>Number("5") + 1</code>.</p>

</div>
</div>

---

<!-- _class: dense -->

# Comparisons: true or false

```js
5 === 5        // true   equal value and type
5 !== 3        // true   not equal
10 > 3         // true
10 >= 10       // true
"a" === "A"    // false  case matters
```

<div class="cards">
<div class="card tint-green"><h3><code>===</code></h3>Use this. Same value <b>and</b> same type.</div>
<div class="card tint-coral"><h3><code>==</code></h3>Converts types first. Surprising. Avoid.</div>
<div class="card tint-blue"><h3><code>!==</code></h3>"is not equal" — the safe opposite.</div>
</div>

<blockquote>One <code>=</code> stores a value. Three <code>===</code> compare two values. Do not mix them up.</blockquote>

---

# The if / else decision

<div class="cols">
<div class="col">

```js
const score = 14;

if (score >= 16) {
  console.log("Excellent!");
} else if (score >= 10) {
  console.log("Passed.");
} else {
  console.log("Try again.");
}
```

</div>
<div class="col">

<div class="demo plain">
<div style="background:#fff3c4;border:3px solid #22303f;border-radius:14px;padding:14px;">
<p style="margin:0;"><b>score = 14</b></p>
<p style="margin:6px 0 0;">14 &gt;= 16? <b>no</b> → skip</p>
<p style="margin:2px 0 0;">14 &gt;= 10? <b>yes</b> → "Passed."</p>
</div>
</div>

<p class="muted">Only the <b>first</b> true branch runs. The rest is skipped.</p>

</div>
</div>

---

<!-- _class: dense -->

# Combining conditions

<div class="cols">
<div class="col">

```js
const age = 20;
const hasTicket = true;

if (age >= 18 && hasTicket) {
  console.log("Welcome!");
}

if (age < 13 || age > 65) {
  console.log("Discount");
}

if (!hasTicket) {
  console.log("Buy a ticket first.");
}
```

</div>
<div class="col">

<div class="cards wrap">
<div class="card tint-blue"><h3><code>&amp;&amp;</code></h3><b>and</b>: both must be true.</div>
<div class="card tint-yellow"><h3><code>||</code></h3><b>or</b>: at least one is true.</div>
<div class="card tint-coral"><h3><code>!</code></h3><b>not</b>: flips true/false.</div>
</div>

<p class="caveat">Read <code>&&</code> as "and", <code>||</code> as "or".</p>

</div>
</div>

---

<!-- _class: section s4 -->
<!-- _footer: "" -->
<!-- _paginate: false -->

<p class="kicker">SECTION 04</p>

# Functions & events

<p class="sub">Write the action once. Run it whenever you need it.</p>

<img class="divider-ico" src="assets/icons/label.svg" alt="">

---

# A function is a recipe

<div class="cols">
<div class="col">

```js
function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("Sara"));
// Hello, Sara!

console.log(greet("Ali"));
// Hello, Ali!
```

<p class="muted"><b>parameter</b> = the placeholder.<br><b>argument</b> = the real value.</p>

</div>
<div class="col">

<div class="cards" style="flex-direction: column; gap: 12px;">
<div class="card tint-blue"><h3>Define once</h3>Give the recipe a name.</div>
<div class="card tint-green"><h3>Call often</h3><code>greet("Sara")</code> runs it.</div>
<div class="card tint-yellow"><h3>Return</h3>Send a result back with <code>return</code>.</div>
</div>

</div>
</div>

---

<!-- _class: dense -->

# Arrow functions (a shorter style)

<div class="cols">
<div class="col">

```js
// classic
function double(n) {
  return n * 2;
}

// arrow
const double = (n) => {
  return n * 2;
};

// one expression: even shorter
const triple = (n) => n * 3;
```

</div>
<div class="col">

<div class="console">
<p><span class="cmd">&gt;</span> double(4)</p>
<p class="ok">8</p>
<p><span class="cmd">&gt;</span> triple(4)</p>
<p class="ok">12</p>
</div>

<p class="muted">Both do the same job. You will see arrows a lot in modern code — use whichever is clearer to you.</p>

</div>
</div>

---

# Events: react to the user

<div class="cards four">
<div class="card tint-blue"><h3><code>click</code></h3>A button or link is pressed.</div>
<div class="card tint-green"><h3><code>input</code></h3>Text changes while typing.</div>
<div class="card tint-yellow"><h3><code>submit</code></h3>A form is sent.</div>
<div class="card tint-coral"><h3><code>change</code></h3>A choice is picked.</div>
<div class="card tint-purple"><h3><code>keydown</code></h3>A key is pressed.</div>
<div class="card tint-blue"><h3><code>load</code></h3>The page has finished loading.</div>
</div>

<blockquote>An <b>event</b> is something that happens. An <b>event listener</b> is the function that reacts to it.</blockquote>

---

<!-- _class: dense -->

# Listening for a click

<div class="cols">
<div class="col">

```html
<button id="hello">Say hello</button>
<p id="output"></p>
```

```js
const button = document.querySelector("#hello");
const output = document.querySelector("#output");

button.addEventListener("click", function () {
  output.textContent = "Hello!";
});
```

</div>
<div class="col">

<div class="console">
<p class="dim">// before the click</p>
<p>&lt;p id="output"&gt;&lt;/p&gt;</p>
<p class="dim">// after the click</p>
<p>&lt;p id="output"&gt;<span class="ok">Hello!</span>&lt;/p&gt;</p>
</div>

<p class="caveat">The page did not reload. JavaScript changed it in place.</p>

</div>
</div>

---

<!-- _class: section s5 -->
<!-- _footer: "" -->
<!-- _paginate: false -->

<p class="kicker">SECTION 05</p>

# The DOM

<p class="sub">Your HTML becomes a tree of objects that JavaScript can read and change.</p>

<img class="divider-ico" src="assets/icons/globe-with-meridians.svg" alt="">

---

# The page as a tree

<div class="cols">
<div class="col">

```html
<html>
  <body>
    <h1 id="title">Hello</h1>
    <ul class="list">
      <li>One</li>
      <li>Two</li>
    </ul>
  </body>
</html>
```

</div>
<div class="col">

<div class="demo plain">
<div style="background:#e0ecff;border:3px solid #22303f;border-radius:14px;padding:14px;text-align:center;">
<b>document</b>
<div style="margin-top:8px;background:#fff3c4;border:2px solid #22303f;border-radius:10px;padding:8px;">
<b>html</b>
<div style="margin-top:6px;background:#ddf7e5;border:2px solid #22303f;border-radius:10px;padding:8px;">
<b>body</b>
<div style="display:flex;gap:8px;margin-top:6px;">
<div style="flex:1;background:#fff;border:2px solid #22303f;border-radius:8px;padding:6px;"><b>h1</b></div>
<div style="flex:1;background:#fff;border:2px solid #22303f;border-radius:8px;padding:6px;"><b>ul</b></div>
</div>
</div>
</div>
</div>
</div>

<p class="caveat">The <b>DOM</b> is the browser's live model of your page.</p>

</div>
</div>

---

<!-- _class: dense -->

# Select an element

<div class="cols">
<div class="col">

```js
// by id — one element
const title = document.querySelector("#title");

// by class — the first match
const firstItem = document.querySelector(".item");

// by tag
const firstParagraph = document.querySelector("p");

// all matches — a list
const items = document.querySelectorAll(".item");
```

</div>
<div class="col">

<div class="cards wrap">
<div class="card tint-blue"><h3><code>#id</code></h3>Matches <code>id="..."</code>.</div>
<div class="card tint-yellow"><h3><code>.class</code></h3>Matches <code>class="..."</code>.</div>
<div class="card tint-green"><h3><code>tag</code></h3>Matches the element name.</div>
</div>

<p class="muted">Same selectors you learned in CSS — now used from JavaScript.</p>

</div>
</div>

---

<!-- _class: dense -->

# Change the page

<div class="cols">
<div class="col">

```js
const title = document.querySelector("#title");

title.textContent = "New title";
title.style.color = "#ff6b6b";
title.classList.add("highlight");

// read and write a form field
const input = document.querySelector("#name");
console.log(input.value);
```

</div>
<div class="col">

<div class="cards wrap">
<div class="card tint-blue"><h3><code>textContent</code></h3>The text inside an element.</div>
<div class="card tint-yellow"><h3><code>style</code></h3>One CSS property at a time.</div>
<div class="card tint-green"><h3><code>classList</code></h3><code>add</code> / <code>remove</code> / <code>toggle</code>.</div>
<div class="card tint-coral"><h3><code>value</code></h3>What the user typed.</div>
</div>

</div>
</div>

---

<!-- _class: dense -->

# Create and remove elements

<div class="cols">
<div class="col">

```js
const list = document.querySelector("#list");

const li = document.createElement("li");
li.textContent = "New task";
list.append(li);

// later...
li.remove();
```

</div>
<div class="col">

<div class="cards wrap">
<div class="card tint-blue"><h3>1 · Create</h3><code>createElement</code> builds a new node.</div>
<div class="card tint-yellow"><h3>2 · Fill</h3>Set its text, classes, attributes.</div>
<div class="card tint-green"><h3>3 · Attach</h3><code>append</code> puts it in the page.</div>
</div>

<p class="caveat">This is how lists, messages and search results appear without a reload.</p>

</div>
</div>

---

<!-- _class: section s6 -->
<!-- _footer: "" -->
<!-- _paginate: false -->

<p class="kicker">SECTION 06</p>

# Practice

<p class="sub">A quick quiz, then build a working task list.</p>

<img class="divider-ico" src="assets/icons/question-mark.svg" alt="">

---

# Quick quiz

<ul class="quiz">
<li><span class="qn">1</span>Which file should hold your JavaScript?
<span class="opts"><b>A.</b> a separate <code>.js</code> file  <b>B.</b> inside every tag</span></li>
<li><span class="qn">2</span>Which keyword makes a value that cannot change?
<span class="opts"><b>A.</b> <code>let</code>  <b>B.</b> <code>const</code>  <b>C.</b> <code>var</code></span></li>
<li><span class="qn">3</span>Which comparison is the safe one?
<span class="opts"><b>A.</b> <code>==</code>  <b>B.</b> <code>===</code></span></li>
<li><span class="qn">4</span>Which method reacts to a button click?
<span class="opts"><b>A.</b> <code>addEventListener</code>  <b>B.</b> <code>querySelector</code></span></li>
<li><span class="qn">5</span>Which selector picks <code>id="total"</code>?
<span class="opts"><b>A.</b> <code>.total</code>  <b>B.</b> <code>#total</code>  <b>C.</b> <code>total</code></span></li>
</ul>

<p class="caveat">Answers: 1 A · 2 B · 3 B · 4 A · 5 B</p>

---

# Your mission: a study checklist

<div class="cols">
<div class="col">

Build a small task list where the user can:

1. **Type** a task and add it
2. **Tick** a task as done
3. **Delete** a task
4. **Count** how many are done
5. **Filter** all / to do / done
6. **Reload** the page and keep the tasks

</div>
<div class="col">

<div class="card tint-yellow">
<h3>Files</h3>
<code>index.html</code><br>
<code>style.css</code><br>
<code>script.js</code>
</div>

<div class="card tint-green" style="margin-top:16px;">
<h3>Tip</h3>
One function <code>render()</code> draws the list from an array. Every action calls it again.
</div>

</div>
</div>

---

<!-- _class: dense -->

# Starter page

```html
<main class="container">
  <h1>Study Checklist</h1>

  <form id="task-form">
    <input id="task-input" type="text"
           placeholder="e.g. Revise the DOM" required>
    <button type="submit">Add task</button>
  </form>

  <p id="progress">0 / 0 done</p>
  <ul id="task-list"></ul>
</main>

<script src="script.js"></script>
```

<p class="caveat">Keep the script at the end of the body, so the elements above already exist when it runs.</p>

---

<!-- _class: dense -->

# Starter script · 1/3

```js
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");

// one array holds every task
let tasks = [
  { text: "Read the slides", done: true },
  { text: "Build the checklist", done: false }
];
```

<p class="caveat">Select the elements first, then put the data in one place.</p>

---

<!-- _class: dense -->

# Starter script · 2/3

```js
function render() {
  list.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.textContent = task.text;
    list.append(li);
  });
}
```

<p class="caveat">Empty the list, then rebuild it from the array. That is the whole trick.</p>

---

<!-- _class: dense -->

# Starter script · 3/3

```js
form.addEventListener("submit", function (event) {
  event.preventDefault();

  tasks.push({ text: input.value, done: false });
  input.value = "";
  render();
});

render();
```

<p class="caveat">Every change follows the same path: update the array, then call <code>render()</code>.</p>

---

<!-- _class: dense -->

# The key idea: data → page

<div class="cols">
<div class="col">

1. Keep the tasks in an **array**
2. Change the array when something happens
3. Clear the list
4. Rebuild it from the array

```js
function render() {
  list.innerHTML = "";
  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.textContent = task.text;
    list.append(li);
  });
}
```

</div>
<div class="col">

<div class="console">
<p class="dim">// tasks</p>
<p>[ <span class="ok">"Read the slides"</span>, <span class="cmd">"Build the checklist"</span> ]</p>
<p class="dim">// after ticking one</p>
<p>[ <span class="ok">✓ "Read the slides"</span>, <span class="cmd">"Build the checklist"</span> ]</p>
<p class="dim">// render() draws this list again</p>
</div>

<p class="caveat">The array is the truth. The page is only a picture of it.</p>

</div>
</div>

---

<!-- _class: dense -->

# Tick and delete

```js
// inside render(), for each task:
check.addEventListener("change", function () {
  task.done = !task.done;
  render();
});

remove.addEventListener("click", function () {
  tasks = tasks.filter(function (t) { return t !== task; });
  render();
});
```

<p class="caveat"><code>filter</code> builds a new array without the removed task. <code>!task.done</code> flips true/false.</p>

---

<!-- _class: dense -->

# Save the list

<div class="cols">
<div class="col">

```js
function saveTasks() {
  localStorage.setItem("study-tasks",
    JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem("study-tasks");
  return saved ? JSON.parse(saved) : [];
}

let tasks = loadTasks();
```

</div>
<div class="col">

<div class="cards wrap">
<div class="card tint-blue"><h3><code>localStorage</code></h3>Tiny storage inside the browser.</div>
<div class="card tint-yellow"><h3><code>JSON.stringify</code></h3>Array → text.</div>
<div class="card tint-green"><h3><code>JSON.parse</code></h3>Text → array.</div>
</div>

<p class="muted">Call <code>saveTasks()</code> after every change. The data survives a reload — but stays on this browser only.</p>

</div>
</div>

---

# Sample project

<div class="cols">
<div class="col">

**`tp05/`** contains a complete working version:

- `index.html` — page and form
- `style.css` — the look
- `script.js` — the logic (commented)

Open `index.html` in the browser, then read `script.js` from top to bottom.

</div>
<div class="col">

<div class="card tint-green">
<h3>What to notice</h3>
<ul>
<li>one <code>tasks</code> array</li>
<li>one <code>render()</code> function</li>
<li>small event listeners</li>
<li>saving after every change</li>
</ul>
</div>

<div class="card tint-yellow" style="margin-top:14px;">
<h3>Try</h3>
Change the colors, add a due date, add a "rename" button.
</div>

</div>
</div>

---

<!-- _class: dense -->

# Bonus project: let it snow

<div class="cols">
<div class="col">

**`tp06/`** — a decorative snow effect on a winter page.

- every flake is a `<span>` created by JavaScript
- random **position**, **size**, **speed** and **drift**
- one CSS `@keyframes` animates every flake
- a button and a slider control the storm

<p class="caveat">Decorative only: it is hidden from screen readers and lets clicks through.</p>

</div>
<div class="col">

```js
function createFlake() {
  const flake = document.createElement("span");
  flake.className = "flake";
  flake.textContent = "❄";

  flake.style.left = random(0, 100) + "%";
  flake.style.setProperty("--duration",
    random(7, 17) + "s");

  return flake;
}
```

<p class="muted">Same pattern as the checklist: create, style, append.</p>

</div>
</div>

---

<!-- _class: section s7 -->
<!-- _footer: "" -->
<!-- _paginate: false -->

<p class="kicker">SECTION 07</p>

# What to remember

<p class="sub">Small steps, checked in the console, beat big guesses.</p>

<img class="divider-ico" src="assets/icons/check-mark-button.svg" alt="">

---

# The essentials

<div class="cards four">
<div class="card tint-coral"><h3>JS</h3>The behaviour of the page. Link one external file.</div>
<div class="card tint-blue"><h3>Values</h3><code>const</code>, <code>let</code>, strings, numbers, booleans.</div>
<div class="card tint-green"><h3>Logic</h3><code>if</code>, <code>===</code>, <code>&amp;&amp;</code>, <code>||</code>.</div>
<div class="card tint-yellow"><h3>Functions</h3>One job, a clear name, called when needed.</div>
<div class="card tint-purple"><h3>Events</h3><code>addEventListener</code> + a function.</div>
<div class="card tint-blue"><h3>DOM</h3>Select, read, change, create.</div>
</div>

<blockquote>HTML = structure · CSS = style · JavaScript = behaviour. Keep the three in separate files.</blockquote>

---

# Debug checklist

<div class="cols">
<div class="col">

1. Open the **console** (F12)
2. Read the **first** red error
3. Is the selector spelled right?
4. Does the element exist **before** the script runs?
5. Is it <code>textContent</code>, not <code>textcontent</code>?
6. Add <code>console.log</code> to see the real values

</div>
<div class="col">

<div class="console">
<p class="err">Uncaught TypeError: Cannot read properties</p>
<p class="err">of null (reading 'addEventListener')</p>
<p class="dim">// the selector found nothing</p>
<p><span class="cmd">&gt;</span> document.querySelector("#buton")</p>
<p class="ok">null</p>
</div>

<p class="caveat">A <code>null</code> selector is the most common beginner bug.</p>

</div>
</div>

---

# Keep going

<div class="cards">
<div class="card tint-green"><h3>Practice</h3>Build a counter, a quiz, a calculator, a timer.</div>
<div class="card tint-blue"><h3>Read</h3>MDN Web Docs is the reference for everything on the web.</div>
<div class="card tint-yellow"><h3>Use AI</h3>Ask for explanations, not just code. Test every answer.</div>
</div>

<blockquote>You now know HTML, CSS and JavaScript: enough to build a real small website. Next time: putting it all together.</blockquote>

---

<!-- _class: title -->
<!-- _footer: "" -->
<!-- _paginate: false -->

# Now let's code

<div class="row">
<img src="assets/icons/rocket.svg" alt="">
<img src="assets/icons/laptop.svg" alt="">
<img src="assets/icons/party-popper.svg" alt="">
</div>

<p class="big">Open <code>tp05/</code>, read the script, then <span class="mark">make it yours</span>.</p>

<p class="who">Questions? Hands up. Let's build.</p>
