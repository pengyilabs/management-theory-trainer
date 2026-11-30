/* Management Theory exam trainer: one lesson and one question per step. */
(function () {
  "use strict";

  var MODULES = window.MODULES || [];
  var PRACTICE = window.PRACTICE || [];
  var KEY = "mt_steps_v3";

  var data = load();
  var state = { view: "home", moduleId: null, step: 0, examTab: "brief" };
  var practice = { order: [], idx: 0, answers: {}, filter: "All", done: false };

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.done) return d;
    } catch (e) {}
    return { done: {} };
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function moduleById(id) {
    for (var i = 0; i < MODULES.length; i++) if (MODULES[i].id === id) return MODULES[i];
    return null;
  }
  function shuffle(arr) {
    var c = arr.slice();
    for (var i = c.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = c[i]; c[i] = c[j]; c[j] = t;
    }
    return c;
  }

  function recOf(id, i) {
    var d = data.done[id];
    return d ? d[i] : null;
  }
  function mark(id, i, rec) {
    if (!data.done[id]) data.done[id] = {};
    data.done[id][i] = rec;
    save();
  }
  function moduleDoneCount(m) {
    var n = 0;
    m.steps.forEach(function (s, i) {
      var r = recOf(m.id, i);
      if (r && r.r === "ok") n++;
    });
    return n;
  }
  function moduleComplete(m) { return moduleDoneCount(m) === m.steps.length; }
  function totalSteps() {
    return MODULES.reduce(function (n, m) { return n + m.steps.length; }, 0);
  }
  function totalDone() {
    return MODULES.reduce(function (n, m) { return n + moduleDoneCount(m); }, 0);
  }
  function firstOpen(m) {
    for (var i = 0; i < m.steps.length; i++) {
      var r = recOf(m.id, i);
      if (!r || r.r !== "ok") return i;
    }
    return 0;
  }
  function nextModule(id) {
    for (var i = 0; i < MODULES.length; i++) {
      if (MODULES[i].id === id) return MODULES[i + 1] || null;
    }
    return null;
  }

  /* ---------------- navigation ---------------- */

  function navigate(view, id, sub, tab) {
    if (view === "module") {
      var m = moduleById(id);
      if (!m) return;
      state.view = "module";
      state.moduleId = id;
      if (sub === null || sub === undefined || sub === "") state.step = firstOpen(m);
      else state.step = Math.max(0, Math.min(+sub, m.steps.length - 1));
    } else {
      state.view = view;
      if (view === "exam") state.examTab = tab || "brief";
      if (view === "exam" && state.examTab === "practice") ensurePractice();
    }
    closeMenu();
    render(false);
    window.scrollTo(0, 0);
  }

  function syncChrome() {
    var active = state.view === "module" ? "" : state.view;
    var items = document.querySelectorAll("[data-side]");
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle("active", items[i].getAttribute("data-side") === active);
    }

    var html = "";
    MODULES.forEach(function (m) {
      var isActive = state.view === "module" && state.moduleId === m.id;
      var done = moduleDoneCount(m);
      var complete = done === m.steps.length;
      var cls = "side-step";
      if (isActive) cls += " active";
      if (complete) cls += " done";
      var open = isActive || (state.subOpen && state.subOpen[m.id]);
      html += '<div class="side-group' + (open ? " open" : "") + '">';
      html += '<div class="side-row">';
      html += '<button class="' + cls + '" data-nav="module" data-id="' + m.id + '"><span class="n">' + m.num + '</span><span class="t">' + m.title + '</span><span class="dot">' + (complete ? "✓" : done + "/" + m.steps.length) + "</span></button>";
      html += '<button class="side-caret" data-action="toggle-subs" data-id="' + m.id + '" aria-label="Show steps">▸</button>';
      html += "</div>";
      if (open) {
        html += '<div class="side-subs">';
        m.steps.forEach(function (s, j) {
          var r = recOf(m.id, j);
          var c = "side-sub";
          var g = "";
          if (isActive && state.step === j) c += " current";
          if (r && r.r === "ok") { c += " ok"; g = "✓"; }
          else if (r) { c += " seen"; g = "·"; }
          html += '<button class="' + c + '" data-nav="module" data-id="' + m.id + '" data-sub="' + j + '"><span class="sg">' + g + '</span><span class="st">' + s.t + "</span></button>";
        });
        html += "</div>";
      }
      html += "</div>";
    });
    var box = $("#side-steps");
    if (box) box.innerHTML = html;

    var doneAll = totalDone();
    var all = totalSteps();
    var pt = $("#side-progress-text");
    if (pt) pt.textContent = doneAll + " / " + all + " steps";
    var pb = $("#side-progress-bar");
    if (pb) pb.style.width = (all ? Math.round((doneAll / all) * 100) : 0) + "%";

    var title = "Management Theory";
    if (state.view === "module") {
      var m = moduleById(state.moduleId);
      if (m) {
        var si = Math.max(0, Math.min(state.step || 0, m.steps.length - 1));
        title = m.steps[si].t;
      }
    } else if (state.view === "exam") title = state.examTab === "practice" ? "Exam practice" : "Exam";
    else if (state.view === "cheat") title = "Cheat sheet";
    var mt = $("#mobile-title");
    if (mt) mt.textContent = title;
  }

  function closeMenu() {
    var s = $("#sidebar"), o = $("#overlay");
    if (s) s.classList.remove("open");
    if (o) o.classList.remove("show");
  }

  function toggleMenu() {
    var s = $("#sidebar"), o = $("#overlay");
    if (!s) return;
    var open = s.classList.toggle("open");
    if (o) o.classList.toggle("show", open);
  }

  /* ---------------- render ---------------- */

  function render(preserve) {
    var y = window.scrollY;
    var app = $("#app");
    var html = "";
    if (state.view === "home") html = viewHome();
    else if (state.view === "module") html = viewModule(state.moduleId);
    else if (state.view === "exam") html = viewExam();
    else if (state.view === "cheat") html = viewCheat();
    document.body.classList.toggle("home", state.view === "home");
    app.innerHTML = html;
    syncChrome();
    if (preserve) window.scrollTo(0, y);
  }

  /* ---------------- home ---------------- */

  function viewHome() {
    var h = "";
    h += '<div class="chooser">';
    h += '<div class="chooser-head">';
    h += '<div class="kicker">UESTC SEM · 管理理论 · Fall 2026</div>';
    h += "<h1>Choose a module</h1>";
    h += '<p class="lede">Twelve modules in the order the sessions covered them. The introduction and Bacharach’s organizational theory come first, then the ten theories.</p>';
    h += "</div>";

    h += '<div class="choose-grid">';
    MODULES.forEach(function (m) {
      var done = moduleDoneCount(m);
      var complete = done === m.steps.length;
      var note = complete ? "Complete" : (done ? done + " of " + m.steps.length + " steps" : m.steps.length + " steps");
      h += '<button class="choose-card' + (complete ? " done" : "") + '" data-nav="module" data-id="' + m.id + '">';
      h += '<span class="num">' + m.num + "</span>";
      h += '<span class="ct"><b>' + m.title + '</b><span><span class="pp">' + m.paper + "</span> · " + note + "</span></span>";
      h += '<span class="cp">' + (complete ? "✓" : "→") + "</span>";
      h += "</button>";
    });
    h += "</div>";

    h += '<div class="chooser-exam">';
    h += '<div><div class="k">Exam</div><h2>Friday 4 December, 10:00, A307</h2><p>Five questions, two hours, open book. Read the guide, or practise with exam-style questions.</p></div>';
    h += '<div class="row"><button class="btn ghost" data-nav="exam" data-tab="brief">Exam guide</button><button class="btn" data-nav="exam" data-tab="practice">Practice questions</button></div>';
    h += "</div>";
    h += "</div>";
    return h;
  }

  /* ---------------- module step player ---------------- */

  function viewModule(id) {
    var m = moduleById(id);
    if (!m) return '<p>Module not found. <button class="btn" data-nav="home">Back to the modules</button></p>';
    var i = Math.max(0, Math.min(state.step || 0, m.steps.length - 1));
    var st = m.steps[i];
    var rec = recOf(id, i);
    var h = "";

    h += '<button class="back" data-nav="home">← All modules</button>';
    h += '<div class="module-tag">' + m.title + "</div>";
    h += '<div class="step-meta">Step ' + (i + 1) + " of " + m.steps.length + "</div>";
    h += '<h1 class="step-title">' + st.t + "</h1>";

    h += '<article class="step">';
    st.lesson.forEach(function (p) { h += "<p>" + p + "</p>"; });
    if (st.parts && st.parts.length) {
      h += '<div class="parts"><div class="k">The parts</div><ul>';
      st.parts.forEach(function (p) { h += "<li>" + p + "</li>"; });
      h += "</ul></div>";
    }
    if (st.fig) h += '<div class="fig">' + st.fig + "</div>";
    h += questionBlock(m, i, st.q, rec);
    h += "</article>";

    h += stepNav(m, i);
    if (moduleComplete(m)) h += donePanel(m, i);
    return h;
  }

  function questionBlock(m, i, q, rec) {
    var h = '<div class="step-q">';
    h += '<div class="q-head">Your question · one answer</div>';
    h += '<p class="q-text">' + esc(q.q) + "</p>";
    h += '<div class="opts">';
    q.opts.forEach(function (opt, oi) {
      var cls = "opt";
      if (rec) {
        cls += " locked";
        if (oi === q.a) cls += " correct";
        else if (rec.c === oi) cls += " wrong";
      }
      h += '<button class="' + cls + '" data-action="answer" data-id="' + m.id + '" data-step="' + i + '" data-opt="' + oi + '"><span class="letter">' + "ABCD".charAt(oi) + "</span>" + esc(opt) + "</button>";
    });
    h += "</div>";

    if (!rec) {
      h += '<div class="row" style="margin-top:10px"><button class="btn sm ghost" data-action="show-answer" data-id="' + m.id + '" data-step="' + i + '">Show the correct answer</button></div>';
      h += '<p class="q-note">You can move to the next step without answering. The moment you do, the correct answer is revealed.</p>';
    } else if (rec.r === "ok") {
      h += '<div class="why ok"><b>Correct.</b> ' + q.why + "</div>";
    } else if (rec.r === "wrong") {
      h += '<div class="why bad"><b>Not quite. The correct answer is ' + "ABCD".charAt(q.a) + ".</b> " + q.why + "</div>";
      h += '<div class="row" style="margin-top:9px"><button class="btn sm ghost" data-action="retry-step" data-id="' + m.id + '" data-step="' + i + '">Try this step again</button></div>';
    } else {
      h += '<div class="why"><b>The correct answer is ' + "ABCD".charAt(q.a) + ".</b> " + q.why + "</div>";
      h += '<div class="row" style="margin-top:9px"><button class="btn sm ghost" data-action="retry-step" data-id="' + m.id + '" data-step="' + i + '">Answer it myself</button></div>';
    }
    h += "</div>";
    return h;
  }

  function stepNav(m, i) {
    var isLast = i === m.steps.length - 1;
    var h = '<div class="step-nav">';
    h += '<button class="btn ghost" data-action="step-prev" data-id="' + m.id + '"' + (i === 0 ? " disabled" : "") + ">← Previous</button>";
    h += '<span class="step-count">' + (i + 1) + " / " + m.steps.length + "</span>";
    h += '<button class="btn ' + (isLast ? "teal" : "primary") + '" data-action="step-next" data-id="' + m.id + '">' + (isLast ? "Finish module →" : "Next step →") + "</button>";
    h += "</div>";
    return h;
  }

  function donePanel(m, i) {
    if (i !== m.steps.length - 1) return "";
    var nm = nextModule(m.id);
    var h = '<div class="done-panel">';
    h += '<div class="k">Module complete</div>';
    h += '<h2>You answered every step in ' + m.title + ".</h2>";
    h += '<div class="hook" style="margin:14px 0"><div class="k">How he asks it</div><p>' + m.hook + "</p></div>";
    h += '<div class="row">';
    if (nm) h += '<button class="btn primary" data-nav="module" data-id="' + nm.id + '">Next module: ' + nm.title + " →</button>";
    h += '<button class="btn teal" data-nav="exam" data-tab="practice">Practise exam questions</button>';
    h += '<button class="btn ghost" data-nav="home">All modules</button>';
    h += "</div></div>";
    return h;
  }

  /* ---------------- exam ---------------- */

  function viewExam() {
    var h = "";
    h += '<div class="kicker">Five questions, two hours, open book</div>';
    h += "<h1>The exam</h1>";
    h += '<p class="lede">From the official notice and his briefing in the final class. The same material sits inside each module, one step at a time.</p>';
    h += '<div class="tabs" role="tablist">';
    h += tabBtn("brief", "What he asks", state.examTab === "brief");
    h += tabBtn("practice", "Practice", state.examTab === "practice");
    h += "</div>";
    h += state.examTab === "practice" ? examPractice() : examBrief();
    return h;
  }

  function tabBtn(key, label, on) {
    return '<button class="tab' + (on ? " active" : "") + '" role="tab" aria-selected="' + (on ? "true" : "false") + '" data-action="exam-tab" data-tab="' + key + '">' + label + "</button>";
  }

  function examBrief() {
    var h = "";
    h += '<div class="bp-hero">';
    h += '<div class="card"><h2 style="font-size:20px">The paper</h2><table class="format-table">';
    h += row("Date", "Friday 4 December 2026");
    h += row("Time", "10:00 to 12:00, two hours");
    h += row("Venue", "A307, SEM Building");
    h += row("Format", "Open book. Books and notes allowed. Laptops and PADs are not.");
    h += row("Questions", "Five, each worth 20 per cent");
    h += row("Mix", "Three direct recall questions, one comparison or critical analysis, one open application");
    h += row("Course weight", "40 per cent of the final grade");
    h += "</table></div>";

    h += '<div class="card"><h2 style="font-size:20px">In his words</h2>';
    h += '<p style="font-family:var(--serif);font-size:17px;line-height:1.55">“You can bring any other books that you want.”</p>';
    h += '<p style="font-family:var(--serif);font-size:17px;line-height:1.55">“You have to organize your answer in your own way.”</p>';
    h += '<p class="small muted">The expected structure is his: define the concept, state the theory’s main arguments, then analyse the specific question. It is not a memory test. If you understand the theory, the answer writes itself.</p>';
    h += "</div></div>";

    h += '<div class="section-head" style="margin-top:30px"><div><h2>The six questions he read out</h2><p>These are the best guide to the real paper. Each one opens the module that teaches it.</p></div></div>';
    h += '<div class="qmap">';
    h += qrow(1, "In which theory do we talk about coupling? Define decoupling.", "Easy · Institutional theory · Module 4", "institutional");
    h += qrow(2, "What are the sources of authority according to Weber?", "Easy · Weber and Simon · Module 3", "weber-simon");
    h += qrow(3, "Why do specific and difficult goals improve performance?", "Easy · Goal setting · Module 11", "goals");
    h += qrow(4, "What are the important attributes of a transaction?", "More challenging · TCE · Module 6", "tce");
    h += qrow(5, "Compare the attention-based view and upper echelons on limited information processing and on rationality.", "Comparison · Modules 8, 9 and 10", "echelons");
    h += qrow(6, "Apply a theory to your own research programme.", "Open · Any theory", "abv");
    h += "</div>";

    h += '<div class="section-head" style="margin-top:30px"><div><h2>Answer templates</h2><p>Use the same four moves every time. The organisation is yours.</p></div></div>';
    h += '<div class="grid two">';
    h += template("Definition question", "One sentence naming the theory, one sentence defining the concept, one sentence on its function, one example. Then stop.");
    h += template("Mechanism question", "State the claim, list the mechanisms with one clause each, then one sentence tying mechanism to outcome. Goal setting: direction, effort, persistence, strategy.");
    h += template("Attributes question", "Name the theory, list the attributes, say which is the pivot and why. TCE: uncertainty, frequency, specificity; specificity drives the fundamental transformation.");
    h += template("Comparison question", "Four moves: the shared question, how A answers, how B answers, the difference that matters. Use the same dimensions for both.");
    h += template("Critique question", "Identify one assumption, show a case where it fails, say what should replace or extend it. Do not list generic weaknesses.");
    h += template("Application question", "Pick one theory, state its mechanism in one sentence, map three features of the case, state the prediction, name one limit.");
    h += "</div>";

    h += '<div class="hook" style="margin-top:26px"><div class="k">What the paper rewards</div><p>Understanding, not memory. Three answers can come straight from the slides. The comparison and the application are where you show that you can use a theory on a case you have not seen before.</p></div>';
    h += '<div class="row" style="margin-top:22px"><button class="btn teal" data-action="exam-tab" data-tab="practice">Start practising</button></div>';
    return h;
  }

  function row(k, v) { return "<tr><td>" + k + "</td><td>" + v + "</td></tr>"; }

  function qrow(n, q, tag, id) {
    return '<button class="qrow" data-nav="module" data-id="' + id + '" style="text-align:left;width:100%;cursor:pointer"><span class="n">' + n + '</span><span class="body"><span class="q">' + q + '</span><span class="tag">' + tag + "</span></span></button>";
  }
  function template(t, d) {
    return '<div class="template"><h3>' + t + "</h3><p>" + d + "</p></div>";
  }

  /* ---------------- cheat sheet ---------------- */

  function viewCheat() {
    var h = "";
    h += '<div class="kicker">Print this page</div>';
    h += "<h1>One-page cheat sheet</h1>";
    h += '<p class="lede">The open-book page. Theory in one line, names and years, then what to do if you blank.</p>';
    h += '<div class="row no-print" style="margin:16px 0 22px"><button class="btn" data-action="print">Print this page</button></div>';

    h += '<div class="cheat-grid">';
    h += cheat("Weber", "Three sources of authority: traditional, charismatic, rational-legal. Bureaucracy is rational-legal authority built into structure. Advantage is predictability and accountability, not efficiency. Formal rationality follows the rule; substantive rationality judges the outcome. The gap is the iron cage.");
    h += cheat("Simon", "Bounded rationality: intendedly rational but limited by information, cognition and time. Satisficing stops at the first option above the aspiration level. Organisation simplifies decisions through procedures, training, decision premises and the means-ends chain.");
    h += cheat("Institutional theory", "Legitimacy is a survival condition. Formal structure as myth and ceremony. Isomorphism: coercive, mimetic, normative. Decoupling separates the certificate from the work. Optimal distinctiveness balances conformity and differentiation.");
    h += cheat("Resource dependence", "Dependence is the flip side of power. Power is the asymmetry between the two directions. Dependence rises with importance (magnitude and criticality), discretion and concentration (substitutability). Responses: buffer, bridge, co-opt, integrate, political action. Outside-in constraint, against RBV's inside-out VRIO advantage.");
    h += cheat("Transaction cost economics", "Boundary set by production cost plus governance cost. Attributes: uncertainty, frequency, asset specificity; specificity is the pivot. The fundamental transformation makes a competitive relation bilateral. ΔC stays positive and shrinks. ΔG can go negative. Integrate when ΔC + ΔG is below zero.");
    h += cheat("Behavioral theory", "The firm is a coalition, so no single maximand. Quasi-resolution: local rationality, acceptable levels, sequential attention. Uncertainty avoidance via short feedback, negotiated environment, buffers. Problemistic search is motivated, local and biased. Aspiration is a blend of industry average and own past.");
    h += cheat("Upper echelons (1984 and 2007)", "Outcomes partially predicted by TMT backgrounds. Proxies stand in for cognitive base and values, which filter field of vision, perception and interpretation. The team, not the hero. Moderators: discretion, job demands, power distribution, behavioural integration, environmental uncertainty. Mechanism is what saves it from being only a framework.");
    h += cheat("Attention-based view", "Attention is noticing, encoding, interpreting, and focusing time and effort on issues and answers. Three principles: focus, situated attention, structural distribution. Attention structures: rules, players, positions, resources. Channels carry issues. Moves feed back into structure, so attention is path-dependent.");
    h += cheat("Goal setting", "Specific and difficult goals beat do-your-best. Four mechanisms: direction, effort, persistence, strategy. Three moderators: commitment, feedback, task complexity. Complex is not difficult. Dark side: narrow goals, too many goals, short horizons, risk taking, unethical behaviour, lost intrinsic motivation.");
    h += cheat("Escalation", "Persist after negative feedback. Drivers: self-justification, biased information processing, consistency norms. Expo 86: 78 million and a 6 million worst-case deficit became 1.5 billion and a 311 million deficit. Temporal model moves from economics to psychology to politics. Contrast with BTOF: persist versus search, reconciled by responsibility, reversibility, size of shortfall and time.");
    h += cheat("Bacharach", "A theory is a statement of relations among constructs, with assumptions and boundary conditions that make it testable. Four elements: constructs, relations and mechanism, assumptions, boundary conditions. Test: when would this be false? A theory is rejected, never confirmed. Three routes: apply, complete, challenge.");
    h += "</div>";

    h += '<div class="grid two" style="margin-top:22px">';
    h += '<div class="card"><h2 style="font-size:20px">Names and years</h2><p class="small" style="line-height:1.7">Bacharach 1989 · Weber 1922/1978 · Simon 1947/1957 · Meyer and Rowan 1977 · DiMaggio and Powell 1983 · Pfeffer and Salancik 1978 · Williamson 1981 · Cyert and March 1963 · Hambrick and Mason 1984 · Hambrick 2007 · Ocasio 1997 · Locke and Latham 2002 · Ordóñez et al. 2009 · Staw 1981 · Ross and Staw 1986 · Barney, VRIO.</p></div>';
    h += '<div class="card"><h2 style="font-size:20px">Numbers to remember</h2><p class="small" style="line-height:1.7">Five questions, two hours, 20 per cent each, 40 per cent of the grade. Three easy, one comparison, one application. Goal difficulty effect sizes d = .52 to .82; specific versus do-your-best d = .42 to .80. Expo 86: 78 million and 6 million deficit, then 1.5 billion and 311 million. Delivery platform commission about 25 per cent. Samsung panel investment about 10 million dollars.</p></div>';
    h += "</div>";

    h += '<div class="hook" style="margin-top:24px"><div class="k">If you blank</div><p>Write the definition first, then the theory’s claim, then one mechanism, then the case. A structured partial answer scores better than a full but unordered one. Open the relevant module in this app, copy the one idea sentence, and build from it.</p></div>';
    return h;
  }

  function cheat(t, d) {
    return '<div class="cheat"><h3>' + t + "</h3><p>" + d + "</p></div>";
  }

  /* ---------------- exam practice ---------------- */

  function buildPractice(filter) {
    practice.filter = filter;
    var pool = [];
    PRACTICE.forEach(function (q, i) {
      if (filter === "All" || q.type === filter) pool.push(i);
    });
    practice.order = shuffle(pool);
    practice.idx = 0;
    practice.answers = {};
    practice.done = false;
  }

  function ensurePractice() {
    if (!practice.order.length) buildPractice(practice.filter);
  }

  function practiceScore() {
    var n = 0;
    practice.order.forEach(function (_, i) {
      var r = practice.answers[i];
      if (r && r.ok) n++;
    });
    return n;
  }

  function examPractice() {
    ensurePractice();
    var total = practice.order.length;
    if (!total) return "<p>No questions in this category.</p>";
    if (practice.done) return practiceSummary(total);

    var q = PRACTICE[practice.order[practice.idx]];
    var rec = practice.answers[practice.idx];
    var types = ["All", "Definition", "Which theory", "Main argument", "Comparison", "Application"];
    var h = "";

    h += '<div class="practice-head"><div><h2>Exam practice</h2><p class="note" style="margin:4px 0 0">Built from the questions he said he will ask. Choose an answer, then read why it is right or wrong.</p></div>';
    h += '<div class="practice-score"><b>' + practiceScore() + "</b> correct</div></div>";

    h += '<div class="practice-filters">';
    types.forEach(function (t) {
      h += '<button class="pfilter' + (practice.filter === t ? " on" : "") + '" data-action="practice-filter" data-filter="' + t + '">' + t + "</button>";
    });
    h += "</div>";

    h += '<div class="practice-bar"><i style="width:' + Math.round((practice.idx / total) * 100) + '%"></i></div>';

    h += '<div class="q-card practice-card">';
    h += '<div class="q-num"><span class="pill">' + q.type + "</span><span>" + q.tag + '</span><span class="marks">' + (practice.idx + 1) + " / " + total + "</span></div>";
    h += '<p class="q-text">' + esc(q.q) + "</p>";
    h += '<div class="opts">';
    q.opts.forEach(function (opt, oi) {
      var cls = "opt";
      if (rec) {
        cls += " locked";
        if (oi === q.a) cls += " correct";
        else if (rec.c === oi) cls += " wrong";
      }
      h += '<button class="' + cls + '" data-action="practice-answer" data-opt="' + oi + '"><span class="letter">' + "ABCD".charAt(oi) + "</span>" + esc(opt) + "</button>";
    });
    h += "</div>";

    if (!rec) {
      h += '<div class="practice-next"><button class="btn sm ghost" data-action="practice-show">Show the answer</button><span></span></div>';
    } else if (rec.seen) {
      h += '<div class="why"><b>The correct answer is ' + "ABCD".charAt(q.a) + ".</b> " + q.why + "</div>";
      h += '<div class="practice-next"><span class="note">Not counted as correct.</span>' + nextBtn(total) + "</div>";
    } else if (rec.ok) {
      h += '<div class="why ok"><b>Correct.</b> ' + q.why + "</div>";
      h += '<div class="practice-next"><span></span>' + nextBtn(total) + "</div>";
    } else {
      h += '<div class="why bad"><b>Not quite. The correct answer is ' + "ABCD".charAt(q.a) + ".</b> " + q.why + "</div>";
      h += '<div class="practice-next"><span></span>' + nextBtn(total) + "</div>";
    }
    h += "</div>";
    return h;
  }

  function nextBtn(total) {
    var last = practice.idx === total - 1;
    return '<button class="btn primary" data-action="practice-next">' + (last ? "See result →" : "Next question →") + "</button>";
  }

  function practiceSummary(total) {
    var score = practiceScore();
    var pct = Math.round((score / total) * 100);
    var note = pct >= 80 ? "That is exam-ready on these questions." : pct >= 60 ? "Close. Reread the explanations for the ones you missed." : "Go back to the modules, then run this again.";
    var h = "";
    h += '<div class="practice-summary">';
    h += '<div class="k">Practice complete</div>';
    h += '<div class="big">' + score + " / " + total + "</div>";
    h += '<p class="lede" style="margin:8px auto 0">' + pct + " per cent. " + note + "</p>";
    h += '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn primary" data-action="practice-restart">Practise again</button><button class="btn ghost" data-action="exam-tab" data-tab="brief">Back to the exam guide</button></div>';
    h += "</div>";
    return h;
  }

  /* ---------------- events ---------------- */

  document.addEventListener("click", function (e) {
    var nav = e.target.closest("[data-nav]");
    if (nav) {
      e.preventDefault();
      navigate(nav.getAttribute("data-nav"), nav.getAttribute("data-id"), nav.getAttribute("data-sub"), nav.getAttribute("data-tab"));
      return;
    }
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var action = el.getAttribute("data-action");

    if (action === "toggle-menu") { toggleMenu(); return; }
    if (action === "close-menu") { closeMenu(); return; }

    if (action === "toggle-subs") {
      var sid = el.getAttribute("data-id");
      state.subOpen = state.subOpen || {};
      var isOpen = state.subOpen[sid] !== undefined ? state.subOpen[sid] : (state.view === "module" && state.moduleId === sid);
      state.subOpen[sid] = !isOpen;
      syncChrome();
      return;
    }

    if (action === "exam-tab") {
      state.examTab = el.getAttribute("data-tab");
      if (state.examTab === "practice") ensurePractice();
      render(false);
      window.scrollTo(0, 0);
      return;
    }

    if (action === "answer") {
      var mid = el.getAttribute("data-id");
      var si = +el.getAttribute("data-step");
      var oi = +el.getAttribute("data-opt");
      var m = moduleById(mid);
      if (!m || recOf(mid, si)) return;
      var correct = m.steps[si].q.a;
      mark(mid, si, { r: oi === correct ? "ok" : "wrong", c: oi });
      render(true);
      return;
    }

    if (action === "show-answer") {
      var mid2 = el.getAttribute("data-id");
      var si2 = +el.getAttribute("data-step");
      if (recOf(mid2, si2)) return;
      mark(mid2, si2, { r: "seen", c: null });
      render(true);
      return;
    }

    if (action === "retry-step") {
      var mid3 = el.getAttribute("data-id");
      var si3 = +el.getAttribute("data-step");
      if (data.done[mid3]) delete data.done[mid3][si3];
      save();
      render(true);
      return;
    }

    if (action === "step-prev") {
      var mid4 = el.getAttribute("data-id");
      var m4 = moduleById(mid4);
      navigate("module", mid4, Math.max(0, state.step - 1));
      return;
    }

    if (action === "step-next") {
      var mid5 = el.getAttribute("data-id");
      var m5 = moduleById(mid5);
      if (!m5) return;
      /* Moving on without answering still tells you the answer. */
      if (!recOf(mid5, state.step)) mark(mid5, state.step, { r: "seen", c: null });
      if (state.step < m5.steps.length - 1) {
        navigate("module", mid5, state.step + 1);
      } else {
        var nm = nextModule(mid5);
        if (nm) navigate("module", nm.id, 0);
        else navigate("home");
      }
      return;
    }

    if (action === "print") { window.print(); return; }

    if (action === "practice-answer") {
      if (practice.done || practice.answers[practice.idx]) return;
      var oi = +el.getAttribute("data-opt");
      var pq = PRACTICE[practice.order[practice.idx]];
      practice.answers[practice.idx] = { c: oi, ok: oi === pq.a, seen: false };
      render(true);
      return;
    }

    if (action === "practice-show") {
      if (practice.done || practice.answers[practice.idx]) return;
      practice.answers[practice.idx] = { c: null, ok: false, seen: true };
      render(true);
      return;
    }

    if (action === "practice-next") {
      if (!practice.answers[practice.idx]) return;
      if (practice.idx < practice.order.length - 1) {
        practice.idx++;
        render(false);
        window.scrollTo(0, 0);
      } else {
        practice.done = true;
        render(false);
        window.scrollTo(0, 0);
      }
      return;
    }

    if (action === "practice-restart") {
      buildPractice(practice.filter);
      render(false);
      window.scrollTo(0, 0);
      return;
    }

    if (action === "practice-filter") {
      buildPractice(el.getAttribute("data-filter"));
      render(false);
      window.scrollTo(0, 0);
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  render(false);
})();
