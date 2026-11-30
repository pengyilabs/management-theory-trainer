/* Management Theory exam trainer: one lesson and one question per step. */
(function () {
  "use strict";

  var MODULES = window.MODULES || [];
  var PRACTICE = window.PRACTICE || [];
  var KEY = "mt_steps_v3";

  var data = load();
  var state = { view: "home", moduleId: null, step: 0 };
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
  function nextModule(id) {
    for (var i = 0; i < MODULES.length; i++) {
      if (MODULES[i].id === id) return MODULES[i + 1] || null;
    }
    return null;
  }

  /* ---------------- navigation ---------------- */

  function navigate(view, id, sub) {
    var target = null;
    if (view === "module") {
      var m = moduleById(id);
      if (!m) return;
      state.view = "module";
      state.moduleId = id;
      if (sub === null || sub === undefined || sub === "") {
        state.step = 0;
      } else {
        state.step = Math.max(0, Math.min(+sub, m.steps.length - 1));
        target = "sec-" + id + "-" + state.step;
      }
    } else {
      state.view = view;
      if (view === "exam") ensurePractice();
    }
    closeMenu();
    render(false);
    if (target) {
      var el = document.getElementById(target);
      if (el) { el.scrollIntoView(); return; }
    }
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
      if (m) title = m.title;
    } else if (state.view === "exam") title = "Exam practice";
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

  function openSlide(src, label) {
    var lb = $("#lightbox");
    if (!lb) return;
    $("#lb-img").src = src;
    $("#lb-img").alt = label || "Slide";
    $("#lb-cap").textContent = label || "";
    lb.hidden = false;
    document.body.classList.add("lb-open");
  }

  function closeSlide() {
    var lb = $("#lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    $("#lb-img").src = "";
    document.body.classList.remove("lb-open");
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
    h += '<div><div class="k">Exam</div><h2>Friday 4 December, 10:00, A307</h2><p>' + PRACTICE.length + ' exam-style questions. Answer, then read why it is right or wrong, which theory it belongs to, and the idea behind it.</p></div>';
    h += '<div class="row"><button class="btn" data-nav="exam">Start practising</button></div>';
    h += "</div>";
    h += "</div>";
    return h;
  }

  /* ---------------- module step player ---------------- */

  function overviewCard(o) {
    var h = '<article class="overview">';
    h += '<div class="ov-kicker">In plain words</div>';
    h += '<h2>' + (o.title || "What the theory is saying") + "</h2>";
    o.plain.forEach(function (p) { h += "<p>" + p + "</p>"; });
    h += '<div class="ov-example"><b>Example.</b> ' + o.example + "</div>";
    if (o.fig) h += '<div class="fig ov-fig">' + o.fig + "</div>";
    h += "</article>";
    return h;
  }

  function viewModule(id) {
    var m = moduleById(id);
    if (!m) return '<p>Module not found. <button class="btn" data-nav="home">Back to the modules</button></p>';
    var done = moduleDoneCount(m);
    var h = "";

    h += '<button class="back" data-nav="home">← All modules</button>';
    h += '<div class="module-lead">';
    h += '<div class="module-tag">' + m.paper + "</div>";
    h += '<h1 class="module-title">' + m.title + "</h1>";
    h += '<p class="module-sub">' + m.subtitle + "</p>";
    h += '<div class="module-count">' + (done ? done + " of " + m.steps.length + " answered" : m.steps.length + " steps") + "</div>";
    h += "</div>";

    if (m.overview) h += overviewCard(m.overview);

    h += '<div class="step-stack">';
    m.steps.forEach(function (st, i) {
      var rec = recOf(m.id, i);
      h += '<article class="step" id="sec-' + m.id + "-" + i + '">';
      h += '<div class="step-kicker">Step ' + (i + 1) + " of " + m.steps.length + "</div>";
      h += "<h2>" + st.t + "</h2>";
      st.lesson.forEach(function (p) { h += "<p>" + p + "</p>"; });
      if (st.parts && st.parts.length) {
        h += '<div class="parts"><div class="k">The parts</div><ul>';
        st.parts.forEach(function (p) { h += "<li>" + p + "</li>"; });
        h += "</ul></div>";
      }
      if (st.fig) h += '<div class="fig">' + st.fig + "</div>";
      if (st.slide) {
        h += '<div class="slide-ref"><button class="slide-open" data-action="open-slide" data-src="' + st.slide.src + '" data-label="' + esc(st.slide.label) + '">';
        h += '<span class="slide-thumb"><img src="' + st.slide.src + '" alt="" loading="lazy"></span>';
        h += '<span class="slide-meta"><b>On his slide</b><span>' + esc(st.slide.label) + "</span></span>";
        h += '<span class="slide-arrow">↗</span>';
        h += "</button></div>";
      }
      h += questionBlock(m, i, st.q, rec);
      if (i < m.steps.length - 1) {
        h += '<a class="step-jump" href="#sec-' + m.id + "-" + (i + 1) + '">Next step ↓</a>';
      }
      h += "</article>";
    });
    h += "</div>";

    if (moduleComplete(m)) h += donePanel(m);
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
      h += '<p class="q-note">You can scroll past this card and come back later. The answer is revealed when you choose one, or when you press Show the correct answer.</p>';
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

  function donePanel(m) {
    var nm = nextModule(m.id);
    var h = '<div class="done-panel">';
    h += '<div class="k">Module complete</div>';
    h += '<h2>You answered every step in ' + m.title + ".</h2>";
    h += '<div class="hook" style="margin:14px 0"><div class="k">How he asks it</div><p>' + m.hook + "</p></div>";
    h += '<div class="row">';
    if (nm) h += '<button class="btn primary" data-nav="module" data-id="' + nm.id + '">Next module: ' + nm.title + " →</button>";
    h += '<button class="btn teal" data-nav="exam">Practise exam questions</button>';
    h += '<button class="btn ghost" data-nav="home">All modules</button>';
    h += "</div></div>";
    return h;
  }

  /* ---------------- exam ---------------- */

  function viewExam() {
    return examPractice();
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

  var THEORY_MODULES = {
    "Bacharach": "theory",
    "Weber": "weber-simon",
    "Simon": "weber-simon",
    "Weber versus Simon": "weber-simon",
    "Institutional theory": "institutional",
    "Resource dependence": "rdt",
    "RDT versus RBV": "rdt",
    "Transaction cost economics": "tce",
    "TCE versus RDT versus institutional": "tce",
    "Behavioral theory": "behavioral",
    "Upper echelons": "echelons",
    "Upper echelons 1984 versus 2007": "echelons-update",
    "Attention-based view": "abv",
    "ABV versus upper echelons": "abv",
    "Upper echelons and ABV": "abv",
    "Goal setting": "goals",
    "Goal setting versus BTOF": "goals",
    "Escalation of commitment": "escalation",
    "Escalation versus BTOF": "escalation"
  };

  function practiceFeedback(q, rec) {
    var ok = rec.ok && !rec.seen;
    var cls = rec.seen ? "" : (ok ? "ok" : "bad");
    var head;
    if (rec.seen) head = "The correct answer is " + "ABCD".charAt(q.a) + ".";
    else if (ok) head = "Correct.";
    else head = "Not quite. The correct answer is " + "ABCD".charAt(q.a) + ".";
    var m = THEORY_MODULES[q.tag] ? moduleById(THEORY_MODULES[q.tag]) : null;
    var h = '<div class="why ' + cls + '">';
    h += "<b>" + head + "</b>";
    h += '<p class="p-why">' + q.why + "</p>";
    h += '<div class="p-theory"><span class="pill">Theory</span><b>' + q.tag + "</b>";
    if (m) h += '<button class="p-link" data-nav="module" data-id="' + m.id + '">Open ' + m.short + " →</button>";
    h += "</div>";
    if (m) h += '<p class="p-more"><b>The idea behind it.</b> ' + m.idea + "</p>";
    h += "</div>";
    return h;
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

    h += '<div class="practice-top">';
    h += '<div class="practice-filters">';
    types.forEach(function (t) {
      h += '<button class="pfilter' + (practice.filter === t ? " on" : "") + '" data-action="practice-filter" data-filter="' + t + '">' + t + "</button>";
    });
    h += "</div>";
    h += '<div class="practice-score"><b>' + practiceScore() + "</b> correct</div>";
    h += "</div>";

    h += '<div class="practice-bar"><i style="width:' + Math.round((practice.idx / total) * 100) + '%"></i></div>';

    h += '<div class="q-card practice-card">';
    h += '<div class="q-num"><span class="pill">' + q.type + '</span><span class="marks">' + (practice.idx + 1) + " / " + total + "</span></div>";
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
    } else {
      h += practiceFeedback(q, rec);
      h += '<div class="practice-next">' + (rec.seen ? '<span class="note">Not counted as correct.</span>' : "<span></span>") + nextBtn(total) + "</div>";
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
    h += '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn primary" data-action="practice-restart">Practise again</button><button class="btn ghost" data-nav="home">All modules</button></div>';
    h += "</div>";
    return h;
  }

  /* ---------------- events ---------------- */

  document.addEventListener("click", function (e) {
    if (e.target.id === "lightbox") { closeSlide(); return; }
    var nav = e.target.closest("[data-nav]");
    if (nav) {
      e.preventDefault();
      navigate(nav.getAttribute("data-nav"), nav.getAttribute("data-id"), nav.getAttribute("data-sub"));
      return;
    }
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var action = el.getAttribute("data-action");

    if (action === "toggle-menu") { toggleMenu(); return; }
    if (action === "close-menu") { closeMenu(); return; }
    if (action === "open-slide") { openSlide(el.getAttribute("data-src"), el.getAttribute("data-label")); return; }
    if (action === "close-slide") { closeSlide(); return; }

    if (action === "toggle-subs") {
      var sid = el.getAttribute("data-id");
      state.subOpen = state.subOpen || {};
      var isOpen = state.subOpen[sid] !== undefined ? state.subOpen[sid] : (state.view === "module" && state.moduleId === sid);
      state.subOpen[sid] = !isOpen;
      syncChrome();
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
    if (e.key === "Escape") { closeMenu(); closeSlide(); }
  });

  render(false);
})();
