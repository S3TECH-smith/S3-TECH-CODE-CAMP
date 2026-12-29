window.CAMP_DATA={
 "tracks": [
  {
   "id": "html",
   "title": "HTML",
   "icon": "🧱",
   "tagline": "The skeleton of every web page",
   "mini": "Mini: personal profile page",
   "big": "Big: multi-page portfolio site",
   "chip": "HTML Foundations",
   "color": "#f97316",
   "chipText": "#fff"
  },
  {
   "id": "css",
   "title": "CSS — Proper Styling",
   "icon": "🎨",
   "tagline": "Make it beautiful, responsive, alive",
   "mini": "Mini: styled profile card",
   "big": "Big: responsive landing page",
   "chip": "CSS Styling",
   "color": "#a855f7",
   "chipText": "#fff"
  },
  {
   "id": "js",
   "title": "JavaScript",
   "icon": "⚡",
   "tagline": "Make pages think and react",
   "mini": "Mini: tip calculator",
   "big": "Big: weather app using an API",
   "chip": "JavaScript",
   "color": "#facc15",
   "chipText": "#111827"
  },
  {
   "id": "python",
   "title": "Python",
   "icon": "🐍",
   "tagline": "Friendly power for backend & automation",
   "mini": "Mini: number guessing game",
   "big": "Big: Flask/FastAPI mini API",
   "chip": "Python",
   "color": "#22c55e",
   "chipText": "#052e16"
  },
  {
   "id": "react",
   "title": "React Concepts",
   "icon": "⚛️",
   "tagline": "Build interfaces from components",
   "mini": "Mini: counter component",
   "big": "Big: task board UI",
   "chip": "React",
   "color": "#22d3ee",
   "chipText": "#082f49"
  },
  {
   "id": "node",
   "title": "Node, Express & APIs",
   "icon": "🛠️",
   "tagline": "Your own server and backend",
   "mini": "Mini: hello API server",
   "big": "Big: REST API with auth",
   "chip": "Backend · Node",
   "color": "#16a34a",
   "chipText": "#fff"
  },
  {
   "id": "sql",
   "title": "SQL & Databases",
   "icon": "🗄️",
   "tagline": "Store and find data properly",
   "mini": "Mini: contacts table queries",
   "big": "Big: blog database design",
   "chip": "SQL & Databases",
   "color": "#3b82f6",
   "chipText": "#fff"
  },
  {
   "id": "git",
   "title": "Git, GitHub & Deployment",
   "icon": "🚀",
   "tagline": "Save versions, share, go live",
   "mini": "Mini: first repo + commits",
   "big": "Big: deploy a site on Netlify",
   "chip": "Git & Deployment",
   "color": "#ef4444",
   "chipText": "#fff"
  }
 ],
 "lessons": [
  {
   "id": 1,
   "track": "html",
   "title": "How the web works & your first page",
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
    "Line 1: <!DOCTYPE html> — Tells the browser: this is a modern HTML5 page. It always goes first.",
    "Line 2: <html> — Opens the page. Everything else lives inside this html element.",
    "Line 3: <head><title>My Page</title></head> — The head holds behind-the-scenes info; title is the name shown on the browser tab.",
    "Line 4: <body> — Opens the body — everything the visitor actually sees goes here.",
    "Line 5: <h1>Hello, I am Smith</h1> — An h1 is the biggest heading: the main title of the page.",
    "Line 6: <p>I am learning to code.</p> — A p is a paragraph of normal text.",
    "Line 7: </body> — Closes the body: no more visible content after this.",
    "Line 8: </html> — Closes the html element and ends the page."
   ],
   "remember": "Most tags come in pairs: open and close.",
   "watch": "Forgetting the closing </html> confuses browsers.",
   "mistake": "Writing <h1>Hello<h1> — second tag needs a slash.",
   "challenge": "Change the heading to your name and add a second paragraph.",
   "hint": "Copy the <p>...</p> line.",
   "solution": "<h1>Hello, I am Ada</h1>\n<p>I am learning to code.</p>\n<p>Day one!</p>",
   "level": "Beginner",
   "minutes": 20,
   "intro": "A browser asks a server for files; HTML describes the structure, CSS the look, JavaScript the behaviour. Every page starts with a doctype, a head (info about the page) and a body (what people see).",
   "start": "Every website you have ever opened is built from files. When you tap a link, your browser (Chrome, Safari) asks another computer — a server — for those files, then draws them on your screen. HTML is the file that says what is on the page: headings, paragraphs, buttons, images. Without HTML there is nothing to style or make interactive, so this is always step one.",
   "think": "Think of building a house. HTML is the skeleton and walls — it decides where the rooms are before any paint, furniture or decoration goes in."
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
    "Line 1: <h1>Main title</h1> — h1 = the one main title. Use it once per page.",
    "Line 2: <h2>Section</h2> — h2 = a section heading, smaller than h1. You can have many.",
    "Line 3: <p>Normal text with <strong>bold</strong> and <em>italic</em>.</p> — A paragraph; strong makes bold text and em makes italic text inside it."
   ],
   "remember": "Only one h1 per page is best practice.",
   "watch": "Do not skip heading levels for looks — CSS does looks.",
   "mistake": "Using <br> everywhere instead of paragraphs.",
   "challenge": "Write h1, h2 and a paragraph about your goal.",
   "hint": "Follow the example order.",
   "solution": "<h1>My Goal</h1><h2>Why</h2><p>To build apps.</p>",
   "level": "Beginner",
   "minutes": 15,
   "intro": "h1 to h6 give your page structure for readers and Google. In this lesson you will learn heading, semantic, see working code, and try it yourself in the Code Space.",
   "start": "HTML is where every page begins, so take this slowly and type every example yourself. h1 to h6 give your page structure for readers and Google. The key words in this lesson are heading, semantic — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Only one h1 per page is best practice.",
   "think": "Headings are newspaper headlines — biggest first."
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
    "Line 1: <a href=\"https://example.com\">Visit</a> — An a tag is a link. href is the address it goes to; 'Visit' is the clickable text.",
    "Line 2: <img src=\"photo.jpg\" alt=\"My photo\" width=\"200\"> — An img shows a picture. src is the file, alt describes it for screen readers, width sets its size."
   ],
   "remember": "Always write alt text — screen readers need it.",
   "watch": "Broken image icon usually means wrong src path.",
   "mistake": "Forgetting quotes around the URL.",
   "challenge": "Add a link to your favourite site.",
   "hint": "href holds the full https address.",
   "solution": "<a href=\"https://youtube.com\">YouTube</a>",
   "level": "Beginner",
   "minutes": 20,
   "intro": "Links connect pages; images make pages human. In this lesson you will learn href, alt, see working code, and try it yourself in the Code Space.",
   "start": "HTML is where every page begins, so take this slowly and type every example yourself. Links connect pages; images make pages human. The key words in this lesson are href, alt — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Always write alt text — screen readers need it.",
   "think": "A link is a door; an image is a picture on the wall."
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
    "Line 1: <ul> — ul opens a bullet (unordered) list.",
    "Line 2: <li>HTML</li> — li is one list item — here, HTML.",
    "Line 3: <li>CSS</li> — Another list item: CSS.",
    "Line 4: <li>JavaScript</li> — Another list item: JavaScript.",
    "Line 5: </ul> — Closes the bullet list.",
    "Line 6: <ol><li>Wake</li><li>Code</li></ol> — ol is a numbered list; its two li items show as 1. Wake, 2. Code."
   ],
   "remember": "li must live inside ul or ol.",
   "watch": "Tables are not for page layout anymore.",
   "mistake": "Putting text directly inside ul without li.",
   "challenge": "Make a list of 4 skills you want.",
   "hint": "One li per skill.",
   "solution": "<ul><li>HTML</li><li>CSS</li><li>JS</li><li>Python</li></ul>",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Use ul/ol for lists, table only for real grid data. In this lesson you will learn ul, li, see working code, and try it yourself in the Code Space.",
   "start": "HTML is where every page begins, so take this slowly and type every example yourself. Use ul/ol for lists, table only for real grid data. The key words in this lesson are ul, li — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: li must live inside ul or ol.",
   "think": "A list is a shopping list; a table is a timetable grid."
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
    "Line 1: <form> — form opens a form — a group of inputs the user fills in.",
    "Line 2: <label>Name <input type=\"text\" placeholder=\"Your name\"></label> — label names the field; input type=text is a one-line typing box; placeholder is the grey hint text.",
    "Line 3: <label>Email <input type=\"email\"></label> — type=email gives an email keyboard on phones and basic email checking.",
    "Line 4: <button>Send</button> — A button inside a form sends (submits) the form when clicked.",
    "Line 5: </form> — Closes the form."
   ],
   "remember": "type=email gives free validation on phones.",
   "watch": "Inputs without labels are hard to use.",
   "mistake": "Using type=text for passwords — use type=password.",
   "challenge": "Add a password field and a message textarea.",
   "hint": "<textarea></textarea> is multi-line.",
   "solution": "<input type=\"password\">\n<textarea placeholder=\"Message\"></textarea>",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Forms collect names, emails, messages — every login uses one. In this lesson you will learn input, label, see working code, and try it yourself in the Code Space.",
   "start": "HTML is where every page begins, so take this slowly and type every example yourself. Forms collect names, emails, messages — every login uses one. The key words in this lesson are input, label — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: type=email gives free validation on phones.",
   "think": "A form is a paper questionnaire the browser can submit."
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
    "Line 1: <header><nav>Home About</nav></header> — header is the top of the page; nav inside it holds the menu links.",
    "Line 2: <main><h1>Welcome</h1></main> — main holds the page's main content — here the welcome heading.",
    "Line 3: <footer>© S3 Tech</footer> — footer is the bottom of the page: copyright, links, contact info."
   ],
   "remember": "Use main once per page.",
   "watch": "div works, but semantic tags say more.",
   "mistake": "Nesting footer inside header by accident.",
   "challenge": "Build header, main with h1, footer with your name.",
   "hint": "Copy the skeleton.",
   "solution": "<header>Logo</header><main><h1>Hi</h1></main><footer>Smith</footer>",
   "level": "Intermediate",
   "minutes": 25,
   "intro": "header/nav/main/footer help browsers, Google and accessibility. In this lesson you will learn semantic, nav, see working code, and try it yourself in the Code Space.",
   "start": "HTML is where every page begins, so take this slowly and type every example yourself. header/nav/main/footer help browsers, Google and accessibility. The key words in this lesson are semantic, nav — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Use main once per page.",
   "think": "Semantic tags are labelled rooms: kitchen, bedroom, porch."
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
    "Line 1: <header><h1>Silver Smart Smith</h1></header> — The header shows the profile name as the main heading.",
    "Line 2: <main> — main opens the main content area.",
    "Line 3: <p>Web developer in training.</p> — A paragraph introducing Smith in one line.",
    "Line 4: <ul><li>HTML</li><li>CSS</li></ul> — A bullet list of skills: HTML and CSS.",
    "Line 5: <a href='#'>My work</a> — A link. href='#' is a placeholder address until the real page exists.",
    "Line 6: </main> — Closes the main content area."
   ],
   "remember": "Structure first, styling next track.",
   "watch": "Keep it simple and finished over fancy and broken.",
   "mistake": "Copying code you cannot explain.",
   "challenge": "Finish your profile, then run it in Code Space.",
   "hint": "Use every tag from this track once.",
   "solution": "A complete profile page with header/main/footer.",
   "level": "Advanced",
   "minutes": 25,
   "intro": "Combine headings, image, list, links and form into one page. In this lesson you will learn portfolio, section, see working code, and try it yourself in the Code Space.",
   "start": "HTML is where every page begins, so take this slowly and type every example yourself. Combine headings, image, list, links and form into one page. The key words in this lesson are portfolio, section — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Structure first, styling next track.",
   "think": "Now you assemble the whole house."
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
    "Line 1: h1 { color: blue; font-size: 40px; } — Selects every h1 and makes it blue and 40px tall. Two rules in one block, separated by semicolons.",
    "Line 2: p { color: #333; line-height: 1.6; } — Selects every paragraph: dark grey text (#333) with comfortable line spacing (1.6)."
   ],
   "remember": "End each declaration with a semicolon.",
   "watch": "CSS in <style> or a .css file both work.",
   "mistake": "Writing color = blue instead of color: blue.",
   "challenge": "Make h1 blue and paragraphs grey.",
   "hint": "color: ...;",
   "solution": "h1{color:blue} p{color:gray}",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Selectors pick elements; declarations style them. In this lesson you will learn selector, declaration, see working code, and try it yourself in the Code Space.",
   "start": "CSS is what turns a plain page into something people enjoy looking at, so small styling choices matter a lot here. Selectors pick elements; declarations style them. The key words in this lesson are selector, declaration — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: End each declaration with a semicolon.",
   "think": "CSS is paint and furniture for the HTML house."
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
    "Line 1: body { font-family: Arial, sans-serif; } — Sets the font for the whole page; if Arial is missing, any sans-serif font is used.",
    "Line 2: h1 { color:#1d4ed8; letter-spacing:1px; } — Headings get S3 blue (#1d4ed8) and slightly wider letter spacing.",
    "Line 3: .small { font-size: .9rem; opacity:.7; } — .small is a class: smaller text (.9rem) at 70% opacity — good for captions."
   ],
   "remember": "Use rem so text scales nicely.",
   "watch": "Low contrast text is unreadable — check it.",
   "mistake": "Too many fonts looks messy; use 1-2.",
   "challenge": "Style a heading + paragraph your way.",
   "hint": "Try font-weight:700.",
   "solution": "h1{font-weight:700;color:#1d4ed8}",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Font size, weight, spacing and color decide readability. In this lesson you will learn hex, rem, see working code, and try it yourself in the Code Space.",
   "start": "CSS is what turns a plain page into something people enjoy looking at, so small styling choices matter a lot here. Font size, weight, spacing and color decide readability. The key words in this lesson are hex, rem — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Use rem so text scales nicely.",
   "think": "Typography is the voice of your page."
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
    "Line 1: .card { — .card selects elements with class='card' and opens its style block.",
    "Line 2: padding: 20px; — Padding = space inside the card, between the border and the content.",
    "Line 3: border: 2px solid blue; — A 2px solid blue outline around the card.",
    "Line 4: margin: 16px; — Margin = space outside the card, pushing neighbours away.",
    "Line 5: border-radius: 12px; — Rounds the corners by 12px for a softer look.",
    "Line 6: } — Closes the .card style block."
   ],
   "remember": "Add box-sizing: border-box globally.",
   "watch": "Margin collapses between stacked elements.",
   "mistake": "Confusing padding with margin.",
   "challenge": "Make a card with padding and rounded corners.",
   "hint": "border-radius rounds corners.",
   "solution": ".card{padding:20px;border-radius:12px;background:#eff6ff}",
   "level": "Beginner",
   "minutes": 20,
   "intro": "Spacing bugs almost always live in the box model. In this lesson you will learn padding, margin, see working code, and try it yourself in the Code Space.",
   "start": "CSS is what turns a plain page into something people enjoy looking at, so small styling choices matter a lot here. Spacing bugs almost always live in the box model. The key words in this lesson are padding, margin — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Add box-sizing: border-box globally.",
   "think": "Every element is a box: content, padding, border, margin — like a parcel with bubble wrap."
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
    "Line 1: .row { display:flex; gap:12px; justify-content:space-between; align-items:center; } — display:flex puts children in a row; gap spaces them; space-between pushes them to opposite ends; align-items:center lines them up vertically."
   ],
   "remember": "Flex works on the parent, children follow.",
   "watch": "gap beats margins for spacing rows.",
   "mistake": "Putting display:flex on children instead of parent.",
   "challenge": "Center a box both ways with flex.",
   "hint": "justify + align center.",
   "solution": ".wrap{display:flex;justify-content:center;align-items:center;height:200px}",
   "level": "Beginner",
   "minutes": 20,
   "intro": "Nav bars, cards rows and centering become easy. In this lesson you will learn flex container, justify-content, see working code, and try it yourself in the Code Space.",
   "start": "CSS is what turns a plain page into something people enjoy looking at, so small styling choices matter a lot here. Nav bars, cards rows and centering become easy. The key words in this lesson are flex container, justify-content — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Flex works on the parent, children follow.",
   "think": "Flexbox lines items up like people in a row you can space out."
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
    "Line 1: .grid { display:grid; grid-template-columns: repeat(3,1fr); gap:16px; } — display:grid makes a grid; repeat(3,1fr) = three equal columns; gap is the space between cells."
   ],
   "remember": "1fr 1fr 1fr = three equal columns.",
   "watch": "Grid = 2D, Flex = 1D. Use both.",
   "mistake": "Forgetting gap makes cards touch.",
   "challenge": "Make a 2-column grid of 4 boxes.",
   "hint": "repeat(2,1fr).",
   "solution": ".grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Galleries and dashboards love grid. In this lesson you will learn grid-template-columns, fr, see working code, and try it yourself in the Code Space.",
   "start": "CSS is what turns a plain page into something people enjoy looking at, so small styling choices matter a lot here. Galleries and dashboards love grid. The key words in this lesson are grid-template-columns, fr — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: 1fr 1fr 1fr = three equal columns.",
   "think": "Grid is graph paper — rows and columns you design."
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
    "Line 1: @media (max-width: 640px) { — Media query: these rules only apply on screens 640px wide or smaller (phones).",
    "Line 2: .grid { grid-template-columns: 1fr; } — On phones the grid becomes one column, so cards stack vertically.",
    "Line 3: h1 { font-size: 28px; } — Headings shrink to 28px so they fit small screens.",
    "Line 4: } — Closes the media query block."
   ],
   "remember": "Test at 360px wide — real phones.",
   "watch": "Fixed pixel widths break small screens.",
   "mistake": "Designing desktop-only then shrinking.",
   "challenge": "Make grid 1 column under 640px.",
   "hint": "Use max-width media query.",
   "solution": "@media(max-width:640px){.grid{grid-template-columns:1fr}}",
   "level": "Intermediate",
   "minutes": 25,
   "intro": "Most visitors are on phones — design mobile first. In this lesson you will learn media query, breakpoint, see working code, and try it yourself in the Code Space.",
   "start": "CSS is what turns a plain page into something people enjoy looking at, so small styling choices matter a lot here. Most visitors are on phones — design mobile first. The key words in this lesson are media query, breakpoint — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Test at 360px wide — real phones.",
   "think": "Your page must dress for phone, tablet and desktop."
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
    "Line 1: button { transition: .25s; } — transition makes style changes animate smoothly over .25 seconds instead of snapping.",
    "Line 2: button:hover { transform: translateY(-2px); background:#1d4ed8; color:white; } — On hover the button lifts 2px, turns blue, and its text turns white."
   ],
   "remember": "Animate transform/opacity — they are fast.",
   "watch": "Too much motion annoys; keep it subtle.",
   "mistake": "Animating width causes jank.",
   "challenge": "Add hover lift to a card.",
   "hint": "transition + transform.",
   "solution": ".card{transition:.25s}.card:hover{transform:scale(1.03)}",
   "level": "Intermediate",
   "minutes": 25,
   "intro": "Small hover effects make buttons feel alive. In this lesson you will learn transition, transform, see working code, and try it yourself in the Code Space.",
   "start": "CSS is what turns a plain page into something people enjoy looking at, so small styling choices matter a lot here. Small hover effects make buttons feel alive. The key words in this lesson are transition, transform — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Animate transform/opacity — they are fast.",
   "think": "Motion guides the eye like a wave of the hand."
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
    "Line 1: :root { --blue:#2563eb; --bg:#ffffff; } — CSS variables: --blue and --bg store reusable values on :root (the whole page).",
    "Line 2: body { background:var(--bg); } — The body background uses the --bg variable with var().",
    "Line 3: .dark { --bg:#0b1226; color:white; } — Adding class='dark' swaps --bg to dark navy and text to white — instant dark mode."
   ],
   "remember": "Change variables, whole theme follows.",
   "watch": "Define variables on :root.",
   "mistake": "Hard-coding same color 50 times.",
   "challenge": "Create --brand and use it on h1 and button.",
   "hint": "var(--brand).",
   "solution": ":root{--brand:#2563eb} h1{color:var(--brand)}",
   "level": "Advanced",
   "minutes": 25,
   "intro": "Variables make theme switching (like this site) easy. In this lesson you will learn variable, var(), see working code, and try it yourself in the Code Space.",
   "start": "CSS is what turns a plain page into something people enjoy looking at, so small styling choices matter a lot here. Variables make theme switching (like this site) easy. The key words in this lesson are variable, var() — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Change variables, whole theme follows.",
   "think": "CSS variables are named paint pots you reuse everywhere."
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
    "Line 1: console.log('Hello from JavaScript'); — console.log prints text to the console — your first debugging tool.",
    "Line 2: console.log(2 + 3); — It also does maths: this prints 5."
   ],
   "remember": "Strings use quotes; numbers do not.",
   "watch": "Semicolons end statements.",
   "mistake": "Forgetting quotes makes JS hunt for a variable.",
   "challenge": "Log your name and age.",
   "hint": "console.log('...')",
   "solution": "console.log('Smith', 25);",
   "level": "Beginner",
   "minutes": 15,
   "intro": "console.log prints messages so you can see your code think. In this lesson you will learn console, statement, see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. console.log prints messages so you can see your code think. The key words in this lesson are console, statement — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Strings use quotes; numbers do not.",
   "think": "JS is the electricity — it makes the house do things."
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
    "Line 1: let score = 0; — let creates a variable named score starting at 0. let values can change.",
    "Line 2: score = score + 10; — Adds 10 to score: score is now 10.",
    "Line 3: const name = 'Smith'; — const creates a constant — name can never be reassigned.",
    "Line 4: console.log(name, score); — Prints both values: Smith 10."
   ],
   "remember": "Prefer const; use let when value changes.",
   "watch": "= means assign, not equals.",
   "mistake": "Reassigning a const throws an error.",
   "challenge": "Make price and quantity, log total.",
   "hint": "Multiply them.",
   "solution": "const price=500; const qty=3; console.log(price*qty);",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Store names, scores, prices and reuse them. In this lesson you will learn let, const, see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. Store names, scores, prices and reuse them. The key words in this lesson are let, const — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Prefer const; use let when value changes.",
   "think": "Variables are labelled boxes holding values."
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
    "Line 1: const city = 'Lagos'; — Stores the text 'Lagos' in a constant called city.",
    "Line 2: console.log(`I live in ${city}`); — Backticks make a template string; ${city} inserts the variable's value into the sentence.",
    "Line 3: console.log(typeof 42, typeof '42'); — typeof reveals types: 42 is a number, '42' in quotes is a string."
   ],
   "remember": "Template literals use backticks and ${}.",
   "watch": "'5' + 1 = '51' (text joins).",
   "mistake": "Mixing quotes inside strings carelessly.",
   "challenge": "Greet with name and city using template literal.",
   "hint": "Backtick string.",
   "solution": "const n='Smith'; console.log(`Hi ${n}`);",
   "level": "Beginner",
   "minutes": 20,
   "intro": "JS treats '5' and 5 very differently. In this lesson you will learn string, boolean, see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. JS treats '5' and 5 very differently. The key words in this lesson are string, boolean — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Template literals use backticks and ${}.",
   "think": "Types are kinds of stuff: text, numbers, true/false."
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
    "Line 1: const age = 18; — Stores age as the number 18.",
    "Line 2: if (age >= 18) console.log('Adult'); — if checks a condition: age >= 18 is true, so 'Adult' prints.",
    "Line 3: else console.log('Minor'); — else runs only when the if condition is false."
   ],
   "remember": "Use === not == for comparisons.",
   "watch": "Every if needs parentheses.",
   "mistake": "Using = inside if assigns instead of compares.",
   "challenge": "Check if score >= 50 prints Pass else Fail.",
   "hint": "if/else.",
   "solution": "const s=70; console.log(s>=50?'Pass':'Fail');",
   "level": "Beginner",
   "minutes": 20,
   "intro": "Decisions: logged in? passed? discount? In this lesson you will learn condition, === , see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. Decisions: logged in? passed? discount? The key words in this lesson are condition, ===  — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Use === not == for comparisons.",
   "think": "Conditionals are traffic lights — go one way or another."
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
    "Line 1: for (let i = 1; i <= 5; i++) { — for loop: start i at 1, keep going while i <= 5, add 1 each round (i++).",
    "Line 2: console.log('Round', i); — Prints Round 1, Round 2 … up to Round 5.",
    "Line 3: } — Closes the loop block."
   ],
   "remember": "i++ means i = i + 1.",
   "watch": "Infinite loops freeze the page.",
   "mistake": "Forgetting i++ in while loops.",
   "challenge": "Print even numbers 2 to 10.",
   "hint": "i += 2.",
   "solution": "for(let i=2;i<=10;i+=2) console.log(i);",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Process lists without copying code 100 times. In this lesson you will learn iteration, counter, see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. Process lists without copying code 100 times. The key words in this lesson are iteration, counter — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: i++ means i = i + 1.",
   "think": "A loop is a washing machine cycle — repeat until done."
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
    "Line 1: function greet(name) { — Declares a function called greet that accepts one input, name.",
    "Line 2: return 'Hello ' + name; — return sends back the greeting text to whoever called the function.",
    "Line 3: } — Closes the function.",
    "Line 4: console.log(greet('Smith')); — Calls greet('Smith') and prints the returned 'Hello Smith'."
   ],
   "remember": "return sends value out; console.log just shows.",
   "watch": "Functions do nothing until called.",
   "mistake": "Forgetting return gives undefined.",
   "challenge": "Write add(a,b) returning sum.",
   "hint": "return a+b.",
   "solution": "function add(a,b){return a+b} console.log(add(2,3));",
   "level": "Intermediate",
   "minutes": 25,
   "intro": "Write once, call many times with different ingredients. In this lesson you will learn parameter, return, see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. Write once, call many times with different ingredients. The key words in this lesson are parameter, return — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: return sends value out; console.log just shows.",
   "think": "A function is a recipe you can cook again and again."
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
    "Line 1: const skills = ['HTML','CSS','JS']; — An array: an ordered list of three skills in square brackets.",
    "Line 2: const user = { name:'Smith', level:3 }; — An object: named values (name, level) describing one user.",
    "Line 3: console.log(skills[0], user.name); — skills[0] is the first item (counting starts at 0); user.name reads the object's name."
   ],
   "remember": "First index is 0, not 1.",
   "watch": "map/filter transform arrays cleanly.",
   "mistake": "skills[3] is undefined when length is 3.",
   "challenge": "Log second skill and user level.",
   "hint": "Index 1.",
   "solution": "console.log(skills[1], user.level);",
   "level": "Intermediate",
   "minutes": 25,
   "intro": "Real data arrives as arrays of objects. In this lesson you will learn array, object, see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. Real data arrives as arrays of objects. The key words in this lesson are array, object — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: First index is 0, not 1.",
   "think": "Arrays are shopping lists; objects are ID cards with fields."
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
    "Line 1: document.querySelector('#btn') — Finds the element with id='btn' in the page (the DOM).",
    "Line 2: .addEventListener('click', () => { — Listens for a click on it; the arrow function runs when clicked.",
    "Line 3: document.querySelector('#msg').textContent = 'Clicked!'; — Finds id='msg' and changes its text to 'Clicked!'.",
    "Line 4: }); — Closes the click listener."
   ],
   "remember": "querySelector uses CSS selector syntax.",
   "watch": "Script must load after elements exist.",
   "mistake": "Wrong id selector = null error.",
   "challenge": "Make a counter button +1 each click.",
   "hint": "Keep a count variable.",
   "solution": "let c=0; btn.onclick=()=>msg.textContent=++c;",
   "level": "Intermediate",
   "minutes": 25,
   "intro": "Buttons, menus, forms — all DOM + events. In this lesson you will learn DOM, event, see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. Buttons, menus, forms — all DOM + events. The key words in this lesson are DOM, event — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: querySelector uses CSS selector syntax.",
   "think": "The DOM is the page as objects JS can grab and change."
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
    "Line 1: async function load() { — async marks a function that can wait for slow things like network requests.",
    "Line 2: const res = await fetch('https://api.example.com/data'); — await fetch asks the API for data and waits; res is the response.",
    "Line 3: const data = await res.json(); — Reads the response body as JSON data.",
    "Line 4: console.log(data); — Prints the data so you can inspect it.",
    "Line 5: } — Closes the function."
   ],
   "remember": "await only inside async functions.",
   "watch": "Always handle errors with try/catch.",
   "mistake": "Forgetting await logs a Promise.",
   "challenge": "Fetch a joke API and log it (in Code Space).",
   "hint": "await fetch then .json().",
   "solution": "See lesson code with a real public API URL.",
   "level": "Advanced",
   "minutes": 25,
   "intro": "APIs give weather, jokes, exchange rates and more. In this lesson you will learn API, Promise, see working code, and try it yourself in the Code Space.",
   "start": "JavaScript is what makes a page react, calculate and change, so understanding this lesson unlocks real interactivity. APIs give weather, jokes, exchange rates and more. The key words in this lesson are API, Promise — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: await only inside async functions.",
   "think": "fetch is ordering food — you wait, then it arrives."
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
    "Line 1: print('Hello from Python') — print shows text on screen — Python's way of speaking.",
    "Line 2: print(2 + 3) — Python does the maths first, then prints 5."
   ],
   "remember": "No semicolons needed.",
   "watch": "Indentation matters in Python.",
   "mistake": "Missing closing quote.",
   "challenge": "Print your name and dream job.",
   "hint": "Two print lines.",
   "solution": "print('Smith'); print('Developer')",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Great first language and backend powerhouse. In this lesson you will learn print, syntax, see working code, and try it yourself in the Code Space.",
   "start": "Python reads almost like plain English, which makes it perfect for learning programming ideas without fighting the language. Great first language and backend powerhouse. The key words in this lesson are print, syntax — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: No semicolons needed.",
   "think": "Python reads almost like English — print() speaks."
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
    "Line 1: name = input('Your name? ') — input asks the user a question and stores their typed answer in name.",
    "Line 2: print(f'Welcome, {name}!') — An f-string: the f before the quotes lets {name} insert the variable into the text."
   ],
   "remember": "input always returns text (string).",
   "watch": "Convert with int() for maths.",
   "mistake": "Adding text + number errors.",
   "challenge": "Ask age, print age next year.",
   "hint": "int(age)+1.",
   "solution": "age=int(input('Age? ')); print(age+1)",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Programs become conversations. In this lesson you will learn input, f-string, see working code, and try it yourself in the Code Space.",
   "start": "Python reads almost like plain English, which makes it perfect for learning programming ideas without fighting the language. Programs become conversations. The key words in this lesson are input, f-string — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: input always returns text (string).",
   "think": "input() asks the user a question."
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
    "Line 1: for i in range(1, 6): — for loop over range(1,6): i becomes 1,2,3,4,5 (the end number is excluded).",
    "Line 2: print(i) — Prints each number on its own line (indented = inside the loop).",
    "Line 3: score = 70 — Stores score as 70.",
    "Line 4: print('Pass' if score >= 50 else 'Fail') — A one-line if/else: prints 'Pass' because 70 >= 50."
   ],
   "remember": "Indent blocks with 4 spaces.",
   "watch": "range(1,6) stops before 6.",
   "mistake": "Mixing tabs and spaces.",
   "challenge": "Print 1..10, skip 5 with continue.",
   "hint": "if i==5: continue.",
   "solution": "for i in range(1,11):\n if i==5: continue\n print(i)",
   "level": "Beginner",
   "minutes": 20,
   "intro": "Decisions and repetition, cleanly. In this lesson you will learn elif, range, see working code, and try it yourself in the Code Space.",
   "start": "Python reads almost like plain English, which makes it perfect for learning programming ideas without fighting the language. Decisions and repetition, cleanly. The key words in this lesson are elif, range — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Indent blocks with 4 spaces.",
   "think": "Same traffic lights, Python style with colons."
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
    "Line 1: skills = ['HTML','CSS'] — A list of two skills in square brackets.",
    "Line 2: skills.append('Python') — append adds 'Python' to the end of the list.",
    "Line 3: def greet(n): return f'Hi {n}' — Defines a small function greet that returns an f-string greeting.",
    "Line 4: print(skills, greet('Smith')) — Prints the full list and the result of greet('Smith')."
   ],
   "remember": "append adds to list end.",
   "watch": "def defines a function.",
   "mistake": "IndexError when index too big.",
   "challenge": "Make dict of you, print one value.",
   "hint": "user['name'].",
   "solution": "me={'name':'Smith'}; print(me['name'])",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Organise data and reuse code. In this lesson you will learn list, dict, see working code, and try it yourself in the Code Space.",
   "start": "Python reads almost like plain English, which makes it perfect for learning programming ideas without fighting the language. Organise data and reuse code. The key words in this lesson are list, dict — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: append adds to list end.",
   "think": "Lists are shelves; dicts are labelled drawers."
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
    "Line 1: import math — import loads Python's built-in math module.",
    "Line 2: print(math.sqrt(16)) — math.sqrt(16) is the square root: prints 4.0.",
    "Line 3: try: — try starts a risky block — code that might fail.",
    "Line 4: x = int('abc') — int('abc') fails because 'abc' is not a number.",
    "Line 5: except ValueError: — except catches that specific error (ValueError) instead of crashing.",
    "Line 6: print('Not a number') — Runs when the error happens: prints a friendly message."
   ],
   "remember": "import at top of file.",
   "watch": "Handle errors users can cause.",
   "mistake": "Bare except hides real bugs.",
   "challenge": "Use random to roll a dice.",
   "hint": "random.randint(1,6).",
   "solution": "import random; print(random.randint(1,6))",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Read files, handle errors, import power. In this lesson you will learn module, try/except, see working code, and try it yourself in the Code Space.",
   "start": "Python reads almost like plain English, which makes it perfect for learning programming ideas without fighting the language. Read files, handle errors, import power. The key words in this lesson are module, try/except — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: import at top of file.",
   "think": "Modules are toolboxes others built for you."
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
    "Line 1: class User: — class User is a blueprint for creating user objects.",
    "Line 2: def __init__(self, name): — __init__ runs when a user is created; it receives the name.",
    "Line 3: self.name = name — self.name stores the name on this particular user.",
    "Line 4: def hello(self): — Defines a hello method (a function inside a class).",
    "Line 5: return f'Hi {self.name}' — Returns a greeting using the stored name.",
    "Line 6: print(User('Smith').hello()) — Creates a User('Smith'), calls hello(), and prints 'Hi Smith'."
   ],
   "remember": "__init__ runs on creation.",
   "watch": "Methods take self first.",
   "mistake": "Forgetting self in method def.",
   "challenge": "Make Product class with price.",
   "hint": "Store in __init__.",
   "solution": "class Product:\n def __init__(s,n,p): s.n,s.p=n,p",
   "level": "Intermediate",
   "minutes": 25,
   "intro": "Model users, products, accounts. In this lesson you will learn class, self, see working code, and try it yourself in the Code Space.",
   "start": "Python reads almost like plain English, which makes it perfect for learning programming ideas without fighting the language. Model users, products, accounts. The key words in this lesson are class, self — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: __init__ runs on creation.",
   "think": "A class is a cookie cutter; objects are cookies."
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
    "Line 1: from fastapi import FastAPI — Imports FastAPI, the framework for building APIs in Python.",
    "Line 2: app = FastAPI() — Creates the app — your API application.",
    "Line 3: @app.get('/') — Decorator: 'when someone GETs the / address, run the next function'.",
    "Line 4: def home(): — The home function handles that request.",
    "Line 5: return {'message':'S3 Tech API'} — Returning a dict sends it as JSON: {\"message\": \"S3 Tech API\"}."
   ],
   "remember": "Return dicts — framework makes JSON.",
   "watch": "Run locally with uvicorn.",
   "mistake": "Exposing debug mode in production.",
   "challenge": "Add /about route returning your name.",
   "hint": "Copy @app.get pattern.",
   "solution": "@app.get('/about')\ndef about(): return {'name':'Smith'}",
   "level": "Advanced",
   "minutes": 25,
   "intro": "APIs, dashboards, automation backends. In this lesson you will learn route, endpoint, see working code, and try it yourself in the Code Space.",
   "start": "Python reads almost like plain English, which makes it perfect for learning programming ideas without fighting the language. APIs, dashboards, automation backends. The key words in this lesson are route, endpoint — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Return dicts — framework makes JSON.",
   "think": "Flask/FastAPI turn Python into a web server."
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
    "Line 1: function Welcome() { — A component is just a function; Welcome is its name (capital letter = component).",
    "Line 2: return <h1>Welcome to S3 Tech</h1>; — It returns JSX — HTML-like code inside JavaScript.",
    "Line 3: } — Closes the component function."
   ],
   "remember": "Component names start Capital.",
   "watch": "JSX uses className not class.",
   "mistake": "Returning two root elements without wrapper.",
   "challenge": "Make a Footer component.",
   "hint": "function Footer(){return ...}",
   "solution": "function Footer(){return <footer>© S3</footer>}",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Reuse buttons, cards, navbars everywhere. In this lesson you will learn component, JSX, see working code, and try it yourself in the Code Space.",
   "start": "React is how modern frontends are built from reusable pieces, so this lesson is a step toward real apps. Reuse buttons, cards, navbars everywhere. The key words in this lesson are component, JSX — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Component names start Capital.",
   "think": "Components are LEGO bricks for interfaces."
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
    "Line 1: function Card({title, price}) { — Card receives props — inputs named title and price, unpacked in the brackets.",
    "Line 2: return <div>{title} — ₦{price}</div>; — Displays the title and price; { } inserts JavaScript values into JSX.",
    "Line 3: } — Closes the component function.",
    "Line 4: // <Card title='Shoes' price={5000} /> — A comment showing how to use it: pass title and price like HTML attributes."
   ],
   "remember": "Props are read-only.",
   "watch": "Curly braces embed JS in JSX.",
   "mistake": "Forgetting braces around numbers.",
   "challenge": "Card with name and role props.",
   "hint": "Two props.",
   "solution": "function Card({name,role}){return <p>{name}: {role}</p>}",
   "level": "Beginner",
   "minutes": 15,
   "intro": "One card component, many products. In this lesson you will learn props, destructuring, see working code, and try it yourself in the Code Space.",
   "start": "React is how modern frontends are built from reusable pieces, so this lesson is a step toward real apps. One card component, many products. The key words in this lesson are props, destructuring — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Props are read-only.",
   "think": "Props are ingredients handed to a recipe."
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
    "Line 1: const [count, setCount] = useState(0); — useState creates state: count is the value (starts 0), setCount changes it.",
    "Line 2: <button onClick={() => setCount(count+1)}>{count}</button> — Clicking calls setCount(count+1); React re-renders showing the new count."
   ],
   "remember": "Never mutate state directly; use setter.",
   "watch": "Hooks at top level only.",
   "mistake": "count++ does not re-render.",
   "challenge": "Toggle dark/light text with state.",
   "hint": "Boolean state.",
   "solution": "const [dark,setDark]=useState(false);",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Counters, toggles, forms all need state. In this lesson you will learn state, hook, see working code, and try it yourself in the Code Space.",
   "start": "React is how modern frontends are built from reusable pieces, so this lesson is a step toward real apps. Counters, toggles, forms all need state. The key words in this lesson are state, hook — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Never mutate state directly; use setter.",
   "think": "State is component memory that re-renders UI."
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
    "Line 1: {skills.map(s => <li key={s}>{s}</li>)} — map turns each skill into an li; key helps React track items when the list changes."
   ],
   "remember": "Keys help React track items.",
   "watch": "Index as key is last resort.",
   "mistake": "Missing key warning in console.",
   "challenge": "Map 3 projects to cards.",
   "hint": "projects.map(p=>...)",
   "solution": "{projects.map(p=><div key={p.id}>{p.name}</div>)}",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Real apps are mostly lists of data. In this lesson you will learn key, controlled input, see working code, and try it yourself in the Code Space.",
   "start": "React is how modern frontends are built from reusable pieces, so this lesson is a step toward real apps. Real apps are mostly lists of data. The key words in this lesson are key, controlled input — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Keys help React track items.",
   "think": "Render lists by mapping data to components."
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
    "Line 1: useEffect(() => { — useEffect runs code after the component appears on screen.",
    "Line 2: fetch('/api/users').then(r=>r.json()).then(setUsers); — Fetches users from the API, converts to JSON, stores them with setUsers.",
    "Line 3: }, []); — The empty [] means: run this effect only once, on first load."
   ],
   "remember": "Empty [] = run once on mount.",
   "watch": "Clean up subscriptions.",
   "mistake": "Infinite loop when deps wrong.",
   "challenge": "Explain when effect with [id] reruns.",
   "hint": "When id changes.",
   "solution": "It reruns whenever id changes.",
   "level": "Advanced",
   "minutes": 20,
   "intro": "Load API data, set titles, subscribe. In this lesson you will learn useEffect, router, see working code, and try it yourself in the Code Space.",
   "start": "React is how modern frontends are built from reusable pieces, so this lesson is a step toward real apps. Load API data, set titles, subscribe. The key words in this lesson are useEffect, router — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Empty [] = run once on mount.",
   "think": "useEffect runs side effects after render."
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
    "Line 1: console.log('Hello from Node'); — Same console.log as the browser — but now running on a server with Node.",
    "Line 2: // run: node app.js — A comment reminding you how to run it: type node app.js in the terminal."
   ],
   "remember": "Same JS, new superpowers: files, servers.",
   "watch": "Browser APIs like document do not exist.",
   "mistake": "Using window in Node errors.",
   "challenge": "Print a greeting with your name.",
   "hint": "console.log.",
   "solution": "console.log('S3 Tech server starting');",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Your WhatsApp bot already runs on Node! In this lesson you will learn runtime, npm, see working code, and try it yourself in the Code Space.",
   "start": "This is backend territory: the server side that powers logins, data and APIs behind the scenes. Your WhatsApp bot already runs on Node! The key words in this lesson are runtime, npm — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Same JS, new superpowers: files, servers.",
   "think": "Node lets JS leave the browser and run anywhere."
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
    "Line 1: const express = require('express'); — Loads the Express library so you can build a server quickly.",
    "Line 2: const app = express(); — Creates your Express app.",
    "Line 3: app.get('/', (req,res)=>res.send('S3 Tech')); — A route: when someone visits /, reply with the text 'S3 Tech'.",
    "Line 4: app.listen(3000); — Starts the server listening on port 3000."
   ],
   "remember": "app.listen starts the server.",
   "watch": "Install express via npm first.",
   "mistake": "Port already in use error.",
   "challenge": "Add /about route.",
   "hint": "app.get('/about',...).",
   "solution": "app.get('/about',(q,s)=>s.send('About S3'));",
   "level": "Beginner",
   "minutes": 15,
   "intro": "APIs in a few lines. In this lesson you will learn route, middleware, see working code, and try it yourself in the Code Space.",
   "start": "This is backend territory: the server side that powers logins, data and APIs behind the scenes. APIs in a few lines. The key words in this lesson are route, middleware — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: app.listen starts the server.",
   "think": "Express is a receptionist routing visitors to handlers."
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
    "Line 1: app.get('/api/users', (req,res)=>{ — A GET route for /api/users — the address apps call to fetch users.",
    "Line 2: res.json([{id:1,name:'Smith'}]); — res.json sends data as JSON: a list with one user object.",
    "Line 3: }); — Closes the route handler."
   ],
   "remember": "Use correct status codes.",
   "watch": "Validate input before saving.",
   "mistake": "Sending HTML where JSON expected.",
   "challenge": "POST /api/users echo body.",
   "hint": "express.json() middleware.",
   "solution": "app.use(express.json()); app.post('/api/users',(q,s)=>s.status(201).json(q.body));",
   "level": "Beginner",
   "minutes": 20,
   "intro": "Frontend and backend speak JSON. In this lesson you will learn JSON, status code, see working code, and try it yourself in the Code Space.",
   "start": "This is backend territory: the server side that powers logins, data and APIs behind the scenes. Frontend and backend speak JSON. The key words in this lesson are JSON, status code — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Use correct status codes.",
   "think": "REST is a menu: GET read, POST create, PUT update, DELETE remove."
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
    "Line 1: const users = await db.query('SELECT * FROM users'); — Runs a SQL query on the database and awaits the result into users.",
    "Line 2: res.json(users); — Sends those users back as JSON."
   ],
   "remember": "Use parameterised queries — stop SQL injection.",
   "watch": "Never trust client input.",
   "mistake": "String-building SQL queries.",
   "challenge": "Explain why ? placeholders are safer.",
   "hint": "They separate code from data.",
   "solution": "Placeholders prevent injection attacks.",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Users, orders, posts live in DB. In this lesson you will learn query, ORM, see working code, and try it yourself in the Code Space.",
   "start": "This is backend territory: the server side that powers logins, data and APIs behind the scenes. Users, orders, posts live in DB. The key words in this lesson are query, ORM — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Use parameterised queries — stop SQL injection.",
   "think": "Backend + database = memory that survives restarts."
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
    "Line 1: const hash = await bcrypt.hash(password, 10); — bcrypt.hash scrambles the password into a hash; 10 is the strength. Never store plain passwords.",
    "Line 2: // store hash, compare on login — A comment: save the hash in the database and compare hashes at login."
   ],
   "remember": "Hash + salt with bcrypt.",
   "watch": "Tokens expire; keep secrets in env vars.",
   "mistake": "Logging passwords.",
   "challenge": "List 3 auth rules from lesson.",
   "hint": "Hash, expire, env secret.",
   "solution": "Hash passwords; expire tokens; secrets in env.",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Never store plain passwords. Ever. In this lesson you will learn hash, JWT, see working code, and try it yourself in the Code Space.",
   "start": "This is backend territory: the server side that powers logins, data and APIs behind the scenes. Never store plain passwords. Ever. The key words in this lesson are hash, JWT — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Hash + salt with bcrypt.",
   "think": "Auth proves who you are; hashing protects passwords."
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
    "Line 1: const port = process.env.PORT || 3000; — Reads the port from environment variables (hosts like Railway set it), defaulting to 3000.",
    "Line 2: app.listen(port); — Starts the server on that port."
   ],
   "remember": ".env locally, host settings in production.",
   "watch": "Rotate leaked secrets immediately.",
   "mistake": "Committing .env to GitHub.",
   "challenge": "Write .gitignore line for .env.",
   "hint": "Just .env.",
   "solution": ".env",
   "level": "Advanced",
   "minutes": 25,
   "intro": "Tokens and DB URLs never go in code/GitHub. In this lesson you will learn env var, CORS, see working code, and try it yourself in the Code Space.",
   "start": "This is backend territory: the server side that powers logins, data and APIs behind the scenes. Tokens and DB URLs never go in code/GitHub. The key words in this lesson are env var, CORS — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: .env locally, host settings in production.",
   "think": "Env vars are secret notes the server reads at start."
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
    "Line 1: CREATE TABLE users ( — CREATE TABLE makes a new table called users.",
    "Line 2: id INTEGER PRIMARY KEY, — id is a whole number and the PRIMARY KEY — each row's unique ID.",
    "Line 3: name TEXT, email TEXT — Two text columns: name and email.",
    "Line 4: ); — Closes the column list and ends the statement with a semicolon."
   ],
   "remember": "Every table needs a primary key.",
   "watch": "Types keep data clean.",
   "mistake": "Storing lists in one cell.",
   "challenge": "Design products table columns.",
   "hint": "id,name,price,stock.",
   "solution": "id, name, price, stock, created_at",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Users table: id, name, email per row. In this lesson you will learn row, primary key, see working code, and try it yourself in the Code Space.",
   "start": "Databases are where apps keep their memory, and SQL is the language you use to ask them questions. Users table: id, name, email per row. The key words in this lesson are row, primary key — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Every table needs a primary key.",
   "think": "A table is a spreadsheet with strict rules."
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
    "Line 1: SELECT name, email FROM users — SELECT chooses which columns to show: name and email, from the users table.",
    "Line 2: WHERE id > 10 — WHERE filters rows: only users whose id is greater than 10.",
    "Line 3: ORDER BY name ASC LIMIT 5; — ORDER BY sorts A–Z by name; LIMIT 5 returns just the first five."
   ],
   "remember": "SELECT * is fine learning, name columns in apps.",
   "watch": "Quotes for text, none for numbers.",
   "mistake": "Forgetting WHERE updates everyone.",
   "challenge": "Users named Smith, sorted.",
   "hint": "WHERE name='Smith'.",
   "solution": "SELECT * FROM users WHERE name='Smith' ORDER BY id;",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Filter, sort, limit results. In this lesson you will learn WHERE, ORDER BY, see working code, and try it yourself in the Code Space.",
   "start": "Databases are where apps keep their memory, and SQL is the language you use to ask them questions. Filter, sort, limit results. The key words in this lesson are WHERE, ORDER BY — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: SELECT * is fine learning, name columns in apps.",
   "think": "SELECT asks questions of your data."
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
    "Line 1: INSERT INTO users(name,email) VALUES('Smith','s@x.com'); — INSERT adds a new row: name 'Smith', email 's@x.com'.",
    "Line 2: UPDATE users SET name='Silver' WHERE id=1; — UPDATE changes existing rows — WHERE id=1 makes sure only that user is renamed."
   ],
   "remember": "Always WHERE on UPDATE/DELETE.",
   "watch": "Test SELECT before DELETE.",
   "mistake": "DELETE without WHERE empties table.",
   "challenge": "Delete user id 5 safely.",
   "hint": "WHERE id=5.",
   "solution": "DELETE FROM users WHERE id=5;",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "The four things every app does to data. In this lesson you will learn INSERT, UPDATE, see working code, and try it yourself in the Code Space.",
   "start": "Databases are where apps keep their memory, and SQL is the language you use to ask them questions. The four things every app does to data. The key words in this lesson are INSERT, UPDATE — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Always WHERE on UPDATE/DELETE.",
   "think": "CRUD: create, read, update, delete."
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
    "Line 1: SELECT orders.id, users.name — Selects the order id and the customer's name.",
    "Line 2: FROM orders JOIN users — FROM orders JOIN users combines the two tables.",
    "Line 3: ON orders.user_id = users.id; — ON says how they match: each order's user_id equals a user's id."
   ],
   "remember": "Design relationships before code.",
   "watch": "Duplicate rows mean join condition wrong.",
   "mistake": "Joining without ON explodes rows.",
   "challenge": "Blog: posts + authors join.",
   "hint": "posts.author_id=users.id.",
   "solution": "SELECT posts.title, users.name FROM posts JOIN users ON posts.author_id=users.id;",
   "level": "Advanced",
   "minutes": 20,
   "intro": "Orders know user_id; JOIN shows names. In this lesson you will learn foreign key, JOIN, see working code, and try it yourself in the Code Space.",
   "start": "Databases are where apps keep their memory, and SQL is the language you use to ask them questions. Orders know user_id; JOIN shows names. The key words in this lesson are foreign key, JOIN — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Design relationships before code.",
   "think": "JOIN stitches tables like matching puzzle pieces."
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
    "Line 1: git init — git init turns this folder into a Git repository.",
    "Line 2: git add . — git add . stages every changed file, ready to save.",
    "Line 3: git commit -m 'First version' — git commit saves a snapshot with the message 'First version'."
   ],
   "remember": "Commit small and often, clear messages.",
   "watch": ".gitignore secrets and node_modules.",
   "mistake": "Committing .env secrets.",
   "challenge": "Write a good commit message example.",
   "hint": "Verb + what.",
   "solution": "Add login form validation",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Commit snapshots you can return to. In this lesson you will learn repo, commit, see working code, and try it yourself in the Code Space.",
   "start": "Git is your safety net as a developer: it saves versions of your work so you can experiment without fear. Commit snapshots you can return to. The key words in this lesson are repo, commit — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Commit small and often, clear messages.",
   "think": "Git is a time machine for code."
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
    "Line 1: git checkout -b feature/menu — Creates and switches to a new branch called feature/menu — a safe copy to work in.",
    "Line 2: # work... — A comment: you edit files here without touching the main version.",
    "Line 3: git checkout main — Switches back to the main branch.",
    "Line 4: git merge feature/menu — Merges the feature branch's work into main."
   ],
   "remember": "Branch per feature.",
   "watch": "Pull before you push.",
   "mistake": "Editing same lines = merge conflict.",
   "challenge": "Name a branch for dark mode.",
   "hint": "feature/dark-mode.",
   "solution": "feature/dark-mode",
   "level": "Beginner",
   "minutes": 15,
   "intro": "Experiment safely, merge when ready. In this lesson you will learn branch, merge, see working code, and try it yourself in the Code Space.",
   "start": "Git is your safety net as a developer: it saves versions of your work so you can experiment without fear. Experiment safely, merge when ready. The key words in this lesson are branch, merge — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Branch per feature.",
   "think": "Branches are parallel drafts of your project."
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
    "Line 1: git remote add origin https://github.com/S3TECH-smith/repo.git — Connects your local repo to its GitHub home (origin). Use your own repo address.",
    "Line 2: git push -u origin main — Pushes your main branch to GitHub; -u remembers the link for future pushes."
   ],
   "remember": "Public repos showcase your skill.",
   "watch": "Never push tokens/passwords.",
   "mistake": "Force-pushing shared branches.",
   "challenge": "Steps to push a new project.",
   "hint": "remote, push.",
   "solution": "git remote add origin URL; git push -u origin main",
   "level": "Intermediate",
   "minutes": 20,
   "intro": "Push to share, pull to sync, PR to review. In this lesson you will learn remote, pull request, see working code, and try it yourself in the Code Space.",
   "start": "Git is your safety net as a developer: it saves versions of your work so you can experiment without fear. Push to share, pull to sync, PR to review. The key words in this lesson are remote, pull request — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Public repos showcase your skill.",
   "think": "GitHub is your code's online home and portfolio."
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
    "Line 1: [build] — The [build] section of netlify.toml tells Netlify how to publish.",
    "Line 2: publish = \"dist\" — publish = 'dist' means: serve the dist folder as the website.",
    "Line 3: # netlify.toml — no build step — A comment: with no build step, Netlify deploys straight from GitHub on every push."
   ],
   "remember": "Check deploy log when builds fail.",
   "watch": "Publish dir must contain index.html.",
   "mistake": "Uploading zip instead of linking repo.",
   "challenge": "Write netlify.toml for dist.",
   "hint": "publish = dist.",
   "solution": "[build]\npublish=\"dist\"",
   "level": "Advanced",
   "minutes": 20,
   "intro": "Your Code Camp goes live this way. In this lesson you will learn publish dir, auto-deploy, see working code, and try it yourself in the Code Space.",
   "start": "Git is your safety net as a developer: it saves versions of your work so you can experiment without fear. Your Code Camp goes live this way. The key words in this lesson are publish dir, auto-deploy — do not worry about memorising them yet, just notice them as they appear in the code below. Read the example once, then run it in the Code Space and change one small thing at a time. That is how this starts to feel natural. One thing to hold onto: Check deploy log when builds fail.",
   "think": "Connect repo once; every push auto-deploys."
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
