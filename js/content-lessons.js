/* Talist — curated lessons.
   Text only: *word* renders as italics. Every reference was checked against a
   publisher, PubMed or library record. Add a lesson by copying an existing block. */
window.TALIST = window.TALIST || {};

TALIST.fields = [
  { id: "psychology", name: "Psychology", icon: "mind", blurb: "How attention, memory and belief really work" },
  { id: "behaviour", name: "Human behaviour", icon: "people", blurb: "What people reveal, and what they don't" },
  { id: "critical", name: "Critical thinking", icon: "scale", blurb: "Weigh evidence, numbers and sources" },
  { id: "deduction", name: "Deduction", icon: "lens", blurb: "From clue to careful conclusion" }
];

TALIST.stages = [
  { name: "Notice", blurb: "See what is in front of you, and keep it in memory." },
  { name: "Doubt yourself", blurb: "Learn the ways your own mind bends the evidence." },
  { name: "Read people", blurb: "What faces, words and rooms can honestly tell you." },
  { name: "Reason", blurb: "Turn clues and numbers into conclusions that hold." }
];

/* Order of this list is the recommended path. `at` is the lesson's place on the knowledge map. */
TALIST.lessons = [
{
  id: "inattentional-blindness", stage: 0, field: "psychology", min: 6, at: [34, 52],
  title: "Inattentional blindness",
  summary: "You can look straight at something and still not see it.",
  lead: "A fictional detective walks into a room and sees everything. A real brain can't. It picks a few things to process and quietly drops the rest, without telling you that anything was dropped.",
  body: [
    ["The core idea", "Inattentional blindness is the failure to notice something fully visible because your attention is busy elsewhere. Your eyes received it. Your awareness did not. The unsettling part is that it feels like nothing: you don't sense a gap, you simply believe you saw the whole scene."],
    ["How it works", "In a well-known experiment by Daniel Simons and Christopher Chabris, people watched a video and counted basketball passes. A person in a gorilla suit walked through the game. About half of the viewers did not notice.\n\nExpertise does not switch the effect off. In 2013, Trafton Drew and colleagues placed a gorilla image, 48 times the size of a typical nodule, into lung scans. Of 24 radiologists searching for nodules, 20 did not report it.\n\nA related effect is change blindness. In a street study, a stranger asking for directions was swapped for a different person while a door was carried between them. Only 7 of the 15 pedestrians noticed. The rest carried on talking."]
  ],
  example: "You search a café for your friend's red jacket. You walk right past your friend, who is wearing blue today. Your search picture decided what you were able to see.",
  apply: ["When you enter a place, take one slow look with no goal before you start looking for something.", "Then sweep on purpose: exits, people, hands, objects, and anything out of place.", "Ask, “What would I expect here that is missing?” Absences never grab attention by themselves."],
  terms: [["Inattentional blindness", "Not noticing a visible but unexpected thing because attention is occupied elsewhere."], ["Change blindness", "Failing to notice that something in a scene has changed, especially when the change is masked by an interruption."], ["Selective attention", "Processing some information in depth while other information is filtered out."]],
  limits: "Nobody can train themselves to see everything. What you can train is where you look, in what order, and how readily you admit “I wasn't watching that”.",
  refs: [["Simons, D. J., & Chabris, C. F. (1999). Gorillas in our midst. Perception, 28, 1059–1074.", "https://doi.org/10.1068/p281059"], ["Drew, T., Võ, M. L.-H., & Wolfe, J. M. (2013). The invisible gorilla strikes again. Psychological Science.", "https://doi.org/10.1177/0956797613479386"], ["Simons, D. J., & Levin, D. T. (1998). Failure to detect changes to people during a real-world interaction. Psychonomic Bulletin & Review, 5, 644–649.", "https://doi.org/10.3758/BF03208840"]],
  quiz: [
    { id: "ib-1", q: "You were counting cars and never saw a cyclist pass in full view. What is the best explanation?", a: ["Your attention was committed to another task", "Your eyesight is poor", "You saw the cyclist and later forgot on purpose", "The cyclist was hidden"], why: "Unexpected objects can go unnoticed when attention is occupied, even with perfect eyesight and a clear view." },
    { id: "ib-2", q: "What did the radiologist study show about experts?", a: ["They can miss an unexpected object while searching for something else", "Training makes them immune", "They only miss very small objects", "They noticed the gorilla but called it irrelevant"], why: "Twenty of the 24 radiologists did not report the gorilla. It was far larger than the nodules they were looking for." },
    { id: "ib-3", q: "Which habit best reduces the risk of missing something important?", a: ["Look once without a goal, then sweep in a fixed order", "Concentrate harder on one detail", "Trust that anything important will stand out", "Look faster"], why: "Focusing harder narrows attention further. A deliberate sweep sends it to places it would not visit by itself." }
  ]
},
{
  id: "observational-reasoning", stage: 0, field: "deduction", min: 6, at: [82, 30],
  title: "Observation and inference",
  summary: "Separate what you saw from the story you built around it.",
  lead: "This is the most useful habit in the whole app. Before you decide what something means, say exactly what it is.",
  body: [
    ["The core idea", "An observation is what your senses or an instrument delivered: “His coat is wet.” An inference is a conclusion you draw from it: “He walked here in the rain.” Both are useful. Trouble starts when an inference is remembered as if it had been observed."],
    ["How it works", "Inferences happen fast and feel like seeing. You rarely think “I infer that she is angry”; you just see an angry person. What was actually visible may have been a raised voice and a short answer.\n\nThe repair is a simple order of work. Write down the observations first. Then list more than one explanation. Then ask which new fact would tell the explanations apart. Your confidence should rise only when such a fact arrives."]
  ],
  example: "A colleague's desk is empty at 10:00. Observed: no bag, no coat, screen dark. Inferred: they are late. Also possible: they are on leave, in another office, or working from home. One look at the shared calendar separates all of these.",
  apply: ["Use two columns: “What I know” and “What I think it means”.", "Give every clue at least two explanations, one of them boring. Boring is often right.", "Say “that suggests”, not “that proves”, until you have checked."],
  terms: [["Observation", "Information received directly by the senses or by measurement, stated without interpretation."], ["Inference", "A conclusion drawn from observations, which may be right or wrong."], ["Alternative explanation", "Another account that would produce the same observations."]],
  limits: "No observation is perfectly neutral. What you expect and what you already know influence what you notice and the words you choose. The two columns reduce the problem; they don't remove it.",
  refs: [["Boyd, N. M., & Bogen, J. Theory and Observation in Science. Stanford Encyclopedia of Philosophy.", "https://plato.stanford.edu/entries/science-theory-observation/"], ["Douven, I. Abduction. Stanford Encyclopedia of Philosophy.", "https://plato.stanford.edu/entries/abduction/"]],
  quiz: [
    { id: "observation-check", q: "You see a wet coat and conclude its owner walked in the rain. What is the conclusion?", a: ["An inference", "A direct observation", "A verified fact", "A deductive proof"], why: "The wet coat is observable. The explanation about rain is an inference, and other explanations are possible." },
    { id: "or-2", q: "Which sentence is a pure observation?", a: ["She looked at her watch three times in ten minutes", "She was bored", "She wanted to leave", "She was late for something"], why: "Only the first describes what happened. The other three explain it, and all three could be wrong." },
    { id: "or-3", q: "You have two explanations that both fit the facts. What should you do next?", a: ["Look for a fact that would be true under only one of them", "Pick the more interesting one", "Pick the one you thought of first", "Collect more facts that fit both"], why: "Facts that fit both explanations can't separate them, however many you collect." }
  ]
},
{
  id: "reconstructive-memory", stage: 0, field: "psychology", min: 7, at: [74, 88],
  title: "How memory rewrites itself",
  summary: "Remembering is rebuilding, and the materials can change.",
  lead: "Memory feels like playing back a recording. It behaves more like retelling a story, and new details can slip in between tellings.",
  body: [
    ["The core idea", "Memory is reconstructive. When you recall an event, you rebuild it from stored fragments, general knowledge and whatever you have learned since. The result can be vivid, sincere and wrong."],
    ["How it works", "In 1974, Elizabeth Loftus and John Palmer showed students films of car accidents, then asked how fast the cars were going. Only the verb changed. With “smashed into each other” the average estimate was about 41 mph; with “hit” it was 34; with “contacted”, about 32.\n\nIn a second experiment, students were asked a week later whether they had seen broken glass. There was none. Of those who had been asked about “smashed” cars, 32% said yes, compared with 14% of the “hit” group. One word in a question had become part of the memory."],
    ["Does confidence mean accuracy?", "Sometimes. A 2017 review by John Wixted and Gary Wells concluded that a witness's confidence at the *first* identification is a strong guide to accuracy when the line-up is conducted properly. Confidence expressed later is much less useful, because feedback and repeated questioning can inflate it."]
  ],
  example: "Two friends describe the same party a year later and both are certain. They have since heard each other's version, seen the photos and told the story ten times. Each retelling edited it a little.",
  apply: ["Write down what you saw before you discuss it with anyone.", "Ask open questions: “What happened next?”, not “Was he angry?”", "Record how sure you are at the time. Later certainty is a weaker clue."],
  terms: [["Reconstructive memory", "The view that recall rebuilds an event from fragments and knowledge instead of replaying it."], ["Misinformation effect", "Memory of an event changing because of information met after the event."], ["Leading question", "A question whose wording suggests a particular answer."]],
  limits: "Memory is not useless. Under good conditions it is often accurate, especially for the gist. The lesson is to protect it early, not to distrust everything.",
  refs: [["Loftus, E. F., & Palmer, J. C. (1974). Reconstruction of automobile destruction. Journal of Verbal Learning and Verbal Behavior, 13, 585–589.", "https://doi.org/10.1016/S0022-5371(74)80011-3"], ["Wixted, J. T., & Wells, G. L. (2017). The relationship between eyewitness confidence and identification accuracy. Psychological Science in the Public Interest, 18, 10–65.", "https://doi.org/10.1177/1529100616686966"]],
  quiz: [
    { id: "rm-1", q: "In the Loftus and Palmer study, what changed the students' speed estimates?", a: ["A single verb in the question", "The length of the film", "The colour of the cars", "How long they had held a driving licence"], why: "Everyone answered the same question about the same films. Only the verb differed between groups." },
    { id: "rm-2", q: "You want a witness's cleanest account. Which question is best?", a: ["“Tell me everything you remember.”", "“Did you see his knife?”", "“How angry was he?”", "“He ran away to the left, didn't he?”"], why: "The other three plant a detail: a knife, anger, a direction. An open question adds nothing." },
    { id: "rm-3", q: "When is a witness's confidence most informative?", a: ["At the first, properly conducted identification", "After several interviews", "In court, months later", "It is never informative"], why: "Initial confidence under good procedures is a strong indicator. Later confidence can be inflated by feedback and repetition." }
  ]
},
{
  id: "memory-palace", stage: 0, field: "psychology", min: 7, at: [128, 62],
  title: "The memory palace",
  summary: "An ancient technique that lets ordinary memory hold long lists.",
  lead: "Patrick Jane uses one on screen. Memory athletes use one in competition. It is one of the few “detective superpowers” that you can really learn.",
  body: [
    ["The core idea", "The method of loci, or memory palace, attaches things you want to remember to places along a route you already know. To recall them, you walk the route in your mind and look at what you left there."],
    ["How it works", "The method borrows a strength. Most of us remember places far better than lists. A vivid image fixed to a familiar spot gives each item its own hook, and the route keeps the order.\n\nIn a 2017 study led by Martin Dresler, people with ordinary memory were trained in the method for six weeks, in sessions of 30 minutes. They then remembered far more words from a list than before, and the advantage was still measurable four months later. Groups that trained working memory, or did not train at all, showed no comparable gain. (The participants were 51 young men, so we can't assume the same size of effect for everyone.)"]
  ],
  example: "You need milk, batteries, stamps and bread. Your front door is dripping milk. The hallway mirror hums with electricity. The stairs are papered with stamps. A warm loaf is asleep in your bed. Absurd is good: it sticks.",
  apply: ["Choose a route you know well: your home, or the walk to work. Fix ten stops, always in the same order.", "Put one exaggerated, moving image at each stop.", "Walk it once right away, once tonight and once tomorrow. Then test yourself without looking."],
  terms: [["Method of loci", "Remembering items by placing them, as images, along a familiar route."], ["Mnemonic", "Any technique that makes information easier to store and retrieve."], ["Retrieval practice", "Strengthening memory by recalling information instead of reading it again."]],
  limits: "A palace is excellent for lists, names and speeches. It doesn't give you understanding, and it isn't a photographic memory. You still have to notice something before you can store it.",
  refs: [["Dresler, M., et al. (2017). Mnemonic training reshapes brain networks to support superior memory. Neuron, 93, 1227–1235.", "https://doi.org/10.1016/j.neuron.2017.02.003"], ["Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17, 249–255.", "https://doi.org/10.1111/j.1467-9280.2006.01693.x"]],
  quiz: [
    { id: "mp-1", q: "Why does a memory palace use a route you already know?", a: ["The familiar order gives each item a ready-made place to be found", "New places are more exciting", "It lets you skip practice", "It works only inside buildings"], why: "The route is already stored. You only add one image per stop, and the order comes free." },
    { id: "mp-2", q: "Which image will probably serve you best for “milk”?", a: ["Your front door gushing milk over your shoes", "The word MILK in neat letters", "A carton on a shelf", "The colour white"], why: "Vivid, unusual images tied to the location are easier to find again than plain ones." },
    { id: "mp-3", q: "You have placed ten items. What is the best way to keep them?", a: ["Recall the route from memory, then repeat it later", "Read the list ten times", "Add twenty more items at once", "Avoid thinking about it until you need it"], why: "Recalling strengthens memory more than rereading does, particularly when you are tested days later." }
  ]
},
{
  id: "confirmation-bias", stage: 1, field: "psychology", min: 6, at: [178, 34],
  title: "Confirmation bias",
  summary: "Why evidence seems to agree with whatever you already believe.",
  lead: "Once you have a theory, the world starts to look like proof of it. This is the bias that turns a good observer into a confident fool.",
  body: [
    ["The core idea", "Confirmation bias is the tendency to look for, interpret and remember information in ways that favour what you already believe or expect. It is not dishonesty. It usually happens without any intention to be unfair."],
    ["How it works", "In 1960, Peter Wason told people that the numbers 2, 4, 6 followed a rule, and asked them to discover it by proposing other triples. Only 6 of the 29 got it right with their first answer. Many guessed something like “even numbers going up by two” and tested only triples that fitted: 8, 10, 12. Each came back as correct, and their confidence grew. The real rule was simply *any three increasing numbers*. A test such as 1, 2, 3 would have exposed the mistake at once.\n\nThe lesson is precise: tests that your theory expects to pass teach you little. Try the test that would break it."],
    ["What helps", "Telling yourself to be fair is weak medicine. In experiments by Charles Lord, Mark Lepper and Elizabeth Preston, asking people to *consider the opposite* reduced bias more than asking them to be as fair and unbiased as possible."]
  ],
  example: "You think a new neighbour is unfriendly. He passes without a greeting: proof. He helps carry your shopping: he must want something. One belief has now explained two opposite events, which means that it explains nothing.",
  apply: ["State what you would expect to see if you were *wrong*. Then look for that.", "Ask: “If this evidence pointed the other way, would I accept it as easily?”", "Find the strongest argument against you, not the silliest."],
  terms: [["Confirmation bias", "Seeking, interpreting or remembering information in ways that favour existing beliefs."], ["Consider the opposite", "A correction technique: deliberately ask how the contrary could be true."], ["Falsifying test", "A test whose result could show that your idea is wrong."]],
  limits: "Knowing about this bias does not make you immune, and accusing others of it is a popular way to miss it in yourself.",
  refs: [["Nickerson, R. S. (1998). Confirmation bias: A ubiquitous phenomenon in many guises. Review of General Psychology, 2, 175–220.", "https://doi.org/10.1037/1089-2680.2.2.175"], ["Wason, P. C. (1960). On the failure to eliminate hypotheses in a conceptual task. Quarterly Journal of Experimental Psychology, 12, 129–140.", "https://doi.org/10.1080/17470216008416717"], ["Lord, C. G., Lepper, M. R., & Preston, E. (1984). Considering the opposite. Journal of Personality and Social Psychology, 47, 1231–1243.", "https://doi.org/10.1037/0022-3514.47.6.1231"]],
  quiz: [
    { id: "confirmation-bias-check", q: "You share a study that supports your opinion at once, but dismiss studies that disagree. Which concept fits best?", a: ["Confirmation bias", "Availability heuristic", "Hindsight bias", "Cognitive dissonance"], why: "Confirmation bias means favouring information that supports existing beliefs and giving less weight to conflicting evidence." },
    { id: "cb-2", q: "Your theory: the rule is “even numbers going up by two”. Which test teaches you the most?", a: ["1, 2, 3", "10, 12, 14", "20, 22, 24", "100, 102, 104"], why: "Your theory predicts that 1, 2, 3 will fail. If it passes, the theory is dead. The others can only agree with you." },
    { id: "cb-3", q: "Which instruction reduced bias most in the Lord, Lepper and Preston experiments?", a: ["Consider the opposite", "Be as fair as possible", "Take more time", "Trust your first impression"], why: "A concrete strategy did more than a general request to be fair and unbiased." }
  ]
},
{
  id: "availability-heuristic", stage: 1, field: "psychology", min: 5, at: [226, 58],
  title: "Availability heuristic",
  summary: "Easy to remember is not the same as common.",
  lead: "Ask your mind how often something happens and it answers a different question: how easily can I think of an example?",
  body: [
    ["The core idea", "The availability heuristic is a mental shortcut. We judge how frequent or likely something is by how easily examples come to mind. Often that works, because common things are easy to recall. It fails when something is easy to recall for another reason: it was recent, shocking, or on the news."],
    ["How it works", "Amos Tversky and Daniel Kahneman asked whether the letter K appears more often as the first letter of English words or as the third. Most people said first. In ordinary text, K was about twice as common in third place. Words are simply easier to search for by their first letter.\n\nThe same mechanism bends our sense of danger. A dramatic accident fills the news for a week. Quiet, common causes of harm do not."]
  ],
  example: "After a report of a burglary nearby you check the lock three times a night. The real risk on your street hardly moved. What moved was how quickly a burglary comes to mind.",
  apply: ["When something feels common, ask *why* it comes to mind so easily.", "Swap memory for counting: how many cases, out of how many chances, over what time?", "Be extra careful in the days after vivid news."],
  terms: [["Heuristic", "A mental shortcut that gives a quick answer, usually good enough and sometimes systematically wrong."], ["Availability heuristic", "Judging frequency or probability by how easily examples come to mind."]],
  limits: "Availability is not always an error. If you have seen many typical cases, easy recall is real information. Check it most when your examples come from media and not from experience.",
  refs: [["Tversky, A., & Kahneman, D. (1973). Availability: A heuristic for judging frequency and probability. Cognitive Psychology, 5, 207–232.", "https://doi.org/10.1016/0010-0285(73)90033-9"], ["Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185, 1124–1131.", "https://doi.org/10.1126/science.185.4157.1124"]],
  quiz: [
    { id: "ah-1", q: "After watching a shark documentary you feel that shark attacks are frequent. What happened?", a: ["Vivid examples became easy to recall, so attacks feel common", "You calculated the base rate", "You showed hindsight bias", "Documentaries increase shark attacks"], why: "Ease of recall rose. The actual frequency did not." },
    { id: "ah-2", q: "Why did people misjudge the letter K?", a: ["Words are easier to retrieve by first letter than by third", "They could not spell", "K is a rare letter", "They were given too little time"], why: "Easy retrieval was mistaken for high frequency." },
    { id: "ah-3", q: "What is the best correction when a risk feels high?", a: ["Look up how often it happens, out of how many chances", "Ask a friend whether it feels high to them", "Recall more examples", "Ignore the risk"], why: "A rate has a numerator and a denominator. Memory usually supplies only the numerator." }
  ]
},
{
  id: "hindsight-bias", stage: 1, field: "behaviour", min: 5, at: [272, 28],
  title: "Hindsight bias",
  summary: "“I knew it all along.” You probably didn't.",
  lead: "Once you know how a story ends, the ending looks obvious. That makes the past seem easier, other people seem more foolish, and you seem more gifted than you were.",
  body: [
    ["The core idea", "Hindsight bias is the tendency, after learning an outcome, to see it as having been more predictable than it was."],
    ["How it works", "In 1975, Baruch Fischhoff gave people descriptions of events with several possible outcomes. Those who were told which outcome had happened judged it as having been more likely all along, and they were largely unaware that knowing the answer had influenced them.\n\nNeal Roese and Kathleen Vohs describe three layers. First, *memory distortion*: “I said it would happen.” Second, *inevitability*: “It had to happen.” Third, *foreseeability*: “I knew it would happen.”"],
    ["Why it matters for judgement", "A good decision can end badly and a reckless one can end well. If you judge only by the result, you learn the wrong lesson from both."]
  ],
  example: "A detective series is the perfect hindsight machine. In the last scene, every clue points at the culprit. Pause ten minutes earlier and write down your suspect and your confidence. That number is your real skill.",
  apply: ["Write predictions down with a probability before you learn the result.", "When you review a decision, list what was known *then*, and only that.", "Judge the process and the outcome separately."],
  terms: [["Hindsight bias", "Seeing an outcome as more predictable after it is known than it was before."], ["Outcome bias", "Judging the quality of a decision by its result instead of by the reasoning behind it."]],
  limits: "Some outcomes really were predictable. The only way to know is a record made in advance.",
  refs: [["Fischhoff, B. (1975). Hindsight ≠ foresight. Journal of Experimental Psychology: Human Perception and Performance, 1, 288–299.", "https://doi.org/10.1037/0096-1523.1.3.288"], ["Roese, N. J., & Vohs, K. D. (2012). Hindsight bias. Perspectives on Psychological Science, 7, 411–426.", "https://doi.org/10.1177/1745691612454303"]],
  quiz: [
    { id: "hindsight-check", q: "After a team wins, you say it was obvious all along, although you were unsure beforehand. This is:", a: ["Hindsight bias", "Cognitive dissonance", "Deduction", "Confirmation bias"], why: "Hindsight bias makes an outcome seem more predictable once we know it." },
    { id: "hb-2", q: "What is the most reliable protection against it?", a: ["Writing down predictions and confidence in advance", "Trying hard to remember what you thought", "Being intelligent", "Asking people who also know the result"], why: "Memory of your earlier view is exactly what gets distorted. A dated note does not change." },
    { id: "hb-3", q: "A doctor made a sound choice on the information available, and the patient still got worse. The fair conclusion is:", a: ["The decision can be good even though the outcome was bad", "The decision was bad because the outcome was bad", "The outcome was inevitable", "Nothing can be learned"], why: "Judge the reasoning by what could be known at the time. Luck also has a say in outcomes." }
  ]
},
{
  id: "fundamental-attribution", stage: 1, field: "behaviour", min: 6, at: [320, 54],
  title: "Fundamental attribution error",
  summary: "We blame character and overlook the situation.",
  lead: "Someone cuts you off in traffic: what an idiot. You cut someone off: you were late and didn't see them. Same act, two very different explanations.",
  body: [
    ["The core idea", "The fundamental attribution error, also called correspondence bias, is the tendency to explain other people's behaviour by their personality while underweighting the situation they are in."],
    ["How it works", "In 1967, Edward Jones and Victor Harris had people read essays for or against Fidel Castro. Some readers were told that the writer had been *assigned* the position. They still judged that the pro-Castro writers held more pro-Castro views. The situation fully explained the essay, and it was still not enough.\n\nPart of the reason is visibility. You can see the person and the act. You usually can't see the deadline, the bad news or the order from above."],
    ["An honest complication", "Textbooks often add that we explain our *own* actions by situations and others' by character. When Bertram Malle combined 173 published studies in 2006, that neat difference was close to zero on average and appeared only under certain conditions. Underrating situations is well documented. The tidy “me versus them” version is not."]
  ],
  example: "A waiter is short with you. Character story: he is rude. Situation story: he is covering two sections and has just been shouted at in the kitchen. Look around. How many staff are there, and how many tables?",
  apply: ["Before you name a trait, name two situations that would produce the same behaviour.", "Look for the pressure: time, money, orders, audience, tiredness.", "To judge character, collect the same behaviour across *different* situations."],
  terms: [["Correspondence bias", "Reading a stable trait into behaviour that the situation could explain."], ["Dispositional attribution", "Explaining behaviour by the person's character."], ["Situational attribution", "Explaining behaviour by circumstances."]],
  limits: "Understanding a situation explains behaviour. It does not automatically excuse it, and stable traits do exist.",
  refs: [["Jones, E. E., & Harris, V. A. (1967). The attribution of attitudes. Journal of Experimental Social Psychology, 3, 1–24.", "https://doi.org/10.1016/0022-1031(67)90034-0"], ["Malle, B. F. (2006). The actor-observer asymmetry in attribution: A (surprising) meta-analysis. Psychological Bulletin, 132, 895–919.", "https://doi.org/10.1037/0033-2909.132.6.895"]],
  quiz: [
    { id: "fae-1", q: "Readers knew that an essay's position had been assigned. What did they still do?", a: ["Judged that the writer partly believed it", "Refused to judge the writer", "Assumed that the writer believed the opposite", "Ignored the essay"], why: "The assignment fully explained the essay, yet readers still read an attitude into it." },
    { id: "fae-2", q: "What gives the best evidence that someone is generally impatient?", a: ["Impatience in many different situations", "One very dramatic outburst", "Impatience in one long queue", "A friend's guess"], why: "If the behaviour stays while the situations change, the person is the better explanation." },
    { id: "fae-3", q: "What did Malle's 2006 meta-analysis question?", a: ["The simple claim that we explain ourselves by situation and others by character", "That situations influence behaviour", "That personality exists", "That people make any attribution errors"], why: "The average difference between explaining ourselves and explaining others was close to zero across 173 studies." }
  ]
},
{
  id: "cognitive-dissonance", stage: 1, field: "psychology", min: 7, at: [304, 102],
  title: "Cognitive dissonance",
  summary: "The discomfort of a clash, and the clever ways we escape it.",
  lead: "When what we do and what we believe don't match, something has to give. Surprisingly often it is the belief.",
  body: [
    ["The core idea", "Cognitive dissonance is the uncomfortable tension that can come from holding conflicting beliefs, or from acting against a belief. Leon Festinger proposed that people are motivated to reduce it: by changing the behaviour, by changing the belief, or by adding a justification."],
    ["How it works", "In the classic 1959 experiment by Festinger and James Carlsmith, students did a dull task and were then paid either $1 or $20 to tell the next person that it was interesting. Afterwards, the students paid only $1 rated the task as more enjoyable. The proposed reason: $20 is a good excuse for a small lie, while $1 is not, so the attitude shifts instead."],
    ["How solid is it?", "This matters if you want to use the idea. In 2024, 39 laboratories with almost 4,900 participants ran a large replication of a related set-up, essay writing against one's own view. People's attitudes did move towards what they had written. But having a *free choice* to write it, which the theory says should matter, made no significant difference. The authors concluded that this set-up may not give robust evidence for the theory. Dissonance remains influential, but hold it with less certainty than textbooks do."]
  ],
  example: "Someone buys an expensive phone, then reads only good reviews of it. The purchase is done, so it is easier to improve the opinion than to undo the choice.",
  apply: ["Listen for justifications that arrive *after* the decision.", "In yourself, notice the urge to defend. Ask: “Would I choose this again today?”", "Give people a way to change their mind without losing face."],
  terms: [["Cognitive dissonance", "Discomfort linked to a conflict between beliefs, or between belief and action."], ["Rationalisation", "A reason produced after the fact to make a choice look sensible."], ["Replication", "Repeating a study to see whether its result holds."]],
  limits: "You cannot see dissonance from outside. “He is just rationalising” is an inference about someone's mind. Treat it as a hypothesis.",
  refs: [["Festinger, L., & Carlsmith, J. M. (1959). Cognitive consequences of forced compliance. Journal of Abnormal and Social Psychology, 58, 203–210.", "https://doi.org/10.1037/h0041593"], ["Vaidis, D. C., et al. (2024). A multilab replication of the induced-compliance paradigm of cognitive dissonance. Advances in Methods and Practices in Psychological Science, 7(1).", "https://doi.org/10.1177/25152459231213375"]],
  quiz: [
    { id: "cd-1", q: "Which of these is a way of reducing dissonance?", a: ["Deciding that the thing you did was not so bad after all", "Measuring your reaction time", "Noticing two unrelated facts", "Forgetting your keys"], why: "Changing the belief to fit the action is one route. Changing the action or adding a justification are others." },
    { id: "cd-2", q: "In the 1959 study, who rated the dull task as more enjoyable afterwards?", a: ["Those paid $1", "Those paid $20", "Both groups equally", "Those who refused to lie"], why: "The small payment was a poor excuse for the lie, so, the authors argued, the attitude changed instead." },
    { id: "cd-3", q: "What did the 2024 multi-lab replication find?", a: ["Free choice made no significant difference to attitudes", "The classic effect was twice as strong", "Attitudes did not move at all", "Only 39 people took part"], why: "Attitudes shifted after essay writing, but the predicted effect of choice did not appear, which weakens this line of evidence." }
  ]
},
{
  id: "reading-faces", stage: 2, field: "behaviour", min: 6, at: [256, 110],
  title: "What a face can tell you",
  summary: "Faces carry information, but there is no dictionary of expressions.",
  lead: "TV experts glance at a face and announce the emotion. The science is far more careful, and knowing its limits will make you better than the experts on TV.",
  body: [
    ["The core idea", "A facial movement is an observation. An emotion is an inference. The two are linked, but the link is loose and depends on the person, the culture and the context."],
    ["How it works", "In 2019, five scientists led by Lisa Feldman Barrett published a major review of the evidence. They concluded that people do sometimes smile when happy or scowl when angry, more often than chance would predict. But the same emotion is expressed in many different ways, and the same expression can go with different emotions. People smile in anger and scowl in confusion or plain concentration.\n\nSo a scowl raises the possibility of anger. It does not establish it."]
  ],
  example: "Someone frowns while you talk. Anger? Perhaps they are concentrating, facing the sun or trying to remember a name. Pause and ask, “What do you think?” That beats any amount of staring.",
  apply: ["Describe the movement first: “brows together, lips pressed”.", "Read it with the context: what happened one second before?", "Look for *change* in this person instead of comparing them with an imaginary average.", "Then check with a neutral question."],
  terms: [["Facial expression", "A visible facial movement or configuration. What it means depends on context."], ["Specificity", "How exclusively a sign points to one cause. A scowl has low specificity for anger."], ["Reliability", "How consistently a sign appears when its supposed cause is present."]],
  limits: "Be especially careful across cultures, with people you have only just met, and with anyone whose expressions work differently, for example some autistic people or people with facial paralysis.",
  refs: [["Barrett, L. F., Adolphs, R., Marsella, S., Martinez, A. M., & Pollak, S. D. (2019). Emotional expressions reconsidered. Psychological Science in the Public Interest, 20, 1–68.", "https://doi.org/10.1177/1529100619832930"]],
  quiz: [
    { id: "rf-1", q: "A person scowls. What is the most careful conclusion?", a: ["Anger is possible; concentration and other causes are too", "They are angry", "They are hiding something", "The scowl means nothing at all"], why: "Scowling goes with anger more often than chance would predict, but it also occurs in other states." },
    { id: "rf-2", q: "What did the 2019 review conclude?", a: ["Expressions vary widely by person, culture and situation", "Each emotion has one universal face", "Faces carry no information", "Only trained agents can read faces"], why: "It did not call faces meaningless. It found the links too variable for a simple expression-to-emotion dictionary." },
    { id: "rf-3", q: "Which is an observation and not an inference?", a: ["Her brows moved together after the question", "The question annoyed her", "She disagrees", "She is a tense person"], why: "Only the first could be confirmed on a video recording without interpretation." }
  ]
},
{
  id: "detecting-lies", stage: 2, field: "behaviour", min: 7, at: [210, 128],
  title: "Spotting lies: myths and evidence",
  summary: "Why body language fails, and what works a little better.",
  lead: "No blink, twitch or glance to the left gives a liar away. This is the lesson where films and evidence disagree the most.",
  body: [
    ["The core idea", "People are poor lie detectors. In 2006, Charles Bond and Bella DePaulo combined results from 206 documents and more than 24,000 judges. The average accuracy at telling lies from truths was about 54%. A coin gives 50%. People recognised 61% of the true statements but only 47% of the lies, because by default we tend to believe."],
    ["How it works", "The problem is the signal. DePaulo and colleagues examined 158 possible cues to deception in 2003. Many had no link to lying, or only a weak one. Liars did tend to be somewhat less forthcoming, and their stories were less compelling.\n\nA 2019 review by Aldert Vrij, Maria Hartwig and Pär Anders Granhag reached the same conclusion about body language: nonverbal cues to deceit are faint and unreliable.\n\nNervousness is the great trap. Honest people get nervous when they are suspected. You detect the stress of the situation and call it guilt."],
    ["What works better", "Shift from the body to the *content*. Let the person talk freely. Ask for details that could be checked. Compare the account with what you can establish independently: times, receipts, other people. Evidence catches lies; staring doesn't."]
  ],
  example: "Someone avoids your eyes while explaining why they were late. Don't score the eyes. Ask which train they took, then look at the timetable.",
  apply: ["Drop these myths: gaze aversion, fidgeting, looking up to one side, touching the nose.", "Ask open questions first and reveal what you know later.", "Look for checkable details and check them.", "If you know a person's normal behaviour, a change tells you that something changed. It does not tell you what."],
  terms: [["Deception cue", "Any behaviour that differs between lying and truth-telling. Most proposed cues are weak or absent."], ["Baseline", "How a particular person usually behaves in a comparable situation."], ["Truth bias", "The tendency to assume that others are telling the truth."]],
  limits: "Even better methods improve the odds; none of them gives certainty. Accusing an honest person has a real cost, so treat suspicion as a reason to check and never as a verdict.",
  refs: [["Bond, C. F., & DePaulo, B. M. (2006). Accuracy of deception judgments. Personality and Social Psychology Review, 10, 214–234.", "https://doi.org/10.1207/s15327957pspr1003_2"], ["DePaulo, B. M., et al. (2003). Cues to deception. Psychological Bulletin, 129, 74–118.", "https://doi.org/10.1037/0033-2909.129.1.74"], ["Vrij, A., Hartwig, M., & Granhag, P. A. (2019). Reading lies: Nonverbal communication and deception. Annual Review of Psychology, 70, 295–317.", "https://doi.org/10.1146/annurev-psych-010418-103135"]],
  quiz: [
    { id: "dl-1", q: "Roughly how accurate are people at telling lies from truths by judgement alone?", a: ["About 54%", "About 75%", "About 90%", "About 20%"], why: "Bond and DePaulo's meta-analysis found an average only slightly better than a coin toss." },
    { id: "dl-2", q: "A suspect fidgets and avoids eye contact. What does it show?", a: ["Possibly discomfort, which honest people feel too", "Deception", "Guilt, if both occur together", "A trained liar"], why: "These cues are weakly related to lying or not related at all, and suspicion alone makes honest people uneasy." },
    { id: "dl-3", q: "What is the most productive next step when you doubt a story?", a: ["Ask for checkable details and verify them", "Watch the eyes more closely", "Accuse them and watch the reaction", "Count the blinks"], why: "Independent evidence can settle the matter. Body language can't." }
  ]
},
{
  id: "cold-reading", stage: 2, field: "behaviour", min: 7, at: [262, 160],
  title: "Cold reading",
  summary: "How a stranger can seem to know everything about you.",
  lead: "Patrick Jane pretended to be a psychic before he became a consultant. This is the toolbox such performers use. Learn it so that you can recognise it.",
  body: [
    ["The core idea", "Cold reading is a set of techniques that persuade someone you know a great deal about them, although you have never met. The psychologist Ray Hyman, who had read palms himself, described it in 1977. The secret is that the *client* does most of the work."],
    ["How it works", "It begins with statements that fit almost everyone. In 1949, Bertram Forer gave his students a “personal” personality profile. On average they rated its accuracy at about 4.3 out of 5. All 39 of them had received the same text, assembled from a newsstand astrology book. Accepting vague statements as uniquely yours is now called the Barnum or Forer effect.\n\nThen the reader narrows down. A guess is phrased as a half-question: “There is an M… or an N?” The client reacts and supplies the fact. The reader hands it back a minute later as an insight. Hits are remembered and misses are forgotten."],
    ["The difference between Jane and a fraud", "Good observation says what the evidence is and can be wrong. Cold reading is built so that it cannot be wrong. That is the test to apply."]
  ],
  example: "“You can be sociable, but you also need time for yourself. You have an unfinished plan that bothers you.” It felt a little personal, didn't it? Now try to think of anyone it does not describe.",
  apply: ["Ask of any description: “Who would this *not* fit?”", "Count the misses too, not only the hits.", "Notice who supplied each fact: the reader, or you?", "Use the same test on horoscopes, personality quizzes and flattering sales talk."],
  terms: [["Cold reading", "Creating an illusion of knowledge about a stranger through general statements, guesses and feedback."], ["Barnum effect", "Accepting vague, general descriptions as specifically true of oneself."], ["Hit and miss", "A correct and an incorrect guess. Remembering only the hits makes guessing look like knowledge."]],
  limits: "Not everyone who does this is a conscious fraud. Some readers sincerely believe in their gift, because their clients keep confirming it.",
  refs: [["Forer, B. R. (1949). The fallacy of personal validation. Journal of Abnormal and Social Psychology, 44, 118–123.", "https://doi.org/10.1037/h0059240"], ["Hyman, R. (1977). “Cold reading”: How to convince strangers that you know all about them. The Zetetic (now Skeptical Inquirer), Spring/Summer 1977.", "https://www.skepdic.com/Hyman_cold_reading.htm"]],
  quiz: [
    { id: "cr-1", q: "What did all of Forer's students have in common?", a: ["They had received the same profile", "They had the same star sign", "They rejected the profile", "They knew that it was a trick"], why: "The text was identical for everyone, yet on average they rated it as a very good description of themselves." },
    { id: "cr-2", q: "Which statement is the best example of a Barnum statement?", a: ["“You are sometimes unsure whether you made the right decision.”", "“You were born in a town with a harbour.”", "“You have two brothers.”", "“You broke your left arm.”"], why: "It fits nearly everyone. The others are specific and can be plainly wrong." },
    { id: "cr-3", q: "What separates an honest inference from cold reading?", a: ["It names its evidence and could turn out to be wrong", "It is delivered with confidence", "It makes the listener feel understood", "It avoids details"], why: "A claim that cannot fail tells you nothing. An honest inference takes a risk." }
  ]
},
{
  id: "conformity", stage: 2, field: "behaviour", min: 6, at: [318, 158],
  title: "Conformity",
  summary: "How a group changes what one person is willing to say.",
  lead: "Ten people describe an incident in the same way. Is that ten pieces of evidence, or one piece repeated ten times?",
  body: [
    ["The core idea", "Conformity is adjusting what you say, do or believe to match a group. Sometimes that is sensible, because others may know more. Sometimes we do it only to avoid standing out."],
    ["How it works", "In the 1950s, Solomon Asch asked people to match the length of lines, an easy task. Everyone else in the room was working for the experimenter and gave the same wrong answer on certain trials. Roughly a third of the answers on those trials followed the group, and about three quarters of the participants gave in at least once.\n\nTwo details are easy to forget. Most answers were still *independent*. And when a single other person broke the unanimity, conformity dropped sharply.\n\nIn 1996, Rod Bond and Peter Smith combined 133 such studies from 17 countries. Conformity in the US studies had declined since the 1950s, and it tended to be higher in more collectivist cultures."]
  ],
  example: "In a meeting, the manager says, “I think we all agree.” Nobody speaks. The silence is not agreement. Ask for written opinions before the discussion and you may get a different result.",
  apply: ["Collect opinions separately *before* people hear each other.", "Ask whether agreeing sources are independent or are repeating one origin.", "Be the first dissenter when it matters. One is often enough to free the others.", "Note who speaks first."],
  terms: [["Conformity", "Changing behaviour or stated opinion to match a group."], ["Normative influence", "Going along in order to be accepted or to avoid disapproval."], ["Informational influence", "Going along because others seem to know better."]],
  limits: "Agreement is not automatically suspicious. Independent agreement is strong evidence. The question is whether it really is independent.",
  refs: [["Asch, S. E. (1956). Studies of independence and conformity: I. Psychological Monographs, 70(9), 1–70.", "https://doi.org/10.1037/h0093718"], ["Bond, R., & Smith, P. B. (1996). Culture and conformity: A meta-analysis of studies using Asch's line judgment task. Psychological Bulletin, 119, 111–137.", "https://doi.org/10.1037/0033-2909.119.1.111"]],
  quiz: [
    { id: "cf-1", q: "What sharply reduced conformity in Asch's experiments?", a: ["One other person breaking the unanimity", "A larger unanimous group", "Making the task harder", "Asking the group to speak louder"], why: "A single dissenter was enough to break much of the group's power." },
    { id: "cf-2", q: "Five witnesses agree, but they talked together first. How should you treat it?", a: ["As fewer than five independent pieces of evidence", "As five confirmations", "As proof of a conspiracy", "As worthless"], why: "They may have adopted each other's details. It still counts for something, just not for five." },
    { id: "cf-3", q: "What is the best way to learn what a group really thinks?", a: ["Collect individual written answers before discussion", "Ask for a show of hands", "Let the leader speak first", "Ask whether anyone disagrees"], why: "Separate answers can't be shaped by the first voice or by the majority." }
  ]
},
{
  id: "traces", stage: 2, field: "deduction", min: 7, at: [330, 208],
  title: "What objects and rooms reveal",
  summary: "Traces, habits, and how far you may read them.",
  lead: "People leave marks on their surroundings: worn soles, arranged desks, a chair pushed back. This is where detective fiction comes closest to something real.",
  body: [
    ["The core idea", "Actions leave traces. The French forensic pioneer Edmond Locard wrote that it is impossible for a criminal to act without leaving traces of his presence. The popular short form, “every contact leaves a trace”, is a later summary of his work."],
    ["How it works", "Traces come in two useful kinds. *Residue* is left by accident: dust, crumbs, a worn step. *Arrangement* is chosen: photos turned towards visitors, books in order. Residue tells you about behaviour. Arrangement tells you what someone wants to see, or wants others to see.\n\nCan strangers read a personality from a room? Partly. In 2002, Sam Gosling and colleagues let observers look at offices and bedrooms without meeting the occupants. Their judgements were most accurate for openness to new experience, with conscientiousness also doing relatively well. For agreeableness, the judgements of offices were not accurate at all. A room shows habits better than it shows kindness."]
  ],
  example: "A desk has one deeply worn chair and one that looks new. Residue: a single person sits here often. What you can't tell: whether they are lonely, unfriendly, or simply work alone.",
  apply: ["Ask what *repeated* action would produce this wear or this order.", "Separate residue from display.", "Look for a second, independent trace before you believe the first.", "Read habits. Be slow to read motives."],
  terms: [["Behavioural residue", "Physical traces left behind by everyday actions."], ["Exchange principle", "The forensic idea, derived from Locard's work, that contact transfers material between things."], ["Cue validity", "How strongly a visible cue is really related to what you infer from it."]],
  limits: "Rooms are shared, inherited, tidied for guests and furnished on a budget. And reading traces is no permission to snoop: practise on public places and on your own things.",
  refs: [["Gosling, S. D., Ko, S. J., Mannarelli, T., & Morris, M. E. (2002). A room with a cue. Journal of Personality and Social Psychology, 82, 379–398.", "https://doi.org/10.1037/0022-3514.82.3.379"], ["Locard's exchange principle. Encyclopedia.com, World of Forensic Science.", "https://www.encyclopedia.com/science/encyclopedias-almanacs-transcripts-and-maps/locards-exchange-principle"]],
  quiz: [
    { id: "tr-1", q: "Which is behavioural residue and not deliberate display?", a: ["A worn patch on the carpet in front of a window", "A framed diploma", "A poster facing the door", "Trophies on a shelf"], why: "Nobody chooses a worn patch. It accumulates from repeated behaviour." },
    { id: "tr-2", q: "Which trait did observers judge most accurately from rooms?", a: ["Openness to new experience", "Agreeableness", "Honesty", "Intelligence"], why: "Openness came out on top. Agreeableness was among the hardest to judge." },
    { id: "tr-3", q: "You see a very tidy office. What is the most careful reading?", a: ["Someone keeps it tidy; next, find out who, and whether it is always so", "The owner is a cold person", "The owner is hiding something", "The owner has no work to do"], why: "It may be a cleaner, a visit today or a habit. The trace is real, but its cause is still open." }
  ]
},
{
  id: "deductive-reasoning", stage: 3, field: "deduction", min: 7, at: [276, 212],
  title: "Deductive reasoning",
  summary: "When the premises are true, the conclusion cannot fail.",
  lead: "Real deduction is stricter than anything a TV detective does. It is also the only kind of reasoning that gives certainty.",
  body: [
    ["The core idea", "An argument is *valid* if the conclusion must be true whenever the premises are true. It is *sound* if it is valid and its premises are in fact true. Validity is about structure. Soundness also needs facts."],
    ["Two forms that work", "From “If it is a dog, it is a mammal”:\n\n*Modus ponens.* It is a dog. So it is a mammal.\n\n*Modus tollens.* It is not a mammal. So it is not a dog.\n\nThe second is the detective's favourite. It eliminates."],
    ["Two forms that only look right", "*Affirming the consequent.* It is a mammal, so it is a dog. No: it could be a cat.\n\n*Denying the antecedent.* It is not a dog, so it is not a mammal. No: the same cat.\n\nMost bad detective work is the first of these: “If he were guilty he would be nervous. He is nervous. So he is guilty.”"]
  ],
  example: "The alarm is always triggered if the front door opens at night. The alarm was not triggered. So the front door did not open. This is valid. Whether it is *sound* depends on whether the alarm was switched on and working.",
  apply: ["Rewrite the claim as “If A, then B”.", "Ask which piece you really have: A, B, not-A or not-B. Only *A* and *not-B* allow a conclusion.", "Then attack the premise: is the “if” always true?"],
  terms: [["Valid", "The conclusion must be true if the premises are true."], ["Sound", "Valid, with premises that are actually true."], ["Modus tollens", "If A then B; not B; therefore not A."], ["Affirming the consequent", "The fallacy: if A then B; B; therefore A."]],
  limits: "Deduction does not create new facts; it draws out what the premises already contain. In daily life the premises are rarely certain, which is why the next lesson matters.",
  refs: [["Shapiro, S., & Kouri Kissel, T. Classical Logic. Stanford Encyclopedia of Philosophy.", "https://plato.stanford.edu/entries/logic-classical/"], ["Wason, P. C. (1968). Reasoning about a rule. Quarterly Journal of Experimental Psychology, 20, 273–281.", "https://doi.org/10.1080/14640746808400161"]],
  quiz: [
    { id: "deduction-check", q: "Which statement best describes a sound deductive argument?", a: ["It is valid and its premises are true", "It has a persuasive speaker", "Its conclusion is popular", "It contains many examples"], why: "Soundness requires both a valid structure and true premises." },
    { id: "dr-2", q: "If it rained, the grass is wet. The grass is wet. What follows?", a: ["Nothing certain; something else may have wet it", "It rained", "It did not rain", "It will rain again"], why: "Concluding “it rained” is affirming the consequent. A sprinkler or dew would also explain the wet grass." },
    { id: "dr-3", q: "If she took the 8:00 train, she has a ticket for it. She has no such ticket. If both premises are true:", a: ["She did not take the 8:00 train", "She may have taken it", "She took a later train", "She lost the ticket"], why: "This is modus tollens. The premise allows no exceptions, so no ticket means no 8:00 train. In real life you would question that premise." }
  ]
},
{
  id: "abductive-reasoning", stage: 3, field: "deduction", min: 6, at: [222, 190],
  title: "Abduction: the detective's real method",
  summary: "What Sherlock calls deduction is usually something else.",
  lead: "“You have been in Afghanistan, I perceive.” Brilliant, but not deduction. The facts did not guarantee it. Holmes picked the best explanation available.",
  body: [
    ["The core idea", "Abduction, or inference to the best explanation, starts from facts and asks: what would best explain them? Philosophers usually list it as one of three main types of inference, beside deduction and induction. Deduction guarantees. Induction generalises from observed cases. Abduction explains."],
    ["How it works", "The *Stanford Encyclopedia of Philosophy* gives an everyday case. You know that two friends had a terrible row that ended their friendship. Now you see them jogging together. The best explanation is that they have made up. It doesn't follow with certainty, because they might share a problem that they have to discuss.\n\nA good explanation covers all the facts, needs few extra assumptions, fits what you already know, and predicts something you can go and check."],
    ["The hidden weakness", "You can only choose the best of the explanations you have thought of. If the true one is not on your list, the winner is still wrong. So make the list longer before you choose."]
  ],
  example: "Crumbs, an open jar and a plate in the kitchen at 7 a.m. Best explanation: somebody had a midnight snack. A burglar who stopped for a sandwich would also fit, but it needs far more assumptions.",
  apply: ["List at least three explanations before you rate any of them.", "Score each one: covers all facts? few assumptions? fits background knowledge?", "Take the leader and ask what *else* must be true if it is right. Check that.", "Say “the best explanation so far”."],
  terms: [["Abduction", "Inferring the explanation that best accounts for the evidence. Also called inference to the best explanation."], ["Induction", "Generalising from observed cases to a broader claim or prediction."], ["Parsimony", "Preferring the explanation that needs fewer unsupported assumptions, other things being equal."]],
  limits: "Simple is a tie-breaker, not a law. Reality is sometimes complicated. And fictional detectives are right because their author made it so.",
  refs: [["Douven, I. Abduction. Stanford Encyclopedia of Philosophy.", "https://plato.stanford.edu/entries/abduction/"]],
  quiz: [
    { id: "ab-1", q: "Which describes abduction?", a: ["Choosing the explanation that best accounts for the facts", "Drawing a conclusion that cannot be false", "Counting cases to find an average", "Repeating an experiment"], why: "Abduction moves from facts to their best explanation. The result is plausible and not guaranteed." },
    { id: "ab-2", q: "What is the main hidden risk of choosing the “best” explanation?", a: ["The true explanation may not be on your list", "It is always too simple", "It takes too long", "It can never be tested"], why: "Best of a bad list is still bad. Generating more candidates is the cheapest protection." },
    { id: "ab-3", q: "Your leading explanation seems strong. What should you do now?", a: ["Work out what else must be true if it is right, and check", "Announce it", "Look for more facts of the same kind", "Drop the alternatives for good"], why: "A prediction you haven't checked yet is where a wrong explanation gets caught." }
  ]
},
{
  id: "testing-hypotheses", stage: 3, field: "deduction", min: 7, at: [172, 212],
  title: "Testing an idea properly",
  summary: "Ask the question that could prove you wrong.",
  lead: "Four cards and one rule. It is among the most famous puzzles in the psychology of reasoning, and most people get it wrong.",
  body: [
    ["The puzzle", "Each card has a letter on one side and a number on the other. You see: *A, K, 4, 7*. The rule: “If there is a vowel on one side, there is an even number on the other.” Which cards must you turn over to find out whether the rule is broken? Decide before you read on."],
    ["The answer", "*A* and *7*. An odd number behind A breaks the rule. A vowel behind 7 breaks it as well. The 4 can't break anything: the rule never said that consonants must have odd numbers. Peter Wason, who created this task, found that fewer than one person in ten solved it. A common choice is A and 4, the cards that could *agree* with the rule, while the 7 is forgotten."],
    ["Why it matters", "A test is worth something only if some result would count against your idea. If every possible answer fits, you have not tested anything; you have only collected applause."]
  ],
  example: "You think that coffee after 5 p.m. ruins your sleep. Remembering bad nights after coffee is turning over the 4. You also need the good nights after coffee, and the bad nights without it.",
  apply: ["Say it out loud: “I am wrong if…”. If you can't finish the sentence, the idea isn't testable yet.", "Check the 7: look for cases without the effect and see whether the cause was there.", "Decide what counts as failure *before* you look."],
  terms: [["Hypothesis", "A proposed explanation or rule that can be tested."], ["Falsifiable", "Stated so that some possible observation would show it to be false."], ["Selection task", "Wason's four-card puzzle about testing a conditional rule."]],
  limits: "One failed test does not always kill an idea. The test itself may be faulty. But you should be able to say what would kill it.",
  refs: [["Wason, P. C. (1968). Reasoning about a rule. Quarterly Journal of Experimental Psychology, 20, 273–281.", "https://doi.org/10.1080/14640746808400161"], ["Thornton, S. Karl Popper. Stanford Encyclopedia of Philosophy.", "https://plato.stanford.edu/entries/popper/"]],
  quiz: [
    { id: "th-1", q: "Rule: “If a person drinks beer, they are over 18.” Whom must you check?", a: ["The beer drinker and the 16-year-old", "The beer drinker and the 25-year-old", "The cola drinker and the 16-year-old", "Only the beer drinker"], why: "Only a beer drinker who is too young, or a 16-year-old with beer, can break the rule. It is the four-card puzzle in ordinary clothes." },
    { id: "th-2", q: "In the card puzzle, why is turning the 4 useless?", a: ["Nothing behind it could break the rule", "Even numbers are always correct", "It has already been checked", "There is certainly a vowel behind it"], why: "The rule says what must be behind a vowel. It doesn't say what must be behind an even number." },
    { id: "th-3", q: "Which claim is falsifiable?", a: ["The shop is closed on Sundays", "Everything happens for a reason", "The spirits only appear to believers", "It will succeed when the time is right"], why: "One Sunday visit could show it to be false. The others can be defended whatever happens." }
  ]
},
{
  id: "correlation-causation", stage: 3, field: "critical", min: 7, at: [160, 166],
  title: "Correlation and causation",
  summary: "Two things moving together, and the four reasons why.",
  lead: "Countries that eat more chocolate win more Nobel Prizes. That is a real, published result. Should you buy chocolate?",
  body: [
    ["The core idea", "A correlation says that two things vary together. Causation says that changing one would change the other. The first is a clue to the second, never a proof by itself."],
    ["How it works", "In 2012, Franz Messerli reported a correlation of 0.79 between chocolate consumption and Nobel laureates per person across 23 countries, in a playful note in a leading medical journal. When you see such a link, run through four explanations:\n\n1. A causes B.\n2. B causes A.\n3. Something else causes both. Here, national wealth is an obvious candidate.\n4. Chance, or the way the cases were selected."],
    ["How to argue for a cause", "The strongest tool is an experiment with random assignment. Where that is impossible, investigators weigh several kinds of evidence. In 1965, Austin Bradford Hill offered nine viewpoints, including strength, consistency and time order. He stressed that none of them was a hard-and-fast rule."]
  ],
  example: "Ice cream sales and swimming accidents rise together. Hot weather drives both. Banning ice cream would save nobody.",
  apply: ["For every “X is linked to Y”, ask: could Y cause X? Could Z cause both?", "Check the order in time. A cause does not come after its effect.", "Ask whether anyone *changed* X and watched what happened to Y."],
  terms: [["Correlation", "A statistical relationship in which two variables tend to vary together."], ["Confounder", "A third factor that influences both variables and can create a misleading link."], ["Reverse causation", "When the supposed effect is really the cause."], ["Random assignment", "Placing participants into groups by chance, so that other differences tend to balance out."]],
  limits: "Don't swing to the other extreme. “Correlation is not causation” does not mean that correlation is worthless. The link between smoking and lung cancer began as a correlation that survived every challenge.",
  refs: [["Messerli, F. H. (2012). Chocolate consumption, cognitive function, and Nobel laureates. New England Journal of Medicine, 367, 1562–1564.", "https://doi.org/10.1056/NEJMon1211064"], ["Hill, A. B. (1965). The environment and disease: Association or causation? Proceedings of the Royal Society of Medicine, 58, 295–300.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1898525/"]],
  quiz: [
    { id: "correlation-check", q: "Ice cream sales and swimming accidents both increase in summer. What is the most careful conclusion?", a: ["The variables are associated; temperature may influence both", "Ice cream causes accidents", "Accidents cause ice cream sales", "There is no relationship"], why: "A correlation does not establish causation. A third variable, such as temperature, may influence both." },
    { id: "cc-2", q: "Towns with more police officers have more crime. Which explanation is a case of reverse causation?", a: ["High crime led the towns to hire more officers", "Officers commit the crimes", "Bigger towns have more of both", "It is a coincidence"], why: "The supposed effect, crime, would be the cause of the police numbers. “Bigger towns” is a confounder." },
    { id: "cc-3", q: "Which study gives the strongest evidence that a pill works?", a: ["People assigned at random to the pill or to a placebo", "People who chose the pill compared with those who didn't", "Enthusiastic reviews from users", "One country that uses it, compared with one that doesn't"], why: "Random assignment tends to balance other differences, so a difference in outcome points to the pill." }
  ]
},
{
  id: "base-rates", stage: 3, field: "critical", min: 7, at: [116, 194],
  title: "Base rates",
  summary: "Ask how common something is before you ask how well it fits.",
  lead: "A test is 95% accurate and it says yes. How worried should you be? Many doctors get this one wrong.",
  body: [
    ["The core idea", "The base rate is how common something is before you look at the particular case. Ignoring it, and judging only by how well the evidence fits, is called base-rate neglect."],
    ["How it works", "A disease affects 1 person in 1,000. A test never misses it, but gives a false alarm for 5% of healthy people. Your test is positive. What is the chance that you have the disease?\n\nImagine 1,000 people. One is ill and tests positive. Of the other 999, about 50 test positive by mistake. So about 51 people have a positive result and *one* of them is ill: roughly 2%.\n\nIn 2014, researchers put this question to 61 doctors and medical students at a hospital in the USA. Only 14 gave the correct answer."],
    ["The detective version", "“He fits the profile perfectly” means little if thousands of innocent people fit it too. Always ask how many others would match."]
  ],
  example: "Hoofbeats outside your window in Europe: think of horses, not zebras. The sound fits both. The base rate decides.",
  apply: ["Turn percentages into people: “Out of 1,000 such cases…”.", "Start with the base rate, then adjust it for the evidence.", "Ask about false alarms as well as about hits."],
  terms: [["Base rate", "How common something is in the relevant group before specific evidence is considered."], ["False positive", "A positive result when the condition is absent."], ["Base-rate neglect", "Judging a probability from the specific evidence while ignoring how common the thing is."]],
  limits: "The answer depends on the *right* reference group. For someone with clear symptoms, the starting chance is already much higher than for the whole population. (This is a lesson in reasoning, not medical advice.)",
  refs: [["Manrai, A. K., Bhatia, G., Strymish, J., Kohane, I. S., & Jain, S. H. (2014). Medicine's uncomfortable relationship with math. JAMA Internal Medicine, 174, 991–993.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4955674"], ["Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185, 1124–1131.", "https://doi.org/10.1126/science.185.4157.1124"]],
  quiz: [
    { id: "br-1", q: "1 in 1,000 people is ill. The test never misses, but falsely flags 5% of healthy people. You test positive. Your chance of being ill is about:", a: ["2%", "95%", "50%", "5%"], why: "Of 1,000 people, 1 is truly positive and about 50 are false alarms. 1 in 51 is roughly 2%." },
    { id: "br-2", q: "A quiet man loves order and detail. Is he more likely to be a librarian or a farmer? What should you ask first?", a: ["How many male farmers and male librarians there are", "How tidy librarians are", "Whether he wears glasses", "What his neighbours think"], why: "If there are far more farmers, even a description that “fits” a librarian may more often belong to a farmer." },
    { id: "br-3", q: "Which question exposes base-rate neglect?", a: ["“How many innocent people would also match?”", "“How well does he match?”", "“How sure are you?”", "“Who else thinks so?”"], why: "A match is only as strong as it is rare among everyone who could have matched." }
  ]
},
{
  id: "survivorship-bias", stage: 3, field: "critical", min: 5, at: [106, 142],
  title: "Survivorship bias",
  summary: "The evidence you never see can be the most important.",
  lead: "The aeroplanes came back full of holes. Where should the armour go? The answer is a small masterpiece of reasoning about what is missing.",
  body: [
    ["The core idea", "Survivorship bias is drawing conclusions only from cases that passed some filter, while the ones that did not are out of sight."],
    ["How it works", "During the Second World War, the statistician Abraham Wald worked out how to estimate the vulnerability of aircraft from the damage on those that *returned*. The key step is to remember the missing planes. If hits to a certain part are rare among the returning aircraft, one explanation is that planes hit there did not return. The untouched places on the survivors may be the deadly ones.\n\nWald's memoranda are real and were reprinted in 1980. The popular retelling, with sceptical officers and a drawing of a red-dotted plane, goes well beyond them: very little source material about the episode survives."]
  ],
  example: "“These five millionaires left school early.” How many people left school early and did not become millionaires? They don't give interviews.",
  apply: ["Ask: “Who is not in this sample, and why?”", "Look for the failures: closed firms, abandoned plans, people who left.", "When all the examples are successes, stop and look for the filter."],
  terms: [["Survivorship bias", "Error caused by looking only at cases that survived a selection process."], ["Selection effect", "Distortion that arises from how cases came to be in your sample."]],
  limits: "Survivors still teach you something. You simply can't learn what *made the difference* without comparing them with those who failed.",
  refs: [["Wald, A. (1943, reprinted 1980). A method of estimating plane vulnerability based on damage of survivors. Center for Naval Analyses, CRC 432.", "https://apps.dtic.mil/sti/pdfs/ADA091073.pdf"], ["Mangel, M., & Samaniego, F. J. (1984). Abraham Wald's work on aircraft survivability. Journal of the American Statistical Association, 79, 259–267.", "https://doi.org/10.1080/01621459.1984.10478038"], ["Casselman, B. (2016). The legend of Abraham Wald. American Mathematical Society.", "https://www.ams.org/samplings/feature-column/fc-2016-06"]],
  quiz: [
    { id: "sb-1", q: "Returning planes have many holes in the wings and few in the engines. What may that suggest?", a: ["Planes hit in the engine often did not return", "Engines are rarely hit", "Wings need the armour most", "The enemy aims at wings"], why: "The sample contains only survivors. Few engine hits among them may mean that engine hits were fatal." },
    { id: "sb-2", q: "“Old buildings were built better, just look at those that still stand.” What is missing?", a: ["The old buildings that collapsed or were demolished", "The names of the architects", "The price of stone", "Modern buildings"], why: "We see only the old buildings that lasted. The weak ones have been removed from view." },
    { id: "sb-3", q: "Which question best reveals survivorship bias?", a: ["“Who is not in this sample?”", "“How successful are they?”", "“What do they have in common?”", "“How old are they?”"], why: "Common features of winners mean little until you know whether the losers had them too." }
  ]
},
{
  id: "lateral-reading", stage: 3, field: "critical", min: 6, at: [60, 168],
  title: "Checking sources like a professional",
  summary: "Leave the page. That is the whole trick.",
  lead: "To judge an unknown website, most of us read it carefully. Professional fact-checkers do the opposite: they leave it.",
  body: [
    ["The core idea", "Lateral reading means opening new tabs to find out what *others* say about a source before you spend time on what it says about itself."],
    ["How it works", "Sam Wineburg and Sarah McGrew of Stanford watched 45 experienced internet users evaluate live websites: 10 historians, 10 professional fact-checkers and 25 students. Historians and students tended to stay on the page and were often swayed by things that are easy to fake, such as an official-looking logo or domain name. The fact-checkers left almost at once, searched for the organisation behind the page, and reached better-founded conclusions in a fraction of the time.\n\nThey also practised *click restraint*: they scanned the whole list of search results before choosing one, instead of clicking on the first."]
  ],
  example: "An institute with a serious name publishes a surprising health claim. Don't read its “About us” page first. Search for its name together with “funding” or “criticism”.",
  apply: ["Who is behind it? Search for the name outside the site.", "What is the evidence? Find the original study or document, not an article about an article.", "What do other reliable sources say? Look for independent confirmation.", "Scan the whole results page before you click."],
  terms: [["Lateral reading", "Leaving a source to check what other sources say about it."], ["Vertical reading", "Staying within a page and judging it by its own content and appearance."], ["Click restraint", "Reviewing the search results before choosing which one to open."], ["Primary source", "The original document, data or testimony."]],
  limits: "The study compared small groups chosen for their expertise, so treat it as a close look at how experts work, not as a survey of the public.",
  refs: [["Wineburg, S., & McGrew, S. (2019). Lateral reading and the nature of expertise. Teachers College Record, 121(11), 1–40.", "https://doi.org/10.1177/016146811912101102"], ["Stanford's summary of the study (2017).", "https://news.stanford.edu/stories/2017/10/fact-checkers-outperform-historians-evaluating-online-information"]],
  quiz: [
    { id: "lr-1", q: "You land on an unknown site. What does a fact-checker do first?", a: ["Leaves it to see what others say about it", "Reads it closely to the end", "Judges the design", "Reads the “About us” page"], why: "A site controls everything on its own pages. It doesn't control what others say." },
    { id: "lr-2", q: "Which signal is weakest as evidence of reliability?", a: ["A professional logo and layout", "Independent confirmation", "A link to the original data", "A record of corrections"], why: "Appearance is cheap to produce, and it misled many of the participants." },
    { id: "lr-3", q: "Three articles repeat the same claim and all cite one blog. How many sources do you have?", a: ["One", "Three", "Four", "None that could ever be used"], why: "Repetition is not confirmation. Everything rests on the blog, so check the blog." }
  ]
},
{
  id: "fermi-estimation", stage: 3, field: "critical", min: 6, at: [40, 214],
  title: "Estimate almost anything",
  summary: "Break a big unknown into small things you do know.",
  lead: "Reacher works out numbers in his head while others reach for a phone. The method behind it is named after the physicist Enrico Fermi, and it needs only multiplication.",
  body: [
    ["The core idea", "A Fermi estimate splits a question you can't answer into several that you can answer roughly. You are not after the exact number. You want the right order of magnitude: is it ten, a hundred or a thousand?"],
    ["How it works", "How many hairdressers work in a city of 400,000 people?\n\nSay each person has about 5 haircuts a year: 2,000,000 haircuts. A hairdresser does perhaps 8 a day on 230 working days: about 1,800 a year. Two million divided by 1,800 is about 1,100 hairdressers.\n\nEvery input is a guess, but some are too high and others too low, so the errors tend to cancel out in part. If someone claims that there are 30, or 40,000, you now know that something is wrong."]
  ],
  example: "A man says that he counted a million in cash by hand last night, in 20-euro notes. That is 50,000 notes. At one note per second it is almost 14 hours without a break. You didn't need to watch his eyes.",
  apply: ["Write the chain: total = people × share × times per year…", "Round without mercy. Use 400, not 387.", "For each guess, think of a low and a high value and aim between them.", "Finish with a sanity check from another direction."],
  terms: [["Fermi estimate", "A rough calculation that combines several simple estimates."], ["Order of magnitude", "The size of a number to the nearest power of ten."], ["Sanity check", "A quick test of whether a result is plausible at all."]],
  limits: "If all your guesses lean the same way, the errors multiply instead of cancelling. State your assumptions so that others can correct them.",
  refs: [["Weinstein, L., & Adam, J. A. (2008). Guesstimation: Solving the World's Problems on the Back of a Cocktail Napkin. Princeton University Press.", ""]],
  quiz: [
    { id: "fe-1", q: "What is the goal of a Fermi estimate?", a: ["The right order of magnitude", "The exact number", "An impressive guess", "A legal proof"], why: "Knowing whether the answer is near 100 or near 10,000 is often all that a decision needs." },
    { id: "fe-2", q: "Your heart beats about 70 times a minute. Roughly how many beats is that in a day?", a: ["100,000", "10,000", "1,000,000", "4,000"], why: "70 × 60 × 24 = 100,800." },
    { id: "fe-3", q: "Someone says they read 300 books of 300 pages last year. At 40 pages an hour, how long is that per day?", a: ["About 6 hours", "About 1 hour", "About 12 hours", "About 20 minutes"], why: "90,000 pages ÷ 40 = 2,250 hours. Divided by 365, that is a little over 6 hours a day. Possible, but worth a question." }
  ]
}
];
