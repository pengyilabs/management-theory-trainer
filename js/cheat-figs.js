/* Theory diagrams for the Module 00 cheat sheet.
   Each entry: main panel (the professor's slide, or the paper figure when the
   slide has none), an optional reference panel, and a link to the source slide. */
(function () {
  "use strict";

  var COL = {
    ink: "#1b2430", soft: "#33404f", muted: "#5d6875",
    line: "#b9ae99", hair: "#d8d0c0",
    paper: "#fbf8f1", tint: "#efe9dc", cream: "#f7ebd3",
    teal: "#0e5a54", tealDeep: "#0b4540", tealSoft: "#e2efec",
    amber: "#a96e14", amberDeep: "#7a4d0b",
    red: "#96392f", blue: "#2f5f9e", green: "#2f7a52",
    orange: "#b06a1a", purple: "#6a5a8a"
  };

  var MARK = {
    ink: COL.muted, teal: COL.teal, amber: COL.amber, red: COL.red,
    blue: COL.blue, green: COL.green, orange: COL.orange, purple: COL.purple
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function defs(id) {
    var out = "<defs>";
    Object.keys(MARK).forEach(function (k) {
      out += "<marker id='" + id + "-" + k + "' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='5.5' markerHeight='5.5' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='" + MARK[k] + "'/></marker>";
    });
    out += "</defs>";
    return out;
  }

  function fig(id, h, aria, body) {
    return "<svg viewBox='0 0 760 " + h + "' role='img' aria-label='" + esc(aria) + "'>" + defs(id) + body + "</svg>";
  }

  function t(x, y, s, o) {
    o = o || {};
    var out = "<text x='" + x + "' y='" + y + "'";
    if (o.a) out += " text-anchor='" + o.a + "'";
    out += " font-size='" + (o.s || 11) + "'";
    if (o.w) out += " font-weight='" + o.w + "'";
    out += " fill='" + (o.f || COL.ink) + "'";
    if (o.ls) out += " letter-spacing='" + o.ls + "'";
    if (o.i) out += " font-style='" + o.i + "'";
    out += ">" + esc(s) + "</text>";
    return out;
  }

  function lines(x, y, arr, o) {
    o = o || {};
    var lh = o.lh || 13;
    var out = "";
    arr.forEach(function (s, i) { out += t(x, y + i * lh, s, o); });
    return out;
  }

  function rot(x, y, deg, s, o) {
    o = o || {};
    return "<text transform='translate(" + x + " " + y + ") rotate(" + deg + ")' text-anchor='" + (o.a || "middle") + "' font-size='" + (o.s || 9) + "'" +
      (o.w ? " font-weight='" + o.w + "'" : "") + " fill='" + (o.f || COL.muted) + "'>" + esc(s) + "</text>";
  }

  function box(x, y, w, h, o) {
    o = o || {};
    var out = "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='" + (o.r === undefined ? 7 : o.r) + "' fill='" + (o.fill || COL.paper) +
      "' stroke='" + (o.stroke || COL.line) + "' stroke-width='" + (o.sw || 1.2) + "'" +
      (o.dash ? " stroke-dasharray='" + o.dash + "'" : "") + "/>";
    var arr = [];
    if (o.title) arr.push({ s: o.title, w: 700, f: o.tfill || COL.ink, size: o.ts || 11.5 });
    if (o.sub) [].concat(o.sub).forEach(function (s) { arr.push({ s: s, w: 400, f: o.sfill || COL.muted, size: o.ss || 9.3 }); });
    if (!arr.length) return out;
    var lh = o.lh || 14;
    var total = (arr.length - 1) * lh;
    var cy = y + h / 2 - total / 2 + 4;
    arr.forEach(function (L, i) {
      out += t(x + w / 2, cy + i * lh, L.s, { a: "middle", s: L.size, w: L.w, f: L.f });
    });
    return out;
  }

  function ell(cx, cy, rx, ry, o) {
    o = o || {};
    var out = "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + ry + "' fill='" + (o.fill || COL.paper) +
      "' stroke='" + (o.stroke || COL.line) + "' stroke-width='" + (o.sw || 1.3) + "'/>";
    var arr = [{ s: o.title, w: 700, f: o.tfill || COL.ink, size: o.ts || 10.5 }];
    [].concat(o.sub || []).forEach(function (s) { arr.push({ s: s, w: 400, f: o.sfill || COL.muted, size: o.ss || 8.3 }); });
    var lh = o.lh || 11;
    var total = (arr.length - 1) * lh;
    arr.forEach(function (L, i) {
      out += t(cx, cy - total / 2 + i * lh + 4, L.s, { a: "middle", s: L.size, w: L.w, f: L.f });
    });
    return out;
  }

  function ar(id, color, d, o) {
    o = o || {};
    var out = "<path d='" + d + "' fill='none' stroke='" + (o.stroke || MARK[color]) + "' stroke-width='" + (o.sw || 1.4) + "'";
    if (o.dash) out += " stroke-dasharray='" + o.dash + "'";
    if (o.start) out += " marker-start='url(#" + id + "-" + color + ")'";
    if (o.end !== false) out += " marker-end='url(#" + id + "-" + color + ")'";
    out += "/>";
    return out;
  }

  function chip(x, y, w, h, label, o) {
    o = o || {};
    return box(x, y, w, h, { title: label, fill: o.fill || COL.tint, stroke: o.stroke || COL.line, ts: o.ts || 9.6, r: 5 });
  }

  /* =====================================================================
     1. BACHARACH
     ===================================================================== */

  var bachMain = "";
  bachMain += t(380, 24, "BOUNDARY = ASSUMPTIONS ABOUT VALUES, TIME, AND SPACE", { a: "middle", s: 11.4, w: 700, f: COL.amberDeep, ls: ".6" });
  bachMain += "<line x1='105' y1='34' x2='655' y2='34' stroke='" + COL.amber + "' stroke-width='1.2'/>";
  bachMain += ar("b1", "amber", "M180 36 L180 76");
  bachMain += ar("b1", "amber", "M380 36 L380 76");
  bachMain += ar("b1", "amber", "M580 36 L580 76");
  bachMain += "<ellipse cx='380' cy='238' rx='252' ry='152' fill='none' stroke='" + COL.line + "' stroke-width='1.4'/>";
  bachMain += box(150, 120, 170, 46, { title: "Constructs", ts: 12.5 });
  bachMain += box(440, 120, 170, 46, { title: "Constructs", ts: 12.5 });
  bachMain += box(150, 310, 170, 46, { title: "Variables", ts: 12.5 });
  bachMain += box(440, 310, 170, 46, { title: "Variables", ts: 12.5 });
  bachMain += t(380, 138, "PROPOSITIONS", { a: "middle", s: 9, w: 700, f: COL.teal, ls: ".8" });
  bachMain += ar("b1", "teal", "M320 148 L440 148", { start: true });
  bachMain += t(380, 328, "HYPOTHESES", { a: "middle", s: 9, w: 700, f: COL.teal, ls: ".8" });
  bachMain += ar("b1", "teal", "M320 333 L440 333", { start: true });
  bachMain += ar("b1", "ink", "M235 166 L235 310", { start: true, dash: "5 4", sw: 1.1 });
  bachMain += ar("b1", "ink", "M525 166 L525 310", { start: true, dash: "5 4", sw: 1.1 });
  bachMain += ar("b1", "ink", "M380 166 L380 310", { start: true, dash: "5 4", sw: 1.1 });
  bachMain += ar("b1", "ink", "M72 120 L72 356", { start: true, sw: 1.2 });
  bachMain += rot(61, 238, -90, "GENERALIZABILITY", { s: 9.6, f: COL.muted, w: 400 });
  bachMain += t(380, 415, "Dotted vertical links: constructs to their variables; propositions to hypotheses.", { a: "middle", s: 8.6, f: COL.muted, i: "italic" });

  var bachRef = "";
  bachRef += t(20, 24, "“a theory is a statement of relations among concepts within a set of boundary", { s: 10, i: "italic", f: COL.muted });
  bachRef += t(20, 40, "assumptions and constraints”  — Bacharach (1989, p. 496)", { s: 10, i: "italic", f: COL.muted });
  var bachRows = [
    ["1", "Constructs", "both X and Y: the things the theory relates."],
    ["2", "Mechanisms", "why X produces Y, not just that it does."],
    ["3", "Boundary conditions", "when the claim holds, and when it fails."],
    ["4", "Assumptions", "what is taken for granted: values, time and space."]
  ];
  bachRows.forEach(function (r, i) {
    var y = 84 + i * 56;
    bachRef += "<circle cx='37' cy='" + (y - 6) + "' r='16' fill='" + COL.tealSoft + "' stroke='" + COL.teal + "' stroke-width='1.1'/>";
    bachRef += t(37, y - 2, r[0], { a: "middle", s: 11, w: 700, f: COL.tealDeep });
    bachRef += t(66, y, r[1], { s: 11.8, w: 700 });
    bachRef += t(66, y + 17, r[2], { s: 10.2, f: COL.muted });
  });

  /* =====================================================================
     2. WEBER
     ===================================================================== */

  var weberMain = "";
  weberMain += t(20, 22, "THREE SOURCES OF AUTHORITY", { s: 8.8, w: 700, f: COL.muted, ls: "1.2" });
  weberMain += box(20, 34, 160, 40, { title: "Traditional", ss: 9 });
  weberMain += ar("w1", "ink", "M100 74 L100 100");
  weberMain += t(108, 92, "modernization", { s: 8.8, f: COL.amberDeep, w: 700 });
  weberMain += box(20, 100, 160, 40, { title: "Rational-legal", fill: COL.tealSoft, stroke: COL.teal, tfill: COL.tealDeep });
  weberMain += box(20, 168, 160, 40, { title: "Charismatic", ss: 9 });
  weberMain += t(20, 224, "Rational-legal displaces traditional authority;", { s: 8.6, f: COL.muted, i: "italic" });
  weberMain += t(20, 237, "charisma is the third, exceptional source.", { s: 8.6, f: COL.muted, i: "italic" });
  weberMain += t(108, 152, "Efficiency or social change?", { s: 8.8, f: COL.amberDeep, w: 700 });
  weberMain += ar("w1", "teal", "M180 120 L236 120");
  weberMain += box(236, 92, 220, 56, { title: "Bureaucracy", sub: "and its characteristics", fill: COL.tealSoft, stroke: COL.teal, tfill: COL.tealDeep });
  weberMain += ar("w1", "ink", "M346 148 L346 176");
  weberMain += box(236, 176, 220, 48, { title: "Formal rationality", sub: "follow the rule" });
  weberMain += ar("w1", "amber", "M456 200 L500 200");
  weberMain += box(500, 166, 240, 68, { title: "Formalism and the iron cage", sub: "rules can defeat the substantive point", fill: COL.cream, stroke: COL.amber, tfill: COL.amberDeep });

  var weberRef = "";
  weberRef += t(20, 24, "SCOTT’S CHAPTER: WHAT THE SLIDE ONLY NAMES", { s: 8.8, w: 700, f: COL.muted, ls: "1.2" });
  weberRef += box(20, 40, 250, 196, {});
  weberRef += t(36, 62, "Bureaucracy", { s: 12, w: 700, f: COL.tealDeep });
  ["Specialisation", "Hierarchy of office", "Impersonality", "Qualification", "Written rules"].forEach(function (s, i) {
    weberRef += "<circle cx='42' cy='" + (88 + i * 26) + "' r='2.4' fill='" + COL.teal + "'/>";
    weberRef += t(54, 92 + i * 26, s, { s: 10.6, f: COL.soft });
  });
  weberRef += "<line x1='270' y1='104' x2='290' y2='104' stroke='" + COL.teal + "' stroke-width='1.4'/>";
  weberRef += "<line x1='290' y1='70' x2='290' y2='202' stroke='" + COL.teal + "' stroke-width='1.4'/>";
  weberRef += ar("w2", "teal", "M290 70 L306 70");
  weberRef += ar("w2", "teal", "M290 136 L306 136");
  weberRef += ar("w2", "teal", "M290 202 L306 202");
  weberRef += box(306, 44, 230, 52, { title: "Predictability and accountability", fill: COL.tealSoft, stroke: COL.teal, tfill: COL.tealDeep });
  weberRef += box(306, 110, 230, 52, { title: "Formal rationality", sub: "the rule is followed as such" });
  weberRef += box(306, 176, 230, 52, { title: "Iron cage", sub: "formal rationality defeats substantive", fill: COL.cream, stroke: COL.amber, tfill: COL.amberDeep });
  weberRef += box(20, 252, 516, 34, { title: "Limits: dysfunction · goal displacement · ritualism · trained incapacity", fill: COL.tint, ts: 10 });

  /* =====================================================================
     3. SIMON
     ===================================================================== */

  var simonMain = "";
  simonMain += box(20, 86, 190, 76, { title: "Bounded rationality", sub: "intendedly rational, but limited", fill: COL.cream, stroke: COL.amber, tfill: COL.amberDeep });
  simonMain += ar("s1", "ink", "M210 112 L266 63");
  simonMain += box(266, 38, 230, 50, { title: "Organizations simplify decision-making" });
  simonMain += ar("s1", "ink", "M381 88 L381 104");
  simonMain += box(300, 104, 162, 40, { title: "Means–ends chain" });
  simonMain += ar("s1", "ink", "M210 136 L266 188");
  simonMain += box(266, 164, 230, 50, { title: "Organizations support decision-making" });
  simonMain += ar("s1", "ink", "M496 63 L536 115");
  simonMain += ar("s1", "ink", "M496 189 L536 158");
  simonMain += box(536, 104, 204, 76, { title: "Major problem", sub: "ultimate goal vs. sub-goal", fill: COL.tint, stroke: COL.line });

  var simonRef = "";
  simonRef += box(20, 56, 140, 48, { title: "Bounded rationality", fill: COL.cream, stroke: COL.amber, tfill: COL.amberDeep, ts: 10.6 });
  simonRef += ar("s2", "ink", "M160 80 L180 80");
  simonRef += box(180, 60, 70, 34, { title: "Search", ts: 10 });
  simonRef += ar("s2", "ink", "M250 77 L270 77");
  simonRef += "<polygon points='270,77 330,42 390,77 330,112' fill='" + COL.tealSoft + "' stroke='" + COL.teal + "' stroke-width='1.2'/>";
  simonRef += t(330, 73, "Meets the", { a: "middle", s: 9.4, w: 700, f: COL.tealDeep });
  simonRef += t(330, 86, "aspiration level?", { a: "middle", s: 9.4, w: 700, f: COL.tealDeep });
  simonRef += ar("s2", "ink", "M390 77 L430 77");
  simonRef += box(430, 52, 200, 50, { title: "Satisficing choice", sub: "good enough, not best", fill: COL.tealSoft, stroke: COL.teal, tfill: COL.tealDeep });
  simonRef += ar("s2", "ink", "M330 42 L330 26 L215 26 L215 60", { dash: "4 3" });
  simonRef += t(272, 20, "no: search again or lower the level", { a: "middle", s: 8.2, f: COL.muted });
  simonRef += box(20, 140, 612, 62, {});
  simonRef += t(36, 158, "The organisation shapes the decision", { s: 10.4, w: 700 });
  ["Procedures", "Training", "Decision premises", "Means–ends chain"].forEach(function (s, i) {
    simonRef += chip(36 + i * 148, 168, 136, 24, s);
  });
  simonRef += ar("s2", "ink", "M95 140 L95 102", { dash: "4 3" });
  simonRef += t(102, 124, "premises", { s: 8.2, f: COL.muted });
  simonRef += t(20, 228, "The aspiration level rises after good results and falls after bad ones.", { s: 8.8, f: COL.muted, i: "italic" });

  /* =====================================================================
     4. INSTITUTIONAL
     ===================================================================== */

  var instMain = "";
  instMain += box(30, 28, 250, 58, { title: "Elaboration of rationalized", sub: "institutional myths" });
  instMain += ar("i1", "ink", "M280 57 L410 57");
  instMain += box(410, 28, 300, 58, { title: "Organizational conformity with", sub: "institutional myths" });
  instMain += ar("i1", "ink", "M585 86 L572 136");
  instMain += box(470, 136, 176, 54, { title: "Legitimacy and resources", fill: COL.tealSoft, stroke: COL.teal, tfill: COL.tealDeep });
  instMain += ar("i1", "ink", "M646 163 L666 163");
  instMain += box(666, 136, 74, 54, { title: "Survival", fill: COL.cream, stroke: COL.amber, tfill: COL.amberDeep });
  instMain += box(30, 176, 186, 54, { title: "Organizational efficiency" });
  instMain += ar("i1", "ink", "M123 86 L123 176", { start: true });
  instMain += ar("i1", "ink", "M216 200 L470 172", { dash: "5 4" });
  instMain += t(380, 252, "Fig. 2 — Organizational survival", { a: "middle", s: 9, f: COL.muted, i: "italic" });

  var instRef = "";
  instRef += t(20, 24, "MEYER AND ROWAN (1977), FIGURE 1", { s: 8.8, w: 700, f: COL.muted, ls: "1.2" });
  instRef += box(20, 100, 150, 64, { title: "Social modernization" });
  instRef += ar("i2", "ink", "M170 118 L294 66", { dash: "5 4" });
  instRef += ar("i2", "ink", "M170 146 L294 198", { dash: "5 4" });
  instRef += box(294, 34, 250, 58, { title: "Prevalence of rationalized", sub: "institutional elements" });
  instRef += box(294, 170, 250, 58, { title: "Complexity of networks of social", sub: "organization and exchange" });
  instRef += ar("i2", "ink", "M544 63 L584 110");
  instRef += ar("i2", "ink", "M544 199 L584 154");
  instRef += box(584, 100, 156, 64, { title: "Presence and elaboration", sub: ["of formal organizational", "structures"], ts: 9.6, ss: 8.6, lh: 10.4 });
  instRef += t(380, 252, "Dashed arrows are dashed in the original.", { a: "middle", s: 8.6, f: COL.muted, i: "italic" });

  /* =====================================================================
     5. RESOURCE DEPENDENCE
     ===================================================================== */

  var rdt = "";
  rdt += t(360, 20, "Environmental uncertainty", { a: "middle", s: 10, w: 700, f: COL.amberDeep });
  rdt += ar("r1", "amber", "M360 28 L360 56");
  rdt += box(60, 40, 100, 46, { title: "A", ts: 13 });
  rdt += ar("r1", "ink", "M160 63 L560 63");
  rdt += box(560, 40, 100, 46, { title: "B", ts: 13 });
  rdt += "<line x1='240' y1='92' x2='480' y2='92' stroke='" + COL.hair + "' stroke-width='1'/>";
  rdt += "<line x1='245' y1='92' x2='245' y2='86' stroke='" + COL.hair + "' stroke-width='1'/>";
  rdt += "<line x1='475' y1='92' x2='475' y2='86' stroke='" + COL.hair + "' stroke-width='1'/>";
  rdt += t(360, 82, "THE THREE DETERMINANTS OF DEPENDENCE", { a: "middle", s: 8.2, w: 700, f: COL.muted, ls: ".8" });
  rdt += t(360, 110, "Resource importance", { a: "middle", s: 10, f: COL.soft });
  rdt += t(360, 128, "Discretion over resource allocation and use", { a: "middle", s: 10, f: COL.soft });
  rdt += t(360, 146, "Concentration of resource control", { a: "middle", s: 10, f: COL.soft });
  rdt += box(20, 172, 350, 178, { dash: "6 4", stroke: COL.hair, fill: "none" });
  rdt += t(36, 192, "INTERDEPENDENCE", { s: 8.6, w: 700, f: COL.muted, ls: "1" });
  rdt += box(44, 208, 82, 38, { title: "A", ts: 12 });
  rdt += ar("r1", "ink", "M126 227 L236 227", { start: true });
  rdt += box(236, 208, 82, 38, { title: "B", ts: 12 });
  rdt += t(195, 286, "each needs the other", { a: "middle", s: 9.5, f: COL.muted });
  rdt += box(390, 172, 350, 178, { dash: "6 4", stroke: COL.hair, fill: "none" });
  rdt += t(406, 192, "ASYMMETRIC DEPENDENCE", { s: 8.6, w: 700, f: COL.muted, ls: "1" });
  rdt += box(406, 208, 74, 38, { title: "A", ts: 12 });
  rdt += ar("r1", "ink", "M480 227 L516 227");
  rdt += box(516, 208, 74, 38, { title: "B", ts: 12 });
  rdt += ar("r1", "amber", "M590 227 L616 227");
  rdt += box(616, 202, 108, 50, { title: "Power over A", sub: "the dependent party", fill: COL.cream, stroke: COL.amber, tfill: COL.amberDeep, ts: 10 });
  rdt += ar("r1", "amber", "M670 252 L670 286");
  rdt += box(590, 286, 160, 42, { title: "Survival and autonomy", fill: COL.tealSoft, stroke: COL.teal, tfill: COL.tealDeep, ts: 10.2 });
  rdt += t(390, 370, "Dependence is the flip side of power.", { a: "middle", s: 9, f: COL.muted, i: "italic" });

  /* =====================================================================
     6. TRANSACTION COST ECONOMICS
     ===================================================================== */

  var tce = "";
  tce += box(30, 30, 230, 150, {});
  tce += t(145, 56, "Transaction attributes", { a: "middle", s: 12, w: 700 });
  ["Asset specificity", "Uncertainty", "Frequency"].forEach(function (s, i) {
    tce += t(50, 92 + i * 30, "•  " + s, { s: 11, f: COL.soft });
  });
  tce += "<polygon points='280,72 330,72 330,56 382,88 330,120 330,104 280,104' fill='#dfe7f1' stroke='" + COL.blue + "' stroke-width='1.2'/>";
  tce += box(390, 30, 320, 150, {});
  tce += t(550, 56, "Governance modes", { a: "middle", s: 12, w: 700 });
  ["Hierarchy  [make]", "Market  [buy]", "Hybrid  [ally]"].forEach(function (s, i) {
    tce += t(410, 92 + i * 30, "•  " + s, { s: 11, f: COL.soft });
  });
  tce += t(20, 214, "2 · THE COST COMPARISON (p5–p7)", { s: 8.8, w: 700, f: COL.muted, ls: "1" });
  tce += ar("t1", "ink", "M80 448 L80 236");
  tce += ar("t1", "ink", "M80 448 L704 448");
  tce += rot(54, 344, -90, "Cost", { s: 10, f: COL.soft });
  tce += t(700, 472, "Asset specificity", { a: "end", s: 10, f: COL.soft });
  tce += ar("t1", "teal", "M110 430 L680 300", { sw: 2 });
  tce += ar("t1", "amber", "M110 360 L680 340", { sw: 2 });
  tce += "<line x1='473' y1='347' x2='473' y2='448' stroke='" + COL.muted + "' stroke-width='1.1' stroke-dasharray='4 4'/>";
  tce += t(473, 464, "switch point", { a: "middle", s: 8.8, f: COL.muted });
  tce += "<line x1='80' y1='500' x2='116' y2='500' stroke='" + COL.teal + "' stroke-width='2'/>";
  tce += t(124, 504, "Market: cost rises with specificity", { s: 8.8, f: COL.soft });
  tce += "<line x1='400' y1='500' x2='436' y2='500' stroke='" + COL.amber + "' stroke-width='2'/>";
  tce += t(444, 504, "Hierarchy: high fixed cost, flatter", { s: 8.8, f: COL.soft });
  tce += t(80, 526, "Higher frequency shifts the hierarchy line down, so the switch point moves left.", { s: 8.8, f: COL.muted, i: "italic" });
  /* =====================================================================
     7. BEHAVIORAL THEORY OF THE FIRM
     ===================================================================== */

  var btof = "";
  btof += "<rect x='10' y='8' width='365' height='296' rx='9' fill='" + COL.paper + "' stroke='" + COL.hair + "' stroke-width='1'/>";
  btof += "<rect x='388' y='8' width='362' height='296' rx='9' fill='" + COL.paper + "' stroke='" + COL.hair + "' stroke-width='1'/>";
  btof += "<rect x='10' y='316' width='365' height='300' rx='9' fill='" + COL.paper + "' stroke='" + COL.hair + "' stroke-width='1'/>";
  btof += "<rect x='388' y='316' width='362' height='300' rx='9' fill='" + COL.paper + "' stroke='" + COL.hair + "' stroke-width='1'/>";
  btof += t(26, 32, "1 · QUASI-RESOLUTION OF CONFLICT", { s: 9, w: 700, f: COL.amberDeep, ls: ".8" });
  btof += box(24, 44, 150, 62, { title: "An organization:", sub: ["members have", "different goals"], ts: 10, lh: 12 });
  btof += ar("bf", "ink", "M174 74 L214 74");
  btof += box(214, 46, 145, 58, { title: "Goals can be conflicting", ts: 10.2, tfill: COL.red, stroke: COL.line });
  btof += box(24, 148, 150, 54, { title: "Local rationality", sub: "(specialization)", ts: 10, lh: 12 });
  btof += ar("bf", "red", "M99 148 L99 104", { sw: 2 });
  btof += box(214, 128, 145, 38, { title: "Acceptable-level decision rules", ts: 8.8 });
  btof += box(214, 176, 145, 38, { title: "Sequential attention to goals", ts: 8.8 });
  btof += ar("bf", "blue", "M174 166 L214 148");
  btof += ar("bf", "blue", "M174 184 L214 194");

  btof += t(404, 32, "2 · UNCERTAINTY AVOIDANCE", { s: 9, w: 700, f: COL.amberDeep, ls: ".8" });
  btof += box(468, 46, 120, 42, { title: "Uncertainty", ts: 11 });
  btof += box(404, 144, 104, 74, { title: "Assumption:", sub: ["somehow", "undesirable"], ts: 8.8, lh: 11 });
  btof += box(518, 128, 116, 52, { title: "Short-term feedback", sub: "not long-term strategy", ts: 8.8, lh: 11 });
  btof += box(548, 190, 140, 52, { title: "Create an environment", sub: "that minimizes uncertainty", ts: 8.6, lh: 11 });
  btof += ar("bf", "ink", "M468 86 L456 144");
  btof += ar("bf", "ink", "M528 88 L556 128");
  btof += ar("bf", "ink", "M588 67 L660 67 L660 190");

  btof += t(26, 340, "3 · PROBLEMISTIC SEARCH", { s: 9, w: 700, f: COL.amberDeep, ls: ".8" });
  btof += box(24, 386, 100, 60, { title: "(Problemistic)", sub: "search", ts: 10, lh: 12 });
  btof += box(144, 356, 216, 54, { title: "Search is motivated", sub: "solving a problem, to satisfy", ts: 9.8, lh: 12 });
  btof += box(144, 424, 216, 54, { title: "Search is simple-minded", sub: "the neighbourhood is vulnerable", ts: 9.8, lh: 12 });
  btof += box(144, 492, 216, 54, { title: "Search is biased", sub: "experience, training, communication", ts: 9.8, lh: 12 });
  btof += ar("bf", "blue", "M124 400 L144 386");
  btof += ar("bf", "blue", "M124 414 L144 446");
  btof += ar("bf", "blue", "M124 430 L144 510");

  btof += t(404, 340, "4 · ORGANIZATIONAL LEARNING", { s: 9, w: 700, f: COL.amberDeep, ls: ".8" });
  btof += box(404, 356, 126, 58, { title: "1. Adaptation", sub: "of goals", ts: 9.6, lh: 12 });
  btof += box(544, 356, 190, 58, { title: "new goals = f (past goals, past", sub: "performance, peer performance)", ts: 8.8, lh: 11 });
  btof += box(404, 434, 126, 58, { title: "2. Adaptation", sub: "of attention rules", ts: 9.6, lh: 12 });
  btof += box(544, 428, 190, 70, { title: "more attention to attainable goals;", sub: ["more attention to parts that", "produce favourable outcomes"], ts: 8.4, lh: 10.5 });
  btof += box(404, 512, 126, 66, { title: "3. Adaptation", sub: ["of search rules", "(and decision rules)"], ts: 9.4, lh: 11 });
  btof += box(544, 512, 190, 66, { title: "find a solution, keep the rule", sub: "fail, give the rule up", ts: 8.6, lh: 11 });
  btof += ar("bf", "ink", "M530 385 L544 385");
  btof += ar("bf", "ink", "M530 463 L544 463");
  btof += ar("bf", "ink", "M530 545 L544 545");

  /* =====================================================================
     8. UPPER ECHELONS
     ===================================================================== */

  var ech = "";
  ech += t(20, 26, "1 · 1984, FIGURE 2", { s: 8.8, w: 700, f: COL.amberDeep, ls: "1" });
  ech += box(250, 40, 260, 42, { title: "Objective situation", sub: "external environment + internal situation", ts: 10, lh: 11 });
  ech += box(20, 110, 218, 78, { title: "Top management team characteristics", sub: ["observable: age, tenure, education,", "functional background, career, other"], ts: 9.8, lh: 11 });
  ech += box(298, 120, 148, 56, { title: "Strategic choices", ts: 10.2 });
  ech += box(506, 120, 214, 56, { title: "Organizational performance", ts: 10.2 });
  ech += ar("e1", "ink", "M238 148 L298 148");
  ech += ar("e1", "ink", "M446 148 L506 148");
  ech += ar("e1", "ink", "M300 82 L160 110", { dash: "4 3" });
  ech += ar("e1", "ink", "M380 82 L380 120", { dash: "4 3" });
  ech += "<path d='M613 120 L613 96 L129 96 L129 110' fill='none' stroke='" + COL.muted + "' stroke-width='1.2' marker-end='url(#e1-ink)'/>";
  ech += "<rect x='338' y='84' width='64' height='12' fill='" + COL.paper + "'/>";
  ech += t(370, 93, "feedback", { a: "middle", s: 8.6, f: COL.muted });

  ech += t(20, 252, "2 · 1984, FIGURE 1: THE FILTER", { s: 8.8, w: 700, f: COL.amberDeep, ls: "1" });
  ech += box(20, 302, 150, 80, { title: "The situation", sub: ["all potential environmental", "and organizational stimuli"], ts: 10, lh: 11 });
  ech += box(190, 302, 150, 38, { title: "Cognitive base", ts: 9.8 });
  ech += box(190, 344, 150, 38, { title: "Values", ts: 9.8 });
  ech += ar("e1", "ink", "M170 342 L190 330");
  ech += ar("e1", "ink", "M340 322 L366 326");
  ech += box(366, 304, 100, 44, { title: "Limited field of vision", ts: 8.6, lh: 10.5 });
  ech += ar("e1", "ink", "M466 326 L486 326");
  ech += box(486, 304, 100, 44, { title: "Selective perception", ts: 8.6, lh: 10.5 });
  ech += ar("e1", "ink", "M586 326 L606 326");
  ech += box(606, 304, 108, 44, { title: "Interpretation", ts: 9 });
  ech += ar("e1", "ink", "M660 348 L660 376");
  ech += box(606, 376, 108, 44, { title: "Managerial perception", ts: 8.6, lh: 10.5 });
  ech += ar("e1", "ink", "M660 420 L660 448");
  ech += box(606, 448, 108, 44, { title: "Strategic choice", ts: 10 });
  ech += ar("e1", "ink", "M660 492 L660 520");
  ech += box(590, 520, 140, 44, { title: "Organizational performance", ts: 8.4, lh: 10.5 });
  ech += "<path d='M590 542 L320 542 L320 470 L95 470 L95 382' fill='none' stroke='" + COL.muted + "' stroke-width='1.2' stroke-dasharray='4 3' marker-end='url(#e1-ink)'/>";
  ech += t(200, 534, "feedback", { s: 8.6, f: COL.muted });

  ech += t(20, 600, "3 · 2007 UPDATE: CONDITIONS THAT WEAKEN OR STRENGTHEN THE LINK", { s: 8.8, w: 700, f: COL.amberDeep, ls: ".8" });
  ["Managerial discretion", "Executive job demands", "Power distribution", "Behavioural integration", "Environmental uncertainty"].forEach(function (s, i) {
    ech += box(20 + i * 146, 616, 136, 40, { title: s, ts: 8.8, fill: COL.tint });
  });

  /* =====================================================================
     9. ATTENTION-BASED VIEW
     ===================================================================== */

  var abv = "";
  abv += ell(150, 70, 88, 42, { title: "Issues and", sub: ["answers"] });
  abv += ell(95, 250, 78, 40, { title: "Environment", sub: ["of decision"] });
  abv += ell(150, 425, 90, 44, { title: "Attention", sub: ["structures"] });
  abv += ell(380, 255, 88, 58, { title: "Procedural and", sub: ["communication", "channels"] });
  abv += ell(590, 220, 72, 45, { title: "Decision", sub: ["makers"] });
  abv += ell(675, 90, 70, 42, { title: "Organizational", sub: ["moves"] });

  abv += ar("a1", "green", "M170 246 L292 251");
  abv += ar("a1", "green", "M230 96 L313 208");
  abv += ar("a1", "green", "M468 246 L518 238");
  abv += ar("a1", "green", "M518 254 L468 260");
  abv += ar("a1", "orange", "M185 383 L166 114");
  abv += ar("a1", "orange", "M228 398 L326 303");
  abv += ar("a1", "orange", "M238 414 L545 258");
  abv += ar("a1", "blue", "M238 60 L606 82");
  abv += ar("a1", "blue", "M612 192 L647 128");
  abv += "<path d='M655 131 C730 300 540 500 245 450' fill='none' stroke='" + COL.purple + "' stroke-width='1.2' stroke-dasharray='5 4' marker-end='url(#a1-purple)'/>";
  abv += ar("a1", "purple", "M95 210 L120 114", { start: true, dash: "4 3" });
  abv += ar("a1", "purple", "M110 290 L132 381", { start: true, dash: "4 3" });

  abv += t(226, 228, "1a environmental stimuli", { s: 7.8, f: COL.green });
  abv += t(246, 150, "2 embodiment", { s: 7.8, f: COL.green });
  abv += t(493, 232, "3", { s: 8.2, f: COL.green, w: 700 });
  abv += rot(196, 250, -90, "4a valuation", { s: 7.8, f: COL.orange });
  abv += t(280, 360, "4b channeling", { s: 7.8, f: COL.orange });
  abv += t(390, 345, "4c interests and identities", { s: 7.8, f: COL.orange });
  abv += t(493, 274, "5a", { s: 8.2, f: COL.green, w: 700 });
  abv += t(410, 52, "5b enactment of issues and answers", { s: 7.8, f: COL.blue });
  abv += t(606, 166, "5c selection", { s: 7.8, f: COL.blue });
  abv += t(500, 486, "6", { s: 8.6, f: COL.purple, w: 700 });
  abv += t(360, 545, "Legend", { a: "middle", s: 8.6, w: 700, f: COL.muted, ls: "1" });
  abv += "<line x1='40' y1='562' x2='76' y2='562' stroke='" + COL.blue + "' stroke-width='2'/>";
  abv += t(84, 566, "focus of attention (5b, 5c)", { s: 8.4, f: COL.soft });
  abv += "<line x1='300' y1='562' x2='336' y2='562' stroke='" + COL.green + "' stroke-width='2'/>";
  abv += t(344, 566, "situated attention (1a, 2, 3, 5a)", { s: 8.4, f: COL.soft });
  abv += "<line x1='40' y1='586' x2='76' y2='586' stroke='" + COL.orange + "' stroke-width='2'/>";
  abv += t(84, 590, "structural distribution (4a, 4b, 4c)", { s: 8.4, f: COL.soft });
  abv += "<line x1='300' y1='586' x2='336' y2='586' stroke='" + COL.purple + "' stroke-width='2' stroke-dasharray='4 3'/>";
  abv += t(344, 590, "other logics (6)", { s: 8.4, f: COL.soft });

  /* =====================================================================
     10. GOAL SETTING
     ===================================================================== */

  var goalsMain = "";
  goalsMain += box(210, 32, 340, 76, {});
  goalsMain += t(226, 52, "Moderators", { s: 10.4, w: 700, f: COL.tealDeep });
  goalsMain += t(226, 70, "Goal commitment · importance · self-efficacy", { s: 9.2, f: COL.soft });
  goalsMain += t(226, 86, "Feedback · Task complexity", { s: 9.2, f: COL.soft });
  goalsMain += ar("g1", "teal", "M380 108 L380 170");
  goalsMain += box(40, 146, 220, 54, { title: "Goal specificity and difficulty", ts: 10.6 });
  goalsMain += ar("g1", "ink", "M260 173 L500 173");
  goalsMain += box(500, 146, 220, 54, { title: "Performance", ts: 11 });
  goalsMain += box(40, 218, 680, 58, { dash: "6 4", stroke: COL.amber, fill: COL.cream });
  goalsMain += t(56, 238, "Mechanisms (drawn separately on the slide)", { s: 9, w: 700, f: COL.amberDeep });
  ["Choice / direction", "Effort", "Persistence", "Strategies"].forEach(function (s, i) {
    goalsMain += chip(56 + i * 164, 246, 150, 22, s, { fill: COL.paper, stroke: COL.amber });
  });

  var goalsRef = "";
  goalsRef += t(20, 24, "LOCKE AND LATHAM (2002), FIGURE 4", { s: 8.8, w: 700, f: COL.muted, ls: "1.2" });
  goalsRef += box(30, 112, 150, 68, { title: "Goal core", sub: ["specificity", "difficulty"], ts: 10.4, lh: 12 });
  goalsRef += ar("g2", "ink", "M180 146 L238 146");
  goalsRef += box(238, 112, 162, 68, { title: "Performance", sub: "productivity · cost", ts: 10.4, lh: 12 });
  goalsRef += ar("g2", "ink", "M400 146 L468 146");
  goalsRef += box(468, 112, 200, 68, { title: "Satisfaction with", sub: "performance and rewards", ts: 10.4, lh: 12 });
  goalsRef += box(238, 26, 190, 58, { title: "Moderators", sub: "commitment · feedback · complexity", ts: 10, lh: 11 });
  goalsRef += ar("g2", "teal", "M250 84 L215 144");
  goalsRef += box(468, 26, 190, 52, { title: "Willingness to commit", sub: "to new challenges", ts: 10, lh: 11 });
  goalsRef += ar("g2", "teal", "M468 78 L434 142");
  goalsRef += box(60, 214, 200, 60, { title: "Mechanisms", sub: "choice · effort · persistence · strategies", ts: 10, lh: 11 });
  goalsRef += ar("g2", "amber", "M180 214 L180 198 L210 198 L210 150");
  goalsRef += t(20, 296, "The mechanisms feed up into the goal-to-performance path; they are not a serial stage.", { s: 8.8, f: COL.muted, i: "italic" });

  /* =====================================================================
     11. ESCALATION
     ===================================================================== */

  var escSvg = "";
  escSvg += box(20, 18, 190, 40, { title: "Internal needs for competence", ts: 9.8 });
  escSvg += box(20, 74, 190, 40, { title: "External demands for competence", ts: 9.8 });
  escSvg += box(20, 152, 190, 52, { title: "Responsibility for", sub: "negative consequences", ts: 9.8, lh: 12 });
  escSvg += box(270, 66, 190, 62, { title: "Motivation to justify", sub: "previous decisions", fill: COL.tealSoft, stroke: COL.teal, tfill: COL.tealDeep, ts: 10 });
  escSvg += ar("x1", "ink", "M210 38 L286 68");
  escSvg += ar("x1", "ink", "M210 94 L286 108");
  escSvg += ar("x1", "ink", "M210 180 L270 128");

  escSvg += "<rect x='12' y='230' width='198' height='104' rx='7' fill='none' stroke='" + COL.hair + "' stroke-width='1' stroke-dasharray='5 4'/>";
  escSvg += box(20, 238, 180, 36, { title: "Cultural norms / socialization", ts: 9 });
  escSvg += box(20, 282, 180, 36, { title: "Organizational norms / socialization", ts: 9 });
  escSvg += box(270, 250, 170, 46, { title: "Norms for consistency", fill: "#f0ecf5", stroke: COL.purple, tfill: "#4a3f63", ts: 10 });
  escSvg += ar("x1", "purple", "M380 128 L360 250", { dash: "4 3" });
  escSvg += ar("x1", "ink", "M200 256 L270 266");
  escSvg += ar("x1", "ink", "M200 300 L270 290");
  escSvg += ar("x1", "ink", "M440 273 L590 273");
  escSvg += t(512, 266, "Modeling", { a: "middle", s: 8.6, f: COL.muted });
  escSvg += ar("x1", "teal", "M460 97 L590 262");
  escSvg += t(560, 180, "Retrospective rationality", { s: 8.4, f: COL.tealDeep });

  escSvg += "<rect x='12' y='392' width='198' height='104' rx='7' fill='none' stroke='" + COL.hair + "' stroke-width='1' stroke-dasharray='5 4'/>";
  escSvg += box(20, 400, 180, 36, { title: "Efficacy of resources", ts: 9.4 });
  escSvg += box(20, 444, 180, 40, { title: "Persistence of the", sub: "causes of a setback", ts: 9.4, lh: 11 });
  escSvg += box(270, 392, 170, 50, { title: "Perceived probability", sub: "of future outcomes", fill: COL.cream, stroke: COL.orange, tfill: COL.amberDeep, ts: 9.4, lh: 11 });
  escSvg += box(270, 450, 170, 50, { title: "Perceived value", sub: "of future outcomes", fill: COL.cream, stroke: COL.orange, tfill: COL.amberDeep, ts: 9.4, lh: 11 });
  escSvg += ar("x1", "ink", "M200 418 L270 412");
  escSvg += ar("x1", "ink", "M200 460 L270 432");
  escSvg += ar("x1", "orange", "M200 478 L270 470", { dash: "4 3" });

  escSvg += box(590, 246, 150, 60, { title: "Commitment to a", sub: "course of action", fill: COL.tealSoft, stroke: COL.teal, tfill: COL.tealDeep, ts: 10, lh: 12 });
  escSvg += "<path d='M440 417 L520 417 L520 286 L590 286' fill='none' stroke='" + COL.amber + "' stroke-width='1.4' marker-end='url(#x1-amber)'/>";
  escSvg += "<path d='M440 475 L550 475 L550 300 L590 300' fill='none' stroke='" + COL.amber + "' stroke-width='1.4' marker-end='url(#x1-amber)'/>";
  escSvg += "<rect x='448' y='340' width='160' height='16' fill='" + COL.paper + "'/>";
  escSvg += t(530, 352, "Prospective rationality", { a: "middle", s: 8.4, f: COL.amberDeep });

  escSvg += t(20, 528, "Legend", { s: 8.6, w: 700, f: COL.muted, ls: "1" });
  escSvg += "<line x1='20' y1='544' x2='54' y2='544' stroke='" + COL.muted + "' stroke-width='1.4'/>";
  escSvg += t(60, 548, "direct effect", { s: 8.4, f: COL.soft });
  escSvg += "<line x1='150' y1='544' x2='184' y2='544' stroke='" + COL.purple + "' stroke-width='1.4' stroke-dasharray='4 3'/>";
  escSvg += t(190, 548, "norm / indirect effect", { s: 8.4, f: COL.soft });
  escSvg += "<line x1='320' y1='544' x2='354' y2='544' stroke='" + COL.teal + "' stroke-width='2'/>";
  escSvg += t(360, 548, "self-justification", { s: 8.4, f: COL.soft });
  escSvg += "<line x1='470' y1='544' x2='504' y2='544' stroke='" + COL.amber + "' stroke-width='2'/>";
  escSvg += t(510, 548, "outcome calculation", { s: 8.4, f: COL.soft });

  /* =====================================================================
     EXPORT
     ===================================================================== */

  window.CHEAT_FIGS = {
    weber: {
      main: {
        kicker: "Main panel · built from his slide (it is a bullet list, not a diagram)",
        svg: fig("w1", 270, "Weber: three sources of authority, modernization from traditional to rational-legal, bureaucracy, formal rationality and the iron cage", weberMain),
        note: "The slide lists six bullets in this order and draws nothing. The arrow labelled modernization is the slide’s own “Traditional authority → Rational-legal authority”; the gloss under the boxes is ours."
      },
      ref: {
        kicker: "Second panel · Scott’s chapter (not on the slide)",
        svg: fig("w2", 302, "Weber: the five characteristics of bureaucracy, predictability and accountability, formal rationality and the iron cage, with the limits", weberRef),
        note: "The five characteristics and the iron-cage argument are in Scott’s chapter. They explain the bullet “Bureaucracy and its characteristics”, which the slide leaves unexpanded."
      },
      slide: { src: "assets/slides/src-weber.jpg", label: "Max Weber — the slide with the six bullets" }
    },
    simon: {
      main: {
        kicker: "Main panel · built from his slide (it is a bullet list, not a diagram)",
        svg: fig("s1", 224, "Simon: bounded rationality, organizations simplify decision-making through the means-ends chain, organizations support decision-making, and the problem of ultimate goal versus sub-goal", simonMain),
        note: "These are the slide’s bullets, in order. The slide does not mention satisficing, search or aspirational levels; those come from the chapter, and they are in the second panel."
      },
      ref: {
        kicker: "Second panel · Scott’s chapter (not on the slide)",
        svg: fig("s2", 246, "Simon: bounded rationality, search, the aspiration-level test, satisficing choice, and the organisation shaping decisions through procedures, training, decision premises and the means-ends chain", simonRef),
        note: "The satisficing loop and the decision premises are Scott’s explanation of what “organizations support decision-making” means."
      },
      slide: { src: "assets/slides/src-simon.jpg", label: "Herbert Simon — the slide with the five bullets" }
    },
    institutional: {
      main: {
        kicker: "Main panel · his slide, p6 (Meyer and Rowan, Figure 2)",
        svg: fig("i1", 270, "Institutional theory: elaboration of rationalized myths and organizational conformity lead to legitimacy and resources and survival, while organizational efficiency is linked to myths by a double-headed arrow and to legitimacy by a dashed arrow", instMain),
        note: "Redrawn from the figure reproduced on his slide. The double-headed vertical arrow to organizational efficiency and the dashed diagonal arrow to legitimacy and resources are in the original."
      },
      ref: {
        kicker: "Second panel · Meyer and Rowan (1977), Figure 1",
        svg: fig("i2", 270, "Meyer and Rowan Figure 1: social modernization leads to rationalized institutional elements and to complex networks, which both lead to formal organizational structures", instRef),
        note: "The paper’s origin story for formal structure. It answers a different question from Figure 2, which is about survival."
      },
      slide: { src: "assets/slides/src-institutional.jpg", label: "Institutional theory — the slide with Meyer and Rowan’s Figure 2" }
    },
    rdt: {
      main: {
        kicker: "Main panel · the session 4 slides (p10, p5, p8)",
        svg: fig("r1", 390, "Resource dependence: A depends on B, with resource importance, discretion and concentration as determinants and environmental uncertainty acting on the relation; interdependence and asymmetric dependence lead to power and survival", rdt),
        note: "The top half is the p10 diagram: the three determinants sit under the A→B arrow and environmental uncertainty points down onto it. The bottom half adds interdependence (p5) and asymmetric dependence → power → survival and autonomy (p8)."
      },
      slide: { src: "assets/slides/src-rdt.jpg", label: "Resource dependence — the determinants and uncertainty diagram" }
    },
    tce: {
      main: {
        kicker: "Main panel · the session 5 slides (p3, p5–p7)",
        svg: fig("t1", 540, "Transaction cost economics: asset specificity, uncertainty and frequency choose among hierarchy, market and hybrid governance; and the cost comparison where the market line is steeper than hierarchy and the switch point moves left with higher frequency", tce),
        note: "The top is the p3 block diagram, with the modes in the slide’s order (hierarchy, market, hybrid). The chart is p5: market cost rises faster than hierarchy cost, they cross at the switch point, and p7’s higher-frequency shift moves hierarchy down and the switch point left."
      },
      slide: { src: "assets/slides/src-tce.jpg", label: "Transaction cost economics — attributes, modes and the cost comparison" }
    },
    btof: {
      main: {
        kicker: "Main panel · the four sub-theory slides (p17, p19, p20, p21)",
        svg: fig("bf", 628, "Behavioral theory of the firm: quasi-resolution of conflict, uncertainty avoidance, problemistic search and organizational learning, as four separate mini-diagrams", btof),
        note: "The professor teaches this as four separate ideas, not as one pipeline. The book’s full decision flow is Figure 7.1 (pp. 174–175); it is not drawn here because the slide does not draw it."
      },
      slide: { src: "assets/slides/src-btof.jpg", label: "Behavioral theory — the four sub-theory slides" }
    },
    echelons: {
      main: {
        kicker: "Main panel · the session 7 slides (p5, p6, p11)",
        svg: fig("e1", 690, "Upper echelons: the 1984 Figure 2 path from top management team characteristics through strategic choices to performance with objective situation and feedback; the 1984 Figure 1 filter from the situation through cognitive base, values, limited field of vision, selective perception and interpretation to strategic choice; and the 2007 moderators", ech),
        note: "Panel 1 is the 1984 Figure 2 on p5. Panel 2 is the 1984 Figure 1 filter on p6; the wavy filter lines are simplified into the chain of boxes but every stage and both inputs are kept. Panel 3 is the 2007 moderator list on p11."
      },
      slide: { src: "assets/slides/src-echelons.jpg", label: "Upper echelons — Figures 1 and 2 on the slides" }
    },
    abv: {
      main: {
        kicker: "Main panel · his slide, p4 (Ocasio, Figure 1)",
        svg: fig("a1", 604, "Attention-based view: issues and answers, environment of decision, attention structures, procedural and communication channels, decision makers and organizational moves, with numbered arrows 1a, 2, 3, 4a, 4b, 4c, 5a, 5b, 5c and 6", abv),
        note: "Same six ovals, same numbers and the slide’s colour code. Note the direction of 5b: issues and answers → organizational moves, not the reverse. 5a runs from decision makers back to the channels."
      },
      slide: { src: "assets/slides/src-abv.jpg", label: "Attention-based view — the numbered model" }
    },
    goals: {
      main: {
        kicker: "Main panel · his slide, p3",
        svg: fig("g1", 288, "Goal setting: goal specificity and difficulty lead to performance, moderators point onto the path, and the mechanisms are drawn in a separate dashed box", goalsMain),
        note: "The slide leaves the mechanisms box unconnected. That is reproduced, not corrected, so the diagram matches what he showed."
      },
      ref: {
        kicker: "Second panel · Locke and Latham (2002), Figure 4",
        svg: fig("g2", 306, "Locke and Latham Figure 4: goal core to performance to satisfaction, with moderators, willingness to commit to new challenges, and mechanisms feeding into the goal to performance path", goalsRef),
        note: "The paper connects the mechanisms to the goal → performance path, and adds the satisfaction and willingness-to-commit loop."
      },
      slide: { src: "assets/slides/src-goals.jpg", label: "Goal setting — the slide with the moderators and mechanisms" }
    },
    escalation: {
      main: {
        kicker: "Main panel · his slide, p4 (Staw, Figure 1)",
        svg: fig("x1", 560, "Escalation: internal and external needs for competence and responsibility for negative consequences drive the motivation to justify previous decisions, which with norms for consistency and perceived probability and value of outcomes produces commitment to a course of action", escSvg),
        note: "Redrawn from the slide, which reproduces Staw’s Figure 1. The two dashed group boxes around the norm and outcome variables are in the original."
      },
      slide: { src: "assets/slides/src-escalation.jpg", label: "Escalation — Staw’s commitment model" }
    },
    bacharach: {
      main: {
        kicker: "Main panel · Bacharach (1989), Figure 1 (the paper, not the slide)",
        svg: fig("b1", 428, "Bacharach Figure 1: constructs connected by propositions, variables connected by hypotheses, dotted vertical links, boundary assumptions at the top and generalizability on the left", bachMain),
        note: "This is the paper’s own figure, which the slide does not reproduce. The double-headed arrows, the dotted vertical links and the generalizability axis are all in the original."
      },
      ref: {
        kicker: "Second panel · the course’s four-part checklist",
        svg: fig("b2", 292, "The course checklist: constructs, mechanisms, boundary conditions and assumptions, above Bacharach’s definition", bachRef),
        note: "This checklist is a teaching device built from his definition; it is not a figure in the paper. It is here because it is the version the exam asks you to apply."
      },
      slide: { src: "assets/slides/src-bacharach.jpg", label: "Bacharach — the slide with the definition" }
    }
  };
})();
