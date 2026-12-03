/* Management Theory exam trainer: one lesson and one question per step. */
(function () {
  "use strict";

  var MODULES = window.MODULES || [];
  var PRACTICE = window.PRACTICE || [];
  var KEY = "mt_steps_v3";

  var data = load();
  var state = { view: "cheat", moduleId: null, step: 0 };
  var practice = { order: [], idx: 0, answers: {}, filter: "All", done: false };
  var THEME_KEY = "mt_theme";
  var VIEW_KEY = "mt_view_v1";
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  var restoreY = restoreView();

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    var isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    if (persist) {
      try { localStorage.setItem(THEME_KEY, isDark ? "dark" : "light"); } catch (e) {}
    }
    var btns = document.querySelectorAll('[data-action="toggle-theme"]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", isDark ? "true" : "false");
      btns[i].setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    var labels = document.querySelectorAll(".theme-label");
    for (var j = 0; j < labels.length; j++) labels[j].textContent = isDark ? "Light mode" : "Dark mode";
  }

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
  function nextModule(id) {
    for (var i = 0; i < MODULES.length; i++) {
      if (MODULES[i].id === id) return MODULES[i + 1] || null;
    }
    return null;
  }

  function restoreView() {
    try {
      var raw = sessionStorage.getItem(VIEW_KEY);
      if (!raw) return 0;
      var v = JSON.parse(raw);
      if (!v) return 0;
      if (v.view === "module") {
        var m = moduleById(v.moduleId);
        if (!m) return 0;
        state.view = "module";
        state.moduleId = m.id;
        state.step = Math.max(0, Math.min(+v.step || 0, m.steps.length - 1));
      } else if (v.view === "qa" || v.view === "exam" || v.view === "cheat") {
        state.view = v.view;
        if (v.view === "exam") ensurePractice();
      } else {
        return 0;
      }
      return Math.max(0, +v.y || 0);
    } catch (e) { return 0; }
  }

  function saveView() {
    try {
      sessionStorage.setItem(VIEW_KEY, JSON.stringify({
        view: state.view,
        moduleId: state.moduleId,
        step: state.step,
        y: window.scrollY || 0
      }));
    } catch (e) {}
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
      if (el) { el.scrollIntoView(); saveView(); return; }
    }
    window.scrollTo(0, 0);
    saveView();
  }

  function syncChrome() {
    var active = state.view === "module" ? "" : state.view;
    var items = document.querySelectorAll("[data-side]");
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle("active", items[i].getAttribute("data-side") === active);
    }

    var html = '<button class="side-step" data-side="cheat" data-nav="cheat"><span class="n">00</span><span class="t">Cheat sheet</span></button>';
    MODULES.forEach(function (m) {
      var isActive = state.view === "module" && state.moduleId === m.id;
      var complete = moduleDoneCount(m) === m.steps.length;
      var cls = "side-step";
      if (isActive) cls += " active";
      if (complete) cls += " done";
      html += '<button class="' + cls + '" data-nav="module" data-id="' + m.id + '">';
      html += '<span class="n">' + (m.num < 10 ? "0" : "") + m.num + "</span>";
      html += '<span class="t">' + esc(m.short || m.title) + "</span>";
      if (complete) html += '<span class="dot">✓</span>';
      html += "</button>";
    });
    var box = $("#side-steps");
    if (box) box.innerHTML = html;

    var title = "Management Theory";
    if (state.view === "module") {
      var m = moduleById(state.moduleId);
      if (m) title = m.title;
    } else if (state.view === "exam") title = "Exam practice";
    else if (state.view === "qa") title = "Professor Q&A";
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
    if (state.view === "module") html = viewModule(state.moduleId);
    else if (state.view === "exam") html = viewExam();
    else if (state.view === "qa") html = viewQa();
    else html = viewCheat();
    app.innerHTML = html;
    syncChrome();
    if (preserve) window.scrollTo(0, y);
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
    if (!m) return '<p>Module not found. <button class="btn" data-nav="cheat">Back to the overview</button></p>';
    var done = moduleDoneCount(m);
    var h = "";

    h += '<button class="back" data-nav="cheat">← Overview</button>';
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
    h += '<button class="btn ghost" data-nav="cheat">Overview</button>';
    h += "</div></div>";
    return h;
  }

  /* ---------------- professor Q&A ---------------- */

  var QA_THEORY_LABELS = {
    "Weber": "Weber",
    "Simon": "Simon",
    "Institutional": "Institutional theory",
    "RDT": "Resource dependence",
    "TCE": "Transaction cost economics",
    "BTOF": "Behavioral theory of the firm",
    "Upper echelons": "Upper echelons",
    "ABV": "Attention-based view",
    "Goal setting": "Goal setting",
    "Escalation": "Escalation",
    "Bacharach": "Organizational theory",
    "Comparison": "Cross-theory"
  };
  var QA_THEORY_ORDER = ["Bacharach", "Weber", "Simon", "Institutional", "RDT", "TCE", "BTOF", "Upper echelons", "ABV", "Goal setting", "Escalation", "Comparison"];

  function qaTheoryLabel(t) {
    return QA_THEORY_LABELS[t] || t;
  }

  function viewQa() {
    var qa = window.QA || [];
    var counts = {};
    qa.forEach(function (x) {
      counts[x.th] = (counts[x.th] || 0) + 1;
    });
    var theories = QA_THEORY_ORDER.filter(function (t) { return counts[t]; });

    var h = '<div class="module-lead">';
    h += '<div class="module-tag">Across the course · ' + qa.length + ' questions</div>';
    h += '<h1 class="module-title">Professor Q&amp;A</h1>';
    h += '<p class="module-sub">The questions he asked in class, the answer he expected, and the theory each one belongs to. Pick a theory below; use the ID when you want one changed or removed.</p>';
    h += '<div class="module-count">' + (theories.length - 1) + ' theories + cross-theory</div>';
    h += "</div>";

    h += '<div class="qa-pills no-print" role="group" aria-label="Filter by theory">';
    h += '<button type="button" class="qa-pill is-on" data-qa-th="All" aria-pressed="true">All <span>' + qa.length + "</span></button>";
    theories.forEach(function (t) {
      h += '<button type="button" class="qa-pill" data-qa-th="' + esc(t) + '" aria-pressed="false">' + esc(qaTheoryLabel(t)) + ' <span>' + counts[t] + "</span></button>";
    });
    h += "</div>";

    h += '<p class="qa-note"><b>How to read the tags:</b> they use the course’s theory names in full, not abbreviations. <b>Organizational theory</b> is Bacharach’s criteria for judging a theory, not a theory of organisation. <b>Cross-theory</b> means the question connects two or more theories.</p>';

    h += '<div class="qa-tools no-print">';
    h += '<input id="qa-search" type="search" placeholder="Search a question, answer, case or theory…" aria-label="Search questions">';
    h += '<span class="qa-count" id="qa-count" aria-live="polite">' + qa.length + " questions</span>";
    h += "</div>";

    h += '<div class="qa-list" id="qa-list">';
    qa.forEach(function (x) {
      h += '<article class="qa-card" data-th="' + esc(x.th) + '">';
      h += '<div class="qa-meta"><span class="qa-id">' + esc(x.id) + '</span><span class="qa-tag">' + esc(qaTheoryLabel(x.th)) + "</span></div>";
      h += '<h3 class="qa-q">' + esc(x.q) + "</h3>";
      h += '<div class="qa-a"><b>Expected answer</b><p>' + esc(x.a) + "</p></div>";
      h += "</article>";
    });
    h += "</div>";
    return h;
  }

  function filterQa() {
    var input = document.getElementById("qa-search");
    var active = document.querySelector(".qa-pill.is-on");
    var q = input ? input.value.trim().toLowerCase() : "";
    var tv = active ? active.getAttribute("data-qa-th") : "All";
    var cards = document.querySelectorAll("#qa-list .qa-card");
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var ok = (tv === "All" || c.getAttribute("data-th") === tv) &&
        (!q || c.textContent.toLowerCase().indexOf(q) >= 0);
      c.style.display = ok ? "" : "none";
      if (ok) shown++;
    }
    var count = document.getElementById("qa-count");
    if (count) count.textContent = shown + (shown === 1 ? " question" : " questions");
  }

  /* ---------------- exam ---------------- */

  function viewExam() {
    return examPractice();
  }

  /* ---------------- cheat sheet ---------------- */

  function viewCheat() {
    var h = "";
    h += '<div class="module-lead">';
    h += '<div class="module-tag">Module 00 · All theories</div>';
    h += '<h1 class="module-title">Cheat sheet</h1>';
    h += '<p class="module-sub">Every theory in one page, with the paper it comes from. Each box starts in plain words, then gives the definition, the claim, the mechanism and the case, plus a diagram of the theory’s moving parts. Use it as the map, then open a module for the full lesson.</p>';
    h += '<div class="module-count">11 theories · 11 papers</div>';
    h += "</div>";
    h += '<div class="row no-print" style="margin:16px 0 22px"><button class="btn" data-action="print">Print this page</button><button class="btn teal" data-nav="qa">Professor Q&amp;A</button></div>';

    var theories = [
      {
        t: "Weber",
        paper: "S2 · Weber and Simon (Scott 2003)",
        plain: "Authority is the right to give an order and expect it to be followed. Weber's point is that in a modern bureaucracy that right belongs to the office, not the person: the clerk can ask for your documents because the rule says so, even if you have never met her. That is why bureaucracies are predictable and accountable — and why they can be cold, slow and lose sight of the outcome.",
        def: "Authority is compliance the subordinate accepts as legitimate. Bureaucracy is rational-legal authority built into structure.",
        claim: "Rules and offices, not persons, make action predictable and accountable. The advantage is predictability, not efficiency.",
        mech: "Specialisation, hierarchy, impersonality, qualification and written rules move authority from the person to the office. Formal rationality follows the rule, which buys predictability and can lose the substantive point.",
        caseText: "A university administrator acts because a regulation gives them the office, not because of family or personality.",
        fig: window.CHEAT_FIGS.weber,
        mod: "weber-simon"
      },
      {
        t: "Simon",
        paper: "S2 · Weber and Simon (Scott 2003)",
        plain: "Bounded rationality means you are smart but not omniscient: you do not know every option, you cannot calculate every consequence, and you do not have forever. So you look until an option is good enough, then stop. A manager does not find the perfect supplier; she takes the first quote that meets the spec and the budget. Organisations make this easier by teaching people what to notice and which questions to ask.",
        def: "Bounded rationality is intendedly rational choice, limited by information, cognition and time. Satisficing stops at the first option above the aspiration level.",
        claim: "Real decision-makers satisfice rather than optimise, and organisations shape those choices through decision premises.",
        mech: "Information is costly, attention finite and time short, so search stops at the first option that clears the aspiration level. Procedures, training, decision premises and the means-ends chain remove decisions from the individual.",
        caseText: "A manager approves the first quote that meets the spec and the budget, not the optimal one.",
        fig: window.CHEAT_FIGS.simon,
        mod: "weber-simon"
      },
      {
        t: "Institutional theory",
        paper: "S3 · Meyer and Rowan (1977), plus DiMaggio and Powell (1983)",
        plain: "Institutional theory says organisations also need to look legitimate, not just work well. A university can teach badly and still survive if its degrees are recognised, its ceremonies look right and its forms match what regulators expect. When the official structure and the real work drift apart, the organisation keeps the certificate and quietly does the work its own way — that is decoupling.",
        def: "Organisations adopt structures that are legitimate in their field, to be recognised as proper, not only to be efficient.",
        claim: "Legitimacy is a survival condition, and field pressure makes organisations in the same field become alike.",
        mech: "Coercive, mimetic and normative isomorphism spread the myths of the field. When formal structure conflicts with the technical core, decoupling keeps the certificate while the work continues as before.",
        caseText: "A university publishes learning outcomes and runs a graduation ceremony: neither improves a lecture, but both make the degree recognisable to employers and other universities.",
        fig: window.CHEAT_FIGS.institutional,
        mod: "institutional"
      },
      {
        t: "Resource dependence",
        paper: "S4 · Pfeffer (2003) on Pfeffer and Salancik (1978)",
        plain: "No organisation makes everything it needs. If a supplier, a platform or a regulator controls something you cannot easily replace, they have power over you, even if you are profitable. Resource dependence theory says you will try to reduce that dependence — by holding stock, finding a second supplier, signing them up as a partner, buying them, or lobbying the rules. The goal is not just profit; it is to keep breathing without asking permission.",
        def: "Dependence is the flip side of power. Power is the asymmetry between the two directions of dependence.",
        claim: "Organisations are constrained from outside by whoever controls the resources they need, so they manage dependence to protect survival and autonomy.",
        mech: "Dependence rises with importance (magnitude and criticality), discretion and concentration (substitutability). Responses are buffer, bridge, co-opt, absorb and political action.",
        caseText: "A restaurant depends on Meituan, Ele.me or JD for customers. The platform is concentrated, sets commissions and ranking unilaterally, and charges about 25 per cent; the restaurant multi-homes, builds a direct channel, or differentiates.",
        fig: window.CHEAT_FIGS.rdt,
        mod: "rdt"
      },
      {
        t: "Transaction cost economics",
        paper: "S5 · Williamson (1981)",
        plain: "Some things are easy to buy: paper clips, standard parts, a taxi ride. Other things are risky to buy because you have to invest in something that only works with one partner — a factory tool made for one car model, a software system built for one client. Once that money is sunk, the other side can renegotiate. Transaction cost economics says: when the risk gets high enough, it is cheaper to own the activity than to keep negotiating with someone who can hold you up.",
        def: "The boundary of the firm is set by production cost plus the cost of governing the transaction.",
        claim: "Asset specificity is the pivot: as it rises, market governance becomes expensive and integration wins.",
        mech: "Bounded rationality and opportunism leave contracts incomplete. Specificity triggers the fundamental transformation from a competitive to a bilateral relation, so integrate when ΔC + ΔG is below zero.",
        caseText: "Samsung can make a display panel for any device, which is low specificity. A panel engineered specifically for the iPhone is transaction-specific, about 10 million dollars. Once sunk, the price is renegotiated and the party that did not invest has the stronger position.",
        fig: window.CHEAT_FIGS.tce,
        mod: "tce"
      },
      {
        t: "Behavioral theory",
        paper: "S6 · Cyert (1992) on Cyert and March (1963)",
        plain: "A firm is not one brain deciding; it is a group of departments with different targets. Sales wants volume, finance wants margin, R&D wants time. Behavioral theory says the firm copes by letting each unit pursue its own local goal, handling goals one at a time, and settling for an acceptable result instead of the best one. When something goes wrong it searches nearby for a fix, not across the whole universe, and it learns slowly from what happened.",
        def: "The firm is a coalition of subunits with partly conflicting goals, so it has no single maximand.",
        claim: "The firm satisfies, sequences attention, avoids uncertainty and searches near its current solution.",
        mech: "Quasi-resolution of conflict: local rationality, acceptable levels and sequential attention. Uncertainty is avoided by shortening feedback, negotiating the environment and buffering. Problemistic search is motivated, local and biased.",
        caseText: "A football club has a star player who wants to play every match and a coach who picks on form. It accommodates both. No one is maximising anything.",
        fig: window.CHEAT_FIGS.btof,
        mod: "behavioral"
      },
      {
        t: "Upper echelons (1984 and 2007)",
        paper: "S7 · Hambrick and Mason (1984); Hambrick (2007)",
        plain: "Executives do not see the whole company or the whole market. They see what their experience has taught them to notice. A former finance chief looks at the numbers; a former engineer looks at the product. Upper echelons theory says the top team's backgrounds act like a filter, so who is in the room partly predicts what the firm will choose — especially when they have room to act. The same environment looks different to different teams.",
        def: "Organisational outcomes are partially predicted by the backgrounds of the top management team.",
        claim: "Backgrounds filter what executives notice, interpret and choose. The team, not the hero, is the unit of analysis.",
        mech: "Observable proxies stand in for cognitive base and values, which filter field of vision, perception and interpretation. The 2007 update adds moderators: discretion, job demands, power distribution, behavioural integration and uncertainty.",
        caseText: "A CEO with a finance background inherits a firm with a strong R&D culture. Under pressure, the CEO cuts long-term research to protect quarterly numbers. The environment did not force it.",
        fig: window.CHEAT_FIGS.echelons,
        mod: "echelons"
      },
      {
        t: "Attention-based view",
        paper: "S8 · Ocasio (1997)",
        plain: "Attention is what the firm actually looks at. Two retailers can face the same market, but if one only counts daily sales and the other also reads complaints and technology news, they will notice different threats. The attention-based view says what gets noticed is not random: rules, meetings, metrics, roles and who has the boss's ear channel attention in predictable ways. Strategy is partly a fight over what the organisation pays attention to.",
        def: "Attention is noticing, encoding, interpreting and focusing time and effort on issues and answers.",
        claim: "Attention is scarce, and the firm's rules, players, positions and resources decide what gets noticed, so similar firms can see different things.",
        mech: "Three principles: focus, situated attention and structural distribution. Attention structures and channels supply issues and answers, and moves feed back into structure, so attention is path-dependent.",
        caseText: "A retailer that measures only sales notices a new competitor when revenue falls. One that also tracks customer complaints and technology trends sees the threat earlier.",
        fig: window.CHEAT_FIGS.abv,
        mod: "abv"
      },
      {
        t: "Goal setting",
        paper: "S9 · Locke and Latham (2002)",
        plain: "A vague goal — 'do better' — tells you nothing about where to put your effort. A specific, hard goal — 'add five new accounts in the north region by June' — tells you what to do on Monday. Goal setting theory says specific and difficult goals improve performance because they direct attention, increase effort, keep you going and push you to find a better method. But goals only work if you accept them, get feedback and the task is not so complex that effort alone cannot help.",
        def: "Specific and difficult goals raise performance relative to vague or easy goals.",
        claim: "Goals work through direction, effort, persistence and strategy, provided there is commitment, feedback and manageable task complexity.",
        mech: "A specific target removes ambiguity, and a difficult level mobilises effort. On complex tasks the gain shifts from effort to strategy. Narrow, excessive or short-horizon goals can backfire.",
        caseText: "A sales team told to 'increase sales' changes little. Told to 'add five new accounts in the north region by June', what they do on Monday morning changes.",
        fig: window.CHEAT_FIGS.goals,
        mod: "goals"
      },
      {
        t: "Escalation",
        paper: "S10 · Staw (1981); Ross and Staw (1986)",
        plain: "Escalation is throwing good money after bad. You have already spent a lot on a failing project; stopping now would mean admitting the earlier decision was wrong. So you spend a little more, then a little more, and the original mistake becomes the reason to continue. The trap is not just stubbornness: it is self-justification, the way we filter information to protect our self-image, and the social pressure to look consistent. Early on it feels like an economic calculation; later it becomes a political fight.",
        def: "Escalation is persistence in a failing course of action after negative feedback.",
        claim: "Decision-makers persist because past investment becomes evidence about the decision, not just about the project.",
        mech: "Self-justification, biased information processing and consistency norms keep the spiral going. Responsibility starts it, and the drivers shift from economics to psychology to organisational politics.",
        caseText: "Expo 86 was projected at 78 million dollars with a 6 million worst-case deficit. It became a 1.5 billion dollar project with a 311 million deficit, and there was no backing down.",
        fig: window.CHEAT_FIGS.escalation,
        mod: "escalation"
      },
      {
        t: "Organizational theory",
        paper: "S11 · Bacharach (1989)",
        plain: "A theory is not a list of things. It is a claim that one thing produces another, with a reason why, and a statement of when it should stop being true. 'People buy things they like' is not a theory. 'People buy the option they expect to regret least' is: it names the moving parts, a mechanism, an assumption, and a prediction you could test. The course's four-part checklist is a way to check whether a theory is doing that work — not a list Bacharach himself wrote.",
        def: "A theory is a statement of relations among constructs, within boundary assumptions and constraints, that makes it testable.",
        claim: "The course reads this as four parts: constructs, relations and mechanism, assumptions and boundary conditions. A theory is rejected, never confirmed.",
        mech: "Ask when the claim would be false and what you would observe if it were true. A contribution can apply, complete or challenge.",
        caseText: "The course's illustration: 'people buy things they like' is not a theory. 'People buy the option they expect to regret least' names a mechanism, an assumption and a testable prediction.",
        fig: window.CHEAT_FIGS.bacharach,
        mod: "theory"
      }
    ];

    h += '<div class="cheat-grid">';
    theories.forEach(function (x) { h += cheat(x); });
    h += "</div>";

    h += '<div class="hook" style="margin-top:24px"><div class="k">If you blank</div><p>Write the definition first, then the theory’s claim, then one mechanism, then the case. A structured partial answer scores better than a full but unordered one. Open the relevant module in this app, copy the one idea sentence, and build from it.</p></div>';
    return h;
  }

  function cheatVisual(f) {
    var h = '<div class="cheat-visual">';
    h += '<figure class="cf-panel cf-main"><figcaption class="cf-kicker">' + esc(f.main.kicker) + '</figcaption>';
    h += '<div class="cf-svg">' + f.main.svg + '</div>';
    h += '<p class="cf-note">' + esc(f.main.note) + '</p></figure>';
    if (f.ref) {
      h += '<figure class="cf-panel cf-ref"><figcaption class="cf-kicker">' + esc(f.ref.kicker) + '</figcaption>';
      h += '<div class="cf-svg">' + f.ref.svg + '</div>';
      h += '<p class="cf-note">' + esc(f.ref.note) + '</p></figure>';
    }
    if (f.slide) {
      h += '<button class="cf-source" data-action="open-slide" data-src="' + f.slide.src + '" data-label="' + esc(f.slide.label) + '">';
      h += '<span class="cf-source-k">Check it yourself</span>';
      h += '<span class="cf-source-t">' + esc(f.slide.label) + ' <span aria-hidden="true">↗</span></span>';
      h += '</button>';
    }
    h += '</div>';
    return h;
  }

  function cheat(x) {
    var h = '<article class="cheat">';
    h += '<h3>' + x.t + '</h3>';
    h += '<div class="cheat-paper">' + x.paper + '</div>';
    h += '<div class="cheat-plain"><b>In plain words</b>' + x.plain + '</div>';
    h += cheatVisual(x.fig);
    h += '<dl class="cheat-parts">';
    h += '<div><dt>Definition</dt><dd>' + x.def + '</dd></div>';
    h += '<div><dt>Claim</dt><dd>' + x.claim + '</dd></div>';
    h += '<div><dt>Mechanism</dt><dd>' + x.mech + '</dd></div>';
    h += '<div><dt>Case</dt><dd>' + x.caseText + '</dd></div>';
    h += '</dl>';
    h += '<button class="cheat-open" data-nav="module" data-id="' + x.mod + '">Open module →</button>';
    h += '</article>';
    return h;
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
    h += '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn primary" data-action="practice-restart">Practise again</button><button class="btn ghost" data-nav="cheat">Overview</button></div>';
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
    if (action === "toggle-theme") { applyTheme(currentTheme() === "dark" ? "light" : "dark", true); return; }
    if (action === "open-slide") { openSlide(el.getAttribute("data-src"), el.getAttribute("data-label")); return; }
    if (action === "close-slide") { closeSlide(); return; }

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

  document.addEventListener("input", function (e) {
    if (e.target.id === "qa-search") filterQa();
  });
  document.addEventListener("click", function (e) {
    var pill = e.target.closest ? e.target.closest(".qa-pill") : null;
    if (!pill) return;
    var pills = document.querySelectorAll(".qa-pill");
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.remove("is-on");
      pills[i].setAttribute("aria-pressed", "false");
    }
    pill.classList.add("is-on");
    pill.setAttribute("aria-pressed", "true");
    filterQa();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeMenu(); closeSlide(); }
  });

  window.addEventListener("pagehide", saveView);
  window.addEventListener("beforeunload", saveView);

  applyTheme(currentTheme(), false);
  render(false);

  if (restoreY) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var root = document.documentElement;
        var prev = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, restoreY);
        root.style.scrollBehavior = prev;
      });
    });
  }
})();
