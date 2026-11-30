/* Teaching content, part B: modules 7 to 12. */
window.MODULES = window.MODULES || [];
window.MODULES.push(
{
  id: "behavioral",
  num: 7,
  title: "Behavioral theory of the firm",
  subtitle: "Coalitions, quasi-resolution, uncertainty, and problemistic search",
  short: "Behavioral theory",
  weight: "High",
  idea: "The firm is a coalition of subunits with conflicting goals, so it cannot maximise one objective. It satisfies, sequences attention, avoids uncertainty, and searches near its current solution.",
  steps: [
    {
      t: "The firm is a coalition",
      lesson: [
        "Cyert and March challenge the economic picture of the firm as a unitary actor maximising profit. An organisation is a coalition of participants: departments, managers, employees, shareholders, suppliers, customers, sometimes regulators or the media. Each has its own goals, and the goals are only partly compatible.",
        "There is therefore no single maximand. Goals are the outcome of a political process, and they change when participants enter or leave. His example: a manager whose goal was market share is replaced by one whose goal is profit, and the objective function changes without anything changing in the environment.",
        "The football case makes it concrete. A star player wants to play every match. The coach wants to choose on form and tactics. The club can sell the player, let the coach go, or accommodate both. The third option is what happened. None of the three maximises anything. Conflict inside a coalition is not resolved, it is contained."
      ],
      parts: [
        "<b>Coalition:</b> departments, managers, employees, owners, suppliers, customers.",
        "<b>Partly conflicting goals:</b> the goals coexist, they do not merge.",
        "<b>No single maximand:</b> profit cannot stand in for everything.",
        "<b>Goals are political:</b> they shift when participants change."
      ],
      q: {
        q: "Why can the firm not maximise a single objective, according to Cyert and March?",
        opts: ["Because goals are set by the market", "Because the firm is a coalition with partly conflicting goals", "Because managers are irrational", "Because contracts are incomplete"],
        a: 1,
        why: "The coalition has no shared maximand. Goals are the outcome of a political process among participants with different priorities."
      }
    },
    {
      t: "Quasi-resolution of conflict",
      lesson: [
        "The first relational concept has three mechanisms working together. Local rationality: each department reasons rationally about its own goal, so production optimises cost, sales optimises revenue, finance optimises cash. Their goals are not wrong, they are local.",
        "Acceptable-level decision rules: because the goals cannot all be maximised, the organisation looks for an outcome that clears each subunit's minimum rather than an optimum for any one of them.",
        "Sequential attention: the organisation attends to one goal at a time, in order, and the order shifts as problems arise. This is why a firm can spend a year cutting costs and then, after a quality crisis, spend the next year on quality. It did not change its mind about the trade-off. Attention moved."
      ],
      parts: [
        "<b>Local rationality:</b> each unit is rational about its own goal.",
        "<b>Acceptable levels:</b> clear every subunit's minimum, do not maximise one.",
        "<b>Sequential attention:</b> one goal at a time, with the order set by problems.",
        "<b>The name:</b> conflict is quasi-resolved, which means contained rather than solved."
      ],
      fig: `<svg viewBox='0 0 660 180' role='img' aria-label='Quasi-resolution of conflict'>
        <defs><marker id='b1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>
        <rect x='10' y='20' width='186' height='46' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='24' y='40' font-size='11' font-weight='700' fill='#1b2430'>Local rationality</text>
        <text x='24' y='56' font-size='10' fill='#5d6875'>each unit optimises its own goal</text>

        <rect x='10' y='76' width='186' height='46' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='24' y='96' font-size='11' font-weight='700' fill='#1b2430'>Acceptable levels</text>
        <text x='24' y='112' font-size='10' fill='#5d6875'>clear every minimum, not one max</text>

        <rect x='10' y='132' width='186' height='40' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='24' y='156' font-size='11' font-weight='700' fill='#1b2430'>Sequential attention</text>

        <path d='M200 43 L262 80' stroke='#5d6875' stroke-width='1.2' marker-end='url(#b1)'/>
        <path d='M200 99 L262 96' stroke='#5d6875' stroke-width='1.2' marker-end='url(#b1)'/>
        <path d='M200 152 L262 112' stroke='#5d6875' stroke-width='1.2' marker-end='url(#b1)'/>

        <rect x='268' y='58' width='170' height='82' rx='9' fill='#e2efec' stroke='#0e5a54'/>
        <text x='353' y='86' font-size='12' font-weight='700' fill='#0b4540' text-anchor='middle'>Conflict contained</text>
        <text x='353' y='106' font-size='10.5' fill='#33404f' text-anchor='middle'>the coalition keeps going</text>
        <text x='353' y='124' font-size='10.5' fill='#33404f' text-anchor='middle'>without agreeing on one goal</text>

        <path d='M442 99 L508 99' stroke='#5d6875' stroke-width='1.2' marker-end='url(#b1)'/>
        <rect x='514' y='58' width='138' height='82' rx='9' fill='#1b2430'/>
        <text x='583' y='86' font-size='11.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Satisfying</text>
        <text x='583' y='106' font-size='10.5' fill='#c9d2db' text-anchor='middle'>outcomes above</text>
        <text x='583' y='122' font-size='10.5' fill='#c9d2db' text-anchor='middle'>every minimum</text>
      </svg>`,
      q: {
        q: "Which of these is one of the three mechanisms of quasi-resolution?",
        opts: ["Sequential attention", "Asset specificity", "Mimetic isomorphism", "Discounting future cash"],
        a: 0,
        why: "The three are local rationality, acceptable-level rules and sequential attention. The others belong to TCE and institutional theory."
      }
    },
    {
      t: "Uncertainty avoidance, and the difference from risk",
      lesson: [
        "Risk describes a situation where you know the probability distribution of outcomes even if you do not know the outcome. His attendance gamble: eleven sessions, roll taken twice at random, so skipping one gives a 2 in 11 chance of being caught, about 18 per cent. You know the distribution, so the decision is about how much risk to accept.",
        "Uncertainty is different: the distribution itself is unknown. A new virus whose transmission route is not understood, or a digital transformation whose success depends on which executives remain. You cannot assign probabilities because you do not know the state space.",
        "Organisations will usually take risk, because without risk there is no business. They are less willing to operate under high uncertainty, because the probability of eventual failure cannot be bounded. So they convert uncertainty into risk or avoid it. Cyert and March give mechanisms. Shorten the feedback cycle: monthly reporting, quarterly targets, staged investment, two-week releases. Negotiate the environment: long-term contracts, alliances, lobbying. Buffer: inventory, reserve capacity, slack. The cost is short-termism. If a professor is evaluated every year on papers published, the rational response is one or two papers a year, which selects against the five-year project. His line: one hundred bad papers do not sum up to one good paper."
      ],
      parts: [
        "<b>Risk:</b> the distribution is known, so probabilities can be assigned.",
        "<b>Uncertainty:</b> the distribution itself is unknown.",
        "<b>Conversion:</b> shorten feedback, negotiate the environment, buffer.",
        "<b>The cost:</b> short-termism, which selects against long projects."
      ],
      q: {
        q: "Risk differs from uncertainty because risk...",
        opts: ["has a known probability distribution", "cannot be measured", "only exists in markets", "always leads to escalation"],
        a: 0,
        why: "With risk you know the distribution. With uncertainty the distribution itself is unknown, so you cannot assign probabilities."
      }
    },
    {
      t: "Problemistic search and learning",
      lesson: [
        "Problemistic search has three properties. It is motivated: triggered by a problem, normally performance below the aspiration level. A comfortable firm does not search. It is simple-minded: it begins near the current solution rather than scanning the whole space. It is biased: what managers look for depends on their training and experience.",
        "His running example was a rejected paper. The first response is not to rethink the research programme but to submit the same paper, or a slightly modified one, to another journal. Only after repeated failure does search move further away. The sequence predicts escalation: local search keeps the organisation in a failing neighbourhood until accumulated failure forces distant search.",
        "Learning is three rules. Goals adapt after performance. Attention rules adapt, so the organisation attends to goals it can see itself reaching. Search rules adapt, so a search that worked is repeated and one that failed is eventually abandoned. The aspiration level is a blend of the industry average and the organisation's own past performance, weighted toward recent experience."
      ],
      parts: [
        "<b>Motivated:</b> triggered by performance below aspiration.",
        "<b>Simple-minded:</b> starts near the current solution.",
        "<b>Biased:</b> shaped by the training and experience of the searcher.",
        "<b>Learning:</b> goals, attention and search rules all adapt after results."
      ],
      fig: `<svg viewBox='0 0 660 200' role='img' aria-label='Problemistic search loop'>
        <defs><marker id='b2' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>
        <rect x='8' y='18' width='172' height='54' rx='9' fill='#f7ebd3' stroke='#d9b26a'/>
        <text x='94' y='40' font-size='11' font-weight='700' fill='#7a4d0b' text-anchor='middle'>Below aspiration</text>
        <text x='94' y='58' font-size='10' fill='#8a5a10' text-anchor='middle'>a problem appears</text>

        <rect x='216' y='18' width='172' height='54' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='302' y='40' font-size='11' font-weight='700' fill='#1b2430' text-anchor='middle'>Search nearby</text>
        <text x='302' y='58' font-size='10' fill='#5d6875' text-anchor='middle'>the same paper, another journal</text>

        <rect x='424' y='18' width='172' height='54' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='510' y='40' font-size='11' font-weight='700' fill='#1b2430' text-anchor='middle'>Works?</text>
        <text x='510' y='58' font-size='10' fill='#5d6875' text-anchor='middle'>above the aspiration again</text>

        <path d='M184 45 L211 45' stroke='#5d6875' stroke-width='1.3' marker-end='url(#b2)'/>
        <path d='M392 45 L419 45' stroke='#5d6875' stroke-width='1.3' marker-end='url(#b2)'/>

        <rect x='424' y='112' width='172' height='54' rx='9' fill='#e2efec' stroke='#0e5a54'/>
        <text x='510' y='134' font-size='11' font-weight='700' fill='#0b4540' text-anchor='middle'>Adopt, raise aspiration</text>
        <text x='510' y='152' font-size='10' fill='#33404f' text-anchor='middle'>keep the search rule that worked</text>
        <path d='M510 76 L510 107' stroke='#0e5a54' stroke-width='1.3' marker-end='url(#b2)'/>
        <text x='520' y='94' font-size='10' fill='#0e5a54'>yes</text>

        <path d='M510 166 C 400 190, 302 190, 302 78' stroke='#96392f' stroke-width='1.3' fill='none' marker-end='url(#b2)'/>
        <text x='340' y='188' font-size='10' fill='#96392f'>no: search further, and search rules slowly change</text>
      </svg>`,
      q: {
        q: "Problemistic search is...",
        opts: ["motivated, local and biased", "random and exhaustive", "driven by slack resources", "always distant from the current solution"],
        a: 0,
        why: "It is triggered by underperformance, starts near the current solution and is shaped by the searcher's experience. That is why firms stay in a failing neighbourhood too long."
      }
    }
  ],
  terms: [
    ["Coalition", "The subunits and stakeholders that make up the firm, with partly conflicting goals."],
    ["Quasi-resolution of conflict", "Local rationality, acceptable-level decision rules, and sequential attention."],
    ["Sequential attention", "Attending to one goal at a time, with the order shifting as problems arise."],
    ["Uncertainty avoidance", "Shortening feedback, negotiating the environment, or buffering so prediction matters less."],
    ["Problemistic search", "Search triggered by underperformance, local to the current solution and biased by experience."],
    ["Aspiration level", "A blend of industry average and own past performance that defines success."]
  ],
  hook: "BTOF versus goal setting: goals as an outcome of a coalition versus goals as a performance lever. Name the shared vocabulary first, then the different mechanism."
},
{
  id: "echelons",
  num: 8,
  title: "Upper echelons theory",
  subtitle: "The top team's backgrounds as a filter on what the firm notices",
  short: "Upper echelons",
  weight: "High",
  idea: "Organisational outcomes are partially predicted by the backgrounds of top managers, because those backgrounds filter what executives notice, interpret and choose.",
  steps: [
    {
      t: "The claim, and the word partially",
      lesson: [
        "Hambrick and Mason (1984) reacted against views that treat organisations as swept along by environment-level forces with managers having little room to matter. Their claim: organisational outcomes, strategic choices and performance, are partially predicted by the background characteristics of top managers.",
        "The word partially carries the weight. The claim is not that leaders alone determine outcomes. It is that when you hold the environment constant, who sits at the top shifts what the firm notices and chooses.",
        "The idea began with an observation. Hambrick, then a first-year PhD student, read a Fortune feature that profiled CEOs alongside their firms' performance, and asked why a business magazine would think CEO backgrounds were worth reporting. That question became the paper."
      ],
      parts: [
        "<b>Claim:</b> outcomes are partially predicted by top managers' backgrounds.",
        "<b>Partially:</b> environment and other factors also matter.",
        "<b>Comparison:</b> hold the environment constant and the top team still shifts choices.",
        "<b>Origin:</b> a magazine profile of CEOs, and a question about why it mattered."
      ],
      q: {
        q: "The word 'partially' in the claim means...",
        opts: ["the effect is small and unimportant", "environment and other factors also matter", "only CEOs matter", "the theory cannot be tested"],
        a: 1,
        why: "Outcomes are partially predicted by top managers. The theory does not claim leaders alone determine outcomes."
      }
    },
    {
      t: "The filter pipeline",
      lesson: [
        "The mechanism is what makes this a theory rather than a correlation. Observable characteristics stand in for unobservable cognitive base and values. Those filters shape how executives see the environment, the filtered view drives strategic choice, and strategic choice drives performance.",
        "The pipeline has four stages. Limited field of vision: of all the stimuli reaching an executive, only some are visible. His example: a Chinese CEO with no foreign-language background faces 100 pieces of information, 30 of them in French, so those 30 are simply not in the field of vision, leaving 70. Selective perception: among the visible items, attention goes to some and not others. Interpretation: the same item means different things to different people, so a US-China technology conflict is bad news for a Chinese firm and an opportunity for a firm in Singapore. Then the interpreted information reaches strategic choice, where it can still be rejected.",
        "This is bounded rationality all the way down. Filtering is not a bias to be corrected. It is the only way decisions get made."
      ],
      parts: [
        "<b>Proxy:</b> observable background stands in for cognitive base and values.",
        "<b>Field of vision:</b> only some stimuli are visible at all.",
        "<b>Perception and interpretation:</b> visible items are selected and given meaning.",
        "<b>Choice:</b> the interpreted view reaches strategy, where it can still be rejected."
      ],
      fig: `<svg viewBox='0 0 660 180' role='img' aria-label='The upper echelons filter pipeline'>
        <defs><marker id='e1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>
        <rect x='6' y='56' width='112' height='66' rx='8' fill='#e2efec' stroke='#0e5a54'/>
        <text x='62' y='78' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Backgrounds</text>
        <text x='62' y='94' font-size='9.5' fill='#33404f' text-anchor='middle'>age, tenure,</text>
        <text x='62' y='108' font-size='9.5' fill='#33404f' text-anchor='middle'>education, track</text>

        <rect x='140' y='56' width='112' height='66' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='196' y='82' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Cognitive base</text>
        <text x='196' y='98' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>and values</text>

        <rect x='274' y='44' width='128' height='90' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='338' y='66' font-size='10' font-weight='700' fill='#1b2430' text-anchor='middle'>Field of vision</text>
        <text x='338' y='82' font-size='10' fill='#5d6875' text-anchor='middle'>selective perception</text>
        <text x='338' y='98' font-size='10' fill='#5d6875' text-anchor='middle'>interpretation</text>
        <text x='338' y='118' font-size='9.5' fill='#5d6875' text-anchor='middle'>100 items, 30 in French</text>

        <rect x='424' y='56' width='112' height='66' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='480' y='84' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Strategic</text>
        <text x='480' y='100' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>choice</text>

        <rect x='558' y='56' width='96' height='66' rx='8' fill='#1b2430'/>
        <text x='606' y='84' font-size='10.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Firm</text>
        <text x='606' y='100' font-size='10.5' fill='#f5f1e8' text-anchor='middle'>outcomes</text>

        <path d='M120 89 L135 89' stroke='#5d6875' stroke-width='1.2' marker-end='url(#e1)'/>
        <path d='M254 89 L269 89' stroke='#5d6875' stroke-width='1.2' marker-end='url(#e1)'/>
        <path d='M404 89 L419 89' stroke='#5d6875' stroke-width='1.2' marker-end='url(#e1)'/>
        <path d='M538 89 L553 89' stroke='#5d6875' stroke-width='1.2' marker-end='url(#e1)'/>
        <text x='330' y='166' font-size='10.5' fill='#5d6875' text-anchor='middle'>bounded rationality all the way down: filtering is how decisions get made, not a bias to remove</text>
      </svg>`,
      q: {
        q: "The mechanism in upper echelons theory is...",
        opts: ["information filtering under bounded rationality", "resource dependence", "asset specificity", "mimetic isomorphism"],
        a: 0,
        why: "Backgrounds proxy for cognitive base and values, which filter what executives see, how they interpret it, and what they choose."
      }
    },
    {
      t: "The team, not the hero",
      lesson: [
        "The paper shifts the unit of analysis from the chief executive to the top management team. The CEO shares tasks and power with other executives, so a model containing only the CEO misses the composition effect. A CEO without a production background may still move the firm toward production if the team around him is production-oriented.",
        "The board is a separate layer. Ownership and management are distinct: shareholders, often represented by the board, appoint and can replace professional managers, while the TMT runs the firm. Jack Welch lasted about two decades at GE because removing a CEO with that much accumulated power and firm-specific knowledge is costly. Manchester United changes managers almost every year when performance falls, and the owner, not the manager, makes that call."
      ],
      parts: [
        "<b>Unit of analysis:</b> the top management team, not the CEO alone.",
        "<b>Composition effect:</b> a production-oriented team pulls even a non-production CEO.",
        "<b>Board layer:</b> owners appoint and can replace managers.",
        "<b>Implication:</b> study the team's profile, not just the leader's biography."
      ],
      q: {
        q: "The unit of analysis in upper echelons theory is...",
        opts: ["the CEO alone", "the top management team", "the board of directors", "the industry"],
        a: 1,
        why: "The paper shifts from the chief executive to the team, because the CEO shares tasks and power with the other executives."
      }
    },
    {
      t: "Proxies, and why they are noisy",
      lesson: [
        "Cognitive base and values are not directly observable, and no board runs a psychological test on a CEO candidate. So the theory uses observable proxies: age, functional track, other career experiences, education, socioeconomic roots, and group characteristics of the team. Each is a noisy indicator, and the authors acknowledge the noise.",
        "The defence is practical: these variables are available in archival data, can be coded consistently across firms, and correlate with the underlying dispositions. Younger CEOs tend to be more flexible and willing to take bets, older CEOs more conservative, but that is a tendency, not a law.",
        "The methodological consequence: do not treat one demographic variable as the construct itself. Ask which characteristic is theoretically linked to the specific decision, then interpret the coefficient as a proxy effect."
      ],
      parts: [
        "<b>Proxies:</b> age, functional track, career experience, education, socioeconomic roots.",
        "<b>Why proxies:</b> the real constructs are unobservable.",
        "<b>The cost:</b> every proxy is noisy and correlates only partly.",
        "<b>The discipline:</b> justify why this proxy is linked to this decision."
      ],
      q: {
        q: "Why does the theory use age, education and functional track?",
        opts: ["They are the constructs themselves", "They are observable proxies for cognitive base and values", "They directly cause firm performance", "They are easy to manipulate"],
        a: 1,
        why: "Cognitive base and values cannot be observed, so the theory uses archival proxies that correlate with them, and admits the noise."
      }
    },
    {
      t: "The moderators",
      lesson: [
        "The 1984 paper proposed the mechanism. The 2007 update adds the conditions under which it should be stronger or weaker, and these are the most useful part for designing a study.",
        "Managerial discretion: a CEO whose board requires justification for every decision, or who operates in a heavily regulated industry, has little discretion, so their characteristics matter less. Executive job demands: when a CEO must make many decisions under time pressure, filtering becomes more necessary. TMT power distribution: a powerful CEO's characteristics should dominate; a balanced team's composition should matter more. TMT behavioural integration: a cohesive team translates characteristics into action more determinately than a factional one. Environmental uncertainty is a fifth condition: the less stable the environment, the more the filter matters.",
        "These are moderators, not controls. A control absorbs variance. A moderator changes the slope you are trying to explain."
      ],
      parts: [
        "<b>Discretion:</b> little freedom means backgrounds matter less.",
        "<b>Job demands:</b> pressure makes filtering more necessary.",
        "<b>Power distribution:</b> a dominant CEO outweighs the team.",
        "<b>Behavioural integration:</b> a cohesive team acts on its profile.",
        "<b>Uncertainty moderates:</b> unstable environments make the filter matter more."
      ],
      q: {
        q: "Which of these is a moderator in the 2007 update?",
        opts: ["Managerial discretion", "Firm age", "Industry sales", "Number of employees"],
        a: 0,
        why: "Discretion, job demands, power distribution, behavioural integration and environmental uncertainty change the strength of the filter effect."
      }
    },
    {
      t: "Is it really a theory?",
      lesson: [
        "Near the end he asked the question most classes avoid. His answer was candid. Most scholars treat upper echelons as a framework rather than a theory, because its constructs are fuzzy. There are countless X variables, age, gender, education, functional background, tenure, and countless Y variables, innovation, internationalisation, diversification, acquisitions.",
        "What saves it is that the mechanism is clear, information filtering under bounded rationality, and the boundary conditions are explicit. That combination is what a reviewer can evaluate. His lesson: an association is not a theory. Saying that CEO characteristics correlate with strategic action is not interesting. Explaining why, through a named mechanism, and when, through boundary conditions, is."
      ],
      parts: [
        "<b>The criticism:</b> fuzzy constructs and an endless list of X and Y variables.",
        "<b>What saves it:</b> a named mechanism and explicit boundary conditions.",
        "<b>The lesson:</b> an association is not a theory.",
        "<b>Exam use:</b> defend it with the mechanism, not with the correlations."
      ],
      q: {
        q: "What saves upper echelons from being only a framework?",
        opts: ["The number of variables it uses", "A clear mechanism and explicit boundary conditions", "The size of the original dataset", "The fame of the authors"],
        a: 1,
        why: "The filter mechanism and the moderators make it evaluable. Without them it would be a correlation between demographics and outcomes."
      }
    }
  ],
  terms: [
    ["Upper echelons", "The top team's characteristics as filters on organisational choice and performance."],
    ["Top management team", "The small group of senior executives who share strategic decision rights with the CEO."],
    ["Cognitive base and values", "The unobservable dispositions that proxies such as age and education stand in for."],
    ["Limited field of vision", "The subset of stimuli an executive can even see."],
    ["Selective perception", "Attending to some visible signals and not others."],
    ["Managerial discretion", "How much freedom an executive actually has to act on their preferences."],
    ["Executive job demands", "The number and pressure of decisions a top manager must handle."],
    ["Behavioural integration", "How cohesive and cooperative the top team is."]
  ],
  hook: "The comparison he read out: ABV versus upper echelons. Prepare the shared question, the two answers, and the difference that matters. Upper echelons puts the filter in the team's backgrounds."
},
{
  id: "abv",
  num: 9,
  title: "Attention-based view",
  subtitle: "What a firm notices decides what it does",
  short: "Attention-based view",
  weight: "High",
  idea: "Attention is a scarce weighting budget. The firm's rules, players, positions and resources decide which issues and answers reach which decision-maker, so two firms facing the same market can see different things.",
  steps: [
    {
      t: "Information is abundant, attention is scarce",
      lesson: [
        "In a world of abundant information, the binding constraint is the capacity to process it. Attention is the name for that capacity. The class made the idea concrete with the technology everyone had heard of: modern AI.",
        "The reference is the 2017 paper Attention Is All You Need. Older sequence models read a sentence token by token and carried a hidden state forward, which makes long-range dependencies expensive. The Transformer compares every token with every other token and learns a set of weights saying how much each should attend to each other. The weights are computed from the content, which is how a model resolves which noun 'it' refers to.",
        "The management analogy is precise. A firm faces more issues and answers than it can process. So it builds structures that select: reports, meetings, committees, annual-report templates, hierarchy. Those structures do for the firm what attention weights do for the model. The trap is to read attention as effort or motivation. It is a limited weighting budget. Spending it on one set of issues is exactly what prevents spending it on another."
      ],
      parts: [
        "<b>The shift:</b> information is abundant, processing capacity is not.",
        "<b>Attention:</b> the weighting budget that decides what gets processed.",
        "<b>The analogy:</b> the Transformer's weights, applied to issues and answers.",
        "<b>The trap:</b> attention is not effort, it is a fixed budget."
      ],
      q: {
        q: "In a world of abundant information, the binding constraint is...",
        opts: ["capital", "attention", "regulation", "labour"],
        a: 1,
        why: "Information is plentiful, so the scarce resource is the capacity to notice, encode, interpret and focus on it."
      }
    },
    {
      t: "Ocasio's definition",
      lesson: [
        "Ocasio (1997) defines attention as the noticing, encoding, interpreting, and focusing of time and effort by organisational decision-makers on issues and answers.",
        "The four verbs each do work. Noticing means the issue has to enter the perceptual field at all. Encoding means it has to be categorised in a way the firm can use. Interpreting means it has to be given meaning. Focusing time and effort means the firm has to spend real resources on it. An issue that is noticed but never encoded is not attended to in Ocasio's sense. Neither is an issue that is discussed but never resourced.",
        "Issues are the categories for making sense of the environment: problems, opportunities and threats. Answers are the repertoire of possible actions: proposals, routines, projects, programs and procedures. This is why the theory can explain inertia. A firm may notice a change but have no answer category available, so nothing happens."
      ],
      parts: [
        "<b>Noticing:</b> the issue enters the perceptual field.",
        "<b>Encoding:</b> it is categorised in a usable form.",
        "<b>Interpreting:</b> it is given meaning.",
        "<b>Focusing time and effort:</b> real resources are spent on it.",
        "<b>Issues and answers:</b> what is happening, and what the firm could do about it."
      ],
      q: {
        q: "Ocasio's four verbs for attention are noticing, encoding, interpreting, and...",
        opts: ["focusing time and effort", "maximising utility", "buffering uncertainty", "decoupling structure"],
        a: 0,
        why: "Attention is noticing, encoding, interpreting, and focusing time and effort on issues and answers."
      }
    },
    {
      t: "Three principles",
      lesson: [
        "Focus of attention: decision-makers' focus is a consequence of the firm's rules, resources and social relations. The firm does not scan the environment evenly. A firm with a customer-quality dashboard will see quality problems that a firm without one literally has no issue for.",
        "Situated attention: attention is situated in the activity and channel in which the decision-maker is embedded. The same executive attends to numbers in a budget meeting, to people and equipment on a plant tour, and to legitimacy and policy in a government meeting. The setting supplies the issue set.",
        "Structural distribution of attention: the firm's rules, resources and social relations generate and distribute issues and answers across positions. Some issues are available only locally; others are aggregated upward. Position therefore predicts what a person can notice, independently of individual ability."
      ],
      parts: [
        "<b>Focus:</b> what the firm looks at follows from its rules and resources.",
        "<b>Situated attention:</b> the meeting or channel supplies the issue set.",
        "<b>Structural distribution:</b> position predicts what a person can notice.",
        "<b>The consequence:</b> the same person notices different things in different settings."
      ],
      q: {
        q: "Situated attention means...",
        opts: ["attention is fixed by personality", "attention depends on the activity and channel the decision-maker is in", "attention is evenly distributed", "attention is unlimited"],
        a: 1,
        why: "The setting supplies the issues. The same executive notices numbers in a budget meeting and people on a plant tour."
      }
    },
    {
      t: "The model as a loop",
      lesson: [
        "The causal chain runs from attention structures to procedural and communication channels, then to the issues and answers available to decision-makers, then to the focus of attention, then to organisational moves.",
        "Attention structures have four dimensions, best remembered as four questions. Rules of the game: what counts as a legitimate issue, and who must be consulted? Players: who can change the rules? Structural positions: where in the hierarchy and network does a person sit, and which channels feed them? Resources: how much time, money, staff and information can that position spend before it must drop an issue?",
        "Channels are the concrete carriers. A monthly business review, an annual report, a quality committee, a customer escalation call, an informal hallway conversation: each has a format, a participant list and a cadence. The format is the filter. An annual report that requires an ESG section makes environmental issues visible to the top. A report that asks only for sales and cost makes them invisible even if they are material. Read the arrows as a loop. A move is not only an output. A failed acquisition changes the rules, the players, the positions and the resources, and those changes alter what the firm notices next. That feedback is why attention structures are path-dependent: today's structure is yesterday's move."
      ],
      parts: [
        "<b>Structures:</b> rules of the game, players, positions, resources.",
        "<b>Channels:</b> meetings, reports, committees, each with a format and a cadence.",
        "<b>Issues and answers:</b> what the channel makes available.",
        "<b>The loop:</b> moves feed back into the structures, so attention is path-dependent."
      ],
      fig: `<svg viewBox='0 0 660 190' role='img' aria-label='The attention loop'>
        <defs><marker id='a1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>
        <rect x='6' y='16' width='126' height='58' rx='8' fill='#e2efec' stroke='#0e5a54'/>
        <text x='69' y='38' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Attention</text>
        <text x='69' y='52' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>structures</text>
        <text x='69' y='66' font-size='9' fill='#33404f' text-anchor='middle'>rules · players · positions · resources</text>

        <rect x='154' y='16' width='112' height='58' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='210' y='40' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Channels</text>
        <text x='210' y='56' font-size='9.5' fill='#5d6875' text-anchor='middle'>meetings, reports</text>

        <rect x='288' y='16' width='126' height='58' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='351' y='40' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Issues and answers</text>
        <text x='351' y='56' font-size='9.5' fill='#5d6875' text-anchor='middle'>what is available</text>

        <rect x='436' y='16' width='98' height='58' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='485' y='40' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Focus</text>
        <text x='485' y='56' font-size='9.5' fill='#5d6875' text-anchor='middle'>of attention</text>

        <rect x='556' y='16' width='98' height='58' rx='8' fill='#1b2430'/>
        <text x='605' y='40' font-size='10.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Moves</text>
        <text x='605' y='56' font-size='9.5' fill='#c9d2db' text-anchor='middle'>what the firm does</text>

        <path d='M134 45 L149 45' stroke='#5d6875' stroke-width='1.2' marker-end='url(#a1)'/>
        <path d='M268 45 L283 45' stroke='#5d6875' stroke-width='1.2' marker-end='url(#a1)'/>
        <path d='M416 45 L431 45' stroke='#5d6875' stroke-width='1.2' marker-end='url(#a1)'/>
        <path d='M536 45 L551 45' stroke='#5d6875' stroke-width='1.2' marker-end='url(#a1)'/>

        <path d='M605 78 C 605 150, 69 150, 69 80' stroke='#a96e14' stroke-width='1.4' fill='none' marker-end='url(#a1)'/>
        <text x='337' y='170' font-size='10.5' fill='#8a5a10' text-anchor='middle'>feedback: today's move rewrites tomorrow's structure</text>
      </svg>`,
      q: {
        q: "Which of these is an attention structure?",
        opts: ["Rules, players, positions and resources", "Price and quantity", "Asset specificity", "Legitimacy"],
        a: 0,
        why: "Attention structures are the rules of the game, the players, structural positions and resources that distribute attention."
      }
    },
    {
      t: "What it explains, and the comparison",
      lesson: [
        "ABV is a theory of adaptation, heterogeneity and inertia. Firms adapt to the environment as represented in their issues and answers, not to the objective environment. Two firms with the same resources and market can behave differently because their attention structures distribute issues differently. Early attention choices become structural commitments, which explains both why firms learn and why they get stuck.",
        "The practical implication is uncomfortable but useful. If attention is structurally distributed, telling managers to pay more attention is weak advice. The leverage is in the structure: which issues get a template, which meetings exist, who sits on them, and what resources back them. Change the channel and attention follows.",
        "Against upper echelons, the difference is where the filter sits. Upper echelons puts it in the top team's backgrounds and assumes bounded rationality, using demographics as a proxy. ABV puts it in structure and assumes situated attention, where rationality is local to the issues a decision-maker is attending to. Upper echelons is a theory of executive characteristics. ABV is a theory of organisational attention."
      ],
      parts: [
        "<b>Explains:</b> adaptation, heterogeneity between similar firms, and inertia.",
        "<b>Leverage:</b> change the structure and the channel, not the exhortation.",
        "<b>Versus upper echelons:</b> backgrounds versus structure.",
        "<b>Versus upper echelons:</b> bounded rationality versus situated attention."
      ],
      q: {
        q: "Compared with upper echelons, ABV locates the filter in...",
        opts: ["organisational structure", "executive demographics", "industry regulation", "resource slack"],
        a: 0,
        why: "Upper echelons uses top-team backgrounds as the filter. ABV uses attention structures and channels."
      }
    }
  ],
  terms: [
    ["Attention", "The noticing, encoding, interpreting, and focusing of time and effort on issues and answers (Ocasio 1997)."],
    ["Issues", "The categories a firm uses to make sense of the environment: problems, opportunities, threats."],
    ["Answers", "The repertoire of actions the firm can imagine: proposals, routines, projects, programs."],
    ["Attention structures", "Rules, players, positions and resources that distribute attention."],
    ["Procedural and communication channels", "Meetings, reports and committees that carry issues to positions."],
    ["Situated attention", "Attention shaped by the activity and channel a decision-maker is in."],
    ["Structural distribution", "Issues and answers distributed across positions by the organisation's structure."],
    ["Path dependence", "Early attention choices become structural commitments that constrain later attention."]
  ],
  hook: "Define attention with the four verbs, then explain structural distribution. That is most of the easy mark. The ABV versus upper echelons comparison is the one he actually read out."
},
{
  id: "goals",
  num: 10,
  title: "Goal setting theory",
  subtitle: "Four mechanisms, three moderators, and the dark side",
  short: "Goal setting",
  weight: "High",
  idea: "Specific and difficult goals raise performance relative to vague or easy goals, through four mechanisms, under three moderators. On complex tasks the gain shifts to strategy and gets smaller, and goals can backfire.",
  steps: [
    {
      t: "The claim",
      lesson: [
        "Locke and Latham spent more than thirty years building this theory, and it has the strongest empirical record of any individual-level theory in the course. The claim is narrow and practical: specific and difficult goals produce higher performance than vague goals such as 'do your best', as long as the person is committed, receives feedback, and has the ability and strategies the task requires.",
        "A vague instruction leaves each person to set an implicit standard, and that standard is usually low. Their line in the paper: when people are asked to do their best, they do not do so, because a do-your-best goal has no external referent."
      ],
      parts: [
        "<b>The claim:</b> specific and difficult goals beat do-your-best.",
        "<b>The condition:</b> commitment, feedback, ability and strategies.",
        "<b>Why vague fails:</b> no external referent, so the implicit standard is low.",
        "<b>The evidence:</b> the strongest empirical record in the course."
      ],
      q: {
        q: "Why is 'do your best' a weak goal?",
        opts: ["It is too difficult", "It has no external referent, so people set a low implicit standard", "It is too specific", "It lacks feedback"],
        a: 1,
        why: "Without an external referent, each person invents a standard, and that standard is usually low."
      }
    },
    {
      t: "Specificity and difficulty are different",
      lesson: [
        "A specific goal states a clear target: a quantity, a deadline, a standard. Specificity removes ambiguity about what is to be attained. It does not by itself produce high performance, because specific goals vary in difficulty. What it does is reduce variation in performance.",
        "Difficulty is the level of performance required relative to ability. Within the range of attainable goals, higher difficulty produces higher performance because more effort, persistence and strategy search are mobilised. The relationship is not unlimited. Goals beyond a person's capacity stop functioning as motivators.",
        "The two must be matched. Difficulty without specificity produces effort without direction. Specificity without difficulty produces a clear target that is too easy."
      ],
      parts: [
        "<b>Specificity:</b> removes ambiguity about the target.",
        "<b>Difficulty:</b> the level required relative to ability.",
        "<b>Together:</b> direction plus mobilised effort and strategy.",
        "<b>The limit:</b> beyond capacity, a goal stops motivating."
      ],
      q: {
        q: "Specificity and difficulty differ because specificity...",
        opts: ["makes the goal harder", "removes ambiguity about the target", "guarantees high performance", "replaces feedback"],
        a: 1,
        why: "Specificity is about clarity, not level. A specific goal can still be easy or hard."
      }
    },
    {
      t: "The four mechanisms",
      lesson: [
        "Direction and choice: a goal tells you which activities matter and which to ignore. The driving-task study is the clean illustration. Learners who got feedback on one specific skill improved on that skill, while those who got only general feedback did not know which behaviour to change.",
        "Effort: people given a specific and challenging target invest more energy than people told to do their best, and the extra effort shows up in the outcome, not only in self-report.",
        "Persistence: with a clear target and a deadline, people keep working when the task becomes tedious or progress is slow. Without a target, effort is episodic. A report with a thirty-day deadline keeps moving because of the deadline, not because the work is interesting.",
        "Strategy: the most interesting mechanism, because it changes behaviour qualitatively. When the goal is to win against friends, players do not just try harder with the same routine. They look up builds, watch tutorials and invent tactics. The performance gain comes from the method, not from raw effort."
      ],
      parts: [
        "<b>Direction:</b> attention goes to goal-relevant activities.",
        "<b>Effort:</b> more energy is invested.",
        "<b>Persistence:</b> effort is sustained over time.",
        "<b>Strategy:</b> the person searches for a better method."
      ],
      fig: `<svg viewBox='0 0 660 190' role='img' aria-label='Four goal-setting mechanisms and three moderators'>
        <defs><marker id='g1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>
        <rect x='10' y='14' width='120' height='30' rx='7' fill='#e2efec' stroke='#0e5a54'/>
        <text x='70' y='34' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Direction</text>
        <rect x='10' y='50' width='120' height='30' rx='7' fill='#e2efec' stroke='#0e5a54'/>
        <text x='70' y='70' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Effort</text>
        <rect x='10' y='86' width='120' height='30' rx='7' fill='#e2efec' stroke='#0e5a54'/>
        <text x='70' y='106' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Persistence</text>
        <rect x='10' y='122' width='120' height='30' rx='7' fill='#e2efec' stroke='#0e5a54'/>
        <text x='70' y='142' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Strategy</text>

        <path d='M134 29 C 190 29, 200 70, 246 78' stroke='#5d6875' stroke-width='1.2' marker-end='url(#g1)'/>
        <path d='M134 65 C 180 65, 200 74, 246 80' stroke='#5d6875' stroke-width='1.2' marker-end='url(#g1)'/>
        <path d='M134 101 C 180 101, 200 86, 246 82' stroke='#5d6875' stroke-width='1.2' marker-end='url(#g1)'/>
        <path d='M134 137 C 190 137, 200 90, 246 84' stroke='#5d6875' stroke-width='1.2' marker-end='url(#g1)'/>

        <rect x='252' y='46' width='160' height='62' rx='9' fill='#1b2430'/>
        <text x='332' y='72' font-size='12' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Performance</text>
        <text x='332' y='92' font-size='10' fill='#c9d2db' text-anchor='middle'>higher and less variable</text>

        <rect x='448' y='36' width='200' height='82' rx='9' fill='#f7ebd3' stroke='#d9b26a'/>
        <text x='548' y='58' font-size='10.5' font-weight='700' fill='#7a4d0b' text-anchor='middle'>Moderators</text>
        <text x='548' y='76' font-size='10' fill='#8a5a10' text-anchor='middle'>commitment</text>
        <text x='548' y='92' font-size='10' fill='#8a5a10' text-anchor='middle'>feedback</text>
        <text x='548' y='108' font-size='10' fill='#8a5a10' text-anchor='middle'>task complexity</text>

        <path d='M418 77 L443 77' stroke='#a96e14' stroke-width='1.2' marker-end='url(#g1)'/>
        <text x='330' y='176' font-size='10.5' fill='#5d6875' text-anchor='middle'>mechanisms raise performance; moderators decide whether the effect appears at all</text>
      </svg>`,
      q: {
        q: "Which of these is not one of the four goal-setting mechanisms?",
        opts: ["Direction and choice", "Effort", "Persistence", "Legitimacy"],
        a: 3,
        why: "The four mechanisms are direction, effort, persistence and strategy. Legitimacy belongs to institutional theory."
      }
    },
    {
      t: "The three moderators",
      lesson: [
        "Goal commitment determines whether the goal is adopted at all. It has two sources. Goal importance: a goal that matters, or that is made public, is pursued more seriously. A manager who assigns a challenging task in front of the management team raises the cost of abandoning it. Self-efficacy: the belief that one can do it. A difficult goal given to someone who believes they lack the ability is demotivating.",
        "Feedback tells the person whether current effort is closing the gap. Without it, a difficult goal cannot be calibrated, because the person does not know whether to increase effort or change strategy. Goals plus feedback outperform goals alone.",
        "Task complexity changes the mechanism rather than merely its strength. On a simple task, more effort and persistence translate almost directly into performance. On a complex task, the constraint is the availability of an adequate strategy, so the gain from a difficult goal is smaller and slower. Complex is not the same as difficult: complexity is about the number of elements, their interdependence and unpredictability; difficulty is about the level of performance required. On complex tasks, a specific challenging learning goal, such as discovering a stated number of strategies, can work better than a performance goal."
      ],
      parts: [
        "<b>Commitment:</b> importance plus self-efficacy.",
        "<b>Feedback:</b> tells the person whether to push harder or change strategy.",
        "<b>Task complexity:</b> shifts the gain from effort to strategy.",
        "<b>Complex is not difficult:</b> many elements versus a high level."
      ],
      q: {
        q: "Which of these is a moderator of the goal-performance relationship?",
        opts: ["Feedback", "Asset specificity", "Isomorphism", "Attention structure"],
        a: 0,
        why: "The moderators are goal commitment, feedback and task complexity."
      }
    },
    {
      t: "The dark side",
      lesson: [
        "Too specific goals produce narrow goals, too many goals, and inappropriate time horizons. Too challenging goals produce excessive risk taking, unethical behaviour, and dissatisfaction with the psychological consequences of goal failure. Goal setting can also inhibit learning, create a culture of competition, damage collaboration, and crowd out intrinsic motivation.",
        "Ordóñez, Schweitzer, Galinsky and Bazerman (2009), 'Goals Gone Wild', is the standard reference. The mechanism is not that goals are bad. It is that a very specific and very challenging target makes unethical shortcuts rational for the person under pressure, and that what gets measured crowds out what does not.",
        "The counterpoint is Stanley and Lehman's Why Greatness Cannot Be Planned. Rigid pursuit of predefined ambitious objectives can blind us to unexpected discoveries. Breakthrough innovation is rarely linear. It unfolds through stepping stones that only look related in hindsight, and novelty and curiosity drive creativity more than fixation on a specific target."
      ],
      parts: [
        "<b>Too specific:</b> narrow goals, too many goals, short horizons.",
        "<b>Too challenging:</b> risk taking, unethical behaviour, dissatisfaction.",
        "<b>The mechanism:</b> pressure makes shortcuts rational and measurement crowds out the rest.",
        "<b>The counterpoint:</b> stepping stones and curiosity can beat a fixed target."
      ],
      q: {
        q: "What is the central argument of Goals Gone Wild?",
        opts: ["Goals always fail", "Very specific and challenging goals can make unethical shortcuts rational", "Goals should be removed from organisations", "Goals only work on simple tasks"],
        a: 1,
        why: "The argument is conditional, not absolute. Extreme targets put pressure on the person and make shortcuts look rational, while measurement crowds out what is not measured."
      }
    }
  ],
  terms: [
    ["Goal specificity", "A clear target: a quantity, a deadline, a standard."],
    ["Goal difficulty", "The level of performance required relative to the person's ability."],
    ["Goal commitment", "Whether the goal is adopted, driven by importance and self-efficacy."],
    ["Self-efficacy", "The belief that one can attain the goal."],
    ["Feedback", "Information that reveals progress against the goal."],
    ["Task complexity", "The number, interdependence and unpredictability of elements in the task."],
    ["Learning goal", "A goal to discover strategies rather than to hit a performance level."],
    ["Dark side", "Narrow goals, too many goals, short horizons, risk taking, unethical behaviour and lost intrinsic motivation."]
  ],
  hook: "'Why do specific and difficult goals improve performance?' Four mechanisms, three moderators, and one sentence on when it backfires. That is a full answer, and this question was read out in class."
},
{
  id: "escalation",
  num: 11,
  title: "Escalation of commitment",
  subtitle: "Why firms persist with failure, and how to tell it apart from search",
  short: "Escalation",
  weight: "High",
  idea: "Escalation is persistence in a failing course of action after negative feedback. Self-justification, biased information processing and consistency norms make sunk costs feel relevant, and the drivers shift from economics to politics over time.",
  steps: [
    {
      t: "What escalation is",
      lesson: [
        "Escalation of commitment is the tendency to persist in, and even increase commitment to, a failing course of action after negative feedback. It is not stubbornness in general. It is a specific pattern: the results are bad, the decision-maker sees the bad results, and invests more.",
        "It matters because it is the mirror image of satisficing. A decision-maker compares outcomes with an aspiration level, and past investment becomes evidence: we have already put so much into this that it must be worth continuing. The same stopping rule that makes search efficient makes it hard to abandon a failing course. Sunk costs are irrelevant to a rational choice and central to an actual one."
      ],
      parts: [
        "<b>The pattern:</b> negative feedback, then more commitment.",
        "<b>Not stubbornness:</b> the decision-maker sees the failure and continues anyway.",
        "<b>The link to Simon:</b> past investment becomes evidence at the aspiration check.",
        "<b>Sunk costs:</b> irrelevant in theory, decisive in practice."
      ],
      q: {
        q: "Escalation of commitment is...",
        opts: ["abandoning a failing project", "persisting in or increasing commitment to a failing course after negative feedback", "searching for alternatives", "avoiding uncertainty"],
        a: 1,
        why: "The defining feature is persistence or increased investment after the results turn bad."
      }
    },
    {
      t: "Three psychological drivers",
      lesson: [
        "The first driver is self-justification. Admitting failure threatens one's competence and self-image, so the decision-maker justifies the earlier decision by investing more. The logic is not 'this will work' but 'I was right to start, and stopping now would prove I was wrong'.",
        "The second is biased information processing. Negative feedback is discounted or reinterpreted. A delay is read as a temporary setback, a cost overrun as the price of quality, a lost customer as an exception. Each reinterpretation protects the project and postpones the moment when the evidence has to be accepted.",
        "The third is the pressure for consistency. Personal, social and organisational norms favour staying the course. A manager who reverses a public decision looks unreliable, and an organisation that abandons a flagship project admits that its earlier judgement was wrong. Consistency is a virtue in daily life and a trap in a failing project."
      ],
      parts: [
        "<b>Self-justification:</b> stopping would prove the earlier decision wrong.",
        "<b>Biased processing:</b> bad news is discounted or reinterpreted.",
        "<b>Consistency norms:</b> reversing a public decision looks unreliable.",
        "<b>The combination:</b> each driver makes the next investment feel rational."
      ],
      q: {
        q: "Which is the first psychological driver of escalation of commitment?",
        opts: ["Self-justification", "Market power", "Asset specificity", "Legitimacy"],
        a: 0,
        why: "Admitting failure threatens competence and self-image, so the decision-maker justifies the earlier decision by investing more."
      }
    },
    {
      t: "Staw's model and Expo 86",
      lesson: [
        "Staw's model adds routes to commitment. Responsibility for negative consequences plus demands for competence create a motivation to justify previous decisions. That motivation feeds retrospective rationality, reinterpreting past decisions as correct, norms for consistency, and prospective rationality, the perceived probability and value of future outcomes. When the causes of the setback look temporary and resources still look efficacious, staying in feels genuinely rational.",
        "Expo 86 is the canonical case. When British Columbia proposed the fair in 1978, the projected cost was 78 million dollars with a worst-case deficit of 6 million. It grew into a 1.5 billion dollar project with a projected deficit of 311 million, and there was no backing down.",
        "Ross and Staw (1986) show why: determinants change over time. Phase one is project economics. Phase two is psychological and social forces. Phase three adds organisational and political entrenchment, so the project survives even when everyone can see the economics are hopeless. The temporal model is the part to remember: the same project is first an investment decision, then a face-saving decision, then a political coalition that cannot be dismantled."
      ],
      parts: [
        "<b>Responsibility:</b> personal ownership of the failure starts the spiral.",
        "<b>Retrospective rationality:</b> past choices are reinterpreted as correct.",
        "<b>Prospective rationality:</b> the next investment is framed as still promising.",
        "<b>Temporal shift:</b> economics, then psychology, then organisational politics."
      ],
      fig: `<svg viewBox='0 0 660 190' role='img' aria-label='The temporal model of escalation'>
        <defs><marker id='x1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>
        <rect x='8' y='30' width='190' height='86' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='103' y='56' font-size='11.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Phase 1</text>
        <text x='103' y='76' font-size='10.5' fill='#33404f' text-anchor='middle'>project economics</text>
        <text x='103' y='94' font-size='10' fill='#5d6875' text-anchor='middle'>is the forecast still good?</text>

        <rect x='234' y='30' width='190' height='86' rx='9' fill='#f7ebd3' stroke='#d9b26a'/>
        <text x='329' y='56' font-size='11.5' font-weight='700' fill='#7a4d0b' text-anchor='middle'>Phase 2</text>
        <text x='329' y='76' font-size='10.5' fill='#8a5a10' text-anchor='middle'>psychological and social</text>
        <text x='329' y='94' font-size='10' fill='#8a5a10' text-anchor='middle'>face, consistency, justification</text>

        <rect x='460' y='30' width='190' height='86' rx='9' fill='#f5e1dc' stroke='#c98d81'/>
        <text x='555' y='56' font-size='11.5' font-weight='700' fill='#96392f' text-anchor='middle'>Phase 3</text>
        <text x='555' y='76' font-size='10.5' fill='#96392f' text-anchor='middle'>organisational and political</text>
        <text x='555' y='94' font-size='10' fill='#96392f' text-anchor='middle'>entrenchment, coalition, reputation</text>

        <path d='M202 73 L229 73' stroke='#5d6875' stroke-width='1.3' marker-end='url(#x1)'/>
        <path d='M428 73 L455 73' stroke='#5d6875' stroke-width='1.3' marker-end='url(#x1)'/>
        <text x='330' y='150' font-size='11' fill='#5d6875' text-anchor='middle'>Expo 86: 78 million and a 6 million worst case became 1.5 billion and a 311 million deficit</text>
        <text x='330' y='170' font-size='10.5' fill='#5d6875' text-anchor='middle'>the question changes from whether to continue to who would have to admit the mistake</text>
      </svg>`,
      q: {
        q: "In the temporal model of Expo 86, determinants shift from...",
        opts: ["politics to economics", "project economics to psychology, then to organisational politics", "psychology to economics", "nothing changes over time"],
        a: 1,
        why: "Phase one is project economics, phase two adds psychological and social forces, and phase three adds organisational and political entrenchment."
      }
    },
    {
      t: "Escalation versus BTOF",
      lesson: [
        "The two theories make contrasting predictions after poor performance. BTOF says performance below the aspiration level triggers problemistic search, so the firm looks for alternatives and adjusts strategy. Escalation theory says negative feedback can increase commitment to the existing course, because decision-makers justify previous investments and avoid admitting failure.",
        "The reconciliation is conditional, and this is the exam-style move. Ask whether the decision-maker is personally responsible for the failure, because self-justification needs responsibility. Ask whether the decision is reversible. Ask whether the shortfall is far below or only near the aspiration level. Ask which level dominates at that point in time: individual psychology early, organisational and political entrenchment later, as the temporal model shows.",
        "A one-sentence answer: both agree that poor performance is the trigger, but they disagree about the response, and the conditions that decide between them are responsibility, reversibility, the size of the shortfall, and time."
      ],
      parts: [
        "<b>BTOF:</b> underperformance triggers problemistic search.",
        "<b>Escalation:</b> negative feedback can increase commitment.",
        "<b>Conditions for escalation:</b> personal responsibility, low reversibility, severe shortfall.",
        "<b>Conditions for search:</b> diffuse responsibility, reversibility, shortfall near aspiration."
      ],
      q: {
        q: "When do the two theories point toward escalation rather than search?",
        opts: ["Diffuse responsibility and an easily reversible decision", "Personal responsibility, a hard-to-reverse decision and a severe shortfall", "A small shortfall and no feedback", "A new manager and a rising aspiration level"],
        a: 1,
        why: "Self-justification needs personal responsibility. Low reversibility and a severe shortfall make persistence more likely, especially once political entrenchment takes over."
      }
    }
  ],
  terms: [
    ["Escalation of commitment", "Persisting with, or increasing, investment in a failing course of action."],
    ["Self-justification", "Defending earlier decisions by committing further, to protect competence and self-image."],
    ["Biased information processing", "Discounting or reinterpreting negative feedback."],
    ["Consistency norm", "The personal and social pressure to stay with a publicly stated course."],
    ["Retrospective rationality", "Reinterpreting past decisions as having been correct."],
    ["Temporal model", "Determinants shift from project economics to psychology, then to organisational politics."]
  ],
  hook: "Escalation versus BTOF is a comparison waiting to happen. Agree on the trigger, disagree on the response, then list the conditions that decide between them."
},
{
  id: "bacharach",
  num: 12,
  title: "Bacharach: evaluating a theory",
  subtitle: "Not a theory. The checklist you apply to every other theory",
  short: "Bacharach",
  weight: "Medium",
  idea: "A theory is a statement of relations among constructs, with assumptions and boundary conditions that make it testable. Bacharach does not explain organisations. He tells you how to judge whether an explanation is a theory at all.",
  steps: [
    {
      t: "What a theory is",
      lesson: [
        "Bacharach (1989, p. 496) defines a theory as a statement of relations among concepts within a set of boundary assumptions and constraints. The course uses that sentence as a tool, not as a quotation to recite. It has four parts, and you should be able to point to each one in any theory you read.",
        "The four parts are the constructs, the relations and the mechanism that connects them, the assumptions the argument quietly relies on, and the boundary conditions that say where it should hold. A theory without a mechanism is only a correlation. A theory without boundary conditions is only an opinion.",
        "The professor was explicit that this is not one of the theories of the course. It is something to have in mind. When an exam question says 'evaluate' or 'is this a theory', this is the checklist you run."
      ],
      parts: [
        "<b>Constructs:</b> the things the theory talks about, defined precisely enough to be observed.",
        "<b>Relations and mechanism:</b> not just that X and Y move together, but why X produces Y.",
        "<b>Assumptions:</b> the premises underneath, such as bounded rationality or the desire to survive.",
        "<b>Boundary conditions:</b> where the claim should hold, and where it should not."
      ],
      fig: `<svg viewBox='0 0 660 210' role='img' aria-label='The four elements of a theory'>
        <rect x='252' y='76' width='156' height='58' rx='10' fill='#1b2430'/>
        <text x='330' y='100' font-size='12.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>A theory</text>
        <text x='330' y='120' font-size='10' fill='#c9d2db' text-anchor='middle'>a testable statement</text>

        <rect x='170' y='8' width='320' height='44' rx='8' fill='#e2efec' stroke='#0e5a54'/>
        <text x='330' y='26' font-size='11' font-weight='700' fill='#0b4540' text-anchor='middle'>Constructs</text>
        <text x='330' y='42' font-size='10' fill='#33404f' text-anchor='middle'>the things it talks about</text>

        <rect x='6' y='86' width='220' height='60' rx='8' fill='#f7ebd3' stroke='#d9b26a'/>
        <text x='116' y='108' font-size='11' font-weight='700' fill='#7a4d0b' text-anchor='middle'>Relations and mechanism</text>
        <text x='116' y='126' font-size='10' fill='#8a5a10' text-anchor='middle'>why X produces Y</text>

        <rect x='434' y='86' width='220' height='60' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='544' y='108' font-size='11' font-weight='700' fill='#1b2430' text-anchor='middle'>Assumptions</text>
        <text x='544' y='126' font-size='10' fill='#5d6875' text-anchor='middle'>the premises underneath</text>

        <rect x='170' y='158' width='320' height='44' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>
        <text x='330' y='176' font-size='11' font-weight='700' fill='#1b2430' text-anchor='middle'>Boundary conditions</text>
        <text x='330' y='192' font-size='10' fill='#5d6875' text-anchor='middle'>where it holds, and where it fails</text>

        <line x1='330' y1='52' x2='330' y2='72' stroke='#0e5a54' stroke-width='1.4'/>
        <line x1='226' y1='116' x2='248' y2='108' stroke='#a96e14' stroke-width='1.4'/>
        <line x1='434' y1='108' x2='412' y2='108' stroke='#5d6875' stroke-width='1.4'/>
        <line x1='330' y1='138' x2='330' y2='154' stroke='#5d6875' stroke-width='1.4'/>
      </svg>`,
      q: {
        q: "Which of these is not one of Bacharach's four elements of a theory?",
        opts: ["Constructs", "Mechanisms", "Sample size", "Boundary conditions"],
        a: 2,
        why: "Sample size is an empirical design choice. The four elements are constructs, relations and mechanisms, assumptions, and boundary conditions."
      }
    },
    {
      t: "The test he actually applies",
      lesson: [
        "The practical test is two questions. When would this be false? And what would you observe if it were true? If you cannot answer the first, you have a vocabulary. If you cannot answer the second, you have an opinion.",
        "His everyday example makes the difference concrete. 'People buy things they like' is not a theory. 'People buy the option they expect to regret least, which is why they prefer a guaranteed small loss to a probable large one' is closer: it names a mechanism, assumes people anticipate regret, and predicts something you can check, including the case where the prediction fails.",
        "Falsifiability follows from this. A theory can be rejected, never confirmed. If you derive hypotheses from a theory and every hypothesis is supported, the most you can say is that the findings are consistent with the theory's predictions. You cannot say the theory is true."
      ],
      parts: [
        "<b>Question one:</b> when would this be false?",
        "<b>Question two:</b> what would you observe if it were true?",
        "<b>No mechanism:</b> you have a vocabulary, not a theory.",
        "<b>No observable prediction:</b> you have an opinion, not a theory."
      ],
      q: {
        q: "Which statement matches the course's view of falsifiability?",
        opts: ["Enough supporting studies can confirm a theory", "A theory can be rejected but never confirmed", "Falsifiability means the theory is false", "Only quantitative theories can be falsified"],
        a: 1,
        why: "Support means the findings are consistent with the theory. It does not prove the theory. The theory can only be rejected."
      }
    },
    {
      t: "Constructs, variables, propositions, hypotheses",
      lesson: [
        "Both a proposition and a hypothesis state a relation among concepts. The difference is what the relation is made of. A hypothesis relates variables that can be measured. A proposition relates constructs, which are abstract and cannot be observed directly.",
        "In an empirical paper you write hypotheses and test them. In a conceptual or review paper, especially in the Academy of Management Review tradition, you see propositions, because the purpose is to build or extend theory rather than to test it. The institutional theory papers in this course are full of propositions for exactly that reason.",
        "A construct is abstract. Uncertainty is the example he kept returning to: everybody uses the word, but it has no single measurement. A variable is the measurable, operationalised form. The step from construct to variable is operationalisation, and it is where a lot of research quality is decided."
      ],
      parts: [
        "<b>Construct:</b> abstract, not directly observable, such as uncertainty or legitimacy.",
        "<b>Variable:</b> the measurable, operationalised form of a construct.",
        "<b>Proposition:</b> a relation among constructs, used in theory-building.",
        "<b>Hypothesis:</b> a relation among measurable variables, used in testing."
      ],
      q: {
        q: "A hypothesis differs from a proposition because a hypothesis...",
        opts: ["relates measurable variables", "is always true", "contains no assumptions", "cannot be tested"],
        a: 0,
        why: "A hypothesis relates measurable variables. A proposition relates abstract constructs, which is why theory-building papers use propositions."
      }
    },
    {
      t: "Two criteria and three routes to a contribution",
      lesson: [
        "A good theory has to be falsifiable and useful. Utility matters because this is a business school: the constructs should speak to management, and the more areas the theory can be applied to, the more universal and the better it is.",
        "There are three routes to a theoretical contribution, and they sit on a continuum from incremental to radical. First, apply an existing theory to a new context. Second, complete the theory by adding a dimension, a mechanism, or a boundary condition. Third, challenge or relax an assumption.",
        "He illustrated each route with his own work. Applying resource dependence theory to disaster relief exposed a gap: some local organisations with fewer resources performed better than the large, well-funded ones. Splitting uncertainty into state and response uncertainty completed the theory. The one-person AI company, one person plus virtual workers, challenges assumptions about employees, hierarchy and coordination costs that most organisation theories were built on."
      ],
      parts: [
        "<b>Apply:</b> borrow the mechanism in a new setting.",
        "<b>Complete:</b> add a dimension, mechanism or boundary condition.",
        "<b>Challenge:</b> attack an assumption, the richest but most demanding route.",
        "<b>Two criteria:</b> falsifiable and useful."
      ],
      q: {
        q: "Splitting uncertainty into state and response uncertainty is which route to a contribution?",
        opts: ["Apply", "Complete", "Challenge", "None of them"],
        a: 1,
        why: "Adding a dimension to an existing construct completes the theory. Applying it to a new setting would be the first route."
      }
    },
    {
      t: "Not a theory: how to use it in the exam",
      lesson: [
        "The professor said it directly: Bacharach is not one of the theories, it is something to have in mind. That distinction is examinable. If a question asks you to explain institutional theory, do not spend a paragraph on Bacharach. If a question asks whether upper echelons is really a theory, or asks you to evaluate an argument, Bacharach is exactly what you need.",
        "Use it as a checklist with three moves. Name the constructs and check that they are defined. Name the mechanism and check that it is more than a correlation. Name the boundary conditions and check that the theory says where it stops.",
        "The habits to avoid are equally clear. Do not write that a theory is confirmed. Do not treat a construct as a variable without saying how it was operationalised. Do not offer a list of generic weaknesses when the question asks for a critique. One assumption, one case where it fails, one repair."
      ],
      parts: [
        "<b>Not a theory:</b> a standard for judging theories, not a rival to them.",
        "<b>Three moves:</b> constructs, mechanism, boundary conditions.",
        "<b>In a critique:</b> one assumption, a failing case, a repair.",
        "<b>Language:</b> consistent with, not confirmed."
      ],
      q: {
        q: "How should you treat Bacharach in the exam?",
        opts: ["As one of the substantive theories to apply to a case", "As a checklist for judging a theory, not as a theory of organisation", "As a theory of bureaucracy", "As an empirical finding about universities"],
        a: 1,
        why: "He said it is not a theory but something to have in mind. Use it when a question asks you to evaluate or to say what counts as a theory."
      }
    }
  ],
  terms: [
    ["Theory", "A statement of relations among constructs, with assumptions and boundary conditions that make it testable (Bacharach 1989)."],
    ["Construct", "An abstract concept that cannot be observed directly, such as uncertainty or legitimacy."],
    ["Variable", "The measurable, operationalised form of a construct."],
    ["Proposition", "A statement relating abstract constructs, typical of theory-building papers."],
    ["Hypothesis", "A testable statement relating measurable variables."],
    ["Falsifiability", "A theory can be rejected, never confirmed. It must forbid some observation."],
    ["Boundary conditions", "The situations in which the theory is claimed to hold, and where it stops predicting."]
  ],
  hook: "Easy-question territory when it appears. 'What is a theory, in Bacharach's sense?' Answer in one sentence, list the four elements, and stop. Then use it as the checklist for any critique question."
}
);
