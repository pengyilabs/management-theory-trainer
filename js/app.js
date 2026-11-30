/* Management Theory exam trainer. */
(function () {
  "use strict";

  var MODULES = window.MODULES || [];
  var EXAM = window.EXAM || { easy: [], compare: [], apply: [] };
  var KEY = "mt_trainer_v1";
  var MOCK_SECONDS = 120 * 60;

  var SUBS = {
    theory: ["Definition", "The test", "Constructs and variables", "Falsifiability", "Contribution"],
    weber: ["Why authority", "Three types", "Bureaucracy", "Predictability", "Rationality"],
    simon: ["Economic man", "Satisficing", "Facts and values", "Decision premises", "Limits and AI"],
    rdt: ["The claim", "Power asymmetry", "Determinants", "Responses", "Versus RBV"],
    tce: ["Make or buy", "Assumptions", "Three attributes", "Transformation", "Two gaps", "Hybrids"],
    institutional: ["Legitimacy", "Myth and ceremony", "Isomorphism", "Decoupling", "Distinctiveness", "Limits"],
    behavioral: ["Coalition", "Quasi-resolution", "Uncertainty", "Search", "Escalation", "Escalation vs BTOF"],
    echelons: ["The claim", "The filter", "The team", "Proxies", "Moderators", "Is it a theory"],
    abv: ["Scarcity", "Definition", "Principles", "The loop", "Comparison"],
    goals: ["The claim", "Specific vs difficult", "Mechanisms", "Moderators", "Dark side"]
  };

  var STEP_EXAM = {
    theory: { easy: ["Theory"], compare: [], apply: ["Open application"] },
    weber: { easy: ["Weber"], compare: ["Weber versus Simon"], apply: [] },
    simon: { easy: ["Simon"], compare: ["Weber versus Simon"], apply: [] },
    rdt: { easy: ["Resource dependence"], compare: ["TCE versus RDT versus institutional", "RDT versus RBV"], apply: ["Resource dependence and platforms"] },
    tce: { easy: ["Transaction cost economics"], compare: ["TCE versus RDT versus institutional"], apply: [] },
    institutional: { easy: ["Institutional theory"], compare: ["TCE versus RDT versus institutional"], apply: ["Institutional theory and CSR"] },
    behavioral: { easy: ["Escalation of commitment"], compare: ["Goal setting versus BTOF", "Escalation versus BTOF"], apply: [] },
    echelons: { easy: ["Upper echelons"], compare: ["ABV versus upper echelons"], apply: [] },
    abv: { easy: ["Attention-based view"], compare: ["ABV versus upper echelons"], apply: ["Attention-based view and AI"] },
    goals: { easy: ["Goal setting"], compare: ["Goal setting versus BTOF"], apply: ["Goal setting and research"] }
  };

  var data = load();
  var state = { view: "home", moduleId: null, examTab: "brief", pendingSub: null, subOpen: {} };
  var examReveal = {};
  var quizState = {};
  var mock = {
    paper: null,
    answers: {},
    scores: {},
    revealed: false,
    started: false,
    remaining: MOCK_SECONDS,
    saved: false
  };
  var timerId = null;

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.taught) {
        d.quiz = d.quiz || {};
        d.mock = d.mock || { best: null, attempts: [] };
        return d;
      }
    } catch (e) {}
    return { taught: {}, quiz: {}, mock: { best: null, attempts: [] } };
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function qsOf(id) {
    if (!quizState[id]) quizState[id] = { answers: {}, text: {}, revealed: {}, self: {}, saved: false };
    return quizState[id];
  }
  function moduleById(id) {
    for (var i = 0; i < MODULES.length; i++) if (MODULES[i].id === id) return MODULES[i];
    return null;
  }
  function pick(arr, n) {
    var c = arr.slice();
    for (var i = c.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = c[i]; c[i] = c[j]; c[j] = t;
    }
    return c.slice(0, n);
  }

  function subsFor(m) {
    return SUBS[m.id] || m.sections.map(function (s) { return s.h; });
  }

  function stepQuestions(id) {
    var map = STEP_EXAM[id];
    if (!map) return [];
    var out = [];
    function add(tags, kind, pool) {
      tags.forEach(function (tag) {
        pool.forEach(function (q) {
          if (q.tag === tag) out.push({ kind: kind, tag: q.tag, q: q.q, model: q.model });
        });
      });
    }
    add(map.easy || [], "Easy recall", EXAM.easy);
    add(map.compare || [], "Comparison", EXAM.compare);
    add(map.apply || [], "Application", EXAM.apply);
    return out;
  }

  /* ---------------- navigation ---------------- */

  function navigate(view, id, sub, tab) {
    state.view = view;
    if (id) state.moduleId = id;
    if (view === "exam") state.examTab = tab || "brief";
    if (view === "module" && id) state.subOpen[id] = true;
    state.pendingSub = (sub === null || sub === undefined || sub === "") ? null : +sub;
    closeMenu();
    render(false);
    if (state.pendingSub !== null) {
      var target = document.getElementById("sec-" + state.moduleId + "-" + state.pendingSub);
      if (target) target.scrollIntoView();
      state.pendingSub = null;
    } else {
      window.scrollTo(0, 0);
    }
  }

  function syncChrome() {
    var active = state.view === "module" ? "" : state.view;
    var items = document.querySelectorAll("[data-side]");
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle("active", items[i].getAttribute("data-side") === active);
    }

    var stepsHtml = "";
    MODULES.forEach(function (m) {
      var isActive = state.view === "module" && state.moduleId === m.id;
      var cls = "side-step";
      if (isActive) cls += " active";
      if (data.taught[m.id]) cls += " done";
      var open = state.subOpen[m.id] !== undefined ? state.subOpen[m.id] : isActive;
      stepsHtml += '<div class="side-group' + (open ? " open" : "") + '">';
      stepsHtml += '<div class="side-row">';
      stepsHtml += '<button class="' + cls + '" data-nav="module" data-id="' + m.id + '"><span class="n">' + m.num + '</span><span class="t">' + m.title + '</span>' + (data.taught[m.id] ? '<span class="dot">✓</span>' : "") + "</button>";
      stepsHtml += '<button class="side-caret" data-action="toggle-subs" data-id="' + m.id + '" aria-label="Show sections">▸</button>';
      stepsHtml += "</div>";
      if (open) {
        stepsHtml += '<div class="side-subs">';
        subsFor(m).forEach(function (label, i) {
          stepsHtml += '<button class="side-sub" data-nav="module" data-id="' + m.id + '" data-sub="' + i + '">' + label + "</button>";
        });
        stepsHtml += "</div>";
      }
      stepsHtml += "</div>";
    });
    var box = $("#side-steps");
    if (box) box.innerHTML = stepsHtml;

    var taught = MODULES.filter(function (m) { return data.taught[m.id]; }).length;
    var pt = $("#side-progress-text");
    if (pt) pt.textContent = taught + " / " + MODULES.length + " taught";
    var pb = $("#side-progress-bar");
    if (pb) pb.style.width = Math.round((taught / MODULES.length) * 100) + "%";

    var title = "Management Theory";
    if (state.view === "module") {
      var m = moduleById(state.moduleId);
      if (m) title = m.title;
    } else if (state.view === "topics") title = "Topics";
    else if (state.view === "exam") title = state.examTab === "mock" ? "Mock paper" : "Exam";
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
    else if (state.view === "topics") html = viewTopics();
    else if (state.view === "module") html = viewModule(state.moduleId);
    else if (state.view === "exam") html = viewExam();
    else if (state.view === "cheat") html = viewCheat();
    app.innerHTML = html;
    syncChrome();
    if (preserve) window.scrollTo(0, y);
    if (state.view === "exam" && state.examTab === "mock") updateMockTotal();
  }

  /* ---------------- home ---------------- */

  function viewHome() {
    var taught = MODULES.filter(function (m) { return data.taught[m.id]; }).length;
    var quizzes = MODULES.filter(function (m) { return data.quiz[m.id]; }).length;
    var avg = 0;
    if (quizzes) {
      var sum = MODULES.reduce(function (s, m) { return s + (data.quiz[m.id] ? data.quiz[m.id].pct : 0); }, 0);
      avg = Math.round(sum / quizzes);
    }
    var best = data.mock.best;
    var h = "";
    h += '<section class="hero">';
    h += '<div class="kicker">UESTC SEM · 管理理论 · Fall 2026</div>';
    h += '<h1>Learn the theory, then answer the question.</h1>';
    h += '<p class="lede">Ten short teaching modules, a quiz after each one, and a mock paper built to his format. Every explanation comes from the class notes, the slides, and what he said in the final session.</p>';
    h += "</section>";

    h += '<div class="facts">';
    h += fact("Date", "Fri 4 Dec 2026");
    h += fact("Time", "10:00 to 12:00");
    h += fact("Venue", "A307, SEM Building");
    h += fact("Format", "Open book, 5 questions");
    h += fact("Weight", "40% of the grade");
    h += "</div>";

    h += '<div class="progress-panel">';
    h += stat("Topics taught", taught + '<small> / ' + MODULES.length + "</small>", taught / MODULES.length, taught ? "Tap a topic, read it, mark it taught." : "Start with topic 1.");
    h += stat("Quizzes taken", quizzes + '<small> / ' + MODULES.length + "</small>", quizzes / MODULES.length, "Best score is kept.");
    h += stat("Average quiz", avg + "<small>%</small>", avg / 100, "Across the quizzes you have taken.");
    h += stat("Mock exam best", (best === null || best === undefined ? "Not yet" : best + '<small> / 100</small>'), (best || 0) / 100, "Two hours, five questions.");
    h += "</div>";

    h += '<div class="section-head"><div><h2>Study path</h2><p>Read the idea, the detail, the terms, then take the quiz. The exam hook tells you how he asks it.</p></div><button class="btn ghost sm" data-nav="exam">See the exam</button></div>';
    h += '<div class="grid cols">';
    MODULES.forEach(function (m) { h += moduleCard(m); });
    h += "</div>";

    h += '<div class="card" style="margin-top:24px">';
    h += '<div class="spread"><div><h3 style="margin-bottom:4px">Ready to test under time?</h3><p class="muted" style="margin:0;font-size:14px">The mock draws three easy recall questions, one comparison, and one application. Two hours, open book.</p></div><button class="btn teal" data-nav="exam" data-tab="mock">Open the mock exam</button></div>';
    h += "</div>";
    return h;
  }

  function fact(k, v) {
    return '<div class="fact"><span>' + k + "</span><b>" + v + "</b></div>";
  }
  function stat(k, v, pct, note) {
    pct = Math.max(0, Math.min(1, pct || 0));
    return '<div class="stat"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="bar"><i style="width:' + Math.round(pct * 100) + '%"></i></div><div class="note" style="margin-top:6px">' + note + "</div></div>";
  }

  function moduleCard(m) {
    var done = !!data.taught[m.id];
    var quiz = data.quiz[m.id];
    var h = "";
    h += '<button class="mod-card ' + (done ? "done" : "") + '" data-nav="module" data-id="' + m.id + '">';
    h += '<div class="mod-top"><span class="num">' + m.num + '</span><h3>' + m.title + "</h3></div>";
    h += "<p>" + m.subtitle + "</p>";
    h += '<div class="mod-meta">';
    h += '<span class="pill ' + (m.weight === "High" ? "high" : "mid") + '">' + (m.weight === "High" ? "High yield" : "Core") + "</span>";
    if (done) h += '<span class="pill ok">Taught</span>';
    if (quiz) h += '<span class="pill">Quiz ' + quiz.pct + "%</span>";
    h += "</div></button>";
    return h;
  }

  /* ---------------- topics ---------------- */

  function viewTopics() {
    var h = "";
    h += '<div class="kicker">The course in ten modules</div>';
    h += "<h1>Topics</h1>";
    h += '<p class="lede">The order follows the course: theory and evidence, then the two rational-systems classics, then the environment theories, then the firm inside, then the information-processing theories, and finally goals.</p>';
    h += '<div class="grid cols" style="margin-top:22px">';
    MODULES.forEach(function (m) { h += moduleCard(m); });
    h += "</div>";
    return h;
  }

  /* ---------------- module ---------------- */

  function viewModule(id) {
    var m = moduleById(id);
    if (!m) return '<p>Module not found. <button class="btn" data-nav="topics">Back to topics</button></p>';
    var qs = qsOf(id);
    var h = "";
    h += '<button class="back" data-nav="topics">← All topics</button>';
    h += '<div class="module-head"><span class="num">' + m.num + '</span><div><h1>' + m.title + "</h1><p class=\"sub\">" + m.subtitle + "</p></div></div>";
    h += '<div class="row" style="margin:0 0 10px">';
    h += '<span class="pill ' + (m.weight === "High" ? "high" : "mid") + '">' + (m.weight === "High" ? "High yield" : "Core") + "</span>";
    if (data.taught[id]) h += '<span class="pill ok">Marked as taught</span>';
    h += "</div>";
    h += '<div class="idea"><div class="k">The one idea</div><p>' + m.idea + "</p></div>";

    h += '<div class="teach">';
    m.sections.forEach(function (s, i) {
      h += '<h2 id="sec-' + m.id + '-' + i + '">' + s.h + "</h2>";
      (s.p || []).forEach(function (p) { h += "<p>" + p + "</p>"; });
      if (s.list && s.list.length) {
        h += "<ul>";
        s.list.forEach(function (li) { h += "<li>" + li + "</li>"; });
        h += "</ul>";
      }
    });
    h += "</div>";

    h += '<h2 style="font-size:21px;margin:26px 0 4px">Terms to say out loud</h2>';
    h += '<div class="terms">';
    m.terms.forEach(function (t) {
      h += '<div class="term"><b>' + t[0] + "</b><span>" + t[1] + "</span></div>";
    });
    h += "</div>";

    h += '<div class="hook"><div class="k">How he asks it</div><p>' + m.hook + "</p></div>";

    h += examBlock(m);

    h += '<div class="row"><button class="btn ' + (data.taught[id] ? "ghost" : "primary") + '" data-action="toggle-taught" data-id="' + id + '">' + (data.taught[id] ? "Mark as not taught" : "Mark as taught") + "</button>";
    h += '<button class="btn ghost" data-action="goto-mock">Sit the mock paper</button></div>';

    h += quizBlock(m, qs);
    return h;
  }

  function examBlock(m) {
    var list = stepQuestions(m.id);
    if (!list.length) return "";
    var h = "";
    h += '<section class="exam-in-step">';
    h += '<div class="quiz-title"><h2>What he can ask on this</h2><span class="small muted">' + list.length + (list.length === 1 ? " question" : " questions") + "</span></div>";
    h += '<p class="small muted" style="margin-top:4px">From his final-class list and the revision slides. Answer it in your head first, then reveal the model.</p>';
    list.forEach(function (q, i) {
      var key = m.id + ":" + i;
      h += '<div class="q-card exam-q">';
      h += '<div class="q-head">' + q.kind + " · " + q.tag + "</div>";
      h += '<p class="q-text">' + q.q + "</p>";
      if (examReveal[key]) {
        h += '<div class="model"><div class="k">Model answer</div>' + q.model + "</div>";
      } else {
        h += '<button class="btn sm" data-action="reveal-exam" data-module="' + m.id + '" data-q="' + i + '">Reveal model answer</button>';
      }
      h += "</div>";
    });
    h += "</section>";
    return h;
  }

  function quizBlock(m, qs) {
    var h = "";
    var total = m.quiz.length;
    var score = 0;
    var done = 0;

    m.quiz.forEach(function (q, i) {
      if (q.type === "mcq") {
        if (qs.answers[i] !== undefined) {
          done++;
          if (qs.answers[i] === q.a) score++;
        }
      } else {
        if (qs.self[i] !== undefined) {
          done++;
          if (qs.self[i] === 1) score++;
        }
      }
    });

    var allDone = done === total;
    h += '<section class="quiz-wrap"><div class="quiz-title"><h2>Check yourself</h2><span class="small muted">' + done + " of " + total + " answered</span></div>";
    h += '<p class="small muted" style="margin-top:4px">Multiple choice is marked automatically. Short answers are marked by you against the model answer, which is how the real paper rewards understanding over memory.</p>';

    m.quiz.forEach(function (q, i) {
      h += '<div class="q-card">';
      h += '<div class="q-head">Question ' + (i + 1) + " of " + total + "</div>";
      h += '<p class="q-text">' + q.q + "</p>";
      if (q.type === "mcq") {
        h += '<div class="opts">';
        q.opts.forEach(function (opt, oi) {
          var cls = "opt";
          var answered = qs.answers[i] !== undefined;
          if (answered) {
            cls += " locked";
            if (oi === q.a) cls += " correct";
            else if (oi === qs.answers[i]) cls += " wrong";
          }
          h += '<button class="' + cls + '" data-action="mcq" data-module="' + m.id + '" data-q="' + i + '" data-opt="' + oi + '"><span class="letter">' + "ABCD".charAt(oi) + "</span>" + esc(opt) + "</button>";
        });
        h += "</div>";
        if (qs.answers[i] !== undefined) {
          h += '<div class="why"><b>' + (qs.answers[i] === q.a ? "Correct." : "Not quite.") + "</b> " + q.why + "</div>";
        }
      } else {
        h += '<textarea class="answer" data-quiz-text data-module="' + m.id + '" data-q="' + i + '" placeholder="Write your answer, then reveal the model.">' + esc(qs.text[i] || "") + "</textarea>";
        if (!qs.revealed[i]) {
          h += '<div class="row" style="margin-top:9px"><button class="btn sm" data-action="reveal" data-module="' + m.id + '" data-q="' + i + '">Reveal model answer</button></div>';
        } else {
          h += '<div class="model"><div class="k">Model answer</div>' + q.model + "</div>";
          if (qs.self[i] === undefined) {
            h += '<div class="selfmark"><button class="btn sm yes" data-action="self" data-module="' + m.id + '" data-q="' + i + '" data-val="1">I had the core of it</button><button class="btn sm no" data-action="self" data-module="' + m.id + '" data-q="' + i + '" data-val="0">I missed something important</button></div>';
          } else {
            h += '<div class="why"><b>' + (qs.self[i] === 1 ? "Marked as correct." : "Marked as missed.") + "</b> Self-marking is honest here: the exam asks you to organise the answer, so the structure matters as much as the facts.</div>";
          }
        }
      }
      h += "</div>";
    });

    if (allDone) {
      if (!qs.saved) {
        qs.saved = true;
        var pct = Math.round((score / total) * 100);
        var prev = data.quiz[m.id];
        if (!prev || pct >= prev.pct) {
          data.quiz[m.id] = { score: score, total: total, pct: pct };
          save();
        }
      }
      h += '<div class="quiz-result"><div><div class="score">' + score + " <small>/ " + total + "</small></div><p>" + (score === total ? "Full marks. Move to the next topic." : "Review the misses, then retake it. The goal is the structure, not the number.") + '</p></div><button class="btn" data-action="retake" data-module="' + m.id + '">Retake quiz</button></div>';
    } else {
      h += '<div class="row" style="margin-top:12px"><button class="btn ghost sm" data-action="retake" data-module="' + m.id + '">Reset quiz</button></div>';
    }

    h += "</section>";
    return h;
  }

  /* ---------------- exam ---------------- */

  function viewExam() {
    var h = "";
    h += '<div class="kicker">Five questions, two hours, open book</div>';
    h += "<h1>The exam</h1>";
    h += '<p class="lede">From the official notice and his briefing in the final class. The same questions sit inside each step, next to the theory they test.</p>';
    h += '<div class="tabs" role="tablist">';
    h += tabBtn("brief", "What he asks", state.examTab === "brief");
    h += tabBtn("mock", "Mock paper", state.examTab === "mock");
    h += "</div>";
    h += state.examTab === "mock" ? examMock() : examBrief();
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

    h += '<div class="section-head" style="margin-top:30px"><div><h2>The six questions he read out</h2><p>These are the best guide to the real paper. Each one opens the step that teaches it.</p></div></div>';
    h += '<div class="qmap">';
    h += qrow(1, "In which theory do we talk about coupling? Define decoupling.", "Easy · Institutional theory · Topic 6", "institutional");
    h += qrow(2, "What are the sources of authority according to Weber?", "Easy · Weber · Topic 2", "weber");
    h += qrow(3, "Why do specific and difficult goals improve performance?", "Easy · Goal setting · Topic 10", "goals");
    h += qrow(4, "What are the important attributes of a transaction?", "More challenging · TCE · Topic 5", "tce");
    h += qrow(5, "Compare the attention-based view and upper echelons on limited information processing and on rationality.", "Comparison · Topics 8 and 9", "echelons");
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

    h += '<div class="hook" style="margin-top:26px"><div class="k">What the paper rewards</div><p>Understanding, not memory. Three answers can come straight from the revision slides. The comparison and the application are where you show that you can use a theory on a case you have not seen before.</p></div>';
    h += '<div class="row" style="margin-top:22px"><button class="btn teal" data-action="exam-tab" data-tab="mock">Sit the mock paper</button></div>';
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
    h += cheat("Resource dependence", "Dependence is the flip side of power. Power is the asymmetry between the two directions. Dependence rises with importance (magnitude and criticality), discretion and concentration (substitutability). Responses: buffer, bridge, co-opt, integrate, political action. Outside-in constraint, against RBV's inside-out VRIO advantage.");
    h += cheat("Transaction cost economics", "Boundary set by production cost plus governance cost. Attributes: uncertainty, frequency, asset specificity; specificity is the pivot. The fundamental transformation makes a competitive relation bilateral. ΔC stays positive and shrinks. ΔG can go negative. Integrate when ΔC + ΔG is below zero.");
    h += cheat("Institutional theory", "Legitimacy is a survival condition. Formal structure as myth and ceremony. Isomorphism: coercive, mimetic, normative. Decoupling separates the certificate from the work. Optimal distinctiveness balances conformity and differentiation.");
    h += cheat("Behavioral theory", "The firm is a coalition, so no single maximand. Quasi-resolution: local rationality, acceptable levels, sequential attention. Uncertainty avoidance via short feedback, negotiated environment, buffers. Problemistic search is motivated, local and biased. Aspiration is a blend of industry average and own past.");
    h += cheat("Escalation", "Persist after negative feedback. Drivers: self-justification, biased information processing, consistency norms. Expo 86: 78 million and a 6 million worst-case deficit became 1.5 billion and a 311 million deficit. Temporal model moves from economics to politics. Contrast with BTOF: persist versus search, reconciled by responsibility, reversibility and time.");
    h += cheat("Upper echelons", "Outcomes partially predicted by TMT backgrounds. Proxies stand in for cognitive base and values, which filter field of vision, perception and interpretation. The team, not the hero. Moderators: discretion, job demands, power distribution, behavioural integration, environmental uncertainty. Mechanism is what saves it from being only a framework.");
    h += cheat("Attention-based view", "Attention is noticing, encoding, interpreting, and focusing time and effort on issues and answers. Three principles: focus, situated attention, structural distribution. Attention structures: rules, players, positions, resources. Channels carry issues. Moves feed back into structure, so attention is path-dependent. Firms are what they attend to.");
    h += cheat("Goal setting", "Specific and difficult goals beat do-your-best. Four mechanisms: direction, effort, persistence, strategy. Three moderators: commitment, feedback, task complexity. Complex is not difficult. Dark side: narrow goals, too many goals, short horizons, risk taking, unethical behaviour, lost intrinsic motivation. Counterpoint: stepping stones and curiosity.");
    h += "</div>";

    h += '<div class="grid two" style="margin-top:22px">';
    h += '<div class="card"><h2 style="font-size:20px">Names and years</h2><p class="small" style="line-height:1.7">Bacharach 1989 · Weber 1922/1978 · Simon 1947/1957 · Meyer and Rowan 1977 · DiMaggio and Powell 1983 · Pfeffer and Salancik 1978 · Williamson 1981 · Cyert and March 1963 · Hambrick and Mason 1984 · Hambrick 2007 · Ocasio 1997 · Locke and Latham 2002 · Ordóñez et al. 2009 · Staw 1981 · Ross and Staw 1986 · Barney, VRIO.</p></div>';
    h += '<div class="card"><h2 style="font-size:20px">Numbers to remember</h2><p class="small" style="line-height:1.7">Five questions, two hours, 20 per cent each, 40 per cent of the grade. Three easy, one comparison, one application. Goal difficulty effect sizes d = .52 to .82; specific versus do-your-best d = .42 to .80. Expo 86: 78 million and 6 million deficit, then 1.5 billion and 311 million. Delivery platform commission about 25 per cent. Samsung panel investment about 10 million dollars.</p></div>';
    h += "</div>";

    h += '<div class="hook" style="margin-top:24px"><div class="k">If you blank</div><p>Write the definition first, then the theory’s claim, then one mechanism, then the case. A structured partial answer scores better than a full but unordered one. Open the relevant topic in this app, copy the one idea sentence, and build from it.</p></div>';
    return h;
  }

  function cheat(t, d) {
    return '<div class="cheat"><h3>' + t + "</h3><p>" + d + "</p></div>";
  }

  /* ---------------- mock exam ---------------- */

  function ensurePaper() {
    if (mock.paper) return;
    var easy = pick(EXAM.easy, 3);
    var comp = pick(EXAM.compare, 1);
    var app = pick(EXAM.apply, 1);
    mock.paper = [];
    easy.forEach(function (e) { mock.paper.push({ kind: "Easy recall", tag: e.tag, q: e.q, model: e.model }); });
    comp.forEach(function (e) { mock.paper.push({ kind: "Comparison", tag: e.tag, q: e.q, model: e.model }); });
    app.forEach(function (e) { mock.paper.push({ kind: "Application", tag: e.tag, q: e.q, model: e.model }); });
  }

  function examMock() {
    ensurePaper();
    var h = "";
    h += '<p class="lede" style="margin-top:0">Three easy recall questions, one comparison, one application. The paper is drawn at random. Write full answers, reveal the models, and mark yourself out of 20 per question.</p>';

    h += '<div class="timer-bar no-print"><div><div class="small" style="color:#aab6c4;letter-spacing:.1em;text-transform:uppercase">Time left</div><div class="timer" id="timer">' + fmtTime(mock.remaining) + '</div></div><div class="spacer"></div>';
    h += '<button class="btn sm" id="timer-btn" data-action="timer-toggle">' + (timerId ? "Pause" : (mock.started ? "Resume" : "Start timer")) + "</button>";
    h += '<button class="btn sm" data-action="timer-reset">Reset</button>';
    h += '<button class="btn sm" data-action="new-paper">New paper</button>';
    h += "</div>";

    mock.paper.forEach(function (q, i) {
      h += '<div class="q-card mock-q">';
      h += '<div class="q-num"><span class="pill">' + q.kind + '</span><span>' + q.tag + '</span><span class="marks">20 marks</span></div>';
      h += '<p class="q-text">' + q.q + "</p>";
      h += '<textarea class="answer" data-mock-text data-q="' + i + '" placeholder="Write your answer here. Define, state the main arguments, then analyse the specific question." ' + (mock.revealed ? "" : "") + ">" + esc(mock.answers[i] || "") + "</textarea>";
      if (mock.revealed) {
        h += '<div class="model"><div class="k">Model answer</div>' + q.model + "</div>";
        h += '<div class="score-row"><label>Your mark</label><input type="range" min="0" max="20" step="1" value="' + (mock.scores[i] || 0) + '" data-mock-score data-q="' + i + '"><output data-out="' + i + '">' + (mock.scores[i] || 0) + " / 20</output></div>";
      }
      h += "</div>";
    });

    if (!mock.revealed) {
      h += '<div class="row" style="margin-top:16px"><button class="btn teal" data-action="mock-reveal">Finish and mark</button><button class="btn ghost" data-action="new-paper">Start a new paper</button></div>';
      h += '<p class="note" style="margin-top:10px">Open book means your notes are allowed. Laptops and PADs are not allowed in the real room.</p>';
    } else {
      h += '<div class="total-box"><div><div class="small" style="color:#aab6c4;letter-spacing:.1em;text-transform:uppercase">Your total</div><div class="v" id="mock-total">0 / 100</div></div><div class="row"><button class="btn" data-action="save-attempt">Save attempt</button><button class="btn ghost" data-action="new-paper">New paper</button></div></div>';
      h += '<p class="note" style="margin-top:10px">Mark honestly. The point is to find the gap before the room does. Saved attempts appear on the home page.</p>';
    }
    return h;
  }

  function fmtTime(s) {
    s = Math.max(0, s);
    var hh = Math.floor(s / 3600);
    var mm = Math.floor((s % 3600) / 60);
    var ss = s % 60;
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return hh + ":" + p(mm) + ":" + p(ss);
  }

  function updateTimerUI() {
    var el = $("#timer");
    if (!el) return;
    el.textContent = fmtTime(mock.remaining);
    el.classList.toggle("warn", mock.remaining <= 10 * 60);
  }

  function startTimer() {
    if (timerId || mock.remaining <= 0) return;
    mock.started = true;
    timerId = setInterval(function () {
      mock.remaining--;
      if (mock.remaining <= 0) {
        mock.remaining = 0;
        stopTimer();
      }
      updateTimerUI();
    }, 1000);
    var btn = $("#timer-btn");
    if (btn) btn.textContent = "Pause";
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    var btn = $("#timer-btn");
    if (btn) btn.textContent = mock.started ? "Resume" : "Start timer";
  }

  function updateMockTotal() {
    if (!mock.revealed) return;
    var total = 0;
    mock.paper.forEach(function (q, i) { total += (mock.scores[i] || 0); });
    var el = $("#mock-total");
    if (el) el.textContent = total + " / 100";
    mock.paper.forEach(function (q, i) {
      var out = document.querySelector('[data-out="' + i + '"]');
      if (out) out.textContent = (mock.scores[i] || 0) + " / 20";
    });
  }

  function newPaper() {
    mock.paper = null;
    mock.answers = {};
    mock.scores = {};
    mock.revealed = false;
    mock.started = false;
    mock.remaining = MOCK_SECONDS;
    mock.saved = false;
    stopTimer();
    render(false);
    window.scrollTo(0, 0);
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

    if (action === "toggle-menu") {
      toggleMenu();
      return;
    }
    if (action === "close-menu") {
      closeMenu();
      return;
    }
    if (action === "toggle-subs") {
      var sid = el.getAttribute("data-id");
      state.subOpen[sid] = !(state.subOpen[sid] !== undefined ? state.subOpen[sid] : true);
      syncChrome();
      return;
    }
    if (action === "exam-tab") {
      state.examTab = el.getAttribute("data-tab");
      if (state.examTab === "mock") ensurePaper();
      render(false);
      window.scrollTo(0, 0);
      return;
    }
    if (action === "reveal-exam") {
      examReveal[el.getAttribute("data-module") + ":" + el.getAttribute("data-q")] = true;
      render(true);
      return;
    }

    if (action === "toggle-taught") {
      var id = el.getAttribute("data-id");
      data.taught[id] = !data.taught[id];
      save();
      render(true);
    } else if (action === "mcq") {
      var mid = el.getAttribute("data-module");
      var qi = +el.getAttribute("data-q");
      var oi = +el.getAttribute("data-opt");
      var qs = qsOf(mid);
      if (qs.answers[qi] !== undefined) return;
      qs.answers[qi] = oi;
      render(true);
    } else if (action === "reveal") {
      var mid2 = el.getAttribute("data-module");
      var qi2 = +el.getAttribute("data-q");
      qsOf(mid2).revealed[qi2] = true;
      render(true);
    } else if (action === "self") {
      var mid3 = el.getAttribute("data-module");
      var qi3 = +el.getAttribute("data-q");
      var val = +el.getAttribute("data-val");
      qsOf(mid3).self[qi3] = val;
      render(true);
    } else if (action === "retake") {
      var mid4 = el.getAttribute("data-module");
      delete quizState[mid4];
      render(true);
    } else if (action === "goto-mock") {
      navigate("exam", null, null, "mock");
    } else if (action === "print") {
      window.print();
    } else if (action === "timer-toggle") {
      if (timerId) stopTimer();
      else startTimer();
    } else if (action === "timer-reset") {
      stopTimer();
      mock.started = false;
      mock.remaining = MOCK_SECONDS;
      updateTimerUI();
      var btn = $("#timer-btn");
      if (btn) btn.textContent = "Start timer";
    } else if (action === "new-paper") {
      newPaper();
    } else if (action === "mock-reveal") {
      mock.revealed = true;
      stopTimer();
      render(true);
      var firstModel = $(".mock-q .model");
      if (firstModel) firstModel.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (action === "save-attempt") {
      var total = 0;
      mock.paper.forEach(function (q, i) { total += (mock.scores[i] || 0); });
      if (data.mock.best === null || total > data.mock.best) data.mock.best = total;
      data.mock.attempts.push({ date: new Date().toISOString().slice(0, 10), score: total });
      if (data.mock.attempts.length > 20) data.mock.attempts.shift();
      save();
      mock.saved = true;
      el.textContent = "Saved";
    }
  });

  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.matches("[data-quiz-text]")) {
      var id = t.getAttribute("data-module");
      var i = +t.getAttribute("data-q");
      qsOf(id).text[i] = t.value;
    } else if (t.matches("[data-mock-text]")) {
      mock.answers[+t.getAttribute("data-q")] = t.value;
    } else if (t.matches("[data-mock-score]")) {
      mock.scores[+t.getAttribute("data-q")] = +t.value;
      updateMockTotal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  render(false);
})();
