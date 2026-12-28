window.CAMP_DATA={
 "tracks": [
  {
   "id": "html",
   "title": "HTML",
   "icon": "🧱",
   "tagline": "The skeleton of every web page",
   "mini": "Mini: personal profile page",
   "big": "Big: multi-page portfolio site"
  },
  {
   "id": "css",
   "title": "CSS — Proper Styling",
   "icon": "🎨",
   "tagline": "Make it beautiful, responsive, alive",
   "mini": "Mini: styled profile card",
   "big": "Big: responsive landing page"
  },
  {
   "id": "js",
   "title": "JavaScript",
   "icon": "⚡",
   "tagline": "Make pages think and react",
   "mini": "Mini: tip calculator",
   "big": "Big: weather app using an API"
  },
  {
   "id": "python",
   "title": "Python",
   "icon": "🐍",
   "tagline": "Friendly power for backend & automation",
   "mini": "Mini: number guessing game",
   "big": "Big: Flask/FastAPI mini API"
  },
  {
   "id": "react",
   "title": "React Concepts",
   "icon": "⚛️",
   "tagline": "Build interfaces from components",
   "mini": "Mini: counter component",
   "big": "Big: task board UI"
  },
  {
   "id": "node",
   "title": "Node, Express & APIs",
   "icon": "🛠️",
   "tagline": "Your own server and backend",
   "mini": "Mini: hello API server",
   "big": "Big: REST API with auth"
  },
  {
   "id": "sql",
   "title": "SQL & Databases",
   "icon": "🗄️",
   "tagline": "Store and find data properly",
   "mini": "Mini: contacts table queries",
   "big": "Big: blog database design"
  },
  {
   "id": "git",
   "title": "Git, GitHub & Deployment",
   "icon": "🚀",
   "tagline": "Save versions, share, go live",
   "mini": "Mini: first repo + commits",
   "big": "Big: deploy a site on Netlify"
  }
 ],
 "lessons": [
  {
   "id": 1,
   "track": "html",
   "title": "What is HTML? Your first page",
   "analogy": "HTML is the skeleton of a house — walls and rooms before paint.",
   "why": "Every website starts as HTML text the browser turns into a page.",
   "terms": [
    {
     "t": "tag",
     "d": "a label like <h1>"
    },
    {
     "t": "element",
     "d": "opening tag + content + closing tag"
    }
   ],
   "code": "<!DOCTYPE html>\n<html>\n<head><title>My Page</title></head>\n<body>\n<h1>Hello, I am Smith</h1>\n<p>I am learning to code.</p>\n</body>\n</html>",
   "breakdown": [
    "Line 1: <!DOCTYPE html> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: <html> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: <head><title>My Page</title></head> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: <body> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: <h1>Hello, I am Smith</h1> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 6: <p>I am learning to code.</p> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Most tags come in pairs: open and close.",
   "watch": "Forgetting the closing </html> confuses browsers.",
   "mistake": "Writing <h1>Hello<h1> — second tag needs a slash.",
   "challenge": "Change the heading to your name and add a second paragraph.",
   "hint": "Copy the <p>...</p> line.",
   "solution": "<h1>Hello, I am Ada</h1>\n<p>I am learning to code.</p>\n<p>Day one!</p>"
  },
  {
   "id": 2,
   "track": "html",
   "title": "Headings, paragraphs & text",
   "analogy": "Headings are newspaper headlines — biggest first.",
   "why": "h1 to h6 give your page structure for readers and Google.",
   "terms": [
    {
     "t": "heading",
     "d": "title text, h1 biggest"
    },
    {
     "t": "semantic",
     "d": "meaningful structure"
    }
   ],
   "code": "<h1>Main title</h1>\n<h2>Section</h2>\n<p>Normal text with <strong>bold</strong> and <em>italic</em>.</p>",
   "breakdown": [
    "Line 1: <h1>Main title</h1> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: <h2>Section</h2> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: <p>Normal text with <strong>bold</strong> and <em>italic</em>.</p> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Only one h1 per page is best practice.",
   "watch": "Do not skip heading levels for looks — CSS does looks.",
   "mistake": "Using <br> everywhere instead of paragraphs.",
   "challenge": "Write h1, h2 and a paragraph about your goal.",
   "hint": "Follow the example order.",
   "solution": "<h1>My Goal</h1><h2>Why</h2><p>To build apps.</p>"
  },
  {
   "id": 3,
   "track": "html",
   "title": "Links & images",
   "analogy": "A link is a door; an image is a picture on the wall.",
   "why": "Links connect pages; images make pages human.",
   "terms": [
    {
     "t": "href",
     "d": "where a link goes"
    },
    {
     "t": "alt",
     "d": "text describing an image"
    }
   ],
   "code": "<a href=\"https://example.com\">Visit</a>\n<img src=\"photo.jpg\" alt=\"My photo\" width=\"200\">",
   "breakdown": [
    "Line 1: <a href=\"https://example.com\">Visit</a> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: <img src=\"photo.jpg\" alt=\"My photo\" width=\"200\"> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Always write alt text — screen readers need it.",
   "watch": "Broken image icon usually means wrong src path.",
   "mistake": "Forgetting quotes around the URL.",
   "challenge": "Add a link to your favourite site.",
   "hint": "href holds the full https address.",
   "solution": "<a href=\"https://youtube.com\">YouTube</a>"
  },
  {
   "id": 4,
   "track": "html",
   "title": "Lists & tables",
   "analogy": "A list is a shopping list; a table is a timetable grid.",
   "why": "Use ul/ol for lists, table only for real grid data.",
   "terms": [
    {
     "t": "ul",
     "d": "bulleted list"
    },
    {
     "t": "li",
     "d": "one list item"
    }
   ],
   "code": "<ul>\n<li>HTML</li>\n<li>CSS</li>\n<li>JavaScript</li>\n</ul>\n<ol><li>Wake</li><li>Code</li></ol>",
   "breakdown": [
    "Line 1: <ul> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: <li>HTML</li> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: <li>CSS</li> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: <li>JavaScript</li> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: </ul> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 6: <ol><li>Wake</li><li>Code</li></ol> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "li must live inside ul or ol.",
   "watch": "Tables are not for page layout anymore.",
   "mistake": "Putting text directly inside ul without li.",
   "challenge": "Make a list of 4 skills you want.",
   "hint": "One li per skill.",
   "solution": "<ul><li>HTML</li><li>CSS</li><li>JS</li><li>Python</li></ul>"
  },
  {
   "id": 5,
   "track": "html",
   "title": "Forms & inputs",
   "analogy": "A form is a paper questionnaire the browser can submit.",
   "why": "Forms collect names, emails, messages — every login uses one.",
   "terms": [
    {
     "t": "input",
     "d": "a field to type in"
    },
    {
     "t": "label",
     "d": "text naming a field"
    }
   ],
   "code": "<form>\n<label>Name <input type=\"text\" placeholder=\"Your name\"></label>\n<label>Email <input type=\"email\"></label>\n<button>Send</button>\n</form>",
   "breakdown": [
    "Line 1: <form> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: <label>Name <input type=\"text\" placeholder=\"Your name\"></label> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: <label>Email <input type=\"email\"></label> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: <button>Send</button> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: </form> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "type=email gives free validation on phones.",
   "watch": "Inputs without labels are hard to use.",
   "mistake": "Using type=text for passwords — use type=password.",
   "challenge": "Add a password field and a message textarea.",
   "hint": "<textarea></textarea> is multi-line.",
   "solution": "<input type=\"password\">\n<textarea placeholder=\"Message\"></textarea>"
  },
  {
   "id": 6,
   "track": "html",
   "title": "Semantic layout: header, main, footer",
   "analogy": "Semantic tags are labelled rooms: kitchen, bedroom, porch.",
   "why": "header/nav/main/footer help browsers, Google and accessibility.",
   "terms": [
    {
     "t": "semantic",
     "d": "tags that describe meaning"
    },
    {
     "t": "nav",
     "d": "navigation links area"
    }
   ],
   "code": "<header><nav>Home About</nav></header>\n<main><h1>Welcome</h1></main>\n<footer>© S3 Tech</footer>",
   "breakdown": [
    "Line 1: <header><nav>Home About</nav></header> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: <main><h1>Welcome</h1></main> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: <footer>© S3 Tech</footer> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Use main once per page.",
   "watch": "div works, but semantic tags say more.",
   "mistake": "Nesting footer inside header by accident.",
   "challenge": "Build header, main with h1, footer with your name.",
   "hint": "Copy the skeleton.",
   "solution": "<header>Logo</header><main><h1>Hi</h1></main><footer>Smith</footer>"
  },
  {
   "id": 7,
   "track": "html",
   "title": "HTML project: profile page",
   "analogy": "Now you assemble the whole house.",
   "why": "Combine headings, image, list, links and form into one page.",
   "terms": [
    {
     "t": "portfolio",
     "d": "page showing your work"
    },
    {
     "t": "section",
     "d": "a themed chunk"
    }
   ],
   "code": "<header><h1>Silver Smart Smith</h1></header>\n<main>\n<p>Web developer in training.</p>\n<ul><li>HTML</li><li>CSS</li></ul>\n<a href='#'>My work</a>\n</main>",
   "breakdown": [
    "Line 1: <header><h1>Silver Smart Smith</h1></header> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: <main> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: <p>Web developer in training.</p> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: <ul><li>HTML</li><li>CSS</li></ul> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: <a href='#'>My work</a> — read it left to right; each symbol has a job explained in Words to know.",
    "Line 6: </main> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Structure first, styling next track.",
   "watch": "Keep it simple and finished over fancy and broken.",
   "mistake": "Copying code you cannot explain.",
   "challenge": "Finish your profile, then run it in Code Space.",
   "hint": "Use every tag from this track once.",
   "solution": "A complete profile page with header/main/footer."
  },
  {
   "id": 8,
   "track": "css",
   "title": "What is CSS? Selectors",
   "analogy": "CSS is paint and furniture for the HTML house.",
   "why": "Selectors pick elements; declarations style them.",
   "terms": [
    {
     "t": "selector",
     "d": "who to style"
    },
    {
     "t": "declaration",
     "d": "property: value"
    }
   ],
   "code": "h1 { color: blue; font-size: 40px; }\np { color: #333; line-height: 1.6; }",
   "breakdown": [
    "Line 1: h1 { color: blue; font-size: 40px; } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: p { color: #333; line-height: 1.6; } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "End each declaration with a semicolon.",
   "watch": "CSS in <style> or a .css file both work.",
   "mistake": "Writing color = blue instead of color: blue.",
   "challenge": "Make h1 blue and paragraphs grey.",
   "hint": "color: ...;",
   "solution": "h1{color:blue} p{color:gray}"
  },
  {
   "id": 9,
   "track": "css",
   "title": "Colors, fonts & text styling",
   "analogy": "Typography is the voice of your page.",
   "why": "Font size, weight, spacing and color decide readability.",
   "terms": [
    {
     "t": "hex",
     "d": "color code like #2563eb"
    },
    {
     "t": "rem",
     "d": "size relative to root font"
    }
   ],
   "code": "body { font-family: Arial, sans-serif; }\nh1 { color:#1d4ed8; letter-spacing:1px; }\n.small { font-size: .9rem; opacity:.7; }",
   "breakdown": [
    "Line 1: body { font-family: Arial, sans-serif; } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: h1 { color:#1d4ed8; letter-spacing:1px; } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: .small { font-size: .9rem; opacity:.7; } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Use rem so text scales nicely.",
   "watch": "Low contrast text is unreadable — check it.",
   "mistake": "Too many fonts looks messy; use 1-2.",
   "challenge": "Style a heading + paragraph your way.",
   "hint": "Try font-weight:700.",
   "solution": "h1{font-weight:700;color:#1d4ed8}"
  },
  {
   "id": 10,
   "track": "css",
   "title": "The box model",
   "analogy": "Every element is a box: content, padding, border, margin — like a parcel with bubble wrap.",
   "why": "Spacing bugs almost always live in the box model.",
   "terms": [
    {
     "t": "padding",
     "d": "space inside the box"
    },
    {
     "t": "margin",
     "d": "space outside the box"
    }
   ],
   "code": ".card {\n padding: 20px;\n border: 2px solid blue;\n margin: 16px;\n border-radius: 12px;\n}",
   "breakdown": [
    "Line 1: .card { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: padding: 20px; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: border: 2px solid blue; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: margin: 16px; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: border-radius: 12px; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 6: } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Add box-sizing: border-box globally.",
   "watch": "Margin collapses between stacked elements.",
   "mistake": "Confusing padding with margin.",
   "challenge": "Make a card with padding and rounded corners.",
   "hint": "border-radius rounds corners.",
   "solution": ".card{padding:20px;border-radius:12px;background:#eff6ff}"
  },
  {
   "id": 11,
   "track": "css",
   "title": "Flexbox layout",
   "analogy": "Flexbox lines items up like people in a row you can space out.",
   "why": "Nav bars, cards rows and centering become easy.",
   "terms": [
    {
     "t": "flex container",
     "d": "parent with display:flex"
    },
    {
     "t": "justify-content",
     "d": "spacing along the row"
    }
   ],
   "code": ".row { display:flex; gap:12px; justify-content:space-between; align-items:center; }",
   "breakdown": [
    "Line 1: .row { display:flex; gap:12px; justify-content:space-between; align-items:center; } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Flex works on the parent, children follow.",
   "watch": "gap beats margins for spacing rows.",
   "mistake": "Putting display:flex on children instead of parent.",
   "challenge": "Center a box both ways with flex.",
   "hint": "justify + align center.",
   "solution": ".wrap{display:flex;justify-content:center;align-items:center;height:200px}"
  },
  {
   "id": 12,
   "track": "css",
   "title": "CSS Grid layout",
   "analogy": "Grid is graph paper — rows and columns you design.",
   "why": "Galleries and dashboards love grid.",
   "terms": [
    {
     "t": "grid-template-columns",
     "d": "column sizes"
    },
    {
     "t": "fr",
     "d": "fraction of free space"
    }
   ],
   "code": ".grid { display:grid; grid-template-columns: repeat(3,1fr); gap:16px; }",
   "breakdown": [
    "Line 1: .grid { display:grid; grid-template-columns: repeat(3,1fr); gap:16px; } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "1fr 1fr 1fr = three equal columns.",
   "watch": "Grid = 2D, Flex = 1D. Use both.",
   "mistake": "Forgetting gap makes cards touch.",
   "challenge": "Make a 2-column grid of 4 boxes.",
   "hint": "repeat(2,1fr).",
   "solution": ".grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}"
  },
  {
   "id": 13,
   "track": "css",
   "title": "Responsive design & media queries",
   "analogy": "Your page must dress for phone, tablet and desktop.",
   "why": "Most visitors are on phones — design mobile first.",
   "terms": [
    {
     "t": "media query",
     "d": "CSS only at certain widths"
    },
    {
     "t": "breakpoint",
     "d": "width where layout changes"
    }
   ],
   "code": "@media (max-width: 640px) {\n .grid { grid-template-columns: 1fr; }\n h1 { font-size: 28px; }\n}",
   "breakdown": [
    "Line 1: @media (max-width: 640px) { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: .grid { grid-template-columns: 1fr; } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: h1 { font-size: 28px; } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Test at 360px wide — real phones.",
   "watch": "Fixed pixel widths break small screens.",
   "mistake": "Designing desktop-only then shrinking.",
   "challenge": "Make grid 1 column under 640px.",
   "hint": "Use max-width media query.",
   "solution": "@media(max-width:640px){.grid{grid-template-columns:1fr}}"
  },
  {
   "id": 14,
   "track": "css",
   "title": "Transitions, hover & animation",
   "analogy": "Motion guides the eye like a wave of the hand.",
   "why": "Small hover effects make buttons feel alive.",
   "terms": [
    {
     "t": "transition",
     "d": "smooth change over time"
    },
    {
     "t": "transform",
     "d": "move/scale/rotate"
    }
   ],
   "code": "button { transition: .25s; }\nbutton:hover { transform: translateY(-2px); background:#1d4ed8; color:white; }",
   "breakdown": [
    "Line 1: button { transition: .25s; } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: button:hover { transform: translateY(-2px); background:#1d4ed8; color:white; } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Animate transform/opacity — they are fast.",
   "watch": "Too much motion annoys; keep it subtle.",
   "mistake": "Animating width causes jank.",
   "challenge": "Add hover lift to a card.",
   "hint": "transition + transform.",
   "solution": ".card{transition:.25s}.card:hover{transform:scale(1.03)}"
  },
  {
   "id": 15,
   "track": "css",
   "title": "Modern CSS & dark mode",
   "analogy": "CSS variables are named paint pots you reuse everywhere.",
   "why": "Variables make theme switching (like this site) easy.",
   "terms": [
    {
     "t": "variable",
     "d": "--name: value"
    },
    {
     "t": "var()",
     "d": "use a variable"
    }
   ],
   "code": ":root { --blue:#2563eb; --bg:#ffffff; }\nbody { background:var(--bg); }\n.dark { --bg:#0b1226; color:white; }",
   "breakdown": [
    "Line 1: :root { --blue:#2563eb; --bg:#ffffff; } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: body { background:var(--bg); } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: .dark { --bg:#0b1226; color:white; } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Change variables, whole theme follows.",
   "watch": "Define variables on :root.",
   "mistake": "Hard-coding same color 50 times.",
   "challenge": "Create --brand and use it on h1 and button.",
   "hint": "var(--brand).",
   "solution": ":root{--brand:#2563eb} h1{color:var(--brand)}"
  },
  {
   "id": 16,
   "track": "js",
   "title": "What is JavaScript? console.log",
   "analogy": "JS is the electricity — it makes the house do things.",
   "why": "console.log prints messages so you can see your code think.",
   "terms": [
    {
     "t": "console",
     "d": "developer message panel"
    },
    {
     "t": "statement",
     "d": "one instruction"
    }
   ],
   "code": "console.log('Hello from JavaScript');\nconsole.log(2 + 3);",
   "breakdown": [
    "Line 1: console.log('Hello from JavaScript'); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: console.log(2 + 3); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Strings use quotes; numbers do not.",
   "watch": "Semicolons end statements.",
   "mistake": "Forgetting quotes makes JS hunt for a variable.",
   "challenge": "Log your name and age.",
   "hint": "console.log('...')",
   "solution": "console.log('Smith', 25);"
  },
  {
   "id": 17,
   "track": "js",
   "title": "Variables: let & const",
   "analogy": "Variables are labelled boxes holding values.",
   "why": "Store names, scores, prices and reuse them.",
   "terms": [
    {
     "t": "let",
     "d": "box you can refill"
    },
    {
     "t": "const",
     "d": "box sealed after filling"
    }
   ],
   "code": "let score = 0;\nscore = score + 10;\nconst name = 'Smith';\nconsole.log(name, score);",
   "breakdown": [
    "Line 1: let score = 0; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: score = score + 10; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: const name = 'Smith'; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: console.log(name, score); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Prefer const; use let when value changes.",
   "watch": "= means assign, not equals.",
   "mistake": "Reassigning a const throws an error.",
   "challenge": "Make price and quantity, log total.",
   "hint": "Multiply them.",
   "solution": "const price=500; const qty=3; console.log(price*qty);"
  },
  {
   "id": 18,
   "track": "js",
   "title": "Data types & strings",
   "analogy": "Types are kinds of stuff: text, numbers, true/false.",
   "why": "JS treats '5' and 5 very differently.",
   "terms": [
    {
     "t": "string",
     "d": "text in quotes"
    },
    {
     "t": "boolean",
     "d": "true or false"
    }
   ],
   "code": "const city = 'Lagos';\nconsole.log(`I live in ${city}`);\nconsole.log(typeof 42, typeof '42');",
   "breakdown": [
    "Line 1: const city = 'Lagos'; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: console.log(`I live in ${city}`); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: console.log(typeof 42, typeof '42'); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Template literals use backticks and ${}.",
   "watch": "'5' + 1 = '51' (text joins).",
   "mistake": "Mixing quotes inside strings carelessly.",
   "challenge": "Greet with name and city using template literal.",
   "hint": "Backtick string.",
   "solution": "const n='Smith'; console.log(`Hi ${n}`);"
  },
  {
   "id": 19,
   "track": "js",
   "title": "Conditionals: if / else",
   "analogy": "Conditionals are traffic lights — go one way or another.",
   "why": "Decisions: logged in? passed? discount?",
   "terms": [
    {
     "t": "condition",
     "d": "true/false test"
    },
    {
     "t": "=== ",
     "d": "strict equals"
    }
   ],
   "code": "const age = 18;\nif (age >= 18) console.log('Adult');\nelse console.log('Minor');",
   "breakdown": [
    "Line 1: const age = 18; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: if (age >= 18) console.log('Adult'); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: else console.log('Minor'); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Use === not == for comparisons.",
   "watch": "Every if needs parentheses.",
   "mistake": "Using = inside if assigns instead of compares.",
   "challenge": "Check if score >= 50 prints Pass else Fail.",
   "hint": "if/else.",
   "solution": "const s=70; console.log(s>=50?'Pass':'Fail');"
  },
  {
   "id": 20,
   "track": "js",
   "title": "Loops: for & while",
   "analogy": "A loop is a washing machine cycle — repeat until done.",
   "why": "Process lists without copying code 100 times.",
   "terms": [
    {
     "t": "iteration",
     "d": "one round of the loop"
    },
    {
     "t": "counter",
     "d": "variable counting rounds"
    }
   ],
   "code": "for (let i = 1; i <= 5; i++) {\n console.log('Round', i);\n}",
   "breakdown": [
    "Line 1: for (let i = 1; i <= 5; i++) { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: console.log('Round', i); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "i++ means i = i + 1.",
   "watch": "Infinite loops freeze the page.",
   "mistake": "Forgetting i++ in while loops.",
   "challenge": "Print even numbers 2 to 10.",
   "hint": "i += 2.",
   "solution": "for(let i=2;i<=10;i+=2) console.log(i);"
  },
  {
   "id": 21,
   "track": "js",
   "title": "Functions",
   "analogy": "A function is a recipe you can cook again and again.",
   "why": "Write once, call many times with different ingredients.",
   "terms": [
    {
     "t": "parameter",
     "d": "input placeholder"
    },
    {
     "t": "return",
     "d": "hand back a result"
    }
   ],
   "code": "function greet(name) {\n return 'Hello ' + name;\n}\nconsole.log(greet('Smith'));",
   "breakdown": [
    "Line 1: function greet(name) { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: return 'Hello ' + name; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: console.log(greet('Smith')); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "return sends value out; console.log just shows.",
   "watch": "Functions do nothing until called.",
   "mistake": "Forgetting return gives undefined.",
   "challenge": "Write add(a,b) returning sum.",
   "hint": "return a+b.",
   "solution": "function add(a,b){return a+b} console.log(add(2,3));"
  },
  {
   "id": 22,
   "track": "js",
   "title": "Arrays & objects",
   "analogy": "Arrays are shopping lists; objects are ID cards with fields.",
   "why": "Real data arrives as arrays of objects.",
   "terms": [
    {
     "t": "array",
     "d": "ordered list []"
    },
    {
     "t": "object",
     "d": "key: value pairs {}"
    }
   ],
   "code": "const skills = ['HTML','CSS','JS'];\nconst user = { name:'Smith', level:3 };\nconsole.log(skills[0], user.name);",
   "breakdown": [
    "Line 1: const skills = ['HTML','CSS','JS']; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: const user = { name:'Smith', level:3 }; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: console.log(skills[0], user.name); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "First index is 0, not 1.",
   "watch": "map/filter transform arrays cleanly.",
   "mistake": "skills[3] is undefined when length is 3.",
   "challenge": "Log second skill and user level.",
   "hint": "Index 1.",
   "solution": "console.log(skills[1], user.level);"
  },
  {
   "id": 23,
   "track": "js",
   "title": "DOM & events: clicks",
   "analogy": "The DOM is the page as objects JS can grab and change.",
   "why": "Buttons, menus, forms — all DOM + events.",
   "terms": [
    {
     "t": "DOM",
     "d": "page structure JS sees"
    },
    {
     "t": "event",
     "d": "click, submit, keypress"
    }
   ],
   "code": "document.querySelector('#btn')\n .addEventListener('click', () => {\n  document.querySelector('#msg').textContent = 'Clicked!';\n });",
   "breakdown": [
    "Line 1: document.querySelector('#btn') — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: .addEventListener('click', () => { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: document.querySelector('#msg').textContent = 'Clicked!'; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: }); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "querySelector uses CSS selector syntax.",
   "watch": "Script must load after elements exist.",
   "mistake": "Wrong id selector = null error.",
   "challenge": "Make a counter button +1 each click.",
   "hint": "Keep a count variable.",
   "solution": "let c=0; btn.onclick=()=>msg.textContent=++c;"
  },
  {
   "id": 24,
   "track": "js",
   "title": "Async JS, fetch & APIs",
   "analogy": "fetch is ordering food — you wait, then it arrives.",
   "why": "APIs give weather, jokes, exchange rates and more.",
   "terms": [
    {
     "t": "API",
     "d": "service other apps talk to"
    },
    {
     "t": "Promise",
     "d": "value arriving later"
    }
   ],
   "code": "async function load() {\n const res = await fetch('https://api.example.com/data');\n const data = await res.json();\n console.log(data);\n}",
   "breakdown": [
    "Line 1: async function load() { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: const res = await fetch('https://api.example.com/data'); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: const data = await res.json(); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: console.log(data); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "await only inside async functions.",
   "watch": "Always handle errors with try/catch.",
   "mistake": "Forgetting await logs a Promise.",
   "challenge": "Fetch a joke API and log it (in Code Space).",
   "hint": "await fetch then .json().",
   "solution": "See lesson code with a real public API URL."
  },
  {
   "id": 25,
   "track": "python",
   "title": "Python first steps: print",
   "analogy": "Python reads almost like English — print() speaks.",
   "why": "Great first language and backend powerhouse.",
   "terms": [
    {
     "t": "print",
     "d": "show output"
    },
    {
     "t": "syntax",
     "d": "grammar of code"
    }
   ],
   "code": "print('Hello from Python')\nprint(2 + 3)",
   "breakdown": [
    "Line 1: print('Hello from Python') — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: print(2 + 3) — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "No semicolons needed.",
   "watch": "Indentation matters in Python.",
   "mistake": "Missing closing quote.",
   "challenge": "Print your name and dream job.",
   "hint": "Two print lines.",
   "solution": "print('Smith'); print('Developer')"
  },
  {
   "id": 26,
   "track": "python",
   "title": "Variables & input",
   "analogy": "input() asks the user a question.",
   "why": "Programs become conversations.",
   "terms": [
    {
     "t": "input",
     "d": "read typed text"
    },
    {
     "t": "f-string",
     "d": "text with {values}"
    }
   ],
   "code": "name = input('Your name? ')\nprint(f'Welcome, {name}!')",
   "breakdown": [
    "Line 1: name = input('Your name? ') — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: print(f'Welcome, {name}!') — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "input always returns text (string).",
   "watch": "Convert with int() for maths.",
   "mistake": "Adding text + number errors.",
   "challenge": "Ask age, print age next year.",
   "hint": "int(age)+1.",
   "solution": "age=int(input('Age? ')); print(age+1)"
  },
  {
   "id": 27,
   "track": "python",
   "title": "Conditionals & loops",
   "analogy": "Same traffic lights, Python style with colons.",
   "why": "Decisions and repetition, cleanly.",
   "terms": [
    {
     "t": "elif",
     "d": "else-if"
    },
    {
     "t": "range",
     "d": "sequence of numbers"
    }
   ],
   "code": "for i in range(1, 6):\n    print(i)\nscore = 70\nprint('Pass' if score >= 50 else 'Fail')",
   "breakdown": [
    "Line 1: for i in range(1, 6): — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: print(i) — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: score = 70 — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: print('Pass' if score >= 50 else 'Fail') — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Indent blocks with 4 spaces.",
   "watch": "range(1,6) stops before 6.",
   "mistake": "Mixing tabs and spaces.",
   "challenge": "Print 1..10, skip 5 with continue.",
   "hint": "if i==5: continue.",
   "solution": "for i in range(1,11):\n if i==5: continue\n print(i)"
  },
  {
   "id": 28,
   "track": "python",
   "title": "Lists, dicts & functions",
   "analogy": "Lists are shelves; dicts are labelled drawers.",
   "why": "Organise data and reuse code.",
   "terms": [
    {
     "t": "list",
     "d": "ordered []"
    },
    {
     "t": "dict",
     "d": "key: value {}"
    }
   ],
   "code": "skills = ['HTML','CSS']\nskills.append('Python')\ndef greet(n): return f'Hi {n}'\nprint(skills, greet('Smith'))",
   "breakdown": [
    "Line 1: skills = ['HTML','CSS'] — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: skills.append('Python') — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: def greet(n): return f'Hi {n}' — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: print(skills, greet('Smith')) — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "append adds to list end.",
   "watch": "def defines a function.",
   "mistake": "IndexError when index too big.",
   "challenge": "Make dict of you, print one value.",
   "hint": "user['name'].",
   "solution": "me={'name':'Smith'}; print(me['name'])"
  },
  {
   "id": 29,
   "track": "python",
   "title": "Files, errors & modules",
   "analogy": "Modules are toolboxes others built for you.",
   "why": "Read files, handle errors, import power.",
   "terms": [
    {
     "t": "module",
     "d": "reusable code file"
    },
    {
     "t": "try/except",
     "d": "catch errors safely"
    }
   ],
   "code": "import math\nprint(math.sqrt(16))\ntry:\n    x = int('abc')\nexcept ValueError:\n    print('Not a number')",
   "breakdown": [
    "Line 1: import math — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: print(math.sqrt(16)) — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: try: — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: x = int('abc') — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: except ValueError: — read it left to right; each symbol has a job explained in Words to know.",
    "Line 6: print('Not a number') — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "import at top of file.",
   "watch": "Handle errors users can cause.",
   "mistake": "Bare except hides real bugs.",
   "challenge": "Use random to roll a dice.",
   "hint": "random.randint(1,6).",
   "solution": "import random; print(random.randint(1,6))"
  },
  {
   "id": 30,
   "track": "python",
   "title": "Classes & objects (OOP intro)",
   "analogy": "A class is a cookie cutter; objects are cookies.",
   "why": "Model users, products, accounts.",
   "terms": [
    {
     "t": "class",
     "d": "blueprint"
    },
    {
     "t": "self",
     "d": "the object itself"
    }
   ],
   "code": "class User:\n    def __init__(self, name):\n        self.name = name\n    def hello(self):\n        return f'Hi {self.name}'\nprint(User('Smith').hello())",
   "breakdown": [
    "Line 1: class User: — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: def __init__(self, name): — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: self.name = name — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: def hello(self): — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: return f'Hi {self.name}' — read it left to right; each symbol has a job explained in Words to know.",
    "Line 6: print(User('Smith').hello()) — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "__init__ runs on creation.",
   "watch": "Methods take self first.",
   "mistake": "Forgetting self in method def.",
   "challenge": "Make Product class with price.",
   "hint": "Store in __init__.",
   "solution": "class Product:\n def __init__(s,n,p): s.n,s.p=n,p"
  },
  {
   "id": 31,
   "track": "python",
   "title": "Python backend: Flask & FastAPI",
   "analogy": "Flask/FastAPI turn Python into a web server.",
   "why": "APIs, dashboards, automation backends.",
   "terms": [
    {
     "t": "route",
     "d": "URL the server answers"
    },
    {
     "t": "endpoint",
     "d": "one API address"
    }
   ],
   "code": "from fastapi import FastAPI\napp = FastAPI()\n@app.get('/')\ndef home():\n    return {'message':'S3 Tech API'}",
   "breakdown": [
    "Line 1: from fastapi import FastAPI — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: app = FastAPI() — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: @app.get('/') — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: def home(): — read it left to right; each symbol has a job explained in Words to know.",
    "Line 5: return {'message':'S3 Tech API'} — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Return dicts — framework makes JSON.",
   "watch": "Run locally with uvicorn.",
   "mistake": "Exposing debug mode in production.",
   "challenge": "Add /about route returning your name.",
   "hint": "Copy @app.get pattern.",
   "solution": "@app.get('/about')\ndef about(): return {'name':'Smith'}"
  },
  {
   "id": 32,
   "track": "react",
   "title": "Why React? Components",
   "analogy": "Components are LEGO bricks for interfaces.",
   "why": "Reuse buttons, cards, navbars everywhere.",
   "terms": [
    {
     "t": "component",
     "d": "reusable UI piece"
    },
    {
     "t": "JSX",
     "d": "HTML-like code in JS"
    }
   ],
   "code": "function Welcome() {\n  return <h1>Welcome to S3 Tech</h1>;\n}",
   "breakdown": [
    "Line 1: function Welcome() { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: return <h1>Welcome to S3 Tech</h1>; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: } — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Component names start Capital.",
   "watch": "JSX uses className not class.",
   "mistake": "Returning two root elements without wrapper.",
   "challenge": "Make a Footer component.",
   "hint": "function Footer(){return ...}",
   "solution": "function Footer(){return <footer>© S3</footer>}"
  },
  {
   "id": 33,
   "track": "react",
   "title": "Props: passing data",
   "analogy": "Props are ingredients handed to a recipe.",
   "why": "One card component, many products.",
   "terms": [
    {
     "t": "props",
     "d": "inputs to component"
    },
    {
     "t": "destructuring",
     "d": "unpack {name}"
    }
   ],
   "code": "function Card({title, price}) {\n  return <div>{title} — ₦{price}</div>;\n}\n// <Card title='Shoes' price={5000} />",
   "breakdown": [
    "Line 1: function Card({title, price}) { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: return <div>{title} — ₦{price}</div>; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: } — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: // <Card title='Shoes' price={5000} /> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Props are read-only.",
   "watch": "Curly braces embed JS in JSX.",
   "mistake": "Forgetting braces around numbers.",
   "challenge": "Card with name and role props.",
   "hint": "Two props.",
   "solution": "function Card({name,role}){return <p>{name}: {role}</p>}"
  },
  {
   "id": 34,
   "track": "react",
   "title": "State with useState",
   "analogy": "State is component memory that re-renders UI.",
   "why": "Counters, toggles, forms all need state.",
   "terms": [
    {
     "t": "state",
     "d": "remembered changing data"
    },
    {
     "t": "hook",
     "d": "useX function"
    }
   ],
   "code": "const [count, setCount] = useState(0);\n<button onClick={() => setCount(count+1)}>{count}</button>",
   "breakdown": [
    "Line 1: const [count, setCount] = useState(0); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: <button onClick={() => setCount(count+1)}>{count}</button> — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Never mutate state directly; use setter.",
   "watch": "Hooks at top level only.",
   "mistake": "count++ does not re-render.",
   "challenge": "Toggle dark/light text with state.",
   "hint": "Boolean state.",
   "solution": "const [dark,setDark]=useState(false);"
  },
  {
   "id": 35,
   "track": "react",
   "title": "Lists, keys & forms in React",
   "analogy": "Render lists by mapping data to components.",
   "why": "Real apps are mostly lists of data.",
   "terms": [
    {
     "t": "key",
     "d": "stable id per item"
    },
    {
     "t": "controlled input",
     "d": "value from state"
    }
   ],
   "code": "{skills.map(s => <li key={s}>{s}</li>)}",
   "breakdown": [
    "Line 1: {skills.map(s => <li key={s}>{s}</li>)} — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Keys help React track items.",
   "watch": "Index as key is last resort.",
   "mistake": "Missing key warning in console.",
   "challenge": "Map 3 projects to cards.",
   "hint": "projects.map(p=>...)",
   "solution": "{projects.map(p=><div key={p.id}>{p.name}</div>)}"
  },
  {
   "id": 36,
   "track": "react",
   "title": "Effects, fetching & routing concepts",
   "analogy": "useEffect runs side effects after render.",
   "why": "Load API data, set titles, subscribe.",
   "terms": [
    {
     "t": "useEffect",
     "d": "run after render"
    },
    {
     "t": "router",
     "d": "page switching"
    }
   ],
   "code": "useEffect(() => {\n  fetch('/api/users').then(r=>r.json()).then(setUsers);\n}, []);",
   "breakdown": [
    "Line 1: useEffect(() => { — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: fetch('/api/users').then(r=>r.json()).then(setUsers); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: }, []); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Empty [] = run once on mount.",
   "watch": "Clean up subscriptions.",
   "mistake": "Infinite loop when deps wrong.",
   "challenge": "Explain when effect with [id] reruns.",
   "hint": "When id changes.",
   "solution": "It reruns whenever id changes."
  },
  {
   "id": 37,
   "track": "node",
   "title": "Node.js: JavaScript on the server",
   "analogy": "Node lets JS leave the browser and run anywhere.",
   "why": "Your WhatsApp bot already runs on Node!",
   "terms": [
    {
     "t": "runtime",
     "d": "engine that runs code"
    },
    {
     "t": "npm",
     "d": "package manager"
    }
   ],
   "code": "console.log('Hello from Node');\n// run: node app.js",
   "breakdown": [
    "Line 1: console.log('Hello from Node'); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: // run: node app.js — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Same JS, new superpowers: files, servers.",
   "watch": "Browser APIs like document do not exist.",
   "mistake": "Using window in Node errors.",
   "challenge": "Print a greeting with your name.",
   "hint": "console.log.",
   "solution": "console.log('S3 Tech server starting');"
  },
  {
   "id": 38,
   "track": "node",
   "title": "Express server & routes",
   "analogy": "Express is a receptionist routing visitors to handlers.",
   "why": "APIs in a few lines.",
   "terms": [
    {
     "t": "route",
     "d": "method + path"
    },
    {
     "t": "middleware",
     "d": "runs between request/response"
    }
   ],
   "code": "const express = require('express');\nconst app = express();\napp.get('/', (req,res)=>res.send('S3 Tech'));\napp.listen(3000);",
   "breakdown": [
    "Line 1: const express = require('express'); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: const app = express(); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: app.get('/', (req,res)=>res.send('S3 Tech')); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: app.listen(3000); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "app.listen starts the server.",
   "watch": "Install express via npm first.",
   "mistake": "Port already in use error.",
   "challenge": "Add /about route.",
   "hint": "app.get('/about',...).",
   "solution": "app.get('/about',(q,s)=>s.send('About S3'));"
  },
  {
   "id": 39,
   "track": "node",
   "title": "REST APIs & JSON",
   "analogy": "REST is a menu: GET read, POST create, PUT update, DELETE remove.",
   "why": "Frontend and backend speak JSON.",
   "terms": [
    {
     "t": "JSON",
     "d": "data text format"
    },
    {
     "t": "status code",
     "d": "200 ok, 404 missing"
    }
   ],
   "code": "app.get('/api/users', (req,res)=>{\n  res.json([{id:1,name:'Smith'}]);\n});",
   "breakdown": [
    "Line 1: app.get('/api/users', (req,res)=>{ — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: res.json([{id:1,name:'Smith'}]); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: }); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Use correct status codes.",
   "watch": "Validate input before saving.",
   "mistake": "Sending HTML where JSON expected.",
   "challenge": "POST /api/users echo body.",
   "hint": "express.json() middleware.",
   "solution": "app.use(express.json()); app.post('/api/users',(q,s)=>s.status(201).json(q.body));"
  },
  {
   "id": 40,
   "track": "node",
   "title": "Databases from Node",
   "analogy": "Backend + database = memory that survives restarts.",
   "why": "Users, orders, posts live in DB.",
   "terms": [
    {
     "t": "query",
     "d": "ask database"
    },
    {
     "t": "ORM",
     "d": "code-to-DB translator"
    }
   ],
   "code": "const users = await db.query('SELECT * FROM users');\nres.json(users);",
   "breakdown": [
    "Line 1: const users = await db.query('SELECT * FROM users'); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: res.json(users); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Use parameterised queries — stop SQL injection.",
   "watch": "Never trust client input.",
   "mistake": "String-building SQL queries.",
   "challenge": "Explain why ? placeholders are safer.",
   "hint": "They separate code from data.",
   "solution": "Placeholders prevent injection attacks."
  },
  {
   "id": 41,
   "track": "node",
   "title": "Auth: passwords, sessions, JWT",
   "analogy": "Auth proves who you are; hashing protects passwords.",
   "why": "Never store plain passwords. Ever.",
   "terms": [
    {
     "t": "hash",
     "d": "one-way scramble"
    },
    {
     "t": "JWT",
     "d": "signed login token"
    }
   ],
   "code": "const hash = await bcrypt.hash(password, 10);\n// store hash, compare on login",
   "breakdown": [
    "Line 1: const hash = await bcrypt.hash(password, 10); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: // store hash, compare on login — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Hash + salt with bcrypt.",
   "watch": "Tokens expire; keep secrets in env vars.",
   "mistake": "Logging passwords.",
   "challenge": "List 3 auth rules from lesson.",
   "hint": "Hash, expire, env secret.",
   "solution": "Hash passwords; expire tokens; secrets in env."
  },
  {
   "id": 42,
   "track": "node",
   "title": "Env vars, security & deployment",
   "analogy": "Env vars are secret notes the server reads at start.",
   "why": "Tokens and DB URLs never go in code/GitHub.",
   "terms": [
    {
     "t": "env var",
     "d": "config outside code"
    },
    {
     "t": "CORS",
     "d": "who may call your API"
    }
   ],
   "code": "const port = process.env.PORT || 3000;\napp.listen(port);",
   "breakdown": [
    "Line 1: const port = process.env.PORT || 3000; — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: app.listen(port); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": ".env locally, host settings in production.",
   "watch": "Rotate leaked secrets immediately.",
   "mistake": "Committing .env to GitHub.",
   "challenge": "Write .gitignore line for .env.",
   "hint": "Just .env.",
   "solution": ".env"
  },
  {
   "id": 43,
   "track": "sql",
   "title": "Tables, rows & columns",
   "analogy": "A table is a spreadsheet with strict rules.",
   "why": "Users table: id, name, email per row.",
   "terms": [
    {
     "t": "row",
     "d": "one record"
    },
    {
     "t": "primary key",
     "d": "unique id"
    }
   ],
   "code": "CREATE TABLE users (\n id INTEGER PRIMARY KEY,\n name TEXT, email TEXT\n);",
   "breakdown": [
    "Line 1: CREATE TABLE users ( — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: id INTEGER PRIMARY KEY, — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: name TEXT, email TEXT — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: ); — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Every table needs a primary key.",
   "watch": "Types keep data clean.",
   "mistake": "Storing lists in one cell.",
   "challenge": "Design products table columns.",
   "hint": "id,name,price,stock.",
   "solution": "id, name, price, stock, created_at"
  },
  {
   "id": 44,
   "track": "sql",
   "title": "SELECT, WHERE & ORDER BY",
   "analogy": "SELECT asks questions of your data.",
   "why": "Filter, sort, limit results.",
   "terms": [
    {
     "t": "WHERE",
     "d": "filter rows"
    },
    {
     "t": "ORDER BY",
     "d": "sort results"
    }
   ],
   "code": "SELECT name, email FROM users\nWHERE id > 10\nORDER BY name ASC LIMIT 5;",
   "breakdown": [
    "Line 1: SELECT name, email FROM users — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: WHERE id > 10 — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: ORDER BY name ASC LIMIT 5; — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "SELECT * is fine learning, name columns in apps.",
   "watch": "Quotes for text, none for numbers.",
   "mistake": "Forgetting WHERE updates everyone.",
   "challenge": "Users named Smith, sorted.",
   "hint": "WHERE name='Smith'.",
   "solution": "SELECT * FROM users WHERE name='Smith' ORDER BY id;"
  },
  {
   "id": 45,
   "track": "sql",
   "title": "INSERT, UPDATE, DELETE",
   "analogy": "CRUD: create, read, update, delete.",
   "why": "The four things every app does to data.",
   "terms": [
    {
     "t": "INSERT",
     "d": "add row"
    },
    {
     "t": "UPDATE",
     "d": "change rows"
    }
   ],
   "code": "INSERT INTO users(name,email) VALUES('Smith','s@x.com');\nUPDATE users SET name='Silver' WHERE id=1;",
   "breakdown": [
    "Line 1: INSERT INTO users(name,email) VALUES('Smith','s@x.com'); — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: UPDATE users SET name='Silver' WHERE id=1; — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Always WHERE on UPDATE/DELETE.",
   "watch": "Test SELECT before DELETE.",
   "mistake": "DELETE without WHERE empties table.",
   "challenge": "Delete user id 5 safely.",
   "hint": "WHERE id=5.",
   "solution": "DELETE FROM users WHERE id=5;"
  },
  {
   "id": 46,
   "track": "sql",
   "title": "JOINs & relationships",
   "analogy": "JOIN stitches tables like matching puzzle pieces.",
   "why": "Orders know user_id; JOIN shows names.",
   "terms": [
    {
     "t": "foreign key",
     "d": "id pointing to other table"
    },
    {
     "t": "JOIN",
     "d": "combine tables"
    }
   ],
   "code": "SELECT orders.id, users.name\nFROM orders JOIN users\nON orders.user_id = users.id;",
   "breakdown": [
    "Line 1: SELECT orders.id, users.name — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: FROM orders JOIN users — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: ON orders.user_id = users.id; — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Design relationships before code.",
   "watch": "Duplicate rows mean join condition wrong.",
   "mistake": "Joining without ON explodes rows.",
   "challenge": "Blog: posts + authors join.",
   "hint": "posts.author_id=users.id.",
   "solution": "SELECT posts.title, users.name FROM posts JOIN users ON posts.author_id=users.id;"
  },
  {
   "id": 47,
   "track": "git",
   "title": "Git basics: init, add, commit",
   "analogy": "Git is a time machine for code.",
   "why": "Commit snapshots you can return to.",
   "terms": [
    {
     "t": "repo",
     "d": "project Git tracks"
    },
    {
     "t": "commit",
     "d": "saved snapshot"
    }
   ],
   "code": "git init\ngit add .\ngit commit -m 'First version'",
   "breakdown": [
    "Line 1: git init — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: git add . — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: git commit -m 'First version' — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Commit small and often, clear messages.",
   "watch": ".gitignore secrets and node_modules.",
   "mistake": "Committing .env secrets.",
   "challenge": "Write a good commit message example.",
   "hint": "Verb + what.",
   "solution": "Add login form validation"
  },
  {
   "id": 48,
   "track": "git",
   "title": "Branches & merging",
   "analogy": "Branches are parallel drafts of your project.",
   "why": "Experiment safely, merge when ready.",
   "terms": [
    {
     "t": "branch",
     "d": "separate line of work"
    },
    {
     "t": "merge",
     "d": "combine branches"
    }
   ],
   "code": "git checkout -b feature/menu\n# work...\ngit checkout main\ngit merge feature/menu",
   "breakdown": [
    "Line 1: git checkout -b feature/menu — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: # work... — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: git checkout main — read it left to right; each symbol has a job explained in Words to know.",
    "Line 4: git merge feature/menu — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Branch per feature.",
   "watch": "Pull before you push.",
   "mistake": "Editing same lines = merge conflict.",
   "challenge": "Name a branch for dark mode.",
   "hint": "feature/dark-mode.",
   "solution": "feature/dark-mode"
  },
  {
   "id": 49,
   "track": "git",
   "title": "GitHub: push, pull, collaborate",
   "analogy": "GitHub is your code's online home and portfolio.",
   "why": "Push to share, pull to sync, PR to review.",
   "terms": [
    {
     "t": "remote",
     "d": "online repo copy"
    },
    {
     "t": "pull request",
     "d": "propose changes"
    }
   ],
   "code": "git remote add origin https://github.com/S3TECH-smith/repo.git\ngit push -u origin main",
   "breakdown": [
    "Line 1: git remote add origin https://github.com/S3TECH-smith/repo.git — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: git push -u origin main — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Public repos showcase your skill.",
   "watch": "Never push tokens/passwords.",
   "mistake": "Force-pushing shared branches.",
   "challenge": "Steps to push a new project.",
   "hint": "remote, push.",
   "solution": "git remote add origin URL; git push -u origin main"
  },
  {
   "id": 50,
   "track": "git",
   "title": "Deploy on Netlify from GitHub",
   "analogy": "Connect repo once; every push auto-deploys.",
   "why": "Your Code Camp goes live this way.",
   "terms": [
    {
     "t": "publish dir",
     "d": "folder Netlify serves"
    },
    {
     "t": "auto-deploy",
     "d": "push = new live version"
    }
   ],
   "code": "[build]\n  publish = \"dist\"\n# netlify.toml — no build step",
   "breakdown": [
    "Line 1: [build] — read it left to right; each symbol has a job explained in Words to know.",
    "Line 2: publish = \"dist\" — read it left to right; each symbol has a job explained in Words to know.",
    "Line 3: # netlify.toml — no build step — read it left to right; each symbol has a job explained in Words to know."
   ],
   "remember": "Check deploy log when builds fail.",
   "watch": "Publish dir must contain index.html.",
   "mistake": "Uploading zip instead of linking repo.",
   "challenge": "Write netlify.toml for dist.",
   "hint": "publish = dist.",
   "solution": "[build]\npublish=\"dist\""
  }
 ],
 "projects": [
  {
   "title": "Personal Portfolio",
   "stack": "HTML",
   "desc": "Profile, skills, links — your first live page."
  },
  {
   "title": "Responsive Landing Page",
   "stack": "CSS",
   "desc": "Hero, features, pricing, footer. Mobile-first."
  },
  {
   "title": "Calculator",
   "stack": "JavaScript",
   "desc": "Buttons, display, real maths logic."
  },
  {
   "title": "To-Do App",
   "stack": "JavaScript + DOM",
   "desc": "Add, complete, delete tasks; save to localStorage."
  },
  {
   "title": "Weather App",
   "stack": "JS + API",
   "desc": "Fetch live weather by city."
  },
  {
   "title": "Blog Front-End",
   "stack": "HTML/CSS/JS",
   "desc": "Post list, article page, search filter."
  },
  {
   "title": "E-Commerce Front",
   "stack": "CSS/JS",
   "desc": "Product grid, cart drawer, totals."
  },
  {
   "title": "Full-Stack CRUD App",
   "stack": "Node/SQL/React",
   "desc": "Users + posts with auth and database."
  },
  {
   "title": "Capstone: Your Idea",
   "stack": "Everything",
   "desc": "Ship a real product under S3 Tech and deploy it."
  }
 ]
};
