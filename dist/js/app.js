(function(){
"use strict";
var D=window.CAMP_DATA, app=document.getElementById('app');
var LS={theme:'s3camp-theme',progress:'s3camp-progress',code:'s3camp-code'};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function progress(){try{return JSON.parse(localStorage.getItem(LS.progress)||'{}');}catch(e){return{};}}
function setDone(id,on){var p=progress();if(on)p[id]=1;else delete p[id];try{localStorage.setItem(LS.progress,JSON.stringify(p));}catch(e){}}
function doneCount(){var p=progress();return D.lessons.filter(function(l){return p[l.id];}).length;}
function track(id){return D.tracks.filter(function(t){return t.id===id;})[0];}
function lessonsOf(id){return D.lessons.filter(function(l){return l.track===id;});}
/* theme */
var toggle=document.getElementById('themeToggle');
function paintTheme(){var dark=document.documentElement.dataset.theme==='dark';toggle.setAttribute('aria-pressed',dark?'true':'false');toggle.setAttribute('aria-label',dark?'Switch to white theme':'Switch to dark theme');}
var themeTimer=null;
toggle.addEventListener('click',function(){
 var root=document.documentElement,next=root.dataset.theme==='dark'?'white':'dark';
 root.classList.add('theme-switching');
 requestAnimationFrame(function(){requestAnimationFrame(function(){
  root.dataset.theme=next;
  root.style.backgroundColor=next==='dark'?'#050d1f':'#ffffff';
  try{localStorage.setItem(LS.theme,next);}catch(e){}
  paintTheme();
  clearTimeout(themeTimer);
  themeTimer=setTimeout(function(){root.classList.remove('theme-switching');},320);
 });});
});
paintTheme();
/* router */
var view={name:'home'};
function go(name,arg){view={name:name,arg:arg};render();window.scrollTo(0,0);}
document.querySelectorAll('[data-nav]').forEach(function(b){b.addEventListener('click',function(){go(b.dataset.nav);});});
function setActive(){document.querySelectorAll('[data-nav]').forEach(function(b){b.classList.toggle('active',b.dataset.nav===view.name||(view.name==='track'&&b.dataset.nav==='tracks')||(view.name==='lesson'&&b.dataset.nav==='tracks'));});}
function bar(pct){return '<div class="bar" role="progressbar" aria-valuenow="'+pct+'"><i style="width:'+pct+'%"></i></div>';}
function render(){setActive();
 if(view.name==='home')return home();
 if(view.name==='tracks')return tracks();
 if(view.name==='track')return trackPage(view.arg);
 if(view.name==='lesson')return lessonPage(view.arg);
 if(view.name==='projects')return projects();
 if(view.name==='playground')return playground(view.arg);
 home();
}
function home(){
 var done=doneCount(),pct=Math.round(done/D.lessons.length*100);
 app.innerHTML=
 '<section class="hero"><div class="eyebrow">S3 Tech · Silver Smart Smith</div>'+
 '<h1>Learn to code.<br><span class="blue">Build real things.</span></h1>'+
 '<p>Full-stack web development for absolute beginners — HTML, CSS proper styling, JavaScript, Python, React, Node, SQL and Git. 8 tracks, 50 lessons, 9 projects, and a live Code Space to run your code.</p>'+
 '<button class="btn" id="startBtn">▶ Start Lesson 1</button><button class="btn ghost" id="csBtn">&lt;/&gt; Open Code Space</button>'+
 '<div class="progress-wrap"><strong>Your progress: '+done+' / '+D.lessons.length+' lessons ('+pct+'%)</strong>'+bar(pct)+'</div></section>'+
 '<h2 class="section">Choose your track</h2><p class="page-sub">Start at HTML and go in order — each track builds on the last.</p>'+
 '<div class="grid">'+D.tracks.map(trackCard).join('')+'</div>'+
 '<h2 class="section">How it works</h2><div class="diagram"><span>📖 Read the lesson</span>→<span>💡 Understand the analogy</span>→<span>⌨️ Try it in Code Space</span>→<span>🎯 Do the challenge</span>→<span>✅ Tick it done</span></div>';
 document.getElementById('startBtn').onclick=function(){go('lesson',1);};
 document.getElementById('csBtn').onclick=function(){go('playground');};
 bindCards();
}
function trackCard(t){
 var ls=lessonsOf(t.id),p=progress(),done=ls.filter(function(l){return p[l.id];}).length,pct=ls.length?Math.round(done/ls.length*100):0;
 return '<button class="card" data-track="'+t.id+'"><div class="icon">'+t.icon+'</div><h3>'+esc(t.title)+'</h3><p>'+esc(t.tagline)+'</p><p><span class="chip">'+ls.length+' lessons</span><span class="chip">'+done+' done</span></p>'+bar(pct)+'<p class="muted">'+esc(t.mini)+'<br>'+esc(t.big)+'</p></button>';
}
function bindCards(){app.querySelectorAll('[data-track]').forEach(function(b){b.onclick=function(){go('track',b.dataset.track);};});}
function tracks(){
 app.innerHTML='<h1 class="page-title">Learn</h1><p class="page-sub">Beginner → advanced. HTML and CSS first, then JavaScript, Python, and full-stack.</p><div class="grid">'+D.tracks.map(trackCard).join('')+'</div>';
 bindCards();
}
function trackPage(id){
 var t=track(id),ls=lessonsOf(id),p=progress();
 app.innerHTML='<button class="btn ghost" id="back">← Learn</button><h1 class="page-title">'+t.icon+' '+esc(t.title)+'</h1><p class="page-sub">'+esc(t.tagline)+' · '+esc(t.mini)+' · '+esc(t.big)+'</p>'+
 ls.map(function(l,i){return '<button class="lesson-row" data-lesson="'+l.id+'"><span class="num">'+(i+1)+'</span><span><strong>'+esc(l.title)+'</strong><br><span class="muted">Lesson '+l.id+' of 50</span></span><span class="done">'+(p[l.id]?'✅':'○')+'</span></button>';}).join('');
 document.getElementById('back').onclick=function(){go('tracks');};
 app.querySelectorAll('[data-lesson]').forEach(function(b){b.onclick=function(){go('lesson',+b.dataset.lesson);};});
}
var DIAGRAMS={html:'<div class="diagram"><span>🌐 Browser</span>→<span>📄 HTML file</span>→<span>🧱 Page structure</span>→<span>👀 You see it</span></div>',
css:'<div class="diagram"><span>Margin</span><span>Border</span><span>Padding</span><span>Content</span></div><p class="muted">The box model, outside → inside.</p>',
js:'<div class="diagram"><span>👆 Click</span>→<span>⚡ JavaScript runs</span>→<span>🧱 DOM changes</span>→<span>👀 Page updates</span></div>',
git:'<div class="diagram"><span>💻 Your code</span>→<span>📸 Commit</span>→<span>🐙 GitHub</span>→<span>🚀 Netlify live</span></div>'};
function lessonPage(id){
 var l=D.lessons.filter(function(x){return x.id===id;})[0]||D.lessons[0],t=track(l.track),p=progress();
 var codeLines=l.code.split('\n').map(function(line,i){return '<span class="ln">'+(i+1)+' </span>'+esc(line);}).join('\n');
 app.innerHTML='<button class="btn ghost" id="back">← '+esc(t.title)+'</button>'+
 '<div class="lesson-chips"><span class="lesson-chip track-chip" style="background:'+esc(t.color||'#f97316')+';color:'+esc(t.chipText||'#fff')+'">'+esc(t.chip||t.title)+'</span>'+
 '<span class="lesson-chip">'+esc(l.level||'Beginner')+'</span><span class="lesson-chip">~'+(l.minutes||20)+' min</span></div>'+
 '<h1 class="lesson-title">'+esc(l.title)+'</h1>'+
 '<p class="lesson-intro">'+esc(l.intro||l.why)+'</p><div class="lesson-body">'+
 '<div class="callout start"><h3>✨ Start here — no experience needed</h3><p>'+esc(l.start||l.why)+'</p>'+
 '<p class="think-line"><strong>Think of it like this:</strong> '+esc(l.think||l.analogy)+'</p></div>'+
 (DIAGRAMS[l.track]||'')+
 '<h3>📚 Words to know</h3><div class="terms">'+l.terms.map(function(x){return '<span class="term"><b>'+esc(x.t)+'</b> — '+esc(x.d)+'</span>';}).join('')+'</div>'+
 '<h3>⌨️ The code</h3><pre class="code">'+codeLines+'</pre>'+
 '<button class="btn" id="tryBtn">▶ Try it in Code Space</button>'+
 '<h3>🔍 Line by line</h3><ol>'+l.breakdown.map(function(b){return '<li>'+esc(b)+'</li>';}).join('')+'</ol>'+
 '<div class="callout remember"><h3>💡 Remember this</h3><p>'+esc(l.remember)+'</p></div>'+
 '<div class="callout watch"><h3>⚠️ Watch out</h3><p>'+esc(l.watch)+'</p></div>'+
 '<div class="callout mistake"><h3>🩹 Common beginner mistake</h3><p>'+esc(l.mistake)+'</p></div>'+
 '<div class="callout challenge"><h3>🎯 Your turn</h3><p>'+esc(l.challenge)+'</p>'+
 '<button class="btn ghost reveal" id="hintBtn">Show hint</button><p id="hint" class="hidden">💡 '+esc(l.hint)+'</p>'+
 '<button class="btn ghost reveal" id="solBtn">Show solution</button><pre class="code hidden" id="sol">'+esc(l.solution)+'</pre></div>'+
 '<label class="checkline"><input type="checkbox" id="doneBox" '+(p[l.id]?'checked':'')+'> I finished this lesson ✅</label>'+
 '<div class="pager">'+(l.id>1?'<button class="btn ghost" id="prev">← Previous</button>':'<span></span>') +(l.id<50?'<button class="btn" id="next">Next lesson →</button>':'<button class="btn" id="next">🎓 See projects</button>')+'</div></div>';
 document.getElementById('back').onclick=function(){go('track',l.track);};
 document.getElementById('tryBtn').onclick=function(){go('playground',{lesson:l});};
 document.getElementById('hintBtn').onclick=function(){document.getElementById('hint').classList.toggle('hidden');};
 document.getElementById('solBtn').onclick=function(){document.getElementById('sol').classList.toggle('hidden');};
 document.getElementById('doneBox').onchange=function(e){setDone(l.id,e.target.checked);};
 var prev=document.getElementById('prev');if(prev)prev.onclick=function(){go('lesson',l.id-1);};
 document.getElementById('next').onclick=function(){if(l.id<50)go('lesson',l.id+1);else go('projects');};
}
function projectLevel(i){return i<3?'Beginner':i<6?'Intermediate':'Advanced';}
function projectSkills(p){
 var map={'HTML':'Semantic tags, headings, links, images, page structure',
 'CSS':'Flexbox, Grid, responsive design, spacing, typography',
 'JavaScript':'Variables, functions, events, maths logic',
 'JavaScript + DOM':'DOM selection, events, arrays, localStorage',
 'JS + API':'Fetch, JSON, async/await, error handling',
 'HTML/CSS/JS':'Layout, components, search/filter, responsive UI',
 'CSS/JS':'Product grids, cart state, totals, UI polish',
 'Node/SQL/React':'REST APIs, auth, databases, React components',
 'Everything':'Planning, full-stack build, deployment, shipping'};
 return map[p.stack]||p.stack;
}
function projectSteps(p){
 return [
  'Plan it: write down what "'+p.title+'" must do, in plain English, before any code.',
  'Sketch the layout on paper — header, main sections, buttons — then build the HTML structure first.',
  'Build the core with '+p.stack+': '+p.desc,
  'Test it like a user: click everything, try empty/wrong input, check it on a small phone screen.',
  'Polish: spacing, colours, readable text, and one small delight (hover effect, animation or empty-state message).',
  'Ship it: commit to GitHub, deploy (e.g. Netlify), and share the live link.'
 ];
}
function projects(){
 app.innerHTML='<h1 class="page-title">Projects</h1><p class="page-sub">Nine projects, each one bigger. Finish a rung, tick your lessons, climb.</p><div class="project-list">'+
 D.projects.map(function(p,i){
  var title=(i===D.projects.length-1)?'Capstone — Ship Something Real':p.title;
  return '<article class="project-card"><div class="project-head"><div class="project-num" aria-hidden="true">'+(i+1)+'</div><div>'+
  '<h3>'+esc(title)+'</h3><p class="project-meta">'+projectLevel(i)+' · '+esc(p.stack)+'</p></div></div>'+
  '<p class="project-desc">'+esc(p.desc)+'</p>'+
  '<p class="project-skills"><strong>Skills:</strong> '+esc(projectSkills(p))+'</p>'+
  '<button class="steps-btn" data-steps="'+i+'" aria-expanded="false">Build steps</button>'+
  '<ol class="project-steps hidden" id="steps-'+i+'">'+projectSteps(p).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ol></article>';
 }).join('')+'</div>'+
 '<p style="margin-top:28px"><button class="btn" id="csBtn2">&lt;/&gt; Start building in Code Space</button></p>';
 app.querySelectorAll('[data-steps]').forEach(function(b){b.onclick=function(){
   var el=document.getElementById('steps-'+b.dataset.steps),open=el.classList.toggle('hidden')===false;
   b.setAttribute('aria-expanded',open?'true':'false');b.textContent=open?'Hide steps':'Build steps';};});
 document.getElementById('csBtn2').onclick=function(){go('playground');};
}
/* ---------- Code Space ---------- */
var TEMPLATES={
 web:{label:'Web page starter',html:'<h1>Hello from S3 Tech 💙</h1>\n<p>Edit me, then press Run.</p>\n<button id="btn">Click me</button>',css:'body{font-family:Arial;text-align:center;padding:30px}\nh1{color:#2563eb}\nbutton{background:#2563eb;color:#fff;border:0;padding:10px 20px;border-radius:999px}',js:"console.log('JavaScript is running');\ndocument.getElementById('btn').onclick=function(){\n  console.log('Button clicked!');\n  alert('You did it!');\n};"},
 counter:{label:'Counter app',html:'<h1 id="n">0</h1>\n<button id="plus">+1</button> <button id="minus">-1</button>',css:'body{font-family:Arial;text-align:center;padding:30px}button{font-size:20px;padding:8px 18px}',js:"let count=0;\nconst n=document.getElementById('n');\ndocument.getElementById('plus').onclick=()=>{count++;n.textContent=count;console.log(count);};\ndocument.getElementById('minus').onclick=()=>{count--;n.textContent=count;console.log(count);};" },
 card:{label:'Profile card (CSS)',html:'<div class="card"><h2>Silver Smart Smith</h2><p>Web developer · S3 Tech</p></div>',css:'body{font-family:Arial;background:#eff6ff;display:grid;place-items:center;height:90vh}\n.card{background:#fff;padding:30px;border-radius:16px;box-shadow:0 10px 30px #0002;text-align:center}\nh2{color:#1d4ed8}',js:"console.log('Style it your way!');"},
 python:{label:'Python starter',python:"print('Hello from Python 🐍')\nname = 'Smith'\nfor i in range(1, 6):\n    print(name, 'level', i)"},
 pycalc:{label:'Python calculator',python:"def add(a, b):\n    return a + b\n\nprint('2 + 3 =', add(2, 3))\nprint('10 x 5 =', 10 * 5)"}
};
function savedCode(){try{return JSON.parse(localStorage.getItem(LS.code)||'null');}catch(e){return null;}}
function playground(arg){
 var mode='web',start=savedCode()||{html:TEMPLATES.web.html,css:TEMPLATES.web.css,js:TEMPLATES.web.js,python:TEMPLATES.python.python};
 if(arg&&arg.lesson){var l=arg.lesson;
   if(l.track==='python'){mode='python';start.python=l.code;}
   else if(l.track==='css'){start.html='<h1>Styled heading</h1>\n<p class="small">Styled paragraph</p>\n<div class="card row grid">Demo box</div>';start.css=l.code;start.js="console.log('CSS lesson loaded');";}
   else if(l.track==='js'){start.html='<h1>JavaScript lesson</h1>\n<button id="btn">Button</button>\n<p id="msg"></p>';start.js=l.code;}
   else if(l.track==='html'){start.html=l.code;start.js="console.log('HTML lesson loaded');";}
   else{start.js='// '+l.title+'\n'+l.code.split('\n').map(function(x){return '// '+x;}).join('\n')+"\nconsole.log('Lesson example loaded — edit and run!');";}
 }
 app.innerHTML='<section class="codespace"><h2>&lt;/&gt; Code Space</h2><p class="muted">Write code, press <strong>Run</strong>, see the output. Web mode runs HTML + CSS + JavaScript live. Python runs real Python in your browser (first run downloads the engine).</p>'+
 '<div class="cs-tabs" role="tablist"><button id="tabWeb" class="'+(mode==='web'?'active':'')+'">🌐 Web (HTML/CSS/JS)</button><button id="tabPy" class="'+(mode==='python'?'active':'')+'">🐍 Python</button></div>'+
 '<div class="cs-actions"><label for="tpl">Template:</label><select id="tpl">'+Object.keys(TEMPLATES).map(function(k){return '<option value="'+k+'">'+TEMPLATES[k].label+'</option>';}).join('')+'</select>'+
 '<button class="run-btn" id="runBtn">▶ Run</button><button class="cs-btn" id="copyBtn">📋 Copy code</button><button class="cs-btn" id="resetBtn">↺ Reset</button><span id="csStatus" class="muted"></span></div>'+
 '<div id="webEditors" class="'+(mode==='web'?'':'hidden')+'"><div class="cs-grid">'+
 '<div><label for="edHtml">HTML</label><textarea id="edHtml" spellcheck="false"></textarea></div>'+
 '<div><label for="edCss">CSS</label><textarea id="edCss" spellcheck="false"></textarea></div>'+
 '<div><label for="edJs">JavaScript</label><textarea id="edJs" spellcheck="false"></textarea></div>'+
 '<div><label>Preview</label><iframe id="preview" title="Code preview" sandbox="allow-scripts allow-modals"></iframe></div>'+
 '</div></div>'+
 '<div id="pyEditors" class="'+(mode==='python'?'':'hidden')+'"><label for="edPy">Python</label><textarea id="edPy" spellcheck="false" style="min-height:240px"></textarea></div>'+
 '<label style="display:block;margin-top:14px">Console output</label><div id="consoleOut">Press Run — output appears here.</div></section>';
 var ed={html:document.getElementById('edHtml'),css:document.getElementById('edCss'),js:document.getElementById('edJs'),python:document.getElementById('edPy')};
 ed.html.value=start.html;ed.css.value=start.css;ed.js.value=start.js;ed.python.value=start.python;
 var out=document.getElementById('consoleOut'),status=document.getElementById('csStatus');
 function persist(){try{localStorage.setItem(LS.code,JSON.stringify({html:ed.html.value,css:ed.css.value,js:ed.js.value,python:ed.python.value}));}catch(e){}}
 Object.values(ed).forEach(function(t){t.addEventListener('input',persist);});
 function setMode(m){mode=m;document.getElementById('tabWeb').classList.toggle('active',m==='web');document.getElementById('tabPy').classList.toggle('active',m==='python');document.getElementById('webEditors').classList.toggle('hidden',m!=='web');document.getElementById('pyEditors').classList.toggle('hidden',m!=='python');}
 document.getElementById('tabWeb').onclick=function(){setMode('web');};
 document.getElementById('tabPy').onclick=function(){setMode('python');};
 document.getElementById('tpl').onchange=function(e){var t=TEMPLATES[e.target.value];if(!t)return;
   if(t.python){ed.python.value=t.python;setMode('python');}else{ed.html.value=t.html;ed.css.value=t.css;ed.js.value=t.js;setMode('web');}persist();run();};
 document.getElementById('resetBtn').onclick=function(){var t=TEMPLATES.web;ed.html.value=t.html;ed.css.value=t.css;ed.js.value=t.js;ed.python.value=TEMPLATES.python.python;persist();status.textContent='Reset ✓';};
 document.getElementById('copyBtn').onclick=function(){var text=mode==='python'?ed.python.value:('<!-- HTML -->\n'+ed.html.value+'\n\n/* CSS */\n'+ed.css.value+'\n\n// JavaScript\n'+ed.js.value);
   if(navigator.clipboard)navigator.clipboard.writeText(text).then(function(){status.textContent='Copied ✓';});else status.textContent='Select the code and copy manually.';};
 function runWeb(){
   out.textContent='';
   var bridge='<script>(function(){function send(t,a){parent.postMessage({s3console:t,text:a.map(function(x){try{return typeof x==="object"?JSON.stringify(x):String(x);}catch(e){return String(x);}}).join(" ")},"*");}["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){send(k,[].slice.call(arguments));o.apply(console,arguments);};});window.onerror=function(m){send("error",[m]);};})();<\/script>';
   var doc='<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+ed.css.value.replace(/<\/style/gi,'<\\/style')+'</style></head><body>'+ed.html.value+bridge+'<script>try{\n'+ed.js.value.replace(/<\/script/gi,'<\\/script')+'\n}catch(e){console.error(e.message);}<\/script></body></html>';
   document.getElementById('preview').srcdoc=doc;
   status.textContent='Running ✓';
 }
 var pyodide=null,pyLoading=null;
 function loadPyodide(){
   if(pyodide)return Promise.resolve(pyodide);
   if(pyLoading)return pyLoading;
   status.textContent='Loading Python engine (first time, a few MB)…';
   pyLoading=new Promise(function(resolve,reject){
     var s=document.createElement('script');
     s.src='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
     s.onload=function(){window.loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'}).then(function(py){pyodide=py;resolve(py);}).catch(reject);};
     s.onerror=function(){reject(new Error('Could not download the Python engine. Check your internet and press Run again.'));};
     document.head.appendChild(s);
   });
   return pyLoading;
 }
 function runPython(){
   out.textContent='Running Python…';
   loadPyodide().then(function(py){
     var lines=[];
     py.setStdout({batched:function(t){lines.push(t);}});
     py.setStderr({batched:function(t){lines.push('⚠️ '+t);}});
     return py.runPythonAsync(ed.python.value).then(function(){
       out.textContent=lines.length?lines.join('\n'):'(no output — add a print() line)';
       status.textContent='Python finished ✓';
     });
   }).catch(function(e){out.textContent='❌ '+e.message;status.textContent='Python error';});
 }
 function run(){persist();if(mode==='python')runPython();else runWeb();}
 document.getElementById('runBtn').onclick=run;
 window.onmessage=function(e){if(e.data&&e.data.s3console){out.textContent+=(out.textContent&&out.textContent.indexOf('Press Run')!==0?'\n':'')+(e.data.s3console==='error'?'❌ ':e.data.s3console==='warn'?'⚠️ ':'')+e.data.text;}};
 if(arg&&arg.lesson)run();
}
render();
})();
