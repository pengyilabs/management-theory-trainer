/* Teaching content, part B: modules 7 to 12. */
window.MODULES = (window.MODULES || []).concat(
[
  {
    "id": "behavioral",
    "num": 7,
    "paper": "S6 · Cyert and March",
    "title": "Behavioral theory of the firm",
    "subtitle": "Coalitions, quasi-resolution, uncertainty, and problemistic search",
    "short": "Behavioral theory",
    "weight": "High",
    "idea": "The firm is a coalition of subunits with conflicting goals, so it cannot maximise one objective. It satisfies, sequences attention, avoids uncertainty, and searches near its current solution.",
    "steps": [
      {
        "t": "The firm is a coalition",
        "lesson": [
          "Cyert and March challenge the economic picture of the firm as a unitary actor maximising profit. An organisation is a coalition of participants: departments, managers, employees, shareholders, suppliers, customers, sometimes regulators or the media. Each has its own goals, and the goals are only partly compatible.",
          "There is therefore no single maximand. Goals are the outcome of a political process, and they change when participants enter or leave. His example: a manager whose goal was market share is replaced by one whose goal is profit, and the objective function changes without anything changing in the environment.",
          "The football case makes it concrete. A star player wants to play every match. The coach wants to choose on form and tactics. The club can sell the player, let the coach go, or accommodate both. The third option is what happened. None of the three maximises anything. Conflict inside a coalition is not resolved, it is contained."
        ],
        "parts": [
          "<b>Coalition:</b> departments, managers, employees, owners, suppliers, customers.",
          "<b>Partly conflicting goals:</b> the goals coexist, they do not merge.",
          "<b>No single maximand:</b> profit cannot stand in for everything.",
          "<b>Goals are political:</b> they shift when participants change."
        ],
        "q": {
          "q": "Why can the firm not maximise a single objective, according to Cyert and March?",
          "opts": [
            "Because goals are set by the market",
            "Because the firm is a coalition with partly conflicting goals",
            "Because managers are irrational",
            "Because contracts are incomplete"
          ],
          "a": 1,
          "why": "The coalition has no shared maximand. Goals are the outcome of a political process among participants with different priorities."
        }
      },
      {
        "t": "Quasi-resolution of conflict",
        "lesson": [
          "The first relational concept has three mechanisms working together. Local rationality: each department reasons rationally about its own goal, so production optimises cost, sales optimises revenue, finance optimises cash. Their goals are not wrong, they are local.",
          "Acceptable-level decision rules: because the goals cannot all be maximised, the organisation looks for an outcome that clears each subunit's minimum rather than an optimum for any one of them.",
          "Sequential attention: the organisation attends to one goal at a time, in order, and the order shifts as problems arise. This is why a firm can spend a year cutting costs and then, after a quality crisis, spend the next year on quality. It did not change its mind about the trade-off. Attention moved."
        ],
        "parts": [
          "<b>Local rationality:</b> each unit is rational about its own goal.",
          "<b>Acceptable levels:</b> clear every subunit's minimum, do not maximise one.",
          "<b>Sequential attention:</b> one goal at a time, with the order set by problems.",
          "<b>The name:</b> conflict is quasi-resolved, which means contained rather than solved."
        ],
        "fig": "<svg viewBox='0 0 660 180' role='img' aria-label='Quasi-resolution of conflict'>\n        <defs><marker id='b1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='10' y='20' width='186' height='46' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='24' y='40' font-size='11' font-weight='700' fill='#1b2430'>Local rationality</text>\n        <text x='24' y='56' font-size='10' fill='#5d6875'>each unit optimises its own goal</text>\n\n        <rect x='10' y='76' width='186' height='46' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='24' y='96' font-size='11' font-weight='700' fill='#1b2430'>Acceptable levels</text>\n        <text x='24' y='112' font-size='10' fill='#5d6875'>clear every minimum, not one max</text>\n\n        <rect x='10' y='132' width='186' height='40' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='24' y='156' font-size='11' font-weight='700' fill='#1b2430'>Sequential attention</text>\n\n        <path d='M200 43 L262 80' stroke='#5d6875' stroke-width='1.2' marker-end='url(#b1)'/>\n        <path d='M200 99 L262 96' stroke='#5d6875' stroke-width='1.2' marker-end='url(#b1)'/>\n        <path d='M200 152 L262 112' stroke='#5d6875' stroke-width='1.2' marker-end='url(#b1)'/>\n\n        <rect x='268' y='58' width='170' height='82' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='353' y='86' font-size='12' font-weight='700' fill='#0b4540' text-anchor='middle'>Conflict contained</text>\n        <text x='353' y='106' font-size='10.5' fill='#33404f' text-anchor='middle'>the coalition keeps going</text>\n        <text x='353' y='124' font-size='10.5' fill='#33404f' text-anchor='middle'>without agreeing on one goal</text>\n\n        <path d='M442 99 L508 99' stroke='#5d6875' stroke-width='1.2' marker-end='url(#b1)'/>\n        <rect x='514' y='58' width='138' height='82' rx='9' fill='#1b2430'/>\n        <text x='583' y='86' font-size='11.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Satisfying</text>\n        <text x='583' y='106' font-size='10.5' fill='#c9d2db' text-anchor='middle'>outcomes above</text>\n        <text x='583' y='122' font-size='10.5' fill='#c9d2db' text-anchor='middle'>every minimum</text>\n      </svg>",
        "q": {
          "q": "Which of these is one of the three mechanisms of quasi-resolution?",
          "opts": [
            "Sequential attention",
            "Asset specificity",
            "Mimetic isomorphism",
            "Discounting future cash"
          ],
          "a": 0,
          "why": "The three are local rationality, acceptable-level rules and sequential attention. The others belong to TCE and institutional theory."
        },
        "slide": {
          "src": "assets/slides/btof-quasi.jpg",
          "label": "Session 6 · slide 17"
        }
      },
      {
        "t": "Uncertainty avoidance, and the difference from risk",
        "lesson": [
          "Risk describes a situation where you know the probability distribution of outcomes even if you do not know the outcome. His attendance gamble: eleven sessions, roll taken twice at random, so skipping one gives a 2 in 11 chance of being caught, about 18 per cent. You know the distribution, so the decision is about how much risk to accept.",
          "Uncertainty is different: the distribution itself is unknown. A new virus whose transmission route is not understood, or a digital transformation whose success depends on which executives remain. You cannot assign probabilities because you do not know the state space.",
          "Organisations will usually take risk, because without risk there is no business. They are less willing to operate under high uncertainty, because the probability of eventual failure cannot be bounded. So they convert uncertainty into risk or avoid it. Cyert and March give mechanisms. Shorten the feedback cycle: monthly reporting, quarterly targets, staged investment, two-week releases. Negotiate the environment: long-term contracts, alliances, lobbying. Buffer: inventory, reserve capacity, slack. The cost is short-termism. If a professor is evaluated every year on papers published, the rational response is one or two papers a year, which selects against the five-year project. His line: one hundred bad papers do not sum up to one good paper."
        ],
        "parts": [
          "<b>Risk:</b> the distribution is known, so probabilities can be assigned.",
          "<b>Uncertainty:</b> the distribution itself is unknown.",
          "<b>Conversion:</b> shorten feedback, negotiate the environment, buffer.",
          "<b>The cost:</b> short-termism, which selects against long projects."
        ],
        "q": {
          "q": "Risk differs from uncertainty because risk...",
          "opts": [
            "has a known probability distribution",
            "cannot be measured",
            "only exists in markets",
            "always leads to escalation"
          ],
          "a": 0,
          "why": "With risk you know the distribution. With uncertainty the distribution itself is unknown, so you cannot assign probabilities."
        }
      },
      {
        "t": "Problemistic search and learning",
        "lesson": [
          "Problemistic search has three properties. It is motivated: triggered by a problem, normally performance below the aspiration level. A comfortable firm does not search. It is simple-minded: it begins near the current solution rather than scanning the whole space. It is biased: what managers look for depends on their training and experience.",
          "His running example was a rejected paper. The first response is not to rethink the research programme but to submit the same paper, or a slightly modified one, to another journal. Only after repeated failure does search move further away. The sequence predicts escalation: local search keeps the organisation in a failing neighbourhood until accumulated failure forces distant search.",
          "Learning is three rules. Goals adapt after performance. Attention rules adapt, so the organisation attends to goals it can see itself reaching. Search rules adapt, so a search that worked is repeated and one that failed is eventually abandoned. The aspiration level is a blend of the industry average and the organisation's own past performance, weighted toward recent experience."
        ],
        "parts": [
          "<b>Motivated:</b> triggered by performance below aspiration.",
          "<b>Simple-minded:</b> starts near the current solution.",
          "<b>Biased:</b> shaped by the training and experience of the searcher.",
          "<b>Learning:</b> goals, attention and search rules all adapt after results."
        ],
        "fig": "<svg viewBox='0 0 660 200' role='img' aria-label='Problemistic search loop'>\n        <defs><marker id='b2' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='8' y='18' width='172' height='54' rx='9' fill='#f7ebd3' stroke='#d9b26a'/>\n        <text x='94' y='40' font-size='11' font-weight='700' fill='#7a4d0b' text-anchor='middle'>Below aspiration</text>\n        <text x='94' y='58' font-size='10' fill='#8a5a10' text-anchor='middle'>a problem appears</text>\n\n        <rect x='216' y='18' width='172' height='54' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='302' y='40' font-size='11' font-weight='700' fill='#1b2430' text-anchor='middle'>Search nearby</text>\n        <text x='302' y='58' font-size='10' fill='#5d6875' text-anchor='middle'>the same paper, another journal</text>\n\n        <rect x='424' y='18' width='172' height='54' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='510' y='40' font-size='11' font-weight='700' fill='#1b2430' text-anchor='middle'>Works?</text>\n        <text x='510' y='58' font-size='10' fill='#5d6875' text-anchor='middle'>above the aspiration again</text>\n\n        <path d='M184 45 L211 45' stroke='#5d6875' stroke-width='1.3' marker-end='url(#b2)'/>\n        <path d='M392 45 L419 45' stroke='#5d6875' stroke-width='1.3' marker-end='url(#b2)'/>\n\n        <rect x='424' y='112' width='172' height='54' rx='9' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='510' y='134' font-size='11' font-weight='700' fill='#0b4540' text-anchor='middle'>Adopt, raise aspiration</text>\n        <text x='510' y='152' font-size='10' fill='#33404f' text-anchor='middle'>keep the search rule that worked</text>\n        <path d='M510 76 L510 107' stroke='#0e5a54' stroke-width='1.3' marker-end='url(#b2)'/>\n        <text x='520' y='94' font-size='10' fill='#0e5a54'>yes</text>\n\n        <path d='M510 166 C 400 190, 302 190, 302 78' stroke='#96392f' stroke-width='1.3' fill='none' marker-end='url(#b2)'/>\n        <text x='340' y='188' font-size='10' fill='#96392f'>no: search further, and search rules slowly change</text>\n      </svg>",
        "q": {
          "q": "Problemistic search is...",
          "opts": [
            "motivated, local and biased",
            "random and exhaustive",
            "driven by slack resources",
            "always distant from the current solution"
          ],
          "a": 0,
          "why": "It is triggered by underperformance, starts near the current solution and is shaped by the searcher's experience. That is why firms stay in a failing neighbourhood too long."
        },
        "slide": {
          "src": "assets/slides/btof-search.jpg",
          "label": "Session 6 · slide 20"
        }
      }
    ],
    "terms": [
      [
        "Coalition",
        "The subunits and stakeholders that make up the firm, with partly conflicting goals."
      ],
      [
        "Quasi-resolution of conflict",
        "Local rationality, acceptable-level decision rules, and sequential attention."
      ],
      [
        "Sequential attention",
        "Attending to one goal at a time, with the order shifting as problems arise."
      ],
      [
        "Uncertainty avoidance",
        "Shortening feedback, negotiating the environment, or buffering so prediction matters less."
      ],
      [
        "Problemistic search",
        "Search triggered by underperformance, local to the current solution and biased by experience."
      ],
      [
        "Aspiration level",
        "A blend of industry average and own past performance that defines success."
      ]
    ],
    "hook": "BTOF versus goal setting: goals as an outcome of a coalition versus goals as a performance lever. Name the shared vocabulary first, then the different mechanism.",
    "overview": {
      "plain": [
        "The firm is not a single brain maximising profit. It is a coalition of departments, managers, employees, owners and outsiders, each with its own goals. Those goals are only partly compatible.",
        "So the firm cannot maximise one objective. It resolves conflict by local rules, by attending to one goal at a time, and by accepting 'good enough'. It avoids uncertainty, and when performance falls short it searches for a solution near the problem."
      ],
      "example": "A football club has a star player who wants to play every match and a coach who wants to pick on form. The club can sell the player, change the coach, or accommodate both. It accommodates both. No one is maximising anything.",
      "fig": "<svg viewBox='0 0 720 206' role='img' aria-label='The behavioral firm as a coalition that satisfies and searches'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='20' y='64' width='124' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='82' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#7a4d0b'>Coalition</text><text x='82' y='108' text-anchor='middle' font-size='8.2' fill='#8a5a10'>many interests</text><path d='M144 104 L159 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='159' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='221' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Conflicting goals</text><text x='221' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>no single</text><text x='221' y='120' text-anchor='middle' font-size='8.2' fill='#33404f'>maximand</text><path d='M283 104 L298 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='298' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='360' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Quasi-resolution</text><text x='360' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>local rules,</text><text x='360' y='120' text-anchor='middle' font-size='8.2' fill='#33404f'>attention</text><path d='M422 104 L437 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='437' y='64' width='124' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='499' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0b4540'>Search</text><text x='499' y='108' text-anchor='middle' font-size='8.2' fill='#33404f'>near the problem</text><path d='M561 104 L576 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='576' y='64' width='124' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='638' y='90' text-anchor='middle' font-size='10.5' font-weight='700' fill='#f5f1e8'>Learning</text><text x='638' y='108' text-anchor='middle' font-size='8.2' fill='#c9d2db'>adapt slowly</text><path d='M638 144 L638 174 L82 174 L82 144' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><text x='360' y='192' text-anchor='middle' font-size='9' fill='#5b6672'>learning feeds back into the next decision</text></svg>"
    }
  },
  {
    "id": "echelons",
    "num": 8,
    "paper": "S7.1 · Hambrick (1984)",
    "title": "Upper echelons: the 1984 paper",
    "subtitle": "The top team's backgrounds as a filter on what the firm notices",
    "short": "Upper echelons 1984",
    "weight": "High",
    "idea": "Organisational outcomes are partially predicted by the backgrounds of top managers, because those backgrounds filter what executives notice, interpret and choose.",
    "steps": [
      {
        "t": "The claim, and the word partially",
        "lesson": [
          "Hambrick and Mason (1984) reacted against views that treat organisations as swept along by environment-level forces with managers having little room to matter. Their claim: organisational outcomes, strategic choices and performance, are partially predicted by the background characteristics of top managers.",
          "The word partially carries the weight. The claim is not that leaders alone determine outcomes. It is that when you hold the environment constant, who sits at the top shifts what the firm notices and chooses.",
          "The idea began with an observation. Hambrick, then a first-year PhD student, read a Fortune feature that profiled CEOs alongside their firms' performance, and asked why a business magazine would think CEO backgrounds were worth reporting. That question became the paper."
        ],
        "parts": [
          "<b>Claim:</b> outcomes are partially predicted by top managers' backgrounds.",
          "<b>Partially:</b> environment and other factors also matter.",
          "<b>Comparison:</b> hold the environment constant and the top team still shifts choices.",
          "<b>Origin:</b> a magazine profile of CEOs, and a question about why it mattered."
        ],
        "q": {
          "q": "The word 'partially' in the claim means...",
          "opts": [
            "the effect is small and unimportant",
            "environment and other factors also matter",
            "only CEOs matter",
            "the theory cannot be tested"
          ],
          "a": 1,
          "why": "Outcomes are partially predicted by top managers. The theory does not claim leaders alone determine outcomes."
        },
        "slide": {
          "src": "assets/slides/echelons-framework.jpg",
          "label": "Session 7 · slide 5"
        }
      },
      {
        "t": "The filter pipeline",
        "lesson": [
          "The mechanism is what makes this a theory rather than a correlation. Observable characteristics stand in for unobservable cognitive base and values. Those filters shape how executives see the environment, the filtered view drives strategic choice, and strategic choice drives performance.",
          "The pipeline has four stages. Limited field of vision: of all the stimuli reaching an executive, only some are visible. His example: a Chinese CEO with no foreign-language background faces 100 pieces of information, 30 of them in French, so those 30 are simply not in the field of vision, leaving 70. Selective perception: among the visible items, attention goes to some and not others. Interpretation: the same item means different things to different people, so a US-China technology conflict is bad news for a Chinese firm and an opportunity for a firm in Singapore. Then the interpreted information reaches strategic choice, where it can still be rejected.",
          "This is bounded rationality all the way down. Filtering is not a bias to be corrected. It is the only way decisions get made."
        ],
        "parts": [
          "<b>Proxy:</b> observable background stands in for cognitive base and values.",
          "<b>Field of vision:</b> only some stimuli are visible at all.",
          "<b>Perception and interpretation:</b> visible items are selected and given meaning.",
          "<b>Choice:</b> the interpreted view reaches strategy, where it can still be rejected."
        ],
        "fig": "<svg viewBox='0 0 660 180' role='img' aria-label='The upper echelons filter pipeline'>\n        <defs><marker id='e1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='6' y='56' width='112' height='66' rx='8' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='62' y='78' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Backgrounds</text>\n        <text x='62' y='94' font-size='9.5' fill='#33404f' text-anchor='middle'>age, tenure,</text>\n        <text x='62' y='108' font-size='9.5' fill='#33404f' text-anchor='middle'>education, track</text>\n\n        <rect x='140' y='56' width='112' height='66' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='196' y='82' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Cognitive base</text>\n        <text x='196' y='98' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>and values</text>\n\n        <rect x='274' y='44' width='128' height='90' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='338' y='66' font-size='10' font-weight='700' fill='#1b2430' text-anchor='middle'>Field of vision</text>\n        <text x='338' y='82' font-size='10' fill='#5d6875' text-anchor='middle'>selective perception</text>\n        <text x='338' y='98' font-size='10' fill='#5d6875' text-anchor='middle'>interpretation</text>\n        <text x='338' y='118' font-size='9.5' fill='#5d6875' text-anchor='middle'>100 items, 30 in French</text>\n\n        <rect x='424' y='56' width='112' height='66' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='480' y='84' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Strategic</text>\n        <text x='480' y='100' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>choice</text>\n\n        <rect x='558' y='56' width='96' height='66' rx='8' fill='#1b2430'/>\n        <text x='606' y='84' font-size='10.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Firm</text>\n        <text x='606' y='100' font-size='10.5' fill='#f5f1e8' text-anchor='middle'>outcomes</text>\n\n        <path d='M120 89 L135 89' stroke='#5d6875' stroke-width='1.2' marker-end='url(#e1)'/>\n        <path d='M254 89 L269 89' stroke='#5d6875' stroke-width='1.2' marker-end='url(#e1)'/>\n        <path d='M404 89 L419 89' stroke='#5d6875' stroke-width='1.2' marker-end='url(#e1)'/>\n        <path d='M538 89 L553 89' stroke='#5d6875' stroke-width='1.2' marker-end='url(#e1)'/>\n        <text x='330' y='166' font-size='10.5' fill='#5d6875' text-anchor='middle'>bounded rationality all the way down: filtering is how decisions get made, not a bias to remove</text>\n      </svg>",
        "q": {
          "q": "The mechanism in upper echelons theory is...",
          "opts": [
            "information filtering under bounded rationality",
            "resource dependence",
            "asset specificity",
            "mimetic isomorphism"
          ],
          "a": 0,
          "why": "Backgrounds proxy for cognitive base and values, which filter what executives see, how they interpret it, and what they choose."
        },
        "slide": {
          "src": "assets/slides/echelons-filter.jpg",
          "label": "Session 7 · slide 6"
        }
      },
      {
        "t": "The team, not the hero",
        "lesson": [
          "The paper shifts the unit of analysis from the chief executive to the top management team. The CEO shares tasks and power with other executives, so a model containing only the CEO misses the composition effect. A CEO without a production background may still move the firm toward production if the team around him is production-oriented.",
          "The board is a separate layer. Ownership and management are distinct: shareholders, often represented by the board, appoint and can replace professional managers, while the TMT runs the firm. Jack Welch lasted about two decades at GE because removing a CEO with that much accumulated power and firm-specific knowledge is costly. Manchester United changes managers almost every year when performance falls, and the owner, not the manager, makes that call."
        ],
        "parts": [
          "<b>Unit of analysis:</b> the top management team, not the CEO alone.",
          "<b>Composition effect:</b> a production-oriented team pulls even a non-production CEO.",
          "<b>Board layer:</b> owners appoint and can replace managers.",
          "<b>Implication:</b> study the team's profile, not just the leader's biography."
        ],
        "q": {
          "q": "The unit of analysis in upper echelons theory is...",
          "opts": [
            "the CEO alone",
            "the top management team",
            "the board of directors",
            "the industry"
          ],
          "a": 1,
          "why": "The paper shifts from the chief executive to the team, because the CEO shares tasks and power with the other executives."
        }
      },
      {
        "t": "Proxies, and why they are noisy",
        "lesson": [
          "Cognitive base and values are not directly observable, and no board runs a psychological test on a CEO candidate. So the theory uses observable proxies: age, functional track, other career experiences, education, socioeconomic roots, and group characteristics of the team. Each is a noisy indicator, and the authors acknowledge the noise.",
          "The defence is practical: these variables are available in archival data, can be coded consistently across firms, and correlate with the underlying dispositions. Younger CEOs tend to be more flexible and willing to take bets, older CEOs more conservative, but that is a tendency, not a law.",
          "The methodological consequence: do not treat one demographic variable as the construct itself. Ask which characteristic is theoretically linked to the specific decision, then interpret the coefficient as a proxy effect."
        ],
        "parts": [
          "<b>Proxies:</b> age, functional track, career experience, education, socioeconomic roots.",
          "<b>Why proxies:</b> the real constructs are unobservable.",
          "<b>The cost:</b> every proxy is noisy and correlates only partly.",
          "<b>The discipline:</b> justify why this proxy is linked to this decision."
        ],
        "q": {
          "q": "Why does the theory use age, education and functional track?",
          "opts": [
            "They are the constructs themselves",
            "They are observable proxies for cognitive base and values",
            "They directly cause firm performance",
            "They are easy to manipulate"
          ],
          "a": 1,
          "why": "Cognitive base and values cannot be observed, so the theory uses archival proxies that correlate with them, and admits the noise."
        }
      }
    ],
    "terms": [
      [
        "Upper echelons",
        "The top team's characteristics as filters on organisational choice and performance."
      ],
      [
        "Top management team",
        "The small group of senior executives who share strategic decision rights with the CEO."
      ],
      [
        "Cognitive base and values",
        "The unobservable dispositions that proxies such as age and education stand in for."
      ],
      [
        "Limited field of vision",
        "The subset of stimuli an executive can even see."
      ],
      [
        "Selective perception",
        "Attending to some visible signals and not others."
      ],
      [
        "Managerial discretion",
        "How much freedom an executive actually has to act on their preferences."
      ],
      [
        "Executive job demands",
        "The number and pressure of decisions a top manager must handle."
      ],
      [
        "Behavioural integration",
        "How cohesive and cooperative the top team is."
      ]
    ],
    "hook": "This is the paper that introduced the filter. Know the mechanism, the unit of analysis, and why the proxies are noisy.",
    "overview": {
      "plain": [
        "The top team does not see the world directly. It sees it through its own backgrounds, experiences and values. Those backgrounds act as a filter: what the team notices, how it interprets it, and what it chooses to do.",
        "Upper echelons theory says firms reflect their top managers, but only partially. The team matters more than one hero, and the effect is stronger when managers have room to act."
      ],
      "example": "A CEO with a finance background inherits a firm with a strong R&D culture. Under pressure, the CEO cuts long-term research and protects the quarterly numbers. The choice is not forced by the environment. It is shaped by what the CEO notices and values.",
      "fig": "<svg viewBox='0 0 720 204' role='img' aria-label='Top team backgrounds filter choices and performance'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='323.3333333333333' y='14' width='250' height='44' rx='8' fill='#fff' stroke='#b9c4cc' stroke-dasharray='4 3'/><text x='448.3333333333333' y='32' text-anchor='middle' font-size='9' fill='#5b6672'>managerial discretion and</text><text x='448.3333333333333' y='44' text-anchor='middle' font-size='9' fill='#5b6672'>context</text><path d='M448.3333333333333 58 L448.3333333333333 98' fill='none' stroke='#5b6672' stroke-width='1.3' stroke-dasharray='4 3' marker-end='url(#ov-arrow)'/><rect x='20' y='98' width='150' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='95' y='124' text-anchor='middle' font-size='11.5' font-weight='700' fill='#7a4d0b'>Top team</text><text x='95' y='142' text-anchor='middle' font-size='8.8' fill='#8a5a10'>backgrounds, values</text><path d='M170 138 L196.66666666666666 138' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='196.66666666666666' y='98' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='271.66666666666663' y='124' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Filter</text><text x='271.66666666666663' y='142' text-anchor='middle' font-size='8.8' fill='#33404f'>what gets noticed</text><path d='M346.66666666666663 138 L373.3333333333333 138' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='373.3333333333333' y='98' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='448.3333333333333' y='124' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Choices</text><text x='448.3333333333333' y='142' text-anchor='middle' font-size='8.8' fill='#33404f'>strategy, investment</text><path d='M523.3333333333333 138 L549.9999999999999 138' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='550' y='98' width='150' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='625' y='124' text-anchor='middle' font-size='11.5' font-weight='700' fill='#f5f1e8'>Performance</text><text x='625' y='142' text-anchor='middle' font-size='8.8' fill='#c9d2db'>outcomes</text></svg>"
    }
  },
  {
    "id": "echelons-update",
    "num": 9,
    "paper": "S7.2 · Hambrick (2007)",
    "title": "Upper echelons: the 2007 update",
    "subtitle": "Moderators, and the question of whether it is a theory",
    "short": "Upper echelons 2007",
    "weight": "High",
    "idea": "The 2007 paper keeps the 1984 filter and adds the conditions: discretion, job demands, power distribution, behavioural integration and uncertainty. It turns a claim into a theory you can test.",
    "steps": [
      {
        "t": "What the 2007 update adds",
        "lesson": [
          "The 1984 paper gave the mechanism. The 2007 paper asks a different question: when should the mechanism be stronger or weaker? Its answer is a set of moderators, and that addition is the difference between a claim that executives matter and a theory that says where and how much.",
          "The update also answers the criticism that upper echelons is only a framework. If the constructs are fuzzy but the mechanism is clear and the boundary conditions are explicit, a reviewer can evaluate it. The 2007 paper supplies those boundary conditions, which is why the two papers are taught together."
        ],
        "parts": [
          "<b>1984:</b> the filter mechanism and the observable proxies.",
          "<b>2007:</b> the moderators that change the strength of the filter.",
          "<b>Why it matters:</b> a slope you can test, not just a correlation.",
          "<b>The cost:</b> the proxies remain noisy."
        ],
        "q": {
          "q": "What does the 2007 update mainly add to the 1984 paper?",
          "opts": [
            "A different unit of analysis",
            "Moderators that say when the filter matters more or less",
            "A new mechanism based on resource dependence",
            "Evidence that top managers do not matter"
          ],
          "a": 1,
          "why": "The 1984 paper gives the filter. The 2007 paper adds discretion, job demands, power distribution, behavioural integration and uncertainty, which change the strength of the effect."
        }
      },
      {
        "t": "The moderators",
        "lesson": [
          "The 1984 paper proposed the mechanism. The 2007 update adds the conditions under which it should be stronger or weaker, and these are the most useful part for designing a study.",
          "Managerial discretion: a CEO whose board requires justification for every decision, or who operates in a heavily regulated industry, has little discretion, so their characteristics matter less. Executive job demands: when a CEO must make many decisions under time pressure, filtering becomes more necessary. TMT power distribution: a powerful CEO's characteristics should dominate; a balanced team's composition should matter more. TMT behavioural integration: a cohesive team translates characteristics into action more determinately than a factional one. Environmental uncertainty is a fifth condition: the less stable the environment, the more the filter matters.",
          "These are moderators, not controls. A control absorbs variance. A moderator changes the slope you are trying to explain."
        ],
        "parts": [
          "<b>Discretion:</b> little freedom means backgrounds matter less.",
          "<b>Job demands:</b> pressure makes filtering more necessary.",
          "<b>Power distribution:</b> a dominant CEO outweighs the team.",
          "<b>Behavioural integration:</b> a cohesive team acts on its profile.",
          "<b>Uncertainty moderates:</b> unstable environments make the filter matter more."
        ],
        "q": {
          "q": "Which of these is a moderator in the 2007 update?",
          "opts": [
            "Managerial discretion",
            "Firm age",
            "Industry sales",
            "Number of employees"
          ],
          "a": 0,
          "why": "Discretion, job demands, power distribution, behavioural integration and environmental uncertainty change the strength of the filter effect."
        }
      },
      {
        "t": "Is it really a theory?",
        "lesson": [
          "Near the end he asked the question most classes avoid. His answer was candid. Most scholars treat upper echelons as a framework rather than a theory, because its constructs are fuzzy. There are countless X variables, age, gender, education, functional background, tenure, and countless Y variables, innovation, internationalisation, diversification, acquisitions.",
          "What saves it is that the mechanism is clear, information filtering under bounded rationality, and the boundary conditions are explicit. That combination is what a reviewer can evaluate. His lesson: an association is not a theory. Saying that CEO characteristics correlate with strategic action is not interesting. Explaining why, through a named mechanism, and when, through boundary conditions, is."
        ],
        "parts": [
          "<b>The criticism:</b> fuzzy constructs and an endless list of X and Y variables.",
          "<b>What saves it:</b> a named mechanism and explicit boundary conditions.",
          "<b>The lesson:</b> an association is not a theory.",
          "<b>Exam use:</b> defend it with the mechanism, not with the correlations."
        ],
        "q": {
          "q": "What saves upper echelons from being only a framework?",
          "opts": [
            "The number of variables it uses",
            "A clear mechanism and explicit boundary conditions",
            "The size of the original dataset",
            "The fame of the authors"
          ],
          "a": 1,
          "why": "The filter mechanism and the moderators make it evaluable. Without them it would be a correlation between demographics and outcomes."
        }
      }
    ],
    "terms": [
      [
        "Managerial discretion",
        "How much freedom an executive actually has to act on their preferences."
      ],
      [
        "Executive job demands",
        "The number and pressure of decisions a top manager must handle."
      ],
      [
        "Behavioural integration",
        "How cohesive and cooperative the top team is."
      ],
      [
        "Framework versus theory",
        "A framework lists variables. A theory names a mechanism and boundary conditions."
      ]
    ],
    "hook": "The comparison with the attention-based view still matters, but now the 2007 paper gives you the boundary conditions to defend upper echelons as a theory.",
    "overview": {
      "title": "What the update changes",
      "plain": [
        "The 1984 paper made a bold claim: firms are reflections of their top managers. The 2007 update asks a more careful question. When does that claim hold more strongly, and when does it fade?",
        "The answer is moderation. Executive effects are stronger when managers have discretion, when the environment is ambiguous, and when the team is not constrained by powerful outsiders. The 2007 paper turns the original claim into a conditional one."
      ],
      "example": "A CEO in a regulated utility has little room to change strategy. A CEO in a fast-moving technology firm has much more. The same person, with the same background, would leave a different mark in each setting.",
      "fig": "<svg viewBox='0 0 720 268' role='img' aria-label='The 2007 upper echelons update adds moderators'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='150' y='14' width='420' height='48' rx='8' fill='#fff' stroke='#b9c4cc' stroke-dasharray='4 3'/><text x='360' y='33' text-anchor='middle' font-size='9.5' font-weight='700' fill='#5b6672'>When do executives matter more?</text><text x='360' y='49' text-anchor='middle' font-size='9' fill='#5b6672'>discretion · context · team heterogeneity</text><path d='M360 62 L360 116' fill='none' stroke='#5b6672' stroke-width='1.3' stroke-dasharray='4 3' marker-end='url(#ov-arrow)'/><rect x='30' y='116' width='150' height='74' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='105' y='142' text-anchor='middle' font-size='11' font-weight='700' fill='#7a4d0b'>Top team</text><text x='105' y='160' text-anchor='middle' font-size='8.5' fill='#8a5a10'>backgrounds, values</text><path d='M180 153 L280 153' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='280' y='116' width='180' height='74' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='370' y='142' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Strategic choices</text><text x='370' y='160' text-anchor='middle' font-size='8.7' fill='#33404f'>what the firm does</text><path d='M460 153 L530 153' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='530' y='116' width='160' height='74' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='610' y='142' text-anchor='middle' font-size='11.5' font-weight='700' fill='#f5f1e8'>Performance</text><text x='610' y='160' text-anchor='middle' font-size='8.7' fill='#c9d2db'>outcomes</text><text x='360' y='236' text-anchor='middle' font-size='9' fill='#5b6672'>The update makes the claim conditional, not universal.</text></svg>"
    }
  },
  {
    "id": "abv",
    "num": 10,
    "paper": "S8 · Ocasio (1997)",
    "title": "Attention-based view",
    "subtitle": "What a firm notices decides what it does",
    "short": "Attention-based view",
    "weight": "High",
    "idea": "Attention is a scarce weighting budget. The firm's rules, players, positions and resources decide which issues and answers reach which decision-maker, so two firms facing the same market can see different things.",
    "steps": [
      {
        "t": "Information is abundant, attention is scarce",
        "lesson": [
          "In a world of abundant information, the binding constraint is the capacity to process it. Attention is the name for that capacity. The class made the idea concrete with the technology everyone had heard of: modern AI.",
          "The reference is the 2017 paper Attention Is All You Need. Older sequence models read a sentence token by token and carried a hidden state forward, which makes long-range dependencies expensive. The Transformer compares every token with every other token and learns a set of weights saying how much each should attend to each other. The weights are computed from the content, which is how a model resolves which noun 'it' refers to.",
          "The management analogy is precise. A firm faces more issues and answers than it can process. So it builds structures that select: reports, meetings, committees, annual-report templates, hierarchy. Those structures do for the firm what attention weights do for the model. The trap is to read attention as effort or motivation. It is a limited weighting budget. Spending it on one set of issues is exactly what prevents spending it on another."
        ],
        "parts": [
          "<b>The shift:</b> information is abundant, processing capacity is not.",
          "<b>Attention:</b> the weighting budget that decides what gets processed.",
          "<b>The analogy:</b> the Transformer's weights, applied to issues and answers.",
          "<b>The trap:</b> attention is not effort, it is a fixed budget."
        ],
        "q": {
          "q": "In a world of abundant information, the binding constraint is...",
          "opts": [
            "capital",
            "attention",
            "regulation",
            "labour"
          ],
          "a": 1,
          "why": "Information is plentiful, so the scarce resource is the capacity to notice, encode, interpret and focus on it."
        }
      },
      {
        "t": "Ocasio's definition",
        "lesson": [
          "Ocasio (1997) defines attention as the noticing, encoding, interpreting, and focusing of time and effort by organisational decision-makers on issues and answers.",
          "The four verbs each do work. Noticing means the issue has to enter the perceptual field at all. Encoding means it has to be categorised in a way the firm can use. Interpreting means it has to be given meaning. Focusing time and effort means the firm has to spend real resources on it. An issue that is noticed but never encoded is not attended to in Ocasio's sense. Neither is an issue that is discussed but never resourced.",
          "Issues are the categories for making sense of the environment: problems, opportunities and threats. Answers are the repertoire of possible actions: proposals, routines, projects, programs and procedures. This is why the theory can explain inertia. A firm may notice a change but have no answer category available, so nothing happens."
        ],
        "parts": [
          "<b>Noticing:</b> the issue enters the perceptual field.",
          "<b>Encoding:</b> it is categorised in a usable form.",
          "<b>Interpreting:</b> it is given meaning.",
          "<b>Focusing time and effort:</b> real resources are spent on it.",
          "<b>Issues and answers:</b> what is happening, and what the firm could do about it."
        ],
        "q": {
          "q": "Ocasio's four verbs for attention are noticing, encoding, interpreting, and...",
          "opts": [
            "focusing time and effort",
            "maximising utility",
            "buffering uncertainty",
            "decoupling structure"
          ],
          "a": 0,
          "why": "Attention is noticing, encoding, interpreting, and focusing time and effort on issues and answers."
        }
      },
      {
        "t": "Three principles",
        "lesson": [
          "Focus of attention: decision-makers' focus is a consequence of the firm's rules, resources and social relations. The firm does not scan the environment evenly. A firm with a customer-quality dashboard will see quality problems that a firm without one literally has no issue for.",
          "Situated attention: attention is situated in the activity and channel in which the decision-maker is embedded. The same executive attends to numbers in a budget meeting, to people and equipment on a plant tour, and to legitimacy and policy in a government meeting. The setting supplies the issue set.",
          "Structural distribution of attention: the firm's rules, resources and social relations generate and distribute issues and answers across positions. Some issues are available only locally; others are aggregated upward. Position therefore predicts what a person can notice, independently of individual ability."
        ],
        "parts": [
          "<b>Focus:</b> what the firm looks at follows from its rules and resources.",
          "<b>Situated attention:</b> the meeting or channel supplies the issue set.",
          "<b>Structural distribution:</b> position predicts what a person can notice.",
          "<b>The consequence:</b> the same person notices different things in different settings."
        ],
        "q": {
          "q": "Situated attention means...",
          "opts": [
            "attention is fixed by personality",
            "attention depends on the activity and channel the decision-maker is in",
            "attention is evenly distributed",
            "attention is unlimited"
          ],
          "a": 1,
          "why": "The setting supplies the issues. The same executive notices numbers in a budget meeting and people on a plant tour."
        },
        "slide": {
          "src": "assets/slides/abv-model.jpg",
          "label": "Session 8 · slide 4"
        }
      },
      {
        "t": "The model as a loop",
        "lesson": [
          "The causal chain runs from attention structures to procedural and communication channels, then to the issues and answers available to decision-makers, then to the focus of attention, then to organisational moves.",
          "Attention structures have four dimensions, best remembered as four questions. Rules of the game: what counts as a legitimate issue, and who must be consulted? Players: who can change the rules? Structural positions: where in the hierarchy and network does a person sit, and which channels feed them? Resources: how much time, money, staff and information can that position spend before it must drop an issue?",
          "Channels are the concrete carriers. A monthly business review, an annual report, a quality committee, a customer escalation call, an informal hallway conversation: each has a format, a participant list and a cadence. The format is the filter. An annual report that requires an ESG section makes environmental issues visible to the top. A report that asks only for sales and cost makes them invisible even if they are material. Read the arrows as a loop. A move is not only an output. A failed acquisition changes the rules, the players, the positions and the resources, and those changes alter what the firm notices next. That feedback is why attention structures are path-dependent: today's structure is yesterday's move."
        ],
        "parts": [
          "<b>Structures:</b> rules of the game, players, positions, resources.",
          "<b>Channels:</b> meetings, reports, committees, each with a format and a cadence.",
          "<b>Issues and answers:</b> what the channel makes available.",
          "<b>The loop:</b> moves feed back into the structures, so attention is path-dependent."
        ],
        "fig": "<svg viewBox='0 0 660 190' role='img' aria-label='The attention loop'>\n        <defs><marker id='a1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='6' y='16' width='126' height='58' rx='8' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='69' y='38' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Attention</text>\n        <text x='69' y='52' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>structures</text>\n        <text x='69' y='66' font-size='9' fill='#33404f' text-anchor='middle'>rules · players · positions · resources</text>\n\n        <rect x='154' y='16' width='112' height='58' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='210' y='40' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Channels</text>\n        <text x='210' y='56' font-size='9.5' fill='#5d6875' text-anchor='middle'>meetings, reports</text>\n\n        <rect x='288' y='16' width='126' height='58' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='351' y='40' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Issues and answers</text>\n        <text x='351' y='56' font-size='9.5' fill='#5d6875' text-anchor='middle'>what is available</text>\n\n        <rect x='436' y='16' width='98' height='58' rx='8' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='485' y='40' font-size='10.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Focus</text>\n        <text x='485' y='56' font-size='9.5' fill='#5d6875' text-anchor='middle'>of attention</text>\n\n        <rect x='556' y='16' width='98' height='58' rx='8' fill='#1b2430'/>\n        <text x='605' y='40' font-size='10.5' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Moves</text>\n        <text x='605' y='56' font-size='9.5' fill='#c9d2db' text-anchor='middle'>what the firm does</text>\n\n        <path d='M134 45 L149 45' stroke='#5d6875' stroke-width='1.2' marker-end='url(#a1)'/>\n        <path d='M268 45 L283 45' stroke='#5d6875' stroke-width='1.2' marker-end='url(#a1)'/>\n        <path d='M416 45 L431 45' stroke='#5d6875' stroke-width='1.2' marker-end='url(#a1)'/>\n        <path d='M536 45 L551 45' stroke='#5d6875' stroke-width='1.2' marker-end='url(#a1)'/>\n\n        <path d='M605 78 C 605 150, 69 150, 69 80' stroke='#a96e14' stroke-width='1.4' fill='none' marker-end='url(#a1)'/>\n        <text x='337' y='170' font-size='10.5' fill='#8a5a10' text-anchor='middle'>feedback: today's move rewrites tomorrow's structure</text>\n      </svg>",
        "q": {
          "q": "Which of these is an attention structure?",
          "opts": [
            "Rules, players, positions and resources",
            "Price and quantity",
            "Asset specificity",
            "Legitimacy"
          ],
          "a": 0,
          "why": "Attention structures are the rules of the game, the players, structural positions and resources that distribute attention."
        }
      },
      {
        "t": "What it explains, and the comparison",
        "lesson": [
          "ABV is a theory of adaptation, heterogeneity and inertia. Firms adapt to the environment as represented in their issues and answers, not to the objective environment. Two firms with the same resources and market can behave differently because their attention structures distribute issues differently. Early attention choices become structural commitments, which explains both why firms learn and why they get stuck.",
          "The practical implication is uncomfortable but useful. If attention is structurally distributed, telling managers to pay more attention is weak advice. The leverage is in the structure: which issues get a template, which meetings exist, who sits on them, and what resources back them. Change the channel and attention follows.",
          "Against upper echelons, the difference is where the filter sits. Upper echelons puts it in the top team's backgrounds and assumes bounded rationality, using demographics as a proxy. ABV puts it in structure and assumes situated attention, where rationality is local to the issues a decision-maker is attending to. Upper echelons is a theory of executive characteristics. ABV is a theory of organisational attention."
        ],
        "parts": [
          "<b>Explains:</b> adaptation, heterogeneity between similar firms, and inertia.",
          "<b>Leverage:</b> change the structure and the channel, not the exhortation.",
          "<b>Versus upper echelons:</b> backgrounds versus structure.",
          "<b>Versus upper echelons:</b> bounded rationality versus situated attention."
        ],
        "q": {
          "q": "Compared with upper echelons, ABV locates the filter in...",
          "opts": [
            "organisational structure",
            "executive demographics",
            "industry regulation",
            "resource slack"
          ],
          "a": 0,
          "why": "Upper echelons uses top-team backgrounds as the filter. ABV uses attention structures and channels."
        }
      }
    ],
    "terms": [
      [
        "Attention",
        "The noticing, encoding, interpreting, and focusing of time and effort on issues and answers (Ocasio 1997)."
      ],
      [
        "Issues",
        "The categories a firm uses to make sense of the environment: problems, opportunities, threats."
      ],
      [
        "Answers",
        "The repertoire of actions the firm can imagine: proposals, routines, projects, programs."
      ],
      [
        "Attention structures",
        "Rules, players, positions and resources that distribute attention."
      ],
      [
        "Procedural and communication channels",
        "Meetings, reports and committees that carry issues to positions."
      ],
      [
        "Situated attention",
        "Attention shaped by the activity and channel a decision-maker is in."
      ],
      [
        "Structural distribution",
        "Issues and answers distributed across positions by the organisation's structure."
      ],
      [
        "Path dependence",
        "Early attention choices become structural commitments that constrain later attention."
      ]
    ],
    "hook": "Define attention with the four verbs, then explain structural distribution. That is most of the easy mark. The ABV versus upper echelons comparison is the one he actually read out.",
    "overview": {
      "plain": [
        "Attention is scarce. Managers and firms cannot notice everything, so what they notice shapes what they do. The attention-based view says the firm is a system of attention structures: rules, resources, relationships and positions that channel what gets looked at.",
        "Those structures produce a focus of attention. The focus drives decisions and actions, and the outcomes feed back into the structures. Firm behaviour is the result of that loop, not a single choice."
      ],
      "example": "A retailer that measures only sales will notice a new competitor only when revenue falls. A retailer that also tracks customer complaints and technology trends may see the threat earlier. Both have the same market. They do not have the same attention.",
      "fig": "<svg viewBox='0 0 720 206' role='img' aria-label='Attention structures shape focus, action and outcomes'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='20' y='64' width='150' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='95' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#7a4d0b'>Attention structures</text><text x='95' y='108' text-anchor='middle' font-size='8.8' fill='#8a5a10'>rules, resources, ties</text><path d='M170 104 L196.66666666666666 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='196.66666666666666' y='64' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='271.66666666666663' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Focus</text><text x='271.66666666666663' y='108' text-anchor='middle' font-size='8.8' fill='#33404f'>what gets noticed</text><path d='M346.66666666666663 104 L373.3333333333333 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='373.3333333333333' y='64' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='448.3333333333333' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Action</text><text x='448.3333333333333' y='108' text-anchor='middle' font-size='8.8' fill='#33404f'>what the firm does</text><path d='M523.3333333333333 104 L549.9999999999999 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='550' y='64' width='150' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='625' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#f5f1e8'>Outcomes</text><text x='625' y='108' text-anchor='middle' font-size='8.8' fill='#c9d2db'>performance,</text><text x='625' y='120' text-anchor='middle' font-size='8.8' fill='#c9d2db'>adaptation</text><path d='M625 144 L625 174 L95 174 L95 144' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><text x='360' y='192' text-anchor='middle' font-size='9' fill='#5b6672'>outcomes reshape attention structures</text></svg>"
    }
  },
  {
    "id": "goals",
    "num": 11,
    "paper": "S9 · Locke and Latham (2002)",
    "title": "Goal setting theory",
    "subtitle": "Four mechanisms, three moderators, and the dark side",
    "short": "Goal setting",
    "weight": "High",
    "idea": "Specific and difficult goals raise performance relative to vague or easy goals, through four mechanisms, under three moderators. On complex tasks the gain shifts to strategy and gets smaller, and goals can backfire.",
    "steps": [
      {
        "t": "The claim",
        "lesson": [
          "Locke and Latham spent more than thirty years building this theory, and it has the strongest empirical record of any individual-level theory in the course. The claim is narrow and practical: specific and difficult goals produce higher performance than vague goals such as 'do your best', as long as the person is committed, receives feedback, and has the ability and strategies the task requires.",
          "A vague instruction leaves each person to set an implicit standard, and that standard is usually low. Their line in the paper: when people are asked to do their best, they do not do so, because a do-your-best goal has no external referent."
        ],
        "parts": [
          "<b>The claim:</b> specific and difficult goals beat do-your-best.",
          "<b>The condition:</b> commitment, feedback, ability and strategies.",
          "<b>Why vague fails:</b> no external referent, so the implicit standard is low.",
          "<b>The evidence:</b> the strongest empirical record in the course."
        ],
        "q": {
          "q": "Why is 'do your best' a weak goal?",
          "opts": [
            "It is too difficult",
            "It has no external referent, so people set a low implicit standard",
            "It is too specific",
            "It lacks feedback"
          ],
          "a": 1,
          "why": "Without an external referent, each person invents a standard, and that standard is usually low."
        }
      },
      {
        "t": "Specificity and difficulty are different",
        "lesson": [
          "A specific goal states a clear target: a quantity, a deadline, a standard. Specificity removes ambiguity about what is to be attained. It does not by itself produce high performance, because specific goals vary in difficulty. What it does is reduce variation in performance.",
          "Difficulty is the level of performance required relative to ability. Within the range of attainable goals, higher difficulty produces higher performance because more effort, persistence and strategy search are mobilised. The relationship is not unlimited. Goals beyond a person's capacity stop functioning as motivators.",
          "The two must be matched. Difficulty without specificity produces effort without direction. Specificity without difficulty produces a clear target that is too easy."
        ],
        "parts": [
          "<b>Specificity:</b> removes ambiguity about the target.",
          "<b>Difficulty:</b> the level required relative to ability.",
          "<b>Together:</b> direction plus mobilised effort and strategy.",
          "<b>The limit:</b> beyond capacity, a goal stops motivating."
        ],
        "q": {
          "q": "Specificity and difficulty differ because specificity...",
          "opts": [
            "makes the goal harder",
            "removes ambiguity about the target",
            "guarantees high performance",
            "replaces feedback"
          ],
          "a": 1,
          "why": "Specificity is about clarity, not level. A specific goal can still be easy or hard."
        }
      },
      {
        "t": "The four mechanisms",
        "lesson": [
          "Direction and choice: a goal tells you which activities matter and which to ignore. The driving-task study is the clean illustration. Learners who got feedback on one specific skill improved on that skill, while those who got only general feedback did not know which behaviour to change.",
          "Effort: people given a specific and challenging target invest more energy than people told to do their best, and the extra effort shows up in the outcome, not only in self-report.",
          "Persistence: with a clear target and a deadline, people keep working when the task becomes tedious or progress is slow. Without a target, effort is episodic. A report with a thirty-day deadline keeps moving because of the deadline, not because the work is interesting.",
          "Strategy: the most interesting mechanism, because it changes behaviour qualitatively. When the goal is to win against friends, players do not just try harder with the same routine. They look up builds, watch tutorials and invent tactics. The performance gain comes from the method, not from raw effort."
        ],
        "parts": [
          "<b>Direction:</b> attention goes to goal-relevant activities.",
          "<b>Effort:</b> more energy is invested.",
          "<b>Persistence:</b> effort is sustained over time.",
          "<b>Strategy:</b> the person searches for a better method."
        ],
        "fig": "<svg viewBox='0 0 660 190' role='img' aria-label='Four goal-setting mechanisms and three moderators'>\n        <defs><marker id='g1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='10' y='14' width='120' height='30' rx='7' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='70' y='34' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Direction</text>\n        <rect x='10' y='50' width='120' height='30' rx='7' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='70' y='70' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Effort</text>\n        <rect x='10' y='86' width='120' height='30' rx='7' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='70' y='106' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Persistence</text>\n        <rect x='10' y='122' width='120' height='30' rx='7' fill='#e2efec' stroke='#0e5a54'/>\n        <text x='70' y='142' font-size='10.5' font-weight='700' fill='#0b4540' text-anchor='middle'>Strategy</text>\n\n        <path d='M134 29 C 190 29, 200 70, 246 78' stroke='#5d6875' stroke-width='1.2' marker-end='url(#g1)'/>\n        <path d='M134 65 C 180 65, 200 74, 246 80' stroke='#5d6875' stroke-width='1.2' marker-end='url(#g1)'/>\n        <path d='M134 101 C 180 101, 200 86, 246 82' stroke='#5d6875' stroke-width='1.2' marker-end='url(#g1)'/>\n        <path d='M134 137 C 190 137, 200 90, 246 84' stroke='#5d6875' stroke-width='1.2' marker-end='url(#g1)'/>\n\n        <rect x='252' y='46' width='160' height='62' rx='9' fill='#1b2430'/>\n        <text x='332' y='72' font-size='12' font-weight='700' fill='#f5f1e8' text-anchor='middle'>Performance</text>\n        <text x='332' y='92' font-size='10' fill='#c9d2db' text-anchor='middle'>higher and less variable</text>\n\n        <rect x='448' y='36' width='200' height='82' rx='9' fill='#f7ebd3' stroke='#d9b26a'/>\n        <text x='548' y='58' font-size='10.5' font-weight='700' fill='#7a4d0b' text-anchor='middle'>Moderators</text>\n        <text x='548' y='76' font-size='10' fill='#8a5a10' text-anchor='middle'>commitment</text>\n        <text x='548' y='92' font-size='10' fill='#8a5a10' text-anchor='middle'>feedback</text>\n        <text x='548' y='108' font-size='10' fill='#8a5a10' text-anchor='middle'>task complexity</text>\n\n        <path d='M418 77 L443 77' stroke='#a96e14' stroke-width='1.2' marker-end='url(#g1)'/>\n        <text x='330' y='176' font-size='10.5' fill='#5d6875' text-anchor='middle'>mechanisms raise performance; moderators decide whether the effect appears at all</text>\n      </svg>",
        "q": {
          "q": "Which of these is not one of the four goal-setting mechanisms?",
          "opts": [
            "Direction and choice",
            "Effort",
            "Persistence",
            "Legitimacy"
          ],
          "a": 3,
          "why": "The four mechanisms are direction, effort, persistence and strategy. Legitimacy belongs to institutional theory."
        },
        "slide": {
          "src": "assets/slides/goals-model.jpg",
          "label": "Session 9 · slide 3"
        }
      },
      {
        "t": "The three moderators",
        "lesson": [
          "Goal commitment determines whether the goal is adopted at all. It has two sources. Goal importance: a goal that matters, or that is made public, is pursued more seriously. A manager who assigns a challenging task in front of the management team raises the cost of abandoning it. Self-efficacy: the belief that one can do it. A difficult goal given to someone who believes they lack the ability is demotivating.",
          "Feedback tells the person whether current effort is closing the gap. Without it, a difficult goal cannot be calibrated, because the person does not know whether to increase effort or change strategy. Goals plus feedback outperform goals alone.",
          "Task complexity changes the mechanism rather than merely its strength. On a simple task, more effort and persistence translate almost directly into performance. On a complex task, the constraint is the availability of an adequate strategy, so the gain from a difficult goal is smaller and slower. Complex is not the same as difficult: complexity is about the number of elements, their interdependence and unpredictability; difficulty is about the level of performance required. On complex tasks, a specific challenging learning goal, such as discovering a stated number of strategies, can work better than a performance goal."
        ],
        "parts": [
          "<b>Commitment:</b> importance plus self-efficacy.",
          "<b>Feedback:</b> tells the person whether to push harder or change strategy.",
          "<b>Task complexity:</b> shifts the gain from effort to strategy.",
          "<b>Complex is not difficult:</b> many elements versus a high level."
        ],
        "q": {
          "q": "Which of these is a moderator of the goal-performance relationship?",
          "opts": [
            "Feedback",
            "Asset specificity",
            "Isomorphism",
            "Attention structure"
          ],
          "a": 0,
          "why": "The moderators are goal commitment, feedback and task complexity."
        }
      },
      {
        "t": "The dark side",
        "lesson": [
          "Too specific goals produce narrow goals, too many goals, and inappropriate time horizons. Too challenging goals produce excessive risk taking, unethical behaviour, and dissatisfaction with the psychological consequences of goal failure. Goal setting can also inhibit learning, create a culture of competition, damage collaboration, and crowd out intrinsic motivation.",
          "Ordóñez, Schweitzer, Galinsky and Bazerman (2009), 'Goals Gone Wild', is the standard reference. The mechanism is not that goals are bad. It is that a very specific and very challenging target makes unethical shortcuts rational for the person under pressure, and that what gets measured crowds out what does not.",
          "The counterpoint is Stanley and Lehman's Why Greatness Cannot Be Planned. Rigid pursuit of predefined ambitious objectives can blind us to unexpected discoveries. Breakthrough innovation is rarely linear. It unfolds through stepping stones that only look related in hindsight, and novelty and curiosity drive creativity more than fixation on a specific target."
        ],
        "parts": [
          "<b>Too specific:</b> narrow goals, too many goals, short horizons.",
          "<b>Too challenging:</b> risk taking, unethical behaviour, dissatisfaction.",
          "<b>The mechanism:</b> pressure makes shortcuts rational and measurement crowds out the rest.",
          "<b>The counterpoint:</b> stepping stones and curiosity can beat a fixed target."
        ],
        "q": {
          "q": "What is the central argument of Goals Gone Wild?",
          "opts": [
            "Goals always fail",
            "Very specific and challenging goals can make unethical shortcuts rational",
            "Goals should be removed from organisations",
            "Goals only work on simple tasks"
          ],
          "a": 1,
          "why": "The argument is conditional, not absolute. Extreme targets put pressure on the person and make shortcuts look rational, while measurement crowds out what is not measured."
        }
      }
    ],
    "terms": [
      [
        "Goal specificity",
        "A clear target: a quantity, a deadline, a standard."
      ],
      [
        "Goal difficulty",
        "The level of performance required relative to the person's ability."
      ],
      [
        "Goal commitment",
        "Whether the goal is adopted, driven by importance and self-efficacy."
      ],
      [
        "Self-efficacy",
        "The belief that one can attain the goal."
      ],
      [
        "Feedback",
        "Information that reveals progress against the goal."
      ],
      [
        "Task complexity",
        "The number, interdependence and unpredictability of elements in the task."
      ],
      [
        "Learning goal",
        "A goal to discover strategies rather than to hit a performance level."
      ],
      [
        "Dark side",
        "Narrow goals, too many goals, short horizons, risk taking, unethical behaviour and lost intrinsic motivation."
      ]
    ],
    "hook": "'Why do specific and difficult goals improve performance?' Four mechanisms, three moderators, and one sentence on when it backfires. That is a full answer, and this question was read out in class.",
    "overview": {
      "plain": [
        "A vague goal ('do better') gives no direction. A specific and difficult goal ('cut defects by 20 per cent this quarter') does. It tells people what to aim at and makes success visible.",
        "Goals work through four mechanisms: they direct attention, increase effort, increase persistence, and encourage people to find better strategies. The effect is stronger with commitment, feedback and a task that is not impossibly complex."
      ],
      "example": "Telling a sales team to 'increase sales' changes little. Telling them to 'add five new accounts in the north region by June' changes what they do on Monday morning.",
      "fig": "<svg viewBox='0 0 720 204' role='img' aria-label='Specific and difficult goals work through four mechanisms'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='235' y='14' width='250' height='44' rx='8' fill='#fff' stroke='#b9c4cc' stroke-dasharray='4 3'/><text x='360' y='32' text-anchor='middle' font-size='9' fill='#5b6672'>commitment, feedback, task</text><text x='360' y='44' text-anchor='middle' font-size='9' fill='#5b6672'>complexity</text><path d='M360 58 L360 98' fill='none' stroke='#5b6672' stroke-width='1.3' stroke-dasharray='4 3' marker-end='url(#ov-arrow)'/><rect x='20' y='98' width='170' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='105' y='124' text-anchor='middle' font-size='11.5' font-weight='700' fill='#7a4d0b'>Specific + difficult</text><text x='105' y='142' text-anchor='middle' font-size='8.8' fill='#8a5a10'>a clear target</text><path d='M190 138 L275 138' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='275' y='98' width='170' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='360' y='124' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Mechanisms</text><text x='360' y='142' text-anchor='middle' font-size='8.8' fill='#33404f'>direction, effort,</text><text x='360' y='154' text-anchor='middle' font-size='8.8' fill='#33404f'>persistence</text><path d='M445 138 L530 138' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='530' y='98' width='170' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='615' y='124' text-anchor='middle' font-size='11.5' font-weight='700' fill='#f5f1e8'>Performance</text><text x='615' y='142' text-anchor='middle' font-size='8.8' fill='#c9d2db'>higher</text></svg>"
    }
  },
  {
    "id": "escalation",
    "num": 12,
    "paper": "S10 · Staw (1981)",
    "title": "Escalation of commitment",
    "subtitle": "Why firms persist with failure, and how to tell it apart from search",
    "short": "Escalation",
    "weight": "High",
    "idea": "Escalation is persistence in a failing course of action after negative feedback. Self-justification, biased information processing and consistency norms make sunk costs feel relevant, and the drivers shift from economics to politics over time.",
    "steps": [
      {
        "t": "What escalation is",
        "lesson": [
          "Escalation of commitment is the tendency to persist in, and even increase commitment to, a failing course of action after negative feedback. It is not stubbornness in general. It is a specific pattern: the results are bad, the decision-maker sees the bad results, and invests more.",
          "It matters because it is the mirror image of satisficing. A decision-maker compares outcomes with an aspiration level, and past investment becomes evidence: we have already put so much into this that it must be worth continuing. The same stopping rule that makes search efficient makes it hard to abandon a failing course. Sunk costs are irrelevant to a rational choice and central to an actual one."
        ],
        "parts": [
          "<b>The pattern:</b> negative feedback, then more commitment.",
          "<b>Not stubbornness:</b> the decision-maker sees the failure and continues anyway.",
          "<b>The link to Simon:</b> past investment becomes evidence at the aspiration check.",
          "<b>Sunk costs:</b> irrelevant in theory, decisive in practice."
        ],
        "q": {
          "q": "Escalation of commitment is...",
          "opts": [
            "abandoning a failing project",
            "persisting in or increasing commitment to a failing course after negative feedback",
            "searching for alternatives",
            "avoiding uncertainty"
          ],
          "a": 1,
          "why": "The defining feature is persistence or increased investment after the results turn bad."
        }
      },
      {
        "t": "Three psychological drivers",
        "lesson": [
          "The first driver is self-justification. Admitting failure threatens one's competence and self-image, so the decision-maker justifies the earlier decision by investing more. The logic is not 'this will work' but 'I was right to start, and stopping now would prove I was wrong'.",
          "The second is biased information processing. Negative feedback is discounted or reinterpreted. A delay is read as a temporary setback, a cost overrun as the price of quality, a lost customer as an exception. Each reinterpretation protects the project and postpones the moment when the evidence has to be accepted.",
          "The third is the pressure for consistency. Personal, social and organisational norms favour staying the course. A manager who reverses a public decision looks unreliable, and an organisation that abandons a flagship project admits that its earlier judgement was wrong. Consistency is a virtue in daily life and a trap in a failing project."
        ],
        "parts": [
          "<b>Self-justification:</b> stopping would prove the earlier decision wrong.",
          "<b>Biased processing:</b> bad news is discounted or reinterpreted.",
          "<b>Consistency norms:</b> reversing a public decision looks unreliable.",
          "<b>The combination:</b> each driver makes the next investment feel rational."
        ],
        "q": {
          "q": "Which is the first psychological driver of escalation of commitment?",
          "opts": [
            "Self-justification",
            "Market power",
            "Asset specificity",
            "Legitimacy"
          ],
          "a": 0,
          "why": "Admitting failure threatens competence and self-image, so the decision-maker justifies the earlier decision by investing more."
        },
        "slide": {
          "src": "assets/slides/escalation-model.jpg",
          "label": "Session 10 · slide 4"
        }
      },
      {
        "t": "Staw's model and Expo 86",
        "lesson": [
          "Staw's model adds routes to commitment. Responsibility for negative consequences plus demands for competence create a motivation to justify previous decisions. That motivation feeds retrospective rationality, reinterpreting past decisions as correct, norms for consistency, and prospective rationality, the perceived probability and value of future outcomes. When the causes of the setback look temporary and resources still look efficacious, staying in feels genuinely rational.",
          "Expo 86 is the canonical case. When British Columbia proposed the fair in 1978, the projected cost was 78 million dollars with a worst-case deficit of 6 million. It grew into a 1.5 billion dollar project with a projected deficit of 311 million, and there was no backing down.",
          "Ross and Staw (1986) show why: determinants change over time. Phase one is project economics. Phase two is psychological and social forces. Phase three adds organisational and political entrenchment, so the project survives even when everyone can see the economics are hopeless. The temporal model is the part to remember: the same project is first an investment decision, then a face-saving decision, then a political coalition that cannot be dismantled."
        ],
        "parts": [
          "<b>Responsibility:</b> personal ownership of the failure starts the spiral.",
          "<b>Retrospective rationality:</b> past choices are reinterpreted as correct.",
          "<b>Prospective rationality:</b> the next investment is framed as still promising.",
          "<b>Temporal shift:</b> economics, then psychology, then organisational politics."
        ],
        "fig": "<svg viewBox='0 0 660 190' role='img' aria-label='The temporal model of escalation'>\n        <defs><marker id='x1' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0 L10 5 L0 10 z' fill='#5d6875'/></marker></defs>\n        <rect x='8' y='30' width='190' height='86' rx='9' fill='#fbf8f1' stroke='#b9ae99'/>\n        <text x='103' y='56' font-size='11.5' font-weight='700' fill='#1b2430' text-anchor='middle'>Phase 1</text>\n        <text x='103' y='76' font-size='10.5' fill='#33404f' text-anchor='middle'>project economics</text>\n        <text x='103' y='94' font-size='10' fill='#5d6875' text-anchor='middle'>is the forecast still good?</text>\n\n        <rect x='234' y='30' width='190' height='86' rx='9' fill='#f7ebd3' stroke='#d9b26a'/>\n        <text x='329' y='56' font-size='11.5' font-weight='700' fill='#7a4d0b' text-anchor='middle'>Phase 2</text>\n        <text x='329' y='76' font-size='10.5' fill='#8a5a10' text-anchor='middle'>psychological and social</text>\n        <text x='329' y='94' font-size='10' fill='#8a5a10' text-anchor='middle'>face, consistency, justification</text>\n\n        <rect x='460' y='30' width='190' height='86' rx='9' fill='#f5e1dc' stroke='#c98d81'/>\n        <text x='555' y='56' font-size='11.5' font-weight='700' fill='#96392f' text-anchor='middle'>Phase 3</text>\n        <text x='555' y='76' font-size='10.5' fill='#96392f' text-anchor='middle'>organisational and political</text>\n        <text x='555' y='94' font-size='10' fill='#96392f' text-anchor='middle'>entrenchment, coalition, reputation</text>\n\n        <path d='M202 73 L229 73' stroke='#5d6875' stroke-width='1.3' marker-end='url(#x1)'/>\n        <path d='M428 73 L455 73' stroke='#5d6875' stroke-width='1.3' marker-end='url(#x1)'/>\n        <text x='330' y='150' font-size='11' fill='#5d6875' text-anchor='middle'>Expo 86: 78 million and a 6 million worst case became 1.5 billion and a 311 million deficit</text>\n        <text x='330' y='170' font-size='10.5' fill='#5d6875' text-anchor='middle'>the question changes from whether to continue to who would have to admit the mistake</text>\n      </svg>",
        "q": {
          "q": "In the temporal model of Expo 86, determinants shift from...",
          "opts": [
            "politics to economics",
            "project economics to psychology, then to organisational politics",
            "psychology to economics",
            "nothing changes over time"
          ],
          "a": 1,
          "why": "Phase one is project economics, phase two adds psychological and social forces, and phase three adds organisational and political entrenchment."
        },
        "slide": {
          "src": "assets/slides/escalation-temporal.jpg",
          "label": "Session 10 · slide 9"
        }
      },
      {
        "t": "Escalation versus BTOF",
        "lesson": [
          "The two theories make contrasting predictions after poor performance. BTOF says performance below the aspiration level triggers problemistic search, so the firm looks for alternatives and adjusts strategy. Escalation theory says negative feedback can increase commitment to the existing course, because decision-makers justify previous investments and avoid admitting failure.",
          "The reconciliation is conditional, and this is the exam-style move. Ask whether the decision-maker is personally responsible for the failure, because self-justification needs responsibility. Ask whether the decision is reversible. Ask whether the shortfall is far below or only near the aspiration level. Ask which level dominates at that point in time: individual psychology early, organisational and political entrenchment later, as the temporal model shows.",
          "A one-sentence answer: both agree that poor performance is the trigger, but they disagree about the response, and the conditions that decide between them are responsibility, reversibility, the size of the shortfall, and time."
        ],
        "parts": [
          "<b>BTOF:</b> underperformance triggers problemistic search.",
          "<b>Escalation:</b> negative feedback can increase commitment.",
          "<b>Conditions for escalation:</b> personal responsibility, low reversibility, severe shortfall.",
          "<b>Conditions for search:</b> diffuse responsibility, reversibility, shortfall near aspiration."
        ],
        "q": {
          "q": "When do the two theories point toward escalation rather than search?",
          "opts": [
            "Diffuse responsibility and an easily reversible decision",
            "Personal responsibility, a hard-to-reverse decision and a severe shortfall",
            "A small shortfall and no feedback",
            "A new manager and a rising aspiration level"
          ],
          "a": 1,
          "why": "Self-justification needs personal responsibility. Low reversibility and a severe shortfall make persistence more likely, especially once political entrenchment takes over."
        }
      }
    ],
    "terms": [
      [
        "Escalation of commitment",
        "Persisting with, or increasing, investment in a failing course of action."
      ],
      [
        "Self-justification",
        "Defending earlier decisions by committing further, to protect competence and self-image."
      ],
      [
        "Biased information processing",
        "Discounting or reinterpreting negative feedback."
      ],
      [
        "Consistency norm",
        "The personal and social pressure to stay with a publicly stated course."
      ],
      [
        "Retrospective rationality",
        "Reinterpreting past decisions as having been correct."
      ],
      [
        "Temporal model",
        "Determinants shift from project economics to psychology, then to organisational politics."
      ]
    ],
    "hook": "Escalation versus BTOF is a comparison waiting to happen. Agree on the trigger, disagree on the response, then list the conditions that decide between them.",
    "overview": {
      "plain": [
        "Escalation of commitment is the trap of throwing more resources into a failing course of action. It is not stubbornness in general. It is the specific inability to walk away after you have invested, even when the evidence says you should.",
        "Three forces keep it going: self-justification, sunk costs, and social pressure. The project becomes evidence about the decision-maker, not just about the project."
      ],
      "example": "A manager spends two years and a large budget on a product that is not selling. Instead of stopping, the manager asks for more marketing money. Stopping now would mean admitting the first two years were a mistake.",
      "fig": "<svg viewBox='0 0 720 206' role='img' aria-label='Escalation as a loop from investment to justification and back'><defs><marker id='ov-arrow' markerWidth='7' markerHeight='7' refX='6.5' refY='3.5' orient='auto'><path d='M0 0 L7 3.5 L0 7' fill='none' stroke='#5b6672' stroke-width='1.2'/></marker></defs><rect x='20' y='64' width='150' height='80' rx='9' fill='#f7ebd3' stroke='#d9b26a'/><text x='95' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#7a4d0b'>Prior investment</text><text x='95' y='108' text-anchor='middle' font-size='8.8' fill='#8a5a10'>money, time, ego</text><path d='M170 104 L196.66666666666666 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='196.66666666666666' y='64' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='271.66666666666663' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Poor results</text><text x='271.66666666666663' y='108' text-anchor='middle' font-size='8.8' fill='#33404f'>negative feedback</text><path d='M346.66666666666663 104 L373.3333333333333 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='373.3333333333333' y='64' width='150' height='80' rx='9' fill='#e2efec' stroke='#0e5a54'/><text x='448.3333333333333' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#0b4540'>Justification</text><text x='448.3333333333333' y='108' text-anchor='middle' font-size='8.8' fill='#33404f'>sunk cost, social</text><text x='448.3333333333333' y='120' text-anchor='middle' font-size='8.8' fill='#33404f'>pressure</text><path d='M523.3333333333333 104 L549.9999999999999 104' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><rect x='550' y='64' width='150' height='80' rx='9' fill='#1b2430' stroke='#1b2430'/><text x='625' y='90' text-anchor='middle' font-size='11.5' font-weight='700' fill='#f5f1e8'>More investment</text><text x='625' y='108' text-anchor='middle' font-size='8.8' fill='#c9d2db'>the trap</text><path d='M625 144 L625 174 L95 174 L95 144' fill='none' stroke='#5b6672' stroke-width='1.3' marker-end='url(#ov-arrow)'/><text x='360' y='192' text-anchor='middle' font-size='9' fill='#5b6672'>the same logic repeats</text></svg>"
    }
  }
]
);
