/* Teaching content, part A: modules 1 to 6. */
window.MODULES = (window.MODULES || []).concat(
[
  {
    "id": "intro",
    "num": 1,
    "paper": "Session 1 · Introduction",
    "title": "Introduction: what is a firm?",
    "subtitle": "The black box, the four lenses, and the map of the course",
    "short": "Introduction",
    "weight": "Medium",
    "idea": "The course opens the black box of the firm from four directions, then asks one question across all of them: how much do managers actually determine what their firms do?",
    "steps": [
      {
        "t": "What is a firm?",
        "lesson": [
          "Orthodox economics treats the firm as a black box. Inputs go in, output comes out, and what happens inside is assumed away. The firm is a production function, and that is enough for price theory.",
          "It is not enough for management. Every question in this course is about what happens inside the box, or about where the box should end. Why are some transactions inside the firm and others in the market? Who decides, and with what limits? Who controls the resources the firm needs? Do managers determine what their firms do, or does the context decide for them?"
        ],
        "parts": [
          "<b>The black box:</b> inputs and outputs, with no interior.",
          "<b>Inside the box:</b> decisions, coalitions, targets, escalation.",
          "<b>The boundary:</b> which transactions belong inside the firm.",
          "<b>Outside the box:</b> resources, legitimacy, institutions.",
          "<b>Above the box:</b> whether managers or context determine action."
        ],
        "q": {
          "q": "The black box view of the firm treats it as...",
          "opts": [
            "a political coalition",
            "a production function that converts inputs into outputs",
            "a set of institutions",
            "a top management team"
          ],
          "a": 1,
          "why": "The black box is the orthodox economics view: inputs and outputs, with the interior assumed away. The course opens the box."
        },
        "slide": {
          "src": "assets/slides/intro-blackbox.jpg",
          "label": "Session 1 · slide 9"
        }
      },
      {
        "t": "One course, two questions",
        "lesson": [
          "Every theory in this course answers one of two questions. The first is how an organisation decides: who chooses, with what information, and with what limits. Weber and Simon open that question, and the firm-level theories extend it. The second is how an organisation survives: who controls what it needs, what counts as legitimate, and where its boundary should fall. Resource dependence, institutional theory and transaction cost economics answer that one.",
          "Keep the two questions apart and the theories stop blurring. A theory about a decision inside the firm is not competing with a theory about the firm's place in its field. They are looking at different objects, and an exam answer that mixes them sounds learned but says nothing."
        ],
        "parts": [
          "<b>Deciding:</b> Weber, Simon, the behavioral theory of the firm, goal setting, escalation of commitment.",
          "<b>Surviving:</b> resource dependence, institutional theory, transaction cost economics.",
          "<b>Processing:</b> upper echelons and the attention-based view sit between the two, because they explain what information reaches the top.",
          "<b>Judging:</b> Bacharach does not explain organisations. He tells you how to test whether any of the others is a theory."
        ],
        "q": {
          "q": "Which group contains only theories of the organisation's environment?",
          "opts": [
            "Weber, Simon, goal setting",
            "Resource dependence, institutional theory, transaction cost economics",
            "Upper echelons, attention-based view, escalation",
            "Bacharach, Simon, Weber"
          ],
          "a": 1,
          "why": "Those three ask who controls resources, what counts as legitimate, and where the firm's boundary falls. Weber, Simon and goal setting explain decisions inside the firm."
        }
      },
      {
        "t": "The map of the course",
        "lesson": [
          "The slides divide the course into five parts. Part 1 is the foundations: this introduction and the Weber and Simon paper. Part 2 is the organisation and its environment: institutional theory, resource dependence and transaction cost economics. Part 3 is the managing process: the behavioral theory of the firm, upper echelons and the attention-based view. Part 4 is individual behaviour: goal setting and escalation of commitment. Part 5 is about theory itself: Bacharach's criteria.",
          "The app follows that order with three adjustments. Weber and Simon share one module because they share one paper, and upper echelons splits into two because it has two papers. Bacharach's organizational theory comes straight after this introduction, because the question 'what is a theory' came up in the first session; the paper itself was read in Session 11."
        ],
        "parts": [
          "<b>Part 1 Foundations:</b> Introduction, Weber and Simon.",
          "<b>Part 2 Organisation and environment:</b> Institutional, resource dependence, transaction cost.",
          "<b>Part 3 Managing process:</b> Behavioral theory, upper echelons, attention-based view.",
          "<b>Part 4 Individual behaviour:</b> Goal setting, escalation.",
          "<b>Part 5 Theories about theory:</b> Bacharach."
        ],
        "fig": "<svg viewBox='0 0 660 280' role='img' aria-label='The course in five parts'>\n    <rect x='6' y='8' width='648' height='48' rx='8' fill='#e2efec' stroke='#0e5a54'/>\n    <text x='18' y='25' font-size='9' letter-spacing='1.2' fill='#5d6875'>PART 1</text>\n    <text x='18' y='43' font-size='11.5' font-weight='700' fill='#0b4540'>Foundations</text>\n    <text x='228' y='37' font-size='10.5' fill='#33404f'>Introduction · Weber and Simon</text>\n\n    <rect x='6' y='62' width='648' height='48' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n    <text x='18' y='79' font-size='9' letter-spacing='1.2' fill='#5d6875'>PART 2</text>\n    <text x='18' y='97' font-size='11.5' font-weight='700' fill='#1b2430'>Organisation and environment</text>\n    <text x='228' y='91' font-size='10.5' fill='#33404f'>Institutional · Resource dependence · Transaction cost</text>\n\n    <rect x='6' y='116' width='648' height='48' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n    <text x='18' y='133' font-size='9' letter-spacing='1.2' fill='#5d6875'>PART 3</text>\n    <text x='18' y='151' font-size='11.5' font-weight='700' fill='#1b2430'>Managing process</text>\n    <text x='228' y='145' font-size='10.5' fill='#33404f'>Behavioral theory · Upper echelons · Attention-based view</text>\n\n    <rect x='6' y='170' width='648' height='48' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n    <text x='18' y='187' font-size='9' letter-spacing='1.2' fill='#5d6875'>PART 4</text>\n    <text x='18' y='205' font-size='11.5' font-weight='700' fill='#1b2430'>Individual behaviour</text>\n    <text x='228' y='199' font-size='10.5' fill='#33404f'>Goal setting · Escalation of commitment</text>\n\n    <rect x='6' y='224' width='648' height='48' rx='8' fill='#f7ebd3' stroke='#d9b26a'/>\n    <text x='18' y='241' font-size='9' letter-spacing='1.2' fill='#7a4d0b'>PART 5</text>\n    <text x='18' y='259' font-size='11.5' font-weight='700' fill='#7a4d0b'>Theories about theory</text>\n    <text x='228' y='253' font-size='10.5' fill='#7a4d0b'>Bacharach: what counts as a theory</text>\n  </svg>",
        "q": {
          "q": "Which theory asks where the boundary of the firm should fall?",
          "opts": [
            "Resource dependence theory",
            "Transaction cost economics",
            "The attention-based view",
            "Institutional theory"
          ],
          "a": 1,
          "why": "TCE is the make-or-buy theory. RDT asks who controls what you need, institutional theory asks what is legitimate, and the attention-based view asks what gets noticed."
        }
      },
      {
        "t": "Do managers determine what firms do?",
        "lesson": [
          "Session 1 ends with a question that runs through the whole course: is it possible for managers to determine the actions of their firms? The strategic-variable view says yes. Managers choose, and the choice shows up in what the firm does. The contingency view says it depends. Contextual variables such as the environment, the technology, the size and the institutions set the slope, and managers choose within it.",
          "The theories differ in how much room they leave. Upper echelons and the attention-based view give managers a real filter. Resource dependence and institutional theory constrain them from outside. Transaction cost economics says the boundary itself is chosen. Goal setting and escalation show managers setting targets and then being trapped by them. Most comparison questions in the exam are really about how much discretion a theory allows."
        ],
        "parts": [
          "<b>Strategic variable:</b> managers choose, and the choice shows up in outcomes.",
          "<b>Contingency variable:</b> the context sets the slope that managerial choice works along.",
          "<b>High discretion:</b> upper echelons, attention-based view.",
          "<b>Low discretion:</b> institutional theory, resource dependence.",
          "<b>In the middle:</b> transaction cost, goal setting, escalation."
        ],
        "q": {
          "q": "The contingency view of firm action says action is a function of...",
          "opts": [
            "managerial choice alone",
            "contextual variables alone",
            "contextual variables and managerial choice together",
            "the firm's past performance"
          ],
          "a": 2,
          "why": "The slide puts the contingency variable and the strategic variable together. The context sets the slope, and managers choose within it."
        },
        "slide": {
          "src": "assets/slides/intro-contingency.jpg",
          "label": "Session 1 · slide 14"
        }
      },
      {
        "t": "How to answer any question",
        "lesson": [
          "The paper is open book and organized in your own way. That means the marks come from structure, not recall. Use four moves every time. Define the concept in one sentence. State the theory's main claim. Give the mechanism, which is the why. Then apply it to the case in the question.",
          "Three of the five questions are direct recall, one is a comparison, and one is an open application. For recall, the four moves take four sentences, and you should stop. For comparison, run the same dimensions through both theories and end with the difference that matters. For application, name the theory, map three features of the case, state the prediction, and name one limit."
        ],
        "parts": [
          "<b>Recall:</b> definition, claim, mechanism, example. Four sentences beat four paragraphs.",
          "<b>Comparison:</b> the shared question, how A answers, how B answers, the difference that matters.",
          "<b>Application:</b> mechanism, three mapped features, prediction, one limit.",
          "<b>Critique:</b> one assumption, a case where it fails, what should replace it."
        ],
        "q": {
          "q": "According to the professor, what does the paper reward?",
          "opts": [
            "Memorising the slides word for word",
            "Organising your own answer and using the theory",
            "Writing as much as possible",
            "Quoting the papers directly"
          ],
          "a": 1,
          "why": "He said you can bring any books and have to organize the answer in your own way. Understanding and structure score, not volume."
        }
      }
    ],
    "terms": [
      [
        "Black box",
        "The orthodox economics view of the firm as a production function, with the interior assumed away."
      ],
      [
        "Contingency view",
        "Firm action depends on contextual variables and managerial choice together."
      ],
      [
        "Strategic variable",
        "The manager's choice, which the contingency view treats as interacting with context."
      ],
      [
        "The four moves",
        "Define, claim, mechanism, apply. The structure he expects in every answer."
      ]
    ],
    "hook": "This module is not examined directly. It gives you the map. If an exam question confuses you, place it in one of the five parts before you start writing.",
    "overview": {
      "title": "What this module is asking",
      "plain": [
        "From the outside, a firm is simple: money and materials go in, products and services come out. Economics often stops there, treating the firm as a black box.",
        "This course opens the box. It asks two questions. How does an organization decide, when no one can know everything? And how does it survive, when it depends on resources, legitimacy and boundaries it does not fully control?",
        "The four lenses are the decisions inside the firm, the boundary between firm and market, the environment that supplies resources and legitimacy, and the managers who may or may not determine what happens."
      ],
      "example": "Think of a university. Why does it have degree requirements and a graduation ceremony? Some of that improves learning. Some of it exists because a university has to look like a university.",
      "fig": "<svg viewBox='0 0 720 312' role='img' aria-label='The firm opened up through four lenses'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='280' y='120' width='160' height='64' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='360' y='146' text-anchor='middle' font-size='12' font-weight='700' fill='#f5f1e8'>The firm</text><text x='360' y='164' text-anchor='middle' font-size='9' fill='#c9d2db'>opened up</text><rect x='280' y='24' width='160' height='58' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='360' y='50' text-anchor='middle' font-size='11' font-weight='700' fill='#0b4540'>Decisions</text><text x='360' y='68' text-anchor='middle' font-size='8.4' fill='#33404f'>who chooses</text><rect x='30' y='118' width='170' height='58' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='115' y='144' text-anchor='middle' font-size='11' font-weight='700' fill='#7a4d0b'>Boundary</text><text x='115' y='162' text-anchor='middle' font-size='8.5' fill='#8a5a10'>make or buy</text><rect x='520' y='118' width='170' height='58' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='605' y='144' text-anchor='middle' font-size='11' font-weight='700' fill='#0b4540'>Environment</text><text x='605' y='162' text-anchor='middle' font-size='8.5' fill='#33404f'>resources,</text><text x='605' y='174' text-anchor='middle' font-size='8.5' fill='#33404f'>legitimacy</text><rect x='280' y='214' width='160' height='58' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='360' y='240' text-anchor='middle' font-size='11' font-weight='700' fill='#0b4540'>Managers</text><text x='360' y='258' text-anchor='middle' font-size='8.4' fill='#33404f'>do they really matter?</text><path d='M360 120 L360 82' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><path d='M280 152 L200 152' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><path d='M440 152 L520 152' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><path d='M360 184 L360 214' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><text x='360' y='300' text-anchor='middle' font-size='9' fill='#5b6672'>Four lenses on the same object.</text></svg>"
    }
  },
  {
    "id": "theory",
    "num": 2,
    "paper": "S11 · Bacharach (1989)",
    "title": "Organizational theory: what counts as a theory",
    "subtitle": "Bacharach's criteria, introduced in Session 1 and read in Session 11",
    "short": "Organizational theory",
    "weight": "Medium",
    "idea": "A theory is a statement of relations among constructs, with assumptions and boundary conditions that make it testable. Bacharach is not a theory of organisation. He is the test you apply to the other eleven.",
    "steps": [
      {
        "t": "What a theory is",
        "lesson": [
          "Bacharach (1989, p. 496) defines a theory as a statement of relations among concepts within a set of boundary assumptions and constraints. The course uses that sentence as a tool, not as a quotation to recite. For this course, it helps to read that definition as four parts, and you should be able to point to each one in any theory you read.",
          "The four parts are the constructs, the relations and the mechanism that connects them, the assumptions the argument quietly relies on, and the boundary conditions that say where it should hold. A theory without a mechanism is only a correlation. A theory without boundary conditions is only an opinion.",
          "The professor was explicit that this is not one of the theories of the course. It is something to have in mind. When an exam question says 'evaluate' or 'is this a theory', this is the checklist you run."
        ],
        "parts": [
          "<b>Constructs:</b> the things the theory talks about, defined precisely enough to be observed.",
          "<b>Relations and mechanism:</b> not just that X and Y move together, but why X produces Y.",
          "<b>Assumptions:</b> the premises underneath, such as bounded rationality or the desire to survive.",
          "<b>Boundary conditions:</b> where the claim should hold, and where it should not."
        ],
        "fig": "<svg viewBox='0 0 660 210' role='img' aria-label='The four elements of a theory'>\n        <rect x='252' y='76' width='156' height='58' rx='10' fill='#1b2430'/>\n        <text x='330' y='100' font-size='12.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>A theory</text>\n        <text x='330' y='120' font-size='10' fill='#c9d2db' text-anchor='middle'>a testable statement</text>\n\n        <rect x='170' y='8' width='320' height='44' rx='8' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='330' y='26' font-size='11' font-weight='700' fill='#0b4540' text-anchor='middle'>Constructs</text>\n        <text x='330' y='42' font-size='10' fill='#33404f' text-anchor='middle'>the things it talks about</text>\n\n        <rect x='6' y='86' width='220' height='60' rx='8' fill='#f7ebd3' stroke='#d9b26a'/>\n        <text x='116' y='108' font-size='11' font-weight='700' fill='#7a4d0b' text-anchor='middle'>Relations and mechanism</text>\n        <text x='116' y='126' font-size='10' fill='#8a5a10' text-anchor='middle'>why X produces Y</text>\n\n        <rect x='434' y='86' width='220' height='60' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='544' y='108' font-size='11' font-weight='700' fill='#1b2430' text-anchor='middle'>Assumptions</text>\n        <text x='544' y='126' font-size='10' fill='#5d6875' text-anchor='middle'>the premises underneath</text>\n\n        <rect x='170' y='158' width='320' height='44' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='330' y='176' font-size='11' font-weight='700' fill='#1b2430' text-anchor='middle'>Boundary conditions</text>\n        <text x='330' y='192' font-size='10' fill='#5d6875' text-anchor='middle'>where it holds, and where it fails</text>\n\n        <line x1='330' y1='52' x2='330' y2='72' stroke='#0e5a54' stroke-width='1.4'/>\n        <line x1='226' y1='116' x2='248' y2='108' stroke='#a96e14' stroke-width='1.4'/>\n        <line x1='434' y1='108' x2='412' y2='108' stroke='#5d6875' stroke-width='1.4'/>\n        <line x1='330' y1='138' x2='330' y2='154' stroke='#5d6875' stroke-width='1.4'/>\n      </svg>",
        "q": {
          "q": "Which of these is not one of the four elements of a theory used in this course?",
          "opts": [
            "Constructs",
            "Mechanisms",
            "Sample size",
            "Boundary conditions"
          ],
          "a": 2,
          "why": "Sample size is an empirical design choice. The four elements are constructs, relations and mechanisms, assumptions, and boundary conditions."
        }
      },
      {
        "t": "The test he actually applies",
        "lesson": [
          "The practical test is two questions. When would this be false? And what would you observe if it were true? If you cannot answer the first, you have a vocabulary. If you cannot answer the second, you have an opinion.",
          "His everyday example makes the difference concrete. 'People buy things they like' is not a theory. 'People buy the option they expect to regret least, which is why they prefer a guaranteed small loss to a probable large one' is closer: it names a mechanism, assumes people anticipate regret, and predicts something you can check, including the case where the prediction fails.",
          "Falsifiability follows from this. A theory can be rejected, never confirmed. If you derive hypotheses from a theory and every hypothesis is supported, the most you can say is that the findings are consistent with the theory's predictions. You cannot say the theory is true."
        ],
        "parts": [
          "<b>Question one:</b> when would this be false?",
          "<b>Question two:</b> what would you observe if it were true?",
          "<b>No mechanism:</b> you have a vocabulary, not a theory.",
          "<b>No observable prediction:</b> you have an opinion, not a theory."
        ],
        "q": {
          "q": "Which statement matches the course's view of falsifiability?",
          "opts": [
            "Enough supporting studies can confirm a theory",
            "A theory can be rejected but never confirmed",
            "Falsifiability means the theory is false",
            "Only quantitative theories can be falsified"
          ],
          "a": 1,
          "why": "Support means the findings are consistent with the theory. It does not prove the theory. The theory can only be rejected."
        },
        "fig": "<svg viewBox='0 0 680 232' role='img' aria-label='Testing a theory: support makes it consistent, contradiction rejects it'><defs><marker id='falsify-arrow' markerWidth='8' markerHeight='8' refX='7' refY='4' orient='auto'><path d='M0 0 L8 4 L0 8' fill='none' stroke='#33404f' stroke-width='1.4'/></marker></defs><rect x='12' y='30' width='142' height='58' rx='9' fill='#1b2430'/><text x='83' y='54' font-size='12' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Theory</text><text x='83' y='72' font-size='9.5' fill='#c9d2db' text-anchor='middle'>a testable claim</text><path d='M154 59 L212 59' fill='none' stroke='#33404f' stroke-width='1.5' marker-end='url(#falsify-arrow)'/><rect x='212' y='30' width='168' height='58' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='296' y='54' font-size='11' font-weight='700' fill='#0b4540' text-anchor='middle'>The prediction</text><text x='296' y='71' font-size='9.5' fill='#33404f' text-anchor='middle'>if it were true, we would see...</text><path d='M380 59 L438 59' fill='none' stroke='#33404f' stroke-width='1.5' marker-end='url(#falsify-arrow)'/><rect x='438' y='30' width='148' height='58' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='512' y='54' font-size='11' font-weight='700' fill='#7a4d0b' text-anchor='middle'>The observation</text><text x='512' y='71' font-size='9.5' fill='#8a5a10' text-anchor='middle'>what we actually see</text><path d='M512 88 L512 104 L330 104 L330 136' fill='none' stroke='#0e5a54' stroke-width='1.5' marker-end='url(#falsify-arrow)'/><path d='M512 88 L512 104 L590 104 L590 136' fill='none' stroke='#b23b2e' stroke-width='1.5' marker-end='url(#falsify-arrow)'/><text x='420' y='99' font-size='9.5' fill='#0b4540' text-anchor='middle'>matches</text><text x='553' y='99' font-size='9.5' fill='#8f2f24' text-anchor='middle'>contradicts</text><rect x='190' y='136' width='280' height='58' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='330' y='160' font-size='11' font-weight='700' fill='#0b4540' text-anchor='middle'>Consistent, not confirmed</text><text x='330' y='177' font-size='9.5' fill='#33404f' text-anchor='middle'>the theory survives, for now</text><rect x='496' y='136' width='172' height='58' rx='9' fill='#fbe3df' stroke='#b23b2e'/><text x='582' y='160' font-size='11' font-weight='700' fill='#8f2f24' text-anchor='middle'>Rejected</text><text x='582' y='177' font-size='9.5' fill='#6b241d' text-anchor='middle'>one contradiction is enough</text><text x='340' y='216' font-size='9.5' fill='#5b6672' text-anchor='middle'>Support never proves the theory. Only a contradiction counts against it.</text></svg>"
      },
      {
        "t": "Constructs, variables, propositions, hypotheses",
        "lesson": [
          "Both a proposition and a hypothesis state a relation among concepts. The difference is what the relation is made of. A hypothesis relates variables that can be measured. A proposition relates constructs, which are abstract and cannot be observed directly.",
          "In an empirical paper you write hypotheses and test them. In a conceptual or review paper, especially in the Academy of Management Review tradition, you see propositions, because the purpose is to build or extend theory rather than to test it. The institutional theory papers in this course are full of propositions for exactly that reason.",
          "A construct is abstract. Uncertainty is the example he kept returning to: everybody uses the word, but it has no single measurement. A variable is the measurable, operationalised form. The step from construct to variable is operationalisation, and it is where a lot of research quality is decided."
        ],
        "parts": [
          "<b>Construct:</b> abstract, not directly observable, such as uncertainty or legitimacy.",
          "<b>Variable:</b> the measurable, operationalised form of a construct.",
          "<b>Proposition:</b> a relation among constructs, used in theory-building.",
          "<b>Hypothesis:</b> a relation among measurable variables, used in testing."
        ],
        "q": {
          "q": "A hypothesis differs from a proposition because a hypothesis...",
          "opts": [
            "relates measurable variables",
            "is always true",
            "contains no assumptions",
            "cannot be tested"
          ],
          "a": 0,
          "why": "A hypothesis relates measurable variables. A proposition relates abstract constructs, which is why theory-building papers use propositions."
        }
      },
      {
        "t": "Two criteria and three routes to a contribution",
        "lesson": [
          "A good theory has to be falsifiable and useful. Utility matters because this is a business school: the constructs should speak to management, and the more areas the theory can be applied to, the more universal and the better it is.",
          "There are three routes to a theoretical contribution, and they sit on a continuum from incremental to radical. First, apply an existing theory to a new context. Second, complete the theory by adding a dimension, a mechanism, or a boundary condition. Third, challenge or relax an assumption.",
          "He illustrated each route with his own work. Applying resource dependence theory to disaster relief exposed a gap: some local organisations with fewer resources performed better than the large, well-funded ones. Splitting uncertainty into state and response uncertainty completed the theory. The one-person AI company, one person plus virtual workers, challenges assumptions about employees, hierarchy and coordination costs that most organisation theories were built on."
        ],
        "parts": [
          "<b>Apply:</b> borrow the mechanism in a new setting.",
          "<b>Complete:</b> add a dimension, mechanism or boundary condition.",
          "<b>Challenge:</b> attack an assumption, the richest but most demanding route.",
          "<b>Two criteria:</b> falsifiable and useful."
        ],
        "q": {
          "q": "Splitting uncertainty into state and response uncertainty is which route to a contribution?",
          "opts": [
            "Apply",
            "Complete",
            "Challenge",
            "None of them"
          ],
          "a": 1,
          "why": "Adding a dimension to an existing construct completes the theory. Applying it to a new setting would be the first route."
        }
      },
      {
        "t": "Not a theory: how to use it in the exam",
        "lesson": [
          "The professor said it directly: Bacharach is not one of the theories, it is something to have in mind. That distinction is examinable. If a question asks you to explain institutional theory, do not spend a paragraph on Bacharach. If a question asks whether upper echelons is really a theory, or asks you to evaluate an argument, Bacharach is exactly what you need.",
          "Use it as a checklist with three moves. Name the constructs and check that they are defined. Name the mechanism and check that it is more than a correlation. Name the boundary conditions and check that the theory says where it stops.",
          "The habits to avoid are equally clear. Do not write that a theory is confirmed. Do not treat a construct as a variable without saying how it was operationalised. Do not offer a list of generic weaknesses when the question asks for a critique. One assumption, one case where it fails, one repair."
        ],
        "parts": [
          "<b>Not a theory:</b> a standard for judging theories, not a rival to them.",
          "<b>Three moves:</b> constructs, mechanism, boundary conditions.",
          "<b>In a critique:</b> one assumption, a failing case, a repair.",
          "<b>Language:</b> consistent with, not confirmed."
        ],
        "q": {
          "q": "How should you treat Bacharach in the exam?",
          "opts": [
            "As one of the substantive theories to apply to a case",
            "As a checklist for judging a theory, not as a theory of organisation",
            "As a theory of bureaucracy",
            "As an empirical finding about universities"
          ],
          "a": 1,
          "why": "He said it is not a theory but something to have in mind. Use it when a question asks you to evaluate or to say what counts as a theory."
        }
      }
    ],
    "terms": [
      [
        "Theory",
        "A statement of relations among constructs, with assumptions and boundary conditions that make it testable."
      ],
      [
        "Construct",
        "An abstract concept that cannot be observed directly, such as uncertainty or legitimacy."
      ],
      [
        "Variable",
        "The measurable, operationalised form of a construct."
      ],
      [
        "Proposition",
        "A statement relating abstract constructs, typical of theory-building papers."
      ],
      [
        "Hypothesis",
        "A testable statement relating measurable variables."
      ],
      [
        "Falsifiability",
        "A theory can be rejected, never confirmed. It must forbid some observation."
      ],
      [
        "Boundary conditions",
        "The situations in which the theory is claimed to hold, and where it stops predicting."
      ]
    ],
    "hook": "The professor said Bacharach is not a theory, something to have in mind. If a question asks what counts as a theory, or asks you to evaluate one, this is the checklist.",
    "overview": {
      "title": "What a theory is",
      "plain": [
        "A theory is a simplified story about how things relate. It says: if these conditions hold, this mechanism produces this outcome. It is not a list of words. It is a claim you can test and, in principle, prove wrong.",
        "The course turns that definition into a checklist: constructs, the relations and mechanism between them, the assumptions underneath, and the boundary conditions that say where the claim should hold. When an exam asks you to evaluate a theory, this is the checklist."
      ],
      "example": "'People buy things they like' is not a theory. 'People buy the option they expect to regret least, which is why they prefer a guaranteed small loss to a probable large one' is closer. It names a mechanism, assumes something about people, and predicts something you can check.",
      "fig": "<svg viewBox='0 0 720 170' role='img' aria-label='A theory links constructs through a mechanism to a testable prediction'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='20' y='64' width='150' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='95' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#7a4d0b'>Constructs</text><text x='95' y='108' text-anchor='middle' font-size='8.8' fill='#8a5a10'>what it talks about</text><path d='M170 104 L196.66666666666666 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='196.66666666666666' y='64' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='271.66666666666663' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Mechanism</text><text x='271.66666666666663' y='108' text-anchor='middle' font-size='8.8' fill='#33404f'>why it happens</text><path d='M346.66666666666663 104 L373.3333333333333 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='373.3333333333333' y='64' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='448.3333333333333' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Prediction</text><text x='448.3333333333333' y='108' text-anchor='middle' font-size='8.8' fill='#33404f'>what we should see</text><path d='M523.3333333333333 104 L549.9999999999999 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='550' y='64' width='150' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='625' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#f5f1e8'>The test</text><text x='625' y='108' text-anchor='middle' font-size='8.8' fill='#c9d2db'>reject or survive</text></svg>"
    }
  },
  {
    "id": "weber-simon",
    "num": 3,
    "paper": "S2 · Weber and Simon",
    "title": "Weber and Simon: two ways of being rational",
    "subtitle": "Authority, bureaucracy, bounded rationality, and satisficing",
    "short": "Weber and Simon",
    "weight": "High",
    "idea": "Weber explains why rules make action predictable. Simon explains why real decision-makers satisfice. They use the same word, rationality, about two different objects, which is why the paper puts them together.",
    "steps": [
      {
        "t": "Why authority comes before efficiency",
        "lesson": [
          "Weber does not begin with efficiency. He begins with a more basic question: when one person gives an order and another follows it, why does the second person comply? Force explains some compliance, but not the stable kind. An organisation that needed to threaten its members every day would collapse.",
          "Authority is compliance that the subordinate regards as legitimate. Legitimacy is what makes obedience cheap, because you do not have to watch everybody all the time. That is why Weber starts with the sources of legitimacy rather than with output per unit of input."
        ],
        "parts": [
          "<b>Force:</b> works only while someone is watching, so it is expensive and unstable.",
          "<b>Authority:</b> compliance the subordinate accepts as legitimate.",
          "<b>Legitimacy:</b> the reason obedience needs no policing.",
          "<b>The consequence:</b> the question is not who is strongest, but what makes an order acceptable."
        ],
        "q": {
          "q": "Weber starts the study of organisation with...",
          "opts": [
            "the efficiency of production",
            "the legitimacy of commands",
            "the pursuit of profit",
            "the level of technology"
          ],
          "a": 1,
          "why": "He asks why a subordinate obeys. Authority is legitimate compliance, and legitimacy is what makes obedience cheap."
        }
      },
      {
        "t": "Three grounds of legitimate authority",
        "lesson": [
          "Traditional authority rests on custom and inheritance. The lord rules because his family has always ruled. It is stable over long periods but cannot justify itself to someone who does not accept the custom.",
          "Charismatic authority rests on the exceptional person. Martin Luther King Jr. is the lecture's example. It is powerful exactly when the normal order has failed, which is why it appears in crises and reform movements, and it is unstable because it dies with the person or the moment.",
          "Rational-legal authority rests on rules, offices and procedures. A university administrator acts because a regulation gives them the office, not because of their family or their personality. Bureaucracy is the organisational form that this third type makes possible and requires."
        ],
        "parts": [
          "<b>Traditional:</b> legitimacy from custom and inheritance. Stable, but closed to outsiders.",
          "<b>Charismatic:</b> legitimacy from the exceptional person. Powerful in crises, unstable over time.",
          "<b>Rational-legal:</b> legitimacy from rules and offices. The basis of bureaucracy.",
          "<b>The direction:</b> as societies rationalise, the third type displaces the other two."
        ],
        "fig": "<svg viewBox='0 0 660 236' role='img' aria-label='Three types of authority leading to bureaucracy'>\n        <defs><marker id='w1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='8' y='8' width='200' height='74' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='20' y='30' font-size='12' font-weight='700' fill='#1b2430'>Traditional</text>\n        <text x='20' y='50' font-size='11' fill='#5d6875'>Custom and inheritance</text>\n        <text x='20' y='68' font-size='11' fill='#5d6875'>Stable, hard to justify</text>\n\n        <rect x='230' y='8' width='200' height='74' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='242' y='30' font-size='12' font-weight='700' fill='#1b2430'>Charismatic</text>\n        <text x='242' y='50' font-size='11' fill='#5d6875'>The exceptional person</text>\n        <text x='242' y='68' font-size='11' fill='#5d6875'>Crisis, then unstable</text>\n\n        <rect x='452' y='8' width='200' height='74' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='464' y='30' font-size='12' font-weight='700' fill='#0b4540'>Rational-legal</text>\n        <text x='464' y='50' font-size='11' fill='#33404f'>Rules and offices</text>\n        <text x='464' y='68' font-size='11' fill='#33404f'>The basis of bureaucracy</text>\n\n        <path d='M108 82 L108 112' stroke='#5d6875' stroke-width='1.4' marker-end='url(#w1)'/>\n        <path d='M330 82 L330 112' stroke='#5d6875' stroke-width='1.4' marker-end='url(#w1)'/>\n        <path d='M552 82 L552 112' stroke='#5d6875' stroke-width='1.4' marker-end='url(#w1)'/>\n\n        <rect x='8' y='116' width='644' height='44' rx='9' fill='#1b2430'/>\n        <text x='330' y='143' font-size='12.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Bureaucracy: authority attached to offices, rules and records</text>\n\n        <path d='M330 160 L330 190' stroke='#0e5a54' stroke-width='1.4' marker-end='url(#w1)'/>\n        <rect x='160' y='194' width='340' height='34' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='330' y='216' font-size='12' font-weight='700' fill='#0b4540' text-anchor='middle'>Predictability and accountability</text>\n      </svg>",
        "q": {
          "q": "Which type of authority is unstable because it depends on the person?",
          "opts": [
            "Traditional",
            "Charismatic",
            "Rational-legal",
            "Bureaucratic"
          ],
          "a": 1,
          "why": "Charismatic authority dies with the person or the moment. It is powerful in a crisis, then tends to be replaced by a more stable form."
        }
      },
      {
        "t": "Bureaucracy makes behaviour predictable",
        "lesson": [
          "The familiar list of bureaucratic features is not a checklist of virtues. Each item is a mechanism that produces predictability: specialisation and division of labour, a hierarchy of office, impersonality, selection by technical qualification, and formal written rules.",
          "Underneath the list is a single shift, from personal authority to positional authority. In a traditional or charismatic order the right to decide belongs to the person. In a rational-legal order it belongs to the office, and the person occupies it temporarily. That is why a university can replace a dean without the decisions of the office collapsing.",
          "The everyday test is what happens when the rule conflicts with the person. A clerk who refuses an exception because the regulation does not allow it is behaving bureaucratically, and the refusal is legitimate even if the clerk personally thinks the exception is reasonable. A clerk who grants the exception because they like you has lost the property that made the organisation predictable."
        ],
        "parts": [
          "<b>Specialisation:</b> each office has a defined competence.",
          "<b>Hierarchy of office:</b> every decision has a place to be appealed.",
          "<b>Impersonality:</b> the case is treated by category, not by who you are.",
          "<b>Qualification:</b> offices are filled on technical grounds.",
          "<b>Written rules:</b> the decision can be checked after the fact.",
          "<b>The shift:</b> authority moves from the person to the office."
        ],
        "q": {
          "q": "What is the single shift underneath the list of bureaucratic features?",
          "opts": [
            "From personal to positional authority",
            "From public to private ownership",
            "From rules to personal relationships",
            "From efficiency to legitimacy"
          ],
          "a": 0,
          "why": "Each feature works because the right to decide belongs to the office, not to the person who currently holds it."
        }
      },
      {
        "t": "Predictability and accountability, not efficiency",
        "lesson": [
          "This is the point students get wrong. Weber is often read as arguing that bureaucracy survives because it produces more output per unit of input. That is not his argument. Rational-legal organisation makes action predictable and accountable. You can foresee what the organisation will do, and afterwards you can establish who did it and on what basis.",
          "Predictability is worth a great deal even when it costs efficiency. An investor can lend to a firm whose decisions follow published rules. A citizen can appeal a decision that cites a regulation. A hospital can audit a procedure that is written down. None of those benefits appear in a cost-per-unit calculation, and all of them are why rational-legal organisation spread.",
          "The claim is technical superiority under a condition, and the condition is a stable environment. Bureaucracy is fast and reliable where the rules can be written in advance and left alone. It becomes slow and rigid where the environment moves faster than the rules can be rewritten. That qualification is the door into the organisation-environment theories."
        ],
        "parts": [
          "<b>The advantage:</b> predictability and accountability.",
          "<b>Why it matters:</b> investors, citizens and auditors can act on expectations.",
          "<b>The condition:</b> a stable environment where rules can be written in advance.",
          "<b>The failure mode:</b> when the environment moves faster than the rulebook."
        ],
        "q": {
          "q": "What is the distinctive advantage of rational-legal authority?",
          "opts": [
            "Lower cost per unit",
            "Predictability and accountability",
            "Faster innovation",
            "Stronger personal loyalty"
          ],
          "a": 1,
          "why": "Weber's claim is predictability and accountability, not efficiency. Bureaucracy survives even when it is slower or more expensive."
        }
      },
      {
        "t": "Formal versus substantive rationality, and the iron cage",
        "lesson": [
          "Formal rationality means following the rule because it is the rule, irrespective of whether the outcome is the best available. His example was the class itself: we come here every Tuesday evening, everyone is tired, it is not very efficient, but we all follow the rule. The timetable, the room allocation and the assessment all follow rules. The university is not optimising that particular evening. It is making the semester predictable for thousands of people who have to coordinate.",
          "Substantive rationality judges action by values and outcomes: is the result good, just, worth wanting? Bureaucracy maximises the first. That is why it beats administration by personal favour, and it is also why it can violate the second.",
          "A hospital gives the clean version. A rule says patients are seen in order of arrival, which is formally rational: transparent, not buyable, same treatment for everyone. A patient arrives in visible distress and the rule still says he waits. The official who follows the rule is doing exactly what the system rewards, and the outcome is one nobody wants. Weber's image for this is the iron cage: rationalisation is irreversible, and it constrains the very values it was meant to serve."
        ],
        "parts": [
          "<b>Formal rationality:</b> follow the rule, whatever the outcome.",
          "<b>Substantive rationality:</b> judge the outcome against values.",
          "<b>The trade:</b> formal rationality buys predictability and can lose the point.",
          "<b>The iron cage:</b> the structure is irreversible and constrains the values it was built to serve."
        ],
        "q": {
          "q": "Formal rationality means...",
          "opts": [
            "choosing the best outcome",
            "following the rule even when it is inefficient",
            "maximising shareholder value",
            "obeying the most senior person"
          ],
          "a": 1,
          "why": "Formal rationality is rule-following. Substantive rationality judges the outcome against values."
        }
      },
      {
        "t": "The economic man is a fiction",
        "lesson": [
          "Classical economics assumes an actor who knows all relevant prices, quantities and alternatives, can process them without error, and chooses the optimum. Simon's objection is not that this is a poor approximation for some purposes. It is that it is the wrong model of an actual person.",
          "His question to the room was simple: do you think you can collect all the information to make a decision? Nobody can. Information is costly, attention is finite, and the decision has a deadline. The consequence is not that people are irrational. Simon's phrase is intendedly rational: the person is trying to be rational and would optimise if they could. They cannot search exhaustively, so they stop at a good enough option."
        ],
        "parts": [
          "<b>The fiction:</b> full information, unlimited processing, one best choice.",
          "<b>The limits:</b> information is costly, attention is finite, time runs out.",
          "<b>Intendedly rational:</b> the person tries to optimise but cannot.",
          "<b>The result:</b> a good enough choice, not the best one."
        ],
        "q": {
          "q": "Simon calls the decision-maker 'intendedly rational'. That means the person...",
          "opts": [
            "optimises whenever possible",
            "tries to be rational but is limited",
            "is irrational by nature",
            "ignores available information"
          ],
          "a": 1,
          "why": "Intendedly rational means the intention is optimisation, but information, cognition and time prevent it. The behaviour is rational within limits."
        }
      },
      {
        "t": "Satisficing and the aspiration level",
        "lesson": [
          "The apartment example makes it concrete. You do not view every flat in the city and compute a utility index. You set a standard, maybe two bedrooms, under a certain rent, within thirty minutes of campus, and you take the first flat that meets it. The standard is the aspiration level, and the search stops when it is met.",
          "If nothing meets it, you lower the standard and search again. If the first flat is much better than expected, the standard may rise for the next search. Two things follow that are easy to miss. Satisficing is not settling for the worst option, because the aspiration level can be high. And the aspiration level is endogenous: it moves with experience, with the performance of competitors, and with your own past. That is where the behavioral theory of the firm picks up."
        ],
        "parts": [
          "<b>Aspiration level:</b> the threshold that defines good enough.",
          "<b>Search:</b> stops at the first option that clears the threshold.",
          "<b>Adjustment:</b> if nothing clears it, lower it; if results are surprising, raise it.",
          "<b>Not the worst option:</b> the threshold can be high, so satisficing can look demanding."
        ],
        "fig": "<svg viewBox='0 0 660 210' role='img' aria-label='Satisficing loop'>\n        <defs><marker id='s1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='10' y='70' width='150' height='52' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='85' y='92' font-size='12' font-weight='700' fill='#0b4540' text-anchor='middle'>Set aspiration</text>\n        <text x='85' y='110' font-size='11' fill='#33404f' text-anchor='middle'>what is good enough</text>\n\n        <rect x='205' y='70' width='140' height='52' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='275' y='92' font-size='12' font-weight='700' fill='#1b2430' text-anchor='middle'>Search</text>\n        <text x='275' y='110' font-size='11' fill='#5d6875' text-anchor='middle'>near the current option</text>\n\n        <rect x='390' y='58' width='150' height='76' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='465' y='82' font-size='12' font-weight='700' fill='#1b2430' text-anchor='middle'>Option clears it?</text>\n        <text x='465' y='102' font-size='11' fill='#5d6875' text-anchor='middle'>compare to the threshold</text>\n        <text x='465' y='120' font-size='11' fill='#5d6875' text-anchor='middle'>yes, stop and take it</text>\n\n        <path d='M160 96 L200 96' stroke='#5d6875' stroke-width='1.4' marker-end='url(#s1)'/>\n        <path d='M345 96 L385 96' stroke='#5d6875' stroke-width='1.4' marker-end='url(#s1)'/>\n        <path d='M465 134 C465 175, 275 185, 275 130' stroke='#a96e14' stroke-width='1.4' fill='none' marker-end='url(#s1)'/>\n        <text x='370' y='190' font-size='11' fill='#8a5a10' text-anchor='middle'>no: lower the standard and search again</text>\n      </svg>",
        "q": {
          "q": "Satisficing means...",
          "opts": [
            "choosing the first option that clears an acceptable standard",
            "always choosing the cheapest option",
            "maximising expected utility",
            "avoiding decisions under uncertainty"
          ],
          "a": 0,
          "why": "Satisficing stops at the first option that meets the aspiration level. It is a theory of behaviour, not a failure of behaviour."
        }
      },
      {
        "t": "Facts, values, and two kinds of decision",
        "lesson": [
          "Simon separates the factual element of a decision, what is true and measurable, from the value element, what is desirable. The separation is analytical rather than absolute. Most decisions contain both, and higher levels of an organisation deal more with values and ambiguity while lower levels deal more with facts and quantities.",
          "He also separates decisions by how they are made. Programmed decisions are repetitive and routine, and can be handled by rules, procedures or software: reordering stock below a threshold, approving a travel claim that meets policy. Non-programmed decisions are novel and ill-structured: entering a new market, replacing a chief executive, responding to a technology that did not exist last year.",
          "The distinction is not about abstract difficulty. It is about whether the decision has been made often enough to be codified. A decision that is non-programmed today becomes programmed once someone writes the rule, which is exactly what an organisation does when it learns."
        ],
        "parts": [
          "<b>Factual element:</b> what is true and measurable.",
          "<b>Value element:</b> what is desirable.",
          "<b>Programmed:</b> repetitive, codified, easy to hand to a rule or a machine.",
          "<b>Non-programmed:</b> novel, ill-structured, no settled criteria.",
          "<b>The boundary moves:</b> a decision becomes programmed once it is codified."
        ],
        "q": {
          "q": "A decision becomes programmed when...",
          "opts": [
            "it is repeated often enough to be codified",
            "it is very important",
            "it involves values",
            "it is made by the chief executive"
          ],
          "a": 0,
          "why": "Programming is codification. Repetition allows the organisation to write a rule or a procedure for it."
        }
      },
      {
        "t": "The organisation simplifies decisions",
        "lesson": [
          "Simon's most consequential claim for management theory is that the organisation is a device for reducing the decision load on its members. Individuals cannot accomplish complex tasks alone, so the organisation supplies standard operating procedures, training, channels, and decision premises, the assumptions a person is expected to take as given when they decide.",
          "The mechanism that carries this is the means-ends chain. Top managers set broad goals. Middle managers translate them into targets. Lower levels carry out specific tasks. The ends of the lower level become the means of the higher level, which is why it is a chain and not a list.",
          "His UESTC example: 'a leading engineering university' is a value statement that cannot be executed directly. It becomes measurable criteria, the criteria become departmental targets, the targets become individual tasks. At each step the decision becomes more factual and more quantifiable, and something is lost at each step, because the original goal was richer than any of its indicators."
        ],
        "parts": [
          "<b>Procedures and training:</b> they remove decisions from the individual.",
          "<b>Decision premises:</b> the assumptions a member is expected to take as given.",
          "<b>Means-ends chain:</b> each level's ends become the next level's means.",
          "<b>The cost:</b> every translation loses part of the original goal."
        ],
        "fig": "<svg viewBox='0 0 660 150' role='img' aria-label='Means-ends chain'>\n        <defs><marker id='s2' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='8' y='30' width='140' height='64' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='78' y='54' font-size='11.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Top goals</text>\n        <text x='78' y='72' font-size='10.5' fill='#33404f' text-anchor='middle'>values, ambiguous</text>\n\n        <rect x='176' y='30' width='140' height='64' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='246' y='54' font-size='11.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Department targets</text>\n        <text x='246' y='72' font-size='10.5' fill='#5d6875' text-anchor='middle'>measurable criteria</text>\n\n        <rect x='344' y='30' width='140' height='64' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='414' y='54' font-size='11.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Individual tasks</text>\n        <text x='414' y='72' font-size='10.5' fill='#5d6875' text-anchor='middle'>facts and quantities</text>\n\n        <rect x='512' y='30' width='140' height='64' rx='9' fill='#1b2430'/>\n        <text x='582' y='54' font-size='11.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Action</text>\n        <text x='582' y='72' font-size='10.5' fill='#c9d2db' text-anchor='middle'>what actually happens</text>\n\n        <path d='M148 62 L171 62' stroke='#5d6875' stroke-width='1.4' marker-end='url(#s2)'/>\n        <path d='M316 62 L339 62' stroke='#5d6875' stroke-width='1.4' marker-end='url(#s2)'/>\n        <path d='M484 62 L507 62' stroke='#5d6875' stroke-width='1.4' marker-end='url(#s2)'/>\n        <text x='330' y='122' font-size='11' fill='#5d6875' text-anchor='middle'>each level's end becomes the next level's means, and something is lost at every step</text>\n      </svg>",
        "q": {
          "q": "The means-ends chain describes...",
          "opts": [
            "how lower-level ends become the means of higher-level goals",
            "how prices signal demand",
            "how rules become legitimised",
            "how firms acquire resources"
          ],
          "a": 0,
          "why": "Top goals are translated into middle targets and then into individual tasks, so each level's end is the next level's means."
        }
      },
      {
        "t": "Where it goes wrong, and where AI fits",
        "lesson": [
          "Escalation of commitment is the mirror image of satisficing. If a decision-maker compares outcomes with an aspiration level, past investment becomes evidence: we have already put so much into this that it must be worth continuing. The same stopping rule that makes search efficient makes it hard to abandon a failing course of action. Sunk costs are irrelevant to a rational choice and central to an actual one.",
          "The AI discussion follows from the programmed versus non-programmed distinction. Routine, rule-based, fact-based work is the easiest to automate: manufacturing, packaging, administration, first-round interview screening. Work where the criteria are values is harder, because there is no agreed metric.",
          "His interview example: a four-round hiring process can hand the first two rounds to a machine, because those rounds screen objective standards such as language, education and technical background. The last rounds stay human because the remaining question is fit, and fit has no agreed metric. He added a twist: value-based judgement can also be automated if the value is defined as measurable KPIs, and AI agents can be given sub-agents, which exposes the middle translation role in the means-ends chain too."
        ],
        "parts": [
          "<b>Escalation:</b> the aspiration rule turned into a reason to persist.",
          "<b>Automate first:</b> programmed, fact-based, codified work.",
          "<b>Keep human:</b> non-programmed work where the criteria are values.",
          "<b>The twist:</b> if a value is defined as a KPI, it becomes automatable too."
        ],
        "q": {
          "q": "Why can the first two interview rounds go to a machine more easily than the last two?",
          "opts": [
            "They test cultural fit",
            "They screen objective, codified standards",
            "They are more important",
            "They are cheaper to run"
          ],
          "a": 1,
          "why": "The early rounds screen language, education and technical background, which are codified. Fit has no agreed metric, so the last rounds stay human."
        }
      }
    ],
    "terms": [
      [
        "Authority",
        "Legitimate power to command, accepted by the subordinate rather than imposed by force."
      ],
      [
        "Traditional authority",
        "Legitimacy from custom and inheritance."
      ],
      [
        "Charismatic authority",
        "Legitimacy from the exceptional person. Powerful in crises, unstable over time."
      ],
      [
        "Rational-legal authority",
        "Legitimacy from rules and offices. The basis of bureaucracy."
      ],
      [
        "Bureaucracy",
        "Rational-legal authority built into a structure of offices, rules and records."
      ],
      [
        "Formal rationality",
        "Following the rule regardless of whether the outcome is best."
      ],
      [
        "Substantive rationality",
        "Judging action by values and outcomes."
      ],
      [
        "Iron cage",
        "The structure that no longer serves its original purpose, and that nobody inside can dismantle."
      ],
      [
        "Bounded rationality",
        "Limits on information, cognition and time that make full optimisation impossible."
      ],
      [
        "Satisficing",
        "Choosing the first option that clears the aspiration level."
      ],
      [
        "Aspiration level",
        "The threshold that defines good enough, adjusted by experience, peers and past performance."
      ],
      [
        "Programmed decision",
        "Routine and repetitive, handled by rules or software."
      ],
      [
        "Non-programmed decision",
        "Novel and ill-structured, with no settled criteria."
      ],
      [
        "Decision premises",
        "The assumptions an organisation expects a member to take as given when deciding."
      ],
      [
        "Means-ends chain",
        "Lower-level ends become the means of higher-level goals."
      ]
    ],
    "hook": "The paper puts Weber and Simon together, so a comparison is likely: formal rationality against bounded rationality, and the organisation as a rule system against the organisation as a decision aid.",
    "overview": {
      "title": "What these two theories say",
      "plain": [
        "These two theories answer one question from different sides: how can an organization coordinate action when no one is in charge of everything?",
        "Weber answers with authority. People obey because the order comes from a legitimate office, not a person. Bureaucracy turns commands into rules, and rules make action predictable. Simon answers with limits. People cannot calculate the best option, so they satisfice: they set an acceptable level and take the first option that clears it. Organizations shape those decisions through premises."
      ],
      "example": "A purchase request moves through a form, a budget rule and a signature, not because the CEO knows the supplier. That is Weber. The manager approves the first quote that meets the spec and the budget, not the optimal one. That is Simon.",
      "fig": "<svg viewBox='0 0 720 272' role='img' aria-label='Weber on authority and Simon on bounded rationality'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><text x='30' y='20' font-size='10' font-weight='700' fill='#7a4d0b'>Weber: why people obey</text><text x='30' y='142' font-size='10' font-weight='700' fill='#0b4540'>Simon: how people decide</text><rect x='30' y='30' width='150' height='64' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='105' y='56' text-anchor='middle' font-size='10.5' font-weight='700' fill='#7a4d0b'>Orders</text><text x='105' y='74' text-anchor='middle' font-size='8.3' fill='#8a5a10'>from a person</text><path d='M180 62 L200 62' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='200' y='30' width='150' height='64' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='275' y='56' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Authority</text><text x='275' y='74' text-anchor='middle' font-size='8.3' fill='#33404f'>legitimate office</text><path d='M350 62 L370 62' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='370' y='30' width='150' height='64' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='445' y='56' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Bureaucracy</text><text x='445' y='74' text-anchor='middle' font-size='8.3' fill='#33404f'>rules, not whims</text><path d='M520 62 L540 62' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='540' y='30' width='150' height='64' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='615' y='56' text-anchor='middle' font-size='10.5' font-weight='700' fill='#f5f1e8'>Predictability</text><text x='615' y='74' text-anchor='middle' font-size='8.3' fill='#c9d2db'>action you can plan</text><rect x='30' y='152' width='150' height='64' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='105' y='178' text-anchor='middle' font-size='10.5' font-weight='700' fill='#7a4d0b'>Limits</text><text x='105' y='196' text-anchor='middle' font-size='8.3' fill='#8a5a10'>attention,</text><text x='105' y='208' text-anchor='middle' font-size='8.3' fill='#8a5a10'>information</text><path d='M180 184 L200 184' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='200' y='152' width='150' height='64' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='275' y='178' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Satisficing</text><text x='275' y='196' text-anchor='middle' font-size='8.3' fill='#33404f'>good enough</text><path d='M350 184 L370 184' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='370' y='152' width='150' height='64' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='445' y='178' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Premises</text><text x='445' y='196' text-anchor='middle' font-size='8.3' fill='#33404f'>what shapes the</text><text x='445' y='208' text-anchor='middle' font-size='8.3' fill='#33404f'>choice</text><path d='M520 184 L540 184' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='540' y='152' width='150' height='64' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='615' y='178' text-anchor='middle' font-size='10.5' font-weight='700' fill='#f5f1e8'>Decisions</text><text x='615' y='196' text-anchor='middle' font-size='8.3' fill='#c9d2db'>predictable enough</text><text x='360' y='258' text-anchor='middle' font-size='9' fill='#5b6672'>Both explain coordination without an all-knowing boss.</text></svg>"
    }
  },
  {
    "id": "institutional",
    "num": 4,
    "paper": "S3 · Meyer and Rowan (1977)",
    "title": "Institutional theory",
    "subtitle": "Legitimacy, isomorphism, decoupling, and optimal distinctiveness",
    "short": "Institutional theory",
    "weight": "High",
    "idea": "Legitimacy is a survival condition, not a decoration. Organisations adopt structures that are legitimate in their field, even when those structures do not improve efficiency.",
    "steps": [
      {
        "t": "Legitimacy is a survival condition",
        "lesson": [
          "Institutional theory starts from a different motive than efficiency. Organisations adopt structures, practices and procedures because the institutional environment treats them as proper, and propriety buys survival.",
          "His example is the university, and he uses his own setting deliberately. Why does a university have degree requirements, credit hours, a course catalogue, attendance rules, examinations and a graduation ceremony? Some of these plausibly improve learning. Most exist because any organisation that wants to be recognised as a university must look like one.",
          "This is not an accusation of hypocrisy. Think about what a degree is worth. It is worth something because an employer, a licensing body or another university accepts it. A hospital that loses its accreditation does not become a worse hospital overnight, but it loses the right to be paid."
        ],
        "parts": [
          "<b>Motive:</b> propriety, not efficiency.",
          "<b>Audience:</b> regulators, accreditors, donors, customers, other organisations.",
          "<b>Reward:</b> recognition, accreditation, the right to operate.",
          "<b>Outcome:</b> survival, even when the structure adds no efficiency."
        ],
        "q": {
          "q": "Why do organisations adopt structures that do not improve efficiency?",
          "opts": [
            "Because managers copy the wrong benchmarks",
            "Because legitimacy is a survival condition",
            "Because efficiency is impossible to measure",
            "Because shareholders demand it"
          ],
          "a": 1,
          "why": "The institutional environment treats certain structures as proper, and propriety buys recognition and survival. Meyer and Rowan call this myth and ceremony."
        }
      },
      {
        "t": "Formal structure as myth and ceremony",
        "lesson": [
          "Meyer and Rowan (1977) argue that formal structure is often adopted as myth and ceremony. The structure signals to external audiences that the organisation is a proper member of its category. It need not be the structure that actually produces the work.",
          "That is why organisations in a field come to resemble each other even when the resemblance has no demonstrable efficiency payoff. The market is not the only audience. Regulators, accreditors, donors and customers who need to recognise what you are all reward conformity, and a firm that is efficient but unrecognisable can still fail."
        ],
        "parts": [
          "<b>Myth:</b> a widely held account of what a proper organisation looks like.",
          "<b>Ceremony:</b> the visible adoption of the structure that expresses the myth.",
          "<b>The gap:</b> the structure signals propriety, the work continues elsewhere.",
          "<b>The risk:</b> efficient but unrecognisable is still a failure."
        ],
        "q": {
          "q": "In Meyer and Rowan's phrase, formal structure is adopted as myth and ceremony because it...",
          "opts": [
            "signals that the organisation is a proper member of its category",
            "always improves efficiency",
            "is required by shareholders",
            "reduces transaction costs"
          ],
          "a": 0,
          "why": "The structure is a signal to external audiences. It earns legitimacy even when it is not the structure that produces the work."
        },
        "slide": {
          "src": "assets/slides/institutional-types.jpg",
          "label": "Session 3 · slide 11"
        }
      },
      {
        "t": "Three isomorphisms",
        "lesson": [
          "Isomorphism is the process by which organisations in a field become alike. DiMaggio and Powell (1983) give three sources, and each has a different trigger.",
          "Coercive isomorphism comes from organisations on which the focal organisation depends: regulators, funders, parent bodies. A ministry requires a safety office, so every factory in the sector acquires one. Mimetic isomorphism comes from uncertainty: when it is unclear what works, organisations copy the most successful or most prestigious peer, which is why management fashions move through a field like a rumour. Normative isomorphism comes from professionalisation: managers and professionals are trained in shared programmes and carry the same standards of what a proper organisation looks like."
        ],
        "parts": [
          "<b>Coercive:</b> from regulation or dependence on a powerful actor.",
          "<b>Mimetic:</b> from uncertainty, by copying prestigious peers.",
          "<b>Normative:</b> from professional training and shared standards.",
          "<b>The result:</b> organisations in a field look alike without a market reason."
        ],
        "fig": "<svg viewBox='0 0 660 220' role='img' aria-label='Three sources of isomorphism'>\n        <defs><marker id='i1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='8' y='12' width='210' height='48' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='20' y='33' font-size='11.5' font-weight='700' fill='#1b2430'>Regulation, dependence</text>\n        <text x='20' y='50' font-size='10.5' fill='#5d6875'>a ministry requires an office</text>\n\n        <rect x='8' y='86' width='210' height='48' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='20' y='107' font-size='11.5' font-weight='700' fill='#1b2430'>Uncertainty</text>\n        <text x='20' y='124' font-size='10.5' fill='#5d6875'>copy the prestigious peer</text>\n\n        <rect x='8' y='160' width='210' height='48' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='20' y='181' font-size='11.5' font-weight='700' fill='#1b2430'>Professionalisation</text>\n        <text x='20' y='198' font-size='10.5' fill='#5d6875'>shared training and standards</text>\n\n        <path d='M222 36 L300 86' stroke='#5d6875' stroke-width='1.3' marker-end='url(#i1)'/>\n        <path d='M222 110 L300 110' stroke='#5d6875' stroke-width='1.3' marker-end='url(#i1)'/>\n        <path d='M222 184 L300 134' stroke='#5d6875' stroke-width='1.3' marker-end='url(#i1)'/>\n\n        <text x='228' y='70' font-size='10.5' fill='#0e5a54' font-weight='700'>coercive</text>\n        <text x='228' y='105' font-size='10.5' fill='#0e5a54' font-weight='700'>mimetic</text>\n        <text x='228' y='172' font-size='10.5' fill='#0e5a54' font-weight='700'>normative</text>\n\n        <rect x='306' y='76' width='150' height='68' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='381' y='102' font-size='12' font-weight='700' fill='#0b4540' text-anchor='middle'>Isomorphism</text>\n        <text x='381' y='122' font-size='10.5' fill='#33404f' text-anchor='middle'>organisations become alike</text>\n\n        <path d='M460 110 L520 110' stroke='#5d6875' stroke-width='1.3' marker-end='url(#i1)'/>\n        <rect x='526' y='76' width='126' height='68' rx='9' fill='#1b2430'/>\n        <text x='589' y='104' font-size='12' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Legitimacy</text>\n        <text x='589' y='122' font-size='10.5' fill='#c9d2db' text-anchor='middle'>and survival</text>\n      </svg>",
        "q": {
          "q": "Which isomorphism comes mainly from uncertainty?",
          "opts": [
            "Coercive",
            "Mimetic",
            "Normative",
            "Competitive"
          ],
          "a": 1,
          "why": "When it is unclear what works, organisations copy the most successful or prestigious peer. Coercive comes from dependence; normative from professionalisation."
        }
      },
      {
        "t": "Decoupling and loose coupling",
        "lesson": [
          "Decoupling is the separation of formal structure from actual practice. The formal structure is adopted for legitimacy, and the technical core where the work happens can run as before. A university can publish learning outcomes and still lecture to two hundred students. A factory can install a quality-management system, pass the audit, and run production the way it always did.",
          "The professor calls this a survival strategy, not hypocrisy. An organisation facing two demands that cannot both be met, be legitimate and be efficient, can satisfy both by keeping them in different compartments. The certificate goes to the auditor, the work goes to the customer.",
          "Loose coupling is the softer version. The parts are connected, but not tightly enough for a change in one to propagate deterministically to the others. A new strategy announced at headquarters may reach the sales office as a slogan and the factory as nothing at all. That looks like failed implementation, and it also acts as a buffer. If every fashion reached the technical core, the organisation would shake itself apart every two years."
        ],
        "parts": [
          "<b>Decoupling:</b> formal structure separated from the technical core.",
          "<b>Why:</b> legitimacy and efficiency are different demands with different audiences.",
          "<b>Loose coupling:</b> parts connected, but changes do not propagate automatically.",
          "<b>The upside:</b> the gap buffers the work from every new fashion."
        ],
        "fig": "<svg viewBox='0 0 660 200' role='img' aria-label='Decoupling'>\n        <defs><marker id='d1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='196' y='10' width='260' height='58' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='326' y='34' font-size='12' font-weight='700' fill='#0b4540' text-anchor='middle'>Formal structure</text>\n        <text x='326' y='54' font-size='10.5' fill='#33404f' text-anchor='middle'>policy, certificate, learning outcomes</text>\n\n        <text x='120' y='44' font-size='10.5' fill='#5d6875' text-anchor='end'>auditor, regulator</text>\n        <path d='M126 38 L188 38' stroke='#5d6875' stroke-width='1.3' marker-end='url(#d1)'/>\n\n        <rect x='196' y='118' width='260' height='58' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='326' y='142' font-size='12' font-weight='700' fill='#1b2430' text-anchor='middle'>Technical core</text>\n        <text x='326' y='162' font-size='10.5' fill='#5d6875' text-anchor='middle'>the work as it is actually done</text>\n\n        <text x='120' y='152' font-size='10.5' fill='#5d6875' text-anchor='end'>customer</text>\n        <path d='M126 146 L188 146' stroke='#5d6875' stroke-width='1.3' marker-end='url(#d1)'/>\n\n        <path d='M326 72 L326 112' stroke='#a96e14' stroke-width='1.4' stroke-dasharray='4 4'/>\n        <text x='340' y='97' font-size='10.5' fill='#8a5a10' font-weight='700'>decoupled</text>\n        <text x='340' y='112' font-size='10' fill='#8a5a10'>the certificate and the work live apart</text>\n      </svg>",
        "q": {
          "q": "Decoupling means...",
          "opts": [
            "separating formal structure from actual practice",
            "breaking a firm into divisions",
            "reducing dependence on suppliers",
            "choosing a market niche"
          ],
          "a": 0,
          "why": "The certificate and the work are allowed to live apart. The organisation adopts a legitimate structure while daily work continues unchanged."
        },
        "slide": {
          "src": "assets/slides/institutional-decoupling.jpg",
          "label": "Session 3 · slide 5"
        }
      },
      {
        "t": "Optimal distinctiveness, limits and the comparison",
        "lesson": [
          "If legitimacy were all that mattered, every organisation in a field would be identical, which is plainly not the case. Optimal distinctiveness addresses the tension. Audiences reward a balance: an organisation that is too similar gives the audience no reason to choose it, and one that is too different is not recognised as a legitimate member of the category at all.",
          "The everyday version is the coffee shop. A shop that looks exactly like every other coffee shop has no reason to exist. A shop that does not look like a coffee shop at all, with no counter, no menu, no cups, is not recognised as one, and customers walk past. What works is a recognisable coffee shop with one thing that is clearly its own.",
          "The theory is weaker on who has the power to define legitimacy, and it can underplay material interests. Decoupling is also unstable when audiences audit, because the gap between certificate and work becomes visible. In the three-theory comparison, institutional theory is the macro, field-level, legitimacy-seeking lens. RDT is dyadic and power-based. TCE is micro and efficiency-based."
        ],
        "parts": [
          "<b>Too similar:</b> legitimate, but no reason to be chosen.",
          "<b>Too different:</b> distinctive, but not recognised as a member.",
          "<b>The balance:</b> recognisable, with one clear difference.",
          "<b>Limit:</b> the theory says little about who defines legitimacy."
        ],
        "q": {
          "q": "Optimal distinctiveness says audiences reward...",
          "opts": [
            "maximum similarity to peers",
            "maximum difference from peers",
            "a balance of conformity and differentiation",
            "the lowest price"
          ],
          "a": 2,
          "why": "Too similar gives no reason to choose you; too different is not recognised. Audiences reward a recognisable organisation with one clear difference."
        }
      }
    ],
    "terms": [
      [
        "Legitimacy",
        "The assumption that an organisation's actions are desirable and appropriate within a field."
      ],
      [
        "Isomorphism",
        "The process by which organisations in a field become alike."
      ],
      [
        "Coercive isomorphism",
        "Conformity from regulation or dependence on a powerful actor."
      ],
      [
        "Mimetic isomorphism",
        "Copying prestigious peers under uncertainty."
      ],
      [
        "Normative isomorphism",
        "Conformity from professional training and shared standards."
      ],
      [
        "Decoupling",
        "Separating formal structure from actual practice."
      ],
      [
        "Loose coupling",
        "Parts connected, but not tightly enough for changes to propagate deterministically."
      ],
      [
        "Optimal distinctiveness",
        "Balancing conformity and differentiation so audiences accept you and still choose you."
      ]
    ],
    "hook": "'In which theory do we talk about coupling?' Institutional theory, Meyer and Rowan (1977). Define decoupling and say why formal structure separates from practice. That exact question was read out in class.",
    "overview": {
      "plain": [
        "Organizations do not only compete for efficiency. They compete to be recognised as proper. A school, a hospital or a bank has to look like the kind of organization others will accept, fund and license.",
        "That pressure makes organizations in the same field become alike. They copy peers, obey regulators, and adopt the standards of their profession. When the official structure conflicts with the work, they decouple: the certificate goes to the auditor, the work continues as before."
      ],
      "example": "A university publishes learning outcomes and runs a graduation ceremony. Neither makes a lecture better. Both make the degree recognisable to employers and other universities. That recognition is what keeps the degree valuable.",
      "fig": "<svg viewBox='0 0 720 170' role='img' aria-label='Field pressure produces legitimacy, isomorphism and decoupling'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='20' y='64' width='124' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='82' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#7a4d0b'>Field pressure</text><text x='82' y='108' text-anchor='middle' font-size='8.2' fill='#8a5a10'>regulators, peers</text><path d='M144 104 L159 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='159' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='221' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Legitimacy</text><text x='221' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>be seen as proper</text><path d='M283 104 L298 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='298' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='360' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Isomorphism</text><text x='360' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>become alike</text><path d='M422 104 L437 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='437' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='499' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Decoupling</text><text x='499' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>structure vs work</text><path d='M561 104 L576 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='576' y='64' width='124' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='638' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#f5f1e8'>Survival</text><text x='638' y='108' text-anchor='middle' font-size='8.2' fill='#c9d2db'>keep going</text></svg>"
    }
  },
  {
    "id": "rdt",
    "num": 5,
    "paper": "S4 · Pfeffer and Salancik",
    "title": "Resource dependence theory",
    "subtitle": "Power is the mirror image of dependence, and RBV is the inside-out contrast",
    "short": "Resource dependence",
    "weight": "High",
    "idea": "Organisations are constrained from the outside by whoever controls the resources they need. Power appears when dependence is asymmetric.",
    "steps": [
      {
        "t": "The claim",
        "lesson": [
          "Pfeffer and Salancik start from a simple fact: no organisation is self-sufficient. It needs inputs such as capital, components, labour, information, legitimacy and access to customers, and those inputs come from other actors with interests of their own.",
          "Dependence is the flip side of power. If A depends on B for something A cannot easily replace, B can affect A's behaviour without giving an order. The outcome at stake is survival and autonomy, not profit. That is a deliberate contrast with theories that put efficiency or legitimacy first."
        ],
        "parts": [
          "<b>Premise:</b> no organisation is self-sufficient.",
          "<b>Need:</b> capital, components, labour, information, access to customers.",
          "<b>Dependence:</b> the flip side of power.",
          "<b>Outcome:</b> survival and autonomy, not profit."
        ],
        "q": {
          "q": "The outcome variable at the centre of RDT is...",
          "opts": [
            "profit",
            "survival and autonomy",
            "legitimacy",
            "efficiency"
          ],
          "a": 1,
          "why": "RDT is about survival and autonomy under external control. Legitimacy belongs to institutional theory; efficiency to TCE."
        }
      },
      {
        "t": "Interdependence becomes power only when it is asymmetric",
        "lesson": [
          "If both parties need each other equally, neither has leverage. Power appears when the needs are unequal. The professor wrote it as a difference: asymmetric dependence equals A's dependence on B minus B's dependence on A. That is why both directions have to be measured.",
          "His student and professor example made the arithmetic concrete. Students depend on the professor for a grade. The professor depends on students for the class to exist and on the university for his job. Both directions are non-zero, so the relationship is mutual, but the student side depends more, so the professor holds the power.",
          "The star footballer and the league is the antidote to reading the theory as 'the big firm exploits the small one'. The player needs the league's competitions and reputation. The league needs star players for popularity and revenue. When both directions are large, the difference can be small even though absolute dependence is enormous."
        ],
        "parts": [
          "<b>Mutual dependence:</b> both directions are non-zero.",
          "<b>Power:</b> the difference between the two directions, not the level of either.",
          "<b>High absolute, low power:</b> a star player and the league both depend heavily.",
          "<b>The measure:</b> A's dependence on B minus B's dependence on A."
        ],
        "fig": "<svg viewBox='0 0 660 190' role='img' aria-label='Asymmetric dependence'>\n        <defs><marker id='r1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='30' y='60' width='150' height='64' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='105' y='88' font-size='12' font-weight='700' fill='#0b4540' text-anchor='middle'>A</text>\n        <text x='105' y='107' font-size='10.5' fill='#33404f' text-anchor='middle'>the dependent firm</text>\n\n        <rect x='480' y='60' width='150' height='64' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='555' y='88' font-size='12' font-weight='700' fill='#1b2430' text-anchor='middle'>B</text>\n        <text x='555' y='107' font-size='10.5' fill='#5d6875' text-anchor='middle'>the resource holder</text>\n\n        <path d='M184 78 L474 78' stroke='#5d6875' stroke-width='1.4' marker-end='url(#r1)'/>\n        <text x='329' y='70' font-size='10.5' fill='#5d6875' text-anchor='middle'>A's dependence on B</text>\n\n        <path d='M476 110 L186 110' stroke='#a96e14' stroke-width='1.4' marker-end='url(#r1)'/>\n        <text x='329' y='128' font-size='10.5' fill='#8a5a10' text-anchor='middle'>B's dependence on A</text>\n\n        <text x='330' y='166' font-size='12' font-weight='700' fill='#1b2430' text-anchor='middle'>Power of B over A = (A's dependence on B) − (B's dependence on A)</text>\n      </svg>",
        "q": {
          "q": "Power in resource dependence theory is...",
          "opts": [
            "the total dependence of A on B",
            "the asymmetry between the two dependencies",
            "ownership of the resource",
            "legitimacy in the field"
          ],
          "a": 1,
          "why": "Both directions are measured. Power is the gap between them, which is why a star player and a league can both depend heavily yet neither dominate."
        },
        "slide": {
          "src": "assets/slides/rdt-power.jpg",
          "label": "Session 4 · slide 8"
        }
      },
      {
        "t": "The three determinants of dependence",
        "lesson": [
          "Resource importance has two dimensions that students collapse into one. Magnitude is the share of total inputs or outputs that runs through the exchange. Criticality is whether you can keep functioning without it at all. A resource can be a tiny line in the budget and still be the one that stops the line, such as the legal expertise that becomes essential the week a lawsuit arrives.",
          "Discretion over allocation and use is the second determinant, and it separates ownership from control. A government agency does not own a hospital, but it decides which treatments are reimbursed. The hospital depends on the discretion, not on the asset.",
          "Concentration of resource control is the third. The refinement that matters is substitutability, not the raw number of suppliers. Ten suppliers who all sell the same commodity give you little dependence. Two suppliers who between them hold the only qualified capacity give you a great deal."
        ],
        "parts": [
          "<b>Importance:</b> magnitude (share of inputs or outputs) plus criticality (can you function without it).",
          "<b>Discretion:</b> control over allocation and use, with or without ownership.",
          "<b>Concentration:</b> how few actors control supply, where substitutability matters more than the count.",
          "<b>The test:</b> how easily could you replace this, and at what cost?"
        ],
        "q": {
          "q": "In resource dependence theory, concentration is best measured by...",
          "opts": [
            "the number of suppliers",
            "substitutability of the resource",
            "the price of the resource",
            "the size of the buyer"
          ],
          "a": 1,
          "why": "What matters is whether you can switch. Ten interchangeable suppliers give little dependence; two with the only qualified capacity give a lot."
        },
        "slide": {
          "src": "assets/slides/rdt-dependence.jpg",
          "label": "Session 4 · slide 4"
        }
      },
      {
        "t": "What firms do about it",
        "lesson": [
          "The responses are attempts to change the difference in the asymmetric-dependence equation rather than to improve operations. Buffering holds slack or inventory to absorb fluctuations. Bridging builds links to the resource holder through alliances, contracts or joint ventures. Co-optation brings the dependency inside the boundary, for example through a board seat. Merger or vertical integration absorbs the source. Political action tries to shape the rules.",
          "The delivery platform case makes the diagnosis concrete. A restaurant that wants customers depends on Meituan, Ele.me or JD. The platform is concentrated, sets commissions and ranking unilaterally, and for a delivery-only kitchen it is nearly all orders. The professor quoted a commission of roughly 25 per cent.",
          "What can the restaurant do? Multi-home across platforms to reduce concentration. Build a direct channel to customers to reduce criticality. Differentiate so the platform needs the restaurant too. Coordinate with other restaurants, which is countervailing power. What it cannot do is decide its commission by being efficient."
        ],
        "parts": [
          "<b>Buffer:</b> hold slack or inventory to absorb shocks.",
          "<b>Bridge:</b> alliances, contracts, joint ventures with the resource holder.",
          "<b>Co-opt:</b> bring the resource holder inside, for example onto the board.",
          "<b>Absorb:</b> merge with or integrate the source.",
          "<b>Political action:</b> shape the rules that create the dependence."
        ],
        "q": {
          "q": "Which response brings the resource holder inside the boundary, for example through a board seat?",
          "opts": [
            "Buffering",
            "Bridging",
            "Co-optation",
            "Political action"
          ],
          "a": 2,
          "why": "Co-optation absorbs the dependency into the organisation's own decision structure. Bridging is a link across the boundary; buffering is slack."
        }
      },
      {
        "t": "Boundaries, and the contrast with RBV",
        "lesson": [
          "Dependence only becomes a problem under uncertainty, or in the absence of trust. If the environment does not change, a dependence is simply a supply relationship. If the parties trust each other, the same holds: doing business with your father is not a dependence problem, doing business with a stranger is. The theory assumes the organisation wants to survive, because one that does not care cannot be controlled by withholding resources.",
          "The contrast with the resource-based view is a likely comparison question. RBV looks inward: sustained advantage comes from resources that are valuable, rare, inimitable and organised, the VRIO test. RDT looks outward: the firm is a bundle of dependencies, and its survival depends on parties it does not control.",
          "The one-sentence answer: RBV is a theory of inside-out advantage, RDT is a theory of outside-in constraint. A firm can be strong and exposed at the same time, which is why the two theories are complementary rather than rivals."
        ],
        "parts": [
          "<b>Boundary condition one:</b> uncertainty, or the absence of trust.",
          "<b>Boundary condition two:</b> the organisation wants to survive.",
          "<b>RBV:</b> inside-out advantage, judged by VRIO.",
          "<b>RDT:</b> outside-in constraint, measured by asymmetric dependence."
        ],
        "q": {
          "q": "The resource-based view (RBV) asks...",
          "opts": [
            "why some firms outperform others from the inside",
            "who controls the firm's critical inputs",
            "where the boundary of the firm falls",
            "why organisations look alike"
          ],
          "a": 0,
          "why": "RBV explains advantage from internal VRIO resources. RDT explains constraint from external dependence."
        }
      }
    ],
    "terms": [
      [
        "Dependence",
        "The extent to which an organisation needs a resource controlled by another actor."
      ],
      [
        "Asymmetric dependence",
        "A's dependence on B minus B's dependence on A. The gap, not the level, produces power."
      ],
      [
        "Resource importance",
        "Magnitude (share of inputs or outputs) and criticality (whether you can function without it)."
      ],
      [
        "Discretion",
        "Control over allocation and use, which can exist without ownership."
      ],
      [
        "Concentration",
        "How few actors control supply. Substitutability matters more than the number of suppliers."
      ],
      [
        "Countervailing power",
        "Concentration invites coordination among those who depend on it."
      ],
      [
        "Buffering and bridging",
        "Holding slack to absorb shocks, or building links to the resource holder."
      ],
      [
        "Co-optation",
        "Bringing a dependent party or its representative inside the boundary, for example onto the board."
      ]
    ],
    "hook": "RDT versus RBV: put 'outside-in constraint versus inside-out advantage' in your first sentence, then give the three determinants of dependence.",
    "overview": {
      "plain": [
        "No organization controls everything it needs. It needs money, people, suppliers, customers, information and legitimacy. When another party controls something important and you have few alternatives, that party has power over you.",
        "Dependence is not just size. It is how important the resource is, how much discretion the other party has over it, and how concentrated the relationship is. Managers respond by buffering, bridging, co-opting, integrating or playing politics."
      ],
      "example": "A startup with one customer that buys 80 per cent of its output is profitable and fragile. The customer can demand lower prices or slower payment. The startup can diversify, sign a contract, or invite the customer onto its board.",
      "fig": "<svg viewBox='0 0 720 170' role='img' aria-label='Resource dependence turns dependence into power and responses'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='20' y='64' width='124' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='82' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#7a4d0b'>Resource need</text><text x='82' y='108' text-anchor='middle' font-size='8.2' fill='#8a5a10'>what we lack</text><path d='M144 104 L159 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='159' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='221' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Dependence</text><text x='221' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>importance,</text><text x='221' y='120' text-anchor='middle' font-size='8.2' fill='#33404f'>options</text><path d='M283 104 L298 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='298' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='360' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Power</text><text x='360' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>who holds the</text><text x='360' y='120' text-anchor='middle' font-size='8.2' fill='#33404f'>cards</text><path d='M422 104 L437 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='437' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='499' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Responses</text><text x='499' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>buffer, bridge,</text><text x='499' y='120' text-anchor='middle' font-size='8.2' fill='#33404f'>politics</text><path d='M561 104 L576 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='576' y='64' width='124' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='638' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#f5f1e8'>Autonomy</text><text x='638' y='108' text-anchor='middle' font-size='8.2' fill='#c9d2db'>survive on our</text><text x='638' y='120' text-anchor='middle' font-size='8.2' fill='#c9d2db'>terms</text></svg>"
    }
  },
  {
    "id": "tce",
    "num": 6,
    "paper": "S5 · Williamson (1981)",
    "title": "Transaction cost economics",
    "subtitle": "Asset specificity, the fundamental transformation, and where the firm's boundary falls",
    "short": "Transaction costs",
    "weight": "High",
    "idea": "The boundary of the firm is set by production cost plus the cost of governing the transaction. Asset specificity is the pivot: as it rises, market governance becomes expensive and integration wins.",
    "steps": [
      {
        "t": "Make or buy, and why the invoice is only half the cost",
        "lesson": [
          "The naive answer is buy if it is cheaper. The class spends two hours showing why that is incomplete. The price on the invoice is only half the cost. The other half is the cost of arranging, monitoring, enforcing and adapting the relationship with whoever supplies you.",
          "The opening argument pits Hayek against Barnard. The market view says specialisation produces cheap goods, so buy from the specialist. The hierarchy view says authority can allocate resources without the cost of reaching agreement. His Wuhan example: with masks, doctors and nurses scarce, a central authority simply directed resources. Nobody negotiated a price or wrote a contract.",
          "Which arrangement is right depends on the objective and on the transaction. If the objective is to minimise price, the market usually wins. If the objective is to coordinate under scarcity and time pressure, hierarchy usually wins."
        ],
        "parts": [
          "<b>Market:</b> specialisation, competition, cheap production.",
          "<b>Hierarchy:</b> authority, coordination without negotiation.",
          "<b>Total cost:</b> production cost plus governance cost.",
          "<b>The choice:</b> depends on the transaction, not on price alone."
        ],
        "q": {
          "q": "The true cost of a make-or-buy decision is...",
          "opts": [
            "the invoice price",
            "production cost plus the cost of governing the transaction",
            "only labour cost",
            "the price of the asset"
          ],
          "a": 1,
          "why": "The invoice is half the cost. The other half is writing, monitoring, enforcing and adapting the contract."
        }
      },
      {
        "t": "Two behavioural assumptions, one incomplete contract",
        "lesson": [
          "Bounded rationality, Simon's idea, means no contract can specify every future contingency, because the parties cannot foresee them and could not write them down if they could. Opportunism means self-interest seeking with guile, so the gaps in an incomplete contract may be exploited by whichever party is better placed when the contingency arrives.",
          "Put the two together and you get transaction costs: writing the contract, monitoring performance, enforcing it, and adapting it when the world changes. These are not a market failure to be eliminated. They are the reason governance matters.",
          "Hiring a caterer for a one-off party is easy, because you can specify the menu and check the invoice. Hiring a caterer to run the staff canteen for five years is not, because neither of you can specify what happens when food prices double, the chef leaves, or the building is renovated. The second contract is where transaction costs live."
        ],
        "parts": [
          "<b>Bounded rationality:</b> no contract can cover every future contingency.",
          "<b>Opportunism:</b> self-interest seeking with guile.",
          "<b>Incomplete contract:</b> the gaps are where transaction costs arise.",
          "<b>The costs:</b> writing, monitoring, enforcing, adapting."
        ],
        "q": {
          "q": "Opportunism in TCE means...",
          "opts": [
            "self-interest seeking with guile",
            "bounded rationality",
            "risk aversion",
            "trust between partners"
          ],
          "a": 0,
          "why": "Opportunism is self-interest seeking with guile. Together with bounded rationality, it explains why incomplete contracts create costs."
        }
      },
      {
        "t": "Three attributes, one pivot",
        "lesson": [
          "Williamson analyses a transaction along three dimensions. Uncertainty asks how hard it is to anticipate future conditions. Frequency asks how often the transaction recurs. Asset specificity asks how specialised the investments are to this particular relationship.",
          "Specificity is the pivot, and the class spent most of its time on it. He tested frequency with a small case: paying 9.9 RMB a day with a monthly coffee card creates a little specificity, because the card ties you to one shop and the daily repetition makes the relationship worth governing. Calling someone on the blockchain creates hardly any, because the counterparty is not specific and the transaction is rare.",
          "Specificity and frequency interact. A small specific investment repeated daily deserves a contract. A large one that happens once may not."
        ],
        "parts": [
          "<b>Uncertainty:</b> how hard future conditions are to anticipate.",
          "<b>Frequency:</b> how often the transaction recurs.",
          "<b>Asset specificity:</b> how specialised the investment is to this relationship.",
          "<b>The pivot:</b> specificity, because it drives the fundamental transformation."
        ],
        "q": {
          "q": "Which attribute is the pivot of transaction cost economics?",
          "opts": [
            "Uncertainty",
            "Frequency",
            "Asset specificity",
            "Price"
          ],
          "a": 2,
          "why": "Specificity moves the model. Uncertainty and frequency shift the curves, but specificity drives the fundamental transformation."
        },
        "slide": {
          "src": "assets/slides/tce-attributes.jpg",
          "label": "Session 5 · slide 3"
        }
      },
      {
        "t": "The fundamental transformation",
        "lesson": [
          "Low specificity means the asset has many valuable alternative uses. A standard machine that can produce a component for any customer is the example. The supplier can switch buyers, the buyer can switch suppliers, and neither is trapped.",
          "High specificity means few valuable alternative uses. A machine tooled to produce the body panel for one car model is the example. Once installed, it can make that panel and little else, so the supplier depends on that buyer and the buyer depends on that supplier.",
          "The mechanism is a chain. As specificity rises, the investment becomes less useful to anyone else, so alternatives fall. Fewer alternatives mean higher switching costs. Higher switching costs mean mutual dependence. Mutual dependence means the relationship, not the product, becomes the thing being governed. Williamson calls this the fundamental transformation. At low specificity the transaction is competitive before the investment is made. After the investment, the same two parties face each other without substitutes, and the transaction has become bilateral. Nothing about the product changed. The investment changed the market structure of the relationship.",
          "The Samsung and Apple case gives a real instance. A display panel made as a general product can go into any device, which is low specificity. A panel engineered specifically for the iPhone is transaction-specific, and the professor put the investment at roughly ten million dollars. Once the money is sunk, the price has to be renegotiated, and the party that did not sink it has the stronger position."
        ],
        "parts": [
          "<b>Low specificity:</b> many alternative uses, many partners, a competitive transaction.",
          "<b>High specificity:</b> few alternative uses, mutual dependence, a bilateral transaction.",
          "<b>The chain:</b> specificity down, alternatives down, switching costs up, bilateral dependence.",
          "<b>The oddity:</b> the product did not change; the investment changed the market."
        ],
        "fig": "<svg viewBox='0 0 660 210' role='img' aria-label='The fundamental transformation'>\n        <defs><marker id='t1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <text x='150' y='24' font-size='11.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Before the investment</text>\n        <text x='510' y='24' font-size='11.5' font-weight='700' fill='#8a5a10' text-anchor='middle'>After the investment is sunk</text>\n\n        <rect x='16' y='40' width='96' height='34' rx='7' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='64' y='62' font-size='10.5' fill='#33404f' text-anchor='middle'>Supplier 1</text>\n        <rect x='16' y='82' width='96' height='34' rx='7' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='64' y='104' font-size='10.5' fill='#33404f' text-anchor='middle'>Supplier 2</text>\n        <rect x='16' y='124' width='96' height='34' rx='7' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='64' y='146' font-size='10.5' fill='#33404f' text-anchor='middle'>Supplier 3</text>\n\n        <rect x='180' y='70' width='90' height='58' rx='7' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='225' y='96' font-size='11' font-weight='700' fill='#0b4540' text-anchor='middle'>Buyer</text>\n        <text x='225' y='114' font-size='10' fill='#33404f' text-anchor='middle'>can switch</text>\n        <path d='M116 97 L174 97' stroke='#5d6875' stroke-width='1.2' marker-end='url(#t1)'/>\n        <text x='145' y='188' font-size='10.5' fill='#5d6875' text-anchor='middle'>competitive</text>\n\n        <path d='M284 100 L370 100' stroke='#1b2430' stroke-width='1.6' marker-end='url(#t1)'/>\n        <text x='327' y='88' font-size='10.5' fill='#1b2430' text-anchor='middle'>specific investment</text>\n        <text x='327' y='118' font-size='10.5' fill='#1b2430' text-anchor='middle'>is sunk</text>\n\n        <rect x='384' y='70' width='130' height='58' rx='7' fill='#f7ebd3' stroke='#d9b26a'/>\n        <text x='449' y='94' font-size='10.5' font-weight='700' fill='#7a4d0b' text-anchor='middle'>One supplier with</text>\n        <text x='449' y='110' font-size='10.5' fill='#7a4d0b' text-anchor='middle'>a sunk specific asset</text>\n\n        <rect x='556' y='70' width='90' height='58' rx='7' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='601' y='96' font-size='11' font-weight='700' fill='#0b4540' text-anchor='middle'>Buyer</text>\n        <text x='601' y='114' font-size='10' fill='#33404f' text-anchor='middle'>locked in</text>\n        <path d='M514 85 L550 85' stroke='#5d6875' stroke-width='1.2' marker-end='url(#t1)'/>\n        <path d='M552 113 L518 113' stroke='#5d6875' stroke-width='1.2' marker-end='url(#t1)'/>\n        <text x='520' y='188' font-size='10.5' fill='#8a5a10' text-anchor='middle'>bilateral</text>\n      </svg>",
        "q": {
          "q": "What changes after a specific investment is sunk?",
          "opts": [
            "The product becomes cheaper",
            "The market structure of the relationship becomes bilateral",
            "The contract becomes complete",
            "The buyer gains more suppliers"
          ],
          "a": 1,
          "why": "Alternatives fall and switching costs rise, so the same two parties face each other without substitutes. The product did not change; the relationship did."
        }
      },
      {
        "t": "The two gaps and the switching point",
        "lesson": [
          "ΔC is internal production cost minus market production cost. In Williamson's model it is always positive: the market is always the cheaper producer. A market supplier aggregates demand from several buyers, which gives it larger output, which spreads fixed costs, which lowers unit cost. As specificity rises, the supplier can no longer aggregate demand from many customers, so ΔC shrinks toward zero. It never crosses it.",
          "ΔG is internal governance cost minus market governance cost, and unlike ΔC it can turn negative. At low specificity the market governs a standard transaction cheaply. At high specificity, market contracting becomes expensive: long contracts, monitoring, renegotiation, and hold-up risk. Internal organisation then wins through three advantages: common ownership and authority, better information, and internal dispute resolution.",
          "Integrate when the governance saving exceeds the production premium, that is, when ΔC plus ΔG is below zero. A worked example: the market sells a component for 100 while internal production costs 112, so ΔC is plus 12. At low specificity, market governance costs 5 and internal governance 12, so ΔG is plus 7 and the total is plus 19: buy. At high specificity, internal production still costs 112, but market governance rises to 30 through complexity, monitoring and hold-up risk, while internal governance stays at 12, so ΔG is minus 18 and the total is minus 6: make."
        ],
        "parts": [
          "<b>ΔC:</b> internal minus market production cost. Always positive, shrinking toward zero.",
          "<b>ΔG:</b> internal minus market governance cost. Can turn negative.",
          "<b>Rule:</b> integrate when ΔC plus ΔG is below zero.",
          "<b>Interpretation:</b> integration must win on governance, because it never wins on production."
        ],
        "fig": "<svg viewBox='0 0 660 236' role='img' aria-label='The two cost gaps and the switching point'>\n        <line x1='70' y1='16' x2='70' y2='204' stroke='#b9ae99'/>\n        <line x1='70' y1='204' x2='632' y2='204' stroke='#b9ae99'/>\n        <line x1='70' y1='118' x2='632' y2='118' stroke='#8d99a6' stroke-dasharray='4 4'/>\n        <text x='632' y='112' font-size='10' fill='#5d6875' text-anchor='end'>zero</text>\n        <text x='16' y='24' font-size='10.5' fill='#5d6875'>cost</text>\n        <text x='16' y='38' font-size='10.5' fill='#5d6875'>difference</text>\n        <text x='600' y='222' font-size='10.5' fill='#5d6875'>asset specificity</text>\n\n        <path d='M70 58 C 240 88, 430 104, 620 111' stroke='#0e5a54' stroke-width='2' fill='none'/>\n        <text x='300' y='76' font-size='11' font-weight='700' fill='#0e5a54'>ΔC</text>\n\n        <path d='M70 146 C 250 142, 360 118, 620 182' stroke='#a96e14' stroke-width='2' fill='none'/>\n        <text x='430' y='150' font-size='11' font-weight='700' fill='#8a5a10'>ΔG</text>\n\n        <path d='M70 40 C 230 78, 330 118, 620 200' stroke='#1b2430' stroke-width='1.6' stroke-dasharray='5 4' fill='none'/>\n        <text x='200' y='122' font-size='11' font-weight='700' fill='#1b2430'>ΔC + ΔG</text>\n\n        <line x1='336' y1='118' x2='336' y2='204' stroke='#96392f' stroke-dasharray='3 3'/>\n        <circle cx='336' cy='118' r='4' fill='#96392f'/>\n        <text x='344' y='140' font-size='10.5' font-weight='700' fill='#96392f'>switching point</text>\n        <text x='344' y='154' font-size='10' fill='#96392f'>integrate to the right</text>\n      </svg>",
        "q": {
          "q": "A firm should integrate when...",
          "opts": [
            "ΔC is negative",
            "the governance saving exceeds the production premium",
            "uncertainty is zero",
            "frequency is low"
          ],
          "a": 1,
          "why": "Integrate when ΔC plus ΔG is below zero. The market keeps a production advantage, so integration must win on governance."
        },
        "slide": {
          "src": "assets/slides/tce-curves.jpg",
          "label": "Session 5 · slide 5"
        }
      },
      {
        "t": "Hybrids, and the three-theory comparison",
        "lesson": [
          "Between market and hierarchy sit hybrids: alliances, joint ventures and long-term contracts. They buy some of the control of ownership without paying for the whole asset. The GM and Fisher Body case maps onto the model step by step. Body production required assets designed specifically for GM's models, so specificity was high and the parties were bilaterally dependent. Bringing Fisher Body under common ownership replaced negotiation with direction.",
          "Contract law is the third leg of the stool, alongside economics and organisation theory. Classic contract law governs discrete transactions. Neoclassical contract law governs longer relationships where terms cannot be complete, so the contract is a framework for renegotiation. Forbearance is the internal version: disputes are settled by authority rather than courts.",
          "The three-theory comparison is examinable. TCE is economics-based, explains efficiency, uses the transaction as its unit and is micro-level. RDT is sociology-based, explains survival and autonomy, uses the inter-organisational dyad and is dyadic. Institutional theory is sociology-based, explains legitimacy, uses the organisational field and is macro. In TCE the firm is the outcome of a series of make-or-buy decisions; in RDT it is a bundle of dependence relationships; in institutional theory it is one element embedded in an institutional environment."
        ],
        "parts": [
          "<b>Hybrids:</b> alliances, joint ventures, long-term contracts.",
          "<b>Contract law:</b> classic for discrete deals, neoclassical for long relationships.",
          "<b>TCE:</b> efficiency, transaction, micro.",
          "<b>RDT:</b> power, dyad, dyadic.",
          "<b>Institutional:</b> legitimacy, field, macro."
        ],
        "q": {
          "q": "A joint venture is best described in TCE as...",
          "opts": [
            "a pure market transaction",
            "a hybrid between market and hierarchy",
            "full vertical integration",
            "a form of collusion"
          ],
          "a": 1,
          "why": "A joint venture buys some control without owning the whole asset, which is what a hybrid does."
        }
      }
    ],
    "terms": [
      [
        "Transaction cost",
        "The cost of writing, monitoring, enforcing and adapting a contract."
      ],
      [
        "Asset specificity",
        "The value of an investment that is lost outside a particular relationship."
      ],
      [
        "Fundamental transformation",
        "A competitive relationship becoming bilateral once a specific investment is sunk."
      ],
      [
        "ΔC",
        "Internal production cost minus market production cost. Always positive, declining toward zero."
      ],
      [
        "ΔG",
        "Internal governance cost minus market governance cost. Can turn negative."
      ],
      [
        "Hybrid governance",
        "Alliances, joint ventures or long-term contracts between market and hierarchy."
      ],
      [
        "Opportunism",
        "Self-interest seeking with guile."
      ],
      [
        "Hold-up",
        "Exploiting the other party's sunk investment after the relationship is locked in."
      ]
    ],
    "hook": "Attributes of a transaction: uncertainty, frequency, asset specificity. Specificity is the pivot because it drives the fundamental transformation and moves ΔG. Say that, then unpack it.",
    "overview": {
      "plain": [
        "Some transactions are easy to run through a market. You buy a standard component from a supplier, and if the price rises you switch. Others are not. If the supplier has to build a machine that only works for you, you are both locked in after the investment.",
        "That is asset specificity, and it is the pivot. Add uncertainty and frequency, and the risk of hold-up rises. The firm then chooses governance: market, hybrid or hierarchy, whichever has the lower total cost."
      ],
      "example": "A carmaker can buy standard tyres on the market. A custom stamping die for one model is different. Once the supplier builds it, the carmaker cannot walk away cheaply, and the supplier cannot sell it to anyone else. The relationship needs a contract, a joint venture, or ownership.",
      "fig": "<svg viewBox='0 0 720 170' role='img' aria-label='Transaction attributes create hold-up risk and a governance choice'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='20' y='64' width='150' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='95' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#7a4d0b'>Transaction</text><text x='95' y='108' text-anchor='middle' font-size='8.8' fill='#8a5a10'>what is exchanged</text><path d='M170 104 L196.66666666666666 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='196.66666666666666' y='64' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='271.66666666666663' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Attributes</text><text x='271.66666666666663' y='108' text-anchor='middle' font-size='8.8' fill='#33404f'>uncertainty,</text><text x='271.66666666666663' y='120' text-anchor='middle' font-size='8.8' fill='#33404f'>frequency, specificity</text><path d='M346.66666666666663 104 L373.3333333333333 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='373.3333333333333' y='64' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='448.3333333333333' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Hold-up risk</text><text x='448.3333333333333' y='108' text-anchor='middle' font-size='8.8' fill='#33404f'>locked in after</text><text x='448.3333333333333' y='120' text-anchor='middle' font-size='8.8' fill='#33404f'>investment</text><path d='M523.3333333333333 104 L549.9999999999999 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='550' y='64' width='150' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='625' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#f5f1e8'>Governance</text><text x='625' y='108' text-anchor='middle' font-size='8.8' fill='#c9d2db'>market, hybrid,</text><text x='625' y='120' text-anchor='middle' font-size='8.8' fill='#c9d2db'>hierarchy</text></svg>"
    }
  }
]
);
