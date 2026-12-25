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

/* Order of this list is the recommended path. */
TALIST.lessons = [
{
  id: "inattentional-blindness", stage: 0, field: "psychology", min: 6,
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
    { id: "ib-2", q: "What did the radiologist study show about experts?", a: ["They can miss something unexpected while searching", "Training makes experts immune to the effect", "They only miss objects smaller than a nodule", "They noticed the gorilla but called it irrelevant"], why: "Twenty of the 24 radiologists did not report the gorilla. It was far larger than the nodules they were looking for." },
    { id: "ib-3", q: "Which habit best reduces the risk of missing something important?", a: ["Look once without a goal, then sweep in a fixed order", "Concentrate harder on the detail that seems most important", "Trust that anything important will stand out by itself", "Look around as fast as you can"], why: "Focusing harder narrows attention further. A deliberate sweep sends it to places it would not visit by itself." }
  ]
},
{
  id: "observational-reasoning", stage: 0, field: "deduction", min: 6,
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
    { id: "or-2", q: "Which sentence is a pure observation?", a: ["She looked at her watch three times", "She was bored with the conversation", "She wanted to leave as soon as possible", "She was late for something important"], why: "Only the first describes what happened. The other three explain it, and all three could be wrong." },
    { id: "or-3", q: "You have two explanations that both fit the facts. What should you do next?", a: ["Look for a fact that would be true under only one of them", "Pick the one that makes the more interesting story", "Pick the one that you thought of first", "Collect as many further facts as possible that fit both of them"], why: "Facts that fit both explanations can't separate them, however many you collect." }
  ]
},
{
  id: "situation-awareness", stage: 0, field: "deduction", min: 6,
  title: "Situation awareness",
  summary: "See it, understand it, and guess what comes next.",
  lead: "Jack Reacher sits with his back to the wall and knows where the doors are. It isn't magic and it isn't paranoia. It is a routine, and pilots are trained in the same one.",
  body: [
    ["The core idea", "Situation awareness means knowing what is going on around you well enough to act. In 1995 the engineer Mica Endsley described it in three levels. *Perceive*: what is here? *Understand*: what does it mean together? *Project*: what will probably happen next?"],
    ["How it works", "The levels build on each other. If you never noticed the wet floor, no amount of cleverness will help you predict the fall.\n\nEndsley named attention and working memory as the main limits. You can't take in everything and you can't hold much of it. Two things help you past these limits: a goal that tells you what matters, and experience with similar places, so that you know what *normal* looks like.\n\nThat second point is the useful secret. You don't need to watch everything if you know the normal picture. You only need to notice what doesn't fit it."]
  ],
  example: "A railway platform. Perceive: people are standing closer to the edge than a minute ago, and the board has changed. Understand: a train is about to arrive. Project: the crowd will push towards the doors, so step back from the pushchair and pick your spot now.",
  apply: ["On entering a place, answer three questions: What is here? What does it mean? What is likely next?", "Learn the normal picture first: how loud, how fast, how many people. Then look for the exception.", "Make one small prediction and check it. Being wrong is the fastest way to improve."],
  terms: [["Situation awareness", "Perceiving what is around you, understanding what it means, and projecting what will happen next."], ["Baseline", "The normal picture of a place or person, against which a change becomes visible."], ["Projection", "The third level of situation awareness: predicting the near future from what you see and understand."]],
  limits: "The model was made for pilots and other operators, and researchers still argue about how to measure it. Constant alertness is also tiring and makes harmless things look suspicious. Take a few seconds at the door, then relax.",
  refs: [["Endsley, M. R. (1995). Toward a theory of situation awareness in dynamic systems. Human Factors, 37, 32–64.", "https://doi.org/10.1518/001872095779049543"]],
  quiz: [
    { id: "sa-1", q: "You notice that the café has gone quiet and that everyone is looking at the door. Which level comes next?", a: ["Understanding: what could these signs mean together?", "Projection: decide what will happen in an hour", "Perception: count the chairs", "Memory: recall your last visit"], why: "You have perceived the signs. Now you connect them, and only then does a prediction make sense." },
    { id: "sa-2", q: "Why does knowing the normal picture help so much?", a: ["You only have to notice what doesn't fit it", "It lets you stop paying attention to your surroundings", "Places that look normal are always safe", "It increases your working memory"], why: "Attention is limited. A known baseline turns “watch everything” into “spot the exception”." },
    { id: "sa-3", q: "A driver sees a ball roll into the street and brakes before any child appears. What has the driver done?", a: ["Projected what is likely to happen", "Perceived a child", "Guessed at random", "Broken the order of the levels"], why: "Ball seen, meaning understood, child expected. That is the third level at work." }
  ]
},
{
  id: "reconstructive-memory", stage: 0, field: "psychology", min: 7,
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
    { id: "rm-3", q: "When is a witness's confidence most informative?", a: ["At the first, properly conducted identification", "After several interviews about the same event", "In court, months later, when the witness has had time to think", "It is never informative"], why: "Initial confidence under good procedures is a strong indicator. Later confidence can be inflated by feedback and repetition." }
  ]
},
{
  id: "memory-palace", stage: 0, field: "psychology", min: 7,
  title: "The memory palace",
  summary: "An ancient technique that lets ordinary memory hold long lists.",
  lead: "Patrick Jane uses one on screen. Memory athletes use one in competition. It is one of the few “detective superpowers” that you can really learn.",
  body: [
    ["The core idea", "The method of loci, or memory palace, attaches things you want to remember to places along a route you already know. To recall them, you walk the route in your mind and look at what you left there."],
    ["How it works", "The method borrows a strength. Most of us remember places far better than lists. A vivid image fixed to a familiar spot gives each item its own hook, and the route keeps the order.\n\nIn a 2017 study led by Martin Dresler, people with ordinary memory were trained in the method for six weeks, in sessions of 30 minutes. They then remembered far more words from a list than before, and the advantage was still measurable four months later. Groups that trained working memory, or did not train at all, showed no comparable gain. (The participants were 51 young men, so we can't assume the same size of effect for everyone.)"]
  ],
  example: "You need milk, batteries, stamps and bread. A bottle of milk rings your doorbell, suitcase in hand. A battery straightens its bow tie in the hall mirror. A postage stamp climbs the stairs with a letter under its arm. A warm loaf is asleep in your bed. Absurd is good: it sticks.",
  apply: ["Choose a route you know well: your home, or the walk to work. Fix ten stops, always in the same order.", "Put one exaggerated, moving image at each stop.", "Walk it once right away, once tonight and once tomorrow. Then test yourself without looking."],
  terms: [["Method of loci", "Remembering items by placing them, as images, along a familiar route."], ["Mnemonic", "Any technique that makes information easier to store and retrieve."], ["Retrieval practice", "Strengthening memory by recalling information instead of reading it again."]],
  limits: "A palace is excellent for lists, names and speeches. It doesn't give you understanding, and it isn't a photographic memory. You still have to notice something before you can store it.",
  refs: [["Dresler, M., et al. (2017). Mnemonic training reshapes brain networks to support superior memory. Neuron, 93, 1227–1235.", "https://doi.org/10.1016/j.neuron.2017.02.003"], ["Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17, 249–255.", "https://doi.org/10.1111/j.1467-9280.2006.01693.x"]],
  quiz: [
    { id: "mp-1", q: "Why does a memory palace use a route you already know?", a: ["The familiar order gives each item a place to be found", "New places are too exciting to remember anything in", "A known route lets you skip practice altogether", "The method works only inside real buildings"], why: "The route is already stored. You only add one image per stop, and the order comes free." },
    { id: "mp-2", q: "Which image will probably serve you best for “milk”?", a: ["Your front door gushing milk over your shoes", "The word MILK written in neat black letters", "A closed carton of milk standing on a shelf", "The colour white"], why: "Vivid, unusual images tied to the location are easier to find again than plain ones." },
    { id: "mp-3", q: "You have placed ten items. What is the best way to keep them?", a: ["Recall the route from memory, then repeat it later", "Read the whole list ten more times on the same evening", "Add twenty more items at once", "Avoid thinking about it until you need it"], why: "Recalling strengthens memory more than rereading does, particularly when you are tested days later." }
  ]
},
{
  id: "sky-compass", stage: 0, field: "deduction", min: 7,
  title: "Direction and time from the sky",
  summary: "Find north, and roughly the hour, without a phone.",
  lead: "Basic knowledge is the detective's quiet advantage. Anyone can look at a shadow. Few people read it.",
  body: [
    ["The core idea", "The Earth turns once in a day, so the Sun seems to travel 15 degrees across the sky every hour. North of the tropics it rises roughly in the east, stands due south when it is highest, and sets roughly in the west. Shadows point the other way: west in the morning, north in the middle of the day, east in the evening."],
    ["At night", "The North Star, Polaris, stands almost exactly above the North Pole, so it marks north all night. To find it, take the two stars at the end of the bowl of the Plough (the Big Dipper), Merak and Dubhe, and follow the line through them. Its height above the horizon in degrees is roughly your latitude.\n\nA full Moon is opposite the Sun. It rises around sunset and stands in the south around midnight."],
    ["In a city", "Satellites for television sit above the equator and turn together with the Earth, so from the ground they seem to stand still. Dishes in Europe therefore point roughly south. A street full of dishes is a street full of compasses.\n\nMoss is a poor compass. In the northern hemisphere it does tend to prefer the shady north side of trees, but it grows wherever there is enough moisture."]
  ],
  example: "Someone shows you a photo from Prague: “Sunrise at our hotel.” The shadows in it point east. The Sun must be in the west, so the picture was taken in the afternoon or evening.",
  apply: ["Once a day, guess north from the Sun and check it on your phone.", "Push a stick into the ground and mark the tip of its shadow. Wait 20 minutes and mark it again. The line from the first mark to the second runs roughly from west to east.", "Combine at least two signs: the Sun, the dishes, the map in your head."],
  terms: [["Solar noon", "The moment when the Sun is highest. It often differs from 12:00 on the clock, especially during summer time."], ["Polaris", "The North Star. It stands almost directly above the North Pole, so it marks north."], ["Geostationary orbit", "An orbit above the equator in which a satellite turns with the Earth and seems to stand still in the sky."]],
  limits: "These are rough tools. The Sun rises exactly in the east only around the equinoxes; in summer it rises and sets further north, in winter further south. In the southern hemisphere the midday Sun stands in the north. For a real journey, take a map and a compass.",
  refs: [["Royal Museums Greenwich. Ursa Minor (Little Bear) and Polaris.", "https://www.rmg.co.uk/stories/space-astronomy/ursa-minor-little-bear-polaris"], ["European Space Agency. Types of orbits.", "https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits"], ["Keating, H. (2020). What side of the tree does moss grow on? Woodland Trust.", "https://www.woodlandtrust.org.uk/blog/2020/01/moss-and-trees/"]],
  quiz: [
    { id: "sc-1", q: "It is early morning in Vienna. Which way does your shadow point?", a: ["Roughly west", "Roughly east", "Exactly south", "Straight down"], why: "The Sun is in the east, and a shadow always falls on the opposite side." },
    { id: "sc-2", q: "In Europe the satellite dishes on a block of flats all face you. Which way are you looking?", a: ["Roughly north", "Roughly south", "Roughly west", "It can't be said at all"], why: "The dishes point roughly south, towards you. So you stand to the south of them and look north." },
    { id: "sc-3", q: "Why is moss alone a weak compass?", a: ["It follows moisture, which has many causes", "It only grows in cities and on old walls", "It always grows on the sunny south side", "It slowly moves around the trunk during the day"], why: "Shade from the north is just one reason why a surface stays damp." }
  ]
},
{
  id: "confirmation-bias", stage: 1, field: "psychology", min: 6,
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
  id: "availability-heuristic", stage: 1, field: "psychology", min: 5,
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
    { id: "ah-1", q: "After watching a shark documentary you feel that shark attacks are frequent. What happened?", a: ["Vivid examples are now easy to recall", "You worked out the base rate from the film", "You now believe that you knew it all along", "Documentaries increase the number of attacks"], why: "Ease of recall rose. The actual frequency did not." },
    { id: "ah-2", q: "Why did people misjudge the letter K?", a: ["Words are easier to find by their first letter", "They could not spell the words correctly", "K is one of the rarest letters in English", "They were given too little time to answer"], why: "Easy retrieval was mistaken for high frequency." },
    { id: "ah-3", q: "What is the best correction when a risk feels high?", a: ["Look up how often it happens, out of how many chances", "Ask a friend whether it feels just as high to them as to you", "Recall a few more examples of the same kind", "Ignore the risk"], why: "A rate has a numerator and a denominator. Memory usually supplies only the numerator." }
  ]
},
{
  id: "anchoring", stage: 1, field: "critical", min: 6,
  title: "Anchoring",
  summary: "The first number you hear quietly sets the scale.",
  lead: "Whoever names a number first has already moved your estimate, even when the number is nonsense.",
  body: [
    ["The core idea", "Anchoring is the pull that a starting value has on your later judgement. You move away from the anchor, but usually not far enough."],
    ["How it works", "In a classic demonstration, Amos Tversky and Daniel Kahneman spun a wheel of fortune and then asked what percentage of African countries were in the United Nations. When the wheel stopped at 10, the median answer was 25. When it stopped at 65, the median answer was 45.\n\nExperts are not immune. In 2006, Birte Englich and colleagues had legal professionals throw dice to set the prosecutor's demand in a made-up criminal case. The dice were secretly loaded to give a low or a high number. A number from dice says nothing about guilt, and yet the sentences were longer when it was the higher one. Experience did not protect them.\n\nMany famous findings in psychology have failed when they were repeated. Anchoring has not. In 2014 a project with 36 separate samples repeated four anchoring questions, and the effect was among the strongest of all that were tested."]
  ],
  example: "A jacket is marked “was €240, now €120”. You compare 120 with 240 and feel clever. Cover the first number and ask what you would pay for this jacket.",
  apply: ["Write down your own estimate *before* you hear anyone else's.", "When you meet an anchor, look for reasons why the true number could be very different.", "In a negotiation, notice who named the first figure, and restart from facts."],
  terms: [["Anchoring", "The pull of a starting value on later estimates, even when the value is irrelevant."], ["Anchor", "The number or idea from which a judgement starts."]],
  limits: "Not every first number is a trap. A well-founded one is information. And where you know the subject well, there is less room for an anchor to pull you.",
  refs: [["Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185, 1124–1131.", "https://doi.org/10.1126/science.185.4157.1124"], ["Englich, B., Mussweiler, T., & Strack, F. (2006). Playing dice with criminal sentences. Personality and Social Psychology Bulletin, 32, 188–200.", "https://doi.org/10.1177/0146167205282152"], ["Klein, R. A., et al. (2014). Investigating variation in replicability: A “Many Labs” replication project. Social Psychology, 45, 142–152.", "https://doi.org/10.1027/1864-9335/a000178"]],
  quiz: [
    { id: "an-1", q: "What was so striking about the experiment with legal professionals?", a: ["A number from dice changed their sentences", "They refused to judge the case because of the dice", "Only students were affected, experts were not", "The dice made them more lenient in every case"], why: "Knowing that an anchor is random does not switch it off." },
    { id: "an-2", q: "Your team has to estimate a cost. What protects the estimate best?", a: ["Everyone writes down a number before anyone speaks", "The most senior person says a number first", "You start from last year's figure and round it", "You discuss until all agree"], why: "Independent estimates can't be pulled by the first voice." },
    { id: "an-3", q: "A seller opens with an absurdly high price. What is the best mental move?", a: ["Ask what the thing is worth on other grounds", "Split the difference between the two prices", "Be glad about any discount from that price", "Answer quickly, before the price goes up"], why: "Splitting the difference still accepts the anchor as one end of the scale." }
  ]
},
{
  id: "hindsight-bias", stage: 1, field: "behaviour", min: 5,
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
    { id: "hb-2", q: "What is the most reliable protection against it?", a: ["Writing down your prediction in advance", "Trying hard to remember what you thought", "Being more intelligent than the average person", "Asking people who also know the result"], why: "Memory of your earlier view is exactly what gets distorted. A dated note does not change." },
    { id: "hb-3", q: "A doctor made a sound choice on the information available, and the patient still got worse. The fair conclusion is:", a: ["The decision can be good even though the outcome was bad", "The decision was bad, because a good one would have ended well", "The outcome was inevitable from the start", "Nothing can be learned from a single case"], why: "Judge the reasoning by what could be known at the time. Luck also has a say in outcomes." }
  ]
},
{
  id: "fundamental-attribution", stage: 1, field: "behaviour", min: 6,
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
    { id: "fae-2", q: "What gives the best evidence that someone is generally impatient?", a: ["Impatience in many different situations", "One very dramatic outburst in front of witnesses", "Impatience in one long queue", "The opinion of a friend who knows them"], why: "If the behaviour stays while the situations change, the person is the better explanation." },
    { id: "fae-3", q: "What did Malle's 2006 meta-analysis question?", a: ["That we explain ourselves by situation and others by character", "That situations have any influence on how people behave", "That personality exists and stays fairly stable over the years", "That people ever make mistakes when they explain behaviour"], why: "The average difference between explaining ourselves and explaining others was close to zero across 173 studies." }
  ]
},
{
  id: "cognitive-dissonance", stage: 1, field: "psychology", min: 7,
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
    { id: "cd-1", q: "Which of these is a way of reducing dissonance?", a: ["Deciding that what you did was not so bad", "Measuring how fast you react to a sound", "Noticing two facts that have nothing in common", "Forgetting where you put your keys"], why: "Changing the belief to fit the action is one route. Changing the action or adding a justification are others." },
    { id: "cd-2", q: "In the 1959 study, who rated the dull task as more enjoyable afterwards?", a: ["Those paid $1", "Those paid $20", "Both groups equally", "Those who refused to lie"], why: "The small payment was a poor excuse for the lie, so, the authors argued, the attitude changed instead." },
    { id: "cd-3", q: "What did the 2024 multi-lab replication find?", a: ["Free choice made no significant difference", "The classic effect was twice as strong as before", "Attitudes did not move in any condition", "Too few people took part to say anything"], why: "Attitudes shifted after essay writing, but the predicted effect of choice did not appear, which weakens this line of evidence." }
  ]
},
{
  id: "overconfidence", stage: 1, field: "critical", min: 6,
  title: "Overconfidence and calibration",
  summary: "How sure you feel and how right you are: two different things.",
  lead: "Feeling certain is a feeling. It can be measured against reality like anything else, and it usually comes up short.",
  body: [
    ["The core idea", "You are well calibrated if the things you call 80% sure turn out true about 80% of the time. Overconfidence is the gap between confidence and accuracy."],
    ["How it works", "In 1977, Baruch Fischhoff, Paul Slovic and Sarah Lichtenstein asked general-knowledge questions and let people say how certain they were. Answers that people called certain were wrong too often, and people trusted their certainty enough to stake money on it.\n\nIn 2008, Don Moore and Paul Healy separated three things that are often mixed up: overestimating how well you did, believing you are better than others, and being *too precise*, which means giving a range that is far too narrow. The third was the most persistent.\n\nThere is a simple remedy with evidence behind it. In a 1980 study, people had to write down a reason why their answer might be *wrong*. Their confidence became more realistic. Writing down a supporting reason did not help."]
  ],
  example: "“The parcel will be here on Tuesday, definitely.” Try this instead: “Eight chances in ten that it comes by Tuesday.” Now you can be checked, and you can learn.",
  apply: ["Put a percentage on your predictions for one week and count the hits.", "Before you commit, write down one honest reason why you may be wrong.", "Give ranges, then widen them. Your first range is probably too narrow."],
  terms: [["Calibration", "The match between how confident you are and how often you are right."], ["Overprecision", "Being too sure of the exact value, for example by giving a range that is too narrow."], ["Overplacement", "Believing that you are better than other people when you are not."]],
  limits: "People are not overconfident about everything. On easy tasks they often underestimate their own score. The goal is not to doubt yourself all the time but to match your confidence to your record.",
  refs: [["Fischhoff, B., Slovic, P., & Lichtenstein, S. (1977). Knowing with certainty: The appropriateness of extreme confidence. Journal of Experimental Psychology: Human Perception and Performance, 3, 552–564.", "https://doi.org/10.1037/0096-1523.3.4.552"], ["Koriat, A., Lichtenstein, S., & Fischhoff, B. (1980). Reasons for confidence. Journal of Experimental Psychology: Human Learning and Memory, 6, 107–118.", "https://doi.org/10.1037/0278-7393.6.2.107"], ["Moore, D. A., & Healy, P. J. (2008). The trouble with overconfidence. Psychological Review, 115, 502–517.", "https://doi.org/10.1037/0033-295X.115.2.502"]],
  quiz: [
    { id: "oc-1", q: "You made ten predictions and called each of them “90% sure”. Six came true. What does this suggest?", a: ["You were overconfident", "You were well calibrated", "You were underconfident", "Percentages don't work"], why: "Nine out of ten would have matched your words. Ten predictions is a small sample, though, so keep counting." },
    { id: "oc-2", q: "What improved people's confidence judgements in the 1980 study?", a: ["Writing a reason against their own answer", "Writing a reason in favour of their own answer", "Answering the questions faster", "Being told to concentrate harder"], why: "We find supporting reasons by ourselves. The missing half is the case against." },
    { id: "oc-3", q: "Which statement can be checked best later?", a: ["“I'm 70% sure that he will call by Friday”", "“He will probably call at some point”", "“I have a good feeling about it”", "“He might call or he might not”"], why: "It has a number and a deadline. Without them you can always claim that you were right." }
  ]
},
{
  id: "reading-faces", stage: 2, field: "behaviour", min: 6,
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
    { id: "rf-1", q: "A person scowls. What is the most careful conclusion?", a: ["Anger is possible, and so are other causes", "They are angry, whatever they may say", "They are hiding something from you", "The scowl carries no information at all"], why: "Scowling goes with anger more often than chance would predict, but it also occurs in other states." },
    { id: "rf-2", q: "What did the 2019 review conclude?", a: ["Expressions vary by person, culture and situation", "Every emotion has one face that all people share", "Faces carry no information about feelings", "Only trained agents can read faces reliably"], why: "It did not call faces meaningless. It found the links too variable for a simple expression-to-emotion dictionary." },
    { id: "rf-3", q: "Which is an observation and not an inference?", a: ["Her brows moved together", "The question annoyed her", "She disagrees with you", "She is a tense person"], why: "Only the first could be confirmed on a video recording without interpretation." }
  ]
},
{
  id: "strangers-faces", stage: 2, field: "behaviour", min: 7,
  title: "Strangers' faces",
  summary: "You are an expert on faces you know, and surprisingly poor with the rest.",
  lead: "“I'd recognise him anywhere.” For a friend that is true. For a man you saw once for ten seconds it is one of the most dangerous sentences in a courtroom.",
  body: [
    ["The core idea", "Recognising familiar people is easy, even in a bad photo. Matching the face of a *stranger* is hard, even when both pictures are in front of you."],
    ["How it works", "In a 2011 study, Rob Jenkins and colleagues handed out 40 photos and asked how many people they showed. The typical answer was between seven and eight, and nobody got it right. There were only two: two Dutch celebrities whom the British participants didn't know. Dutch participants who knew them sorted the pile almost perfectly.\n\nTraining on the job doesn't solve it. In 2014, passport officers compared people standing in front of them with photos. They accepted 14% of the photos that showed somebody else. They did no better than students, and years of experience made no difference. Some individuals, however, were very good."],
    ["Witnesses", "A weapon in the scene draws attention, and memory for the rest gets worse. Confidence is a better guide than many people think, but only under strict conditions: a fair line-up, a first attempt, no hints, and the confidence noted at once. Confidence voiced months later in court is a different thing, because it may have grown along the way."]
  ],
  example: "Two cameras show a man in a grey jacket. The colleague next to you says that it is clearly the same person. Ask what the match rests on: the ear, a scar, the walk? Or only a similar haircut and the same jacket?",
  apply: ["Describe a stranger by things that don't change with light and hairstyle: ears, scars, moles, proportions.", "When you compare two photos, look for differences as well as similarities.", "If you witness something, write it down at once, with how sure you are, before you talk to anyone."],
  terms: [["Unfamiliar face matching", "Deciding whether two images show the same stranger. People are much worse at it than they expect."], ["Weapon focus", "Poorer memory for the rest of a scene when a weapon was present."], ["Line-up", "A procedure in which a witness is shown a suspect among people known to be innocent."]],
  limits: "Error rates depend on the photos, the task and the person. The numbers here come from specific studies and are not a general “percentage of wrong witnesses”.",
  refs: [["Jenkins, R., White, D., Van Montfort, X., & Burton, A. M. (2011). Variability in photos of the same face. Cognition, 121, 313–323.", "https://doi.org/10.1016/j.cognition.2011.08.001"], ["White, D., Kemp, R. I., Jenkins, R., Matheson, M., & Burton, A. M. (2014). Passport officers' errors in face matching. PLoS ONE, 9(8), e103510.", "https://doi.org/10.1371/journal.pone.0103510"], ["Fawcett, J. M., Russell, E. J., Peace, K. A., & Christie, J. (2013). Of guns and geese: A meta-analytic review of the “weapon focus” literature. Psychology, Crime & Law, 19, 35–66.", "https://doi.org/10.1080/1068316X.2011.599325"], ["Wixted, J. T., & Wells, G. L. (2017). The relationship between eyewitness confidence and identification accuracy. Psychological Science in the Public Interest, 18, 10–65.", "https://doi.org/10.1177/1529100616686966"]],
  quiz: [
    { id: "sf-1", q: "People sorted 40 photos into seven or eight identities. How many people were really in them?", a: ["Two", "Eight", "Twenty", "Forty"], why: "Different photos of one stranger look like different people. Those who knew the two celebrities had no trouble." },
    { id: "sf-2", q: "What did the study with passport officers show?", a: ["Experience did not make them more accurate", "Officers almost never made a mistake", "Students were far worse than the officers", "All the officers performed equally well"], why: "The average was no better than that of students. There were big differences between individuals, unrelated to years of service." },
    { id: "sf-3", q: "When is a witness's confidence most informative?", a: ["Right after a first, fair identification", "In court, when the case is a year old", "After the police have confirmed the choice", "When the witness speaks loudly and clearly"], why: "Later confidence can grow through repetition and feedback, without any gain in accuracy." }
  ]
},
{
  id: "detecting-lies", stage: 2, field: "behaviour", min: 7,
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
    { id: "dl-2", q: "A suspect fidgets and avoids eye contact. What does it show?", a: ["Perhaps discomfort, as in honest people", "Deception, because liars avoid eye contact", "Guilt, if both signs occur together", "Long practice in telling lies"], why: "These cues are weakly related to lying or not related at all, and suspicion alone makes honest people uneasy." },
    { id: "dl-3", q: "What is the most productive next step when you doubt a story?", a: ["Ask for checkable details and verify them", "Watch the eyes more closely during the next answer", "Accuse them and watch how they react", "Count how often they blink"], why: "Independent evidence can settle the matter. Body language can't." }
  ]
},
{
  id: "asking-questions", stage: 2, field: "behaviour", min: 7,
  title: "Questions that open people up",
  summary: "Ask wide, stay quiet, and let the story come.",
  lead: "Patrick Jane gets answers by provoking people. In real life the evidence favours something far less dramatic: a good open question, followed by silence.",
  body: [
    ["The core idea", "An open question (“Tell me what happened”) lets the other person choose the content. A closed one (“Was the car red?”) lets *you* choose it. A leading one (“The car was red, wasn't it?”) puts your answer into their mouth, and sometimes into their memory."],
    ["How it works", "In the 1980s, Ronald Fisher and colleagues analysed 11 recorded police interviews with witnesses. After an open question, the detectives typically cut in after only 7.5 seconds. Not one witness was allowed to finish the first account without an interruption.\n\nThe *cognitive interview* was built to do better. The witness is asked to go back to the scene in their mind, to report everything, even fragments, and not to guess. The interviewer interrupts as little as possible. A 2010 review of 25 years of research found a large increase in correct details and only a small increase in errors."],
    ["The order", "Start wide and end narrow, like a funnel. First the free account. Then open questions about the parts that matter. Closed questions come last, to settle details."]
  ],
  example: "Instead of “Did you argue with him?” try “Tell me about the last time you saw him.” Then wait. Most people will fill a silence, and what they choose to fill it with is information.",
  apply: ["Begin with “Tell me about…”, “Describe…” or “What happened next?”.", "Count to three in your head before you speak again.", "Never build the answer into the question. Use the other person's words, not yours."],
  terms: [["Open question", "A question that lets the other person decide what to tell and in how much detail."], ["Leading question", "A question that suggests its own answer."], ["Cognitive interview", "An interview method that brings back the context, asks for a complete report and avoids interruptions."]],
  limits: "The cognitive interview was made for cooperative witnesses and takes time. It increases what people report; it does not detect lies. And everyone has the right not to answer you.",
  refs: [["Memon, A., Meissner, C. A., & Fraser, J. (2010). The cognitive interview: A meta-analytic review and study space analysis of the past 25 years. Psychology, Public Policy, and Law, 16, 340–372.", "https://doi.org/10.1037/a0020518"], ["Fisher, R. P., & Geiselman, R. E. (1988). Evaluation and field implementation of the cognitive interview. Final report for the National Institute of Justice.", "https://www.ojp.gov/pdffiles1/Digitization/111516NCJRS.pdf"]],
  quiz: [
    { id: "aq-1", q: "Which question is the best start with a witness?", a: ["“Tell me everything you remember”", "“Was the man tall, and was he wearing a hat?”", "“He was running away, wasn't he?”", "“Are you sure that you saw him?”"], why: "It is open, it suggests nothing, and it leaves the choice of content to the witness." },
    { id: "aq-2", q: "What went wrong in the recorded police interviews?", a: ["Witnesses were interrupted within seconds", "The questions were too open to be answered well", "Detectives stayed silent for too long", "Witnesses refused to speak"], why: "The typical answer to an open question was cut off after 7.5 seconds." },
    { id: "aq-3", q: "When should you ask closed questions?", a: ["At the end, to settle details", "At the start, to save time", "Never", "Whenever there is a silence"], why: "The funnel goes from wide to narrow. Early closed questions fix the topic before you know what matters." }
  ]
},
{
  id: "cold-reading", stage: 2, field: "behaviour", min: 7,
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
    { id: "cr-2", q: "Which statement is the best example of a Barnum statement?", a: ["“You sometimes doubt your decisions.”", "“You were born in a town with a harbour.”", "“You have two brothers and no sister.”", "“You broke your left arm as a child.”"], why: "It fits nearly everyone. The others are specific and can be plainly wrong." },
    { id: "cr-3", q: "What separates an honest inference from cold reading?", a: ["It names its evidence and could be wrong", "It is delivered with great confidence", "It makes the listener feel deeply understood", "It avoids details that can be checked"], why: "A claim that cannot fail tells you nothing. An honest inference takes a risk." }
  ]
},
{
  id: "influence", stage: 2, field: "behaviour", min: 7,
  title: "How people steer you",
  summary: "Favours, small steps and “everyone does it”.",
  lead: "Nobody likes to think of themselves as easily steered. That is exactly why it is worth knowing how it is done.",
  body: [
    ["The core idea", "Much influence works without any argument. It uses rules that are normally sensible: return a favour, stay consistent, do what others do. A skilled persuader triggers the rule at a moment when it doesn't serve you."],
    ["Favours and small steps", "*Reciprocity.* In a 1971 experiment by Dennis Regan, a stranger brought some participants a soft drink they hadn't asked for. Later he sold raffle tickets. Those who had received the drink bought more of them.\n\n*Foot in the door.* In 1966, Jonathan Freedman and Scott Fraser asked home owners to put a large, ugly road-safety sign on their lawn. Fewer than 20% agreed. Of those who had earlier accepted a tiny sign on the same topic, 76% agreed."],
    ["“Everyone does it”", "In 2008, a study in hotels found that guests reused their towels more often when the card said that most guests do so. This became a famous example of *social proof*. But when German researchers repeated it in two hotels in 2014, that message worked no better than an ordinary appeal to protect the environment. The idea is reasonable; its strength depends on place and situation."]
  ],
  example: "A free sample, then a tiny form, then “most of our customers choose the annual plan”. Three rules in two minutes, and still not a single reason why you need the product.",
  apply: ["Ask, “Would I agree to this if it were the first thing I had been asked?”", "Separate the favour from the request. Say thank you for the one and judge the other alone.", "When you hear “everyone does it”, ask who counted."],
  terms: [["Reciprocity", "The tendency to return a favour, even one we didn't ask for."], ["Foot in the door", "Getting agreement to a small request first in order to make a larger one more likely."], ["Social proof", "Taking other people's behaviour as evidence of what is right to do."]],
  limits: "Knowing a technique lowers the risk but gives no immunity. The classic experiments are old and mostly American, and the size of the effects varies. Using these tools honestly means that you would be willing to tell the other person what you are doing.",
  refs: [["Regan, D. T. (1971). Effects of a favor and liking on compliance. Journal of Experimental Social Psychology, 7, 627–639.", "https://doi.org/10.1016/0022-1031(71)90025-4"], ["Freedman, J. L., & Fraser, S. C. (1966). Compliance without pressure: The foot-in-the-door technique. Journal of Personality and Social Psychology, 4, 195–202.", "https://doi.org/10.1037/h0023552"], ["Goldstein, N. J., Cialdini, R. B., & Griskevicius, V. (2008). A room with a viewpoint. Journal of Consumer Research, 35, 472–482.", "https://doi.org/10.1086/586910"], ["Bohner, G., & Schlüter, L. E. (2014). A room with a viewpoint revisited. PLoS ONE, 9(8), e104086.", "https://doi.org/10.1371/journal.pone.0104086"]],
  quiz: [
    { id: "in-1", q: "A charity asks you to wear a small pin. A week later it asks for a large donation. Which technique is this?", a: ["Foot in the door", "Reciprocity", "Social proof", "Anchoring"], why: "A small yes comes first, because it makes the bigger yes more likely." },
    { id: "in-2", q: "What should you conclude from the two hotel studies?", a: ["The effect isn't equally strong everywhere", "Social proof works on everyone, everywhere", "Hotel guests never reuse their towels", "The first study must have been faked"], why: "A result that doesn't repeat elsewhere calls for modest claims, not for accusations." },
    { id: "in-3", q: "A salesman gives you a gift and then makes an offer. What is the best test?", a: ["Would I want this offer without the gift?", "How much did the gift cost, and who paid for it?", "Is the salesman friendly?", "Have other people accepted the offer?"], why: "The question removes the feeling of debt and leaves the offer to stand by itself." }
  ]
},
{
  id: "conformity", stage: 2, field: "behaviour", min: 6,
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
    { id: "cf-1", q: "What sharply reduced conformity in Asch's experiments?", a: ["One other person breaking the unanimity", "A larger group that was completely unanimous", "Making the task harder", "Asking the group to speak louder"], why: "A single dissenter was enough to break much of the group's power." },
    { id: "cf-2", q: "Five witnesses agree, but they talked together first. How should you treat it?", a: ["As fewer than five independent accounts", "As five accounts that confirm each other", "As proof that they planned a conspiracy", "As worthless, whatever they say"], why: "They may have adopted each other's details. It still counts for something, just not for five." },
    { id: "cf-3", q: "What is the best way to learn what a group really thinks?", a: ["Collect written answers before the discussion", "Ask for a show of hands after the discussion", "Let the leader speak first and see who follows", "Ask whether anyone disagrees"], why: "Separate answers can't be shaped by the first voice or by the majority." }
  ]
},
{
  id: "traces", stage: 2, field: "deduction", min: 7,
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
    { id: "tr-1", q: "Which is behavioural residue and not deliberate display?", a: ["A worn patch on the carpet", "A framed diploma above the desk", "A poster facing the door", "Trophies lined up on a shelf"], why: "Nobody chooses a worn patch. It accumulates from repeated behaviour." },
    { id: "tr-2", q: "Which trait did observers judge most accurately from rooms?", a: ["Openness to new experience", "Agreeableness towards other people", "Honesty", "Intelligence"], why: "Openness came out on top. Agreeableness was among the hardest to judge." },
    { id: "tr-3", q: "You see a very tidy office. What is the most careful reading?", a: ["Someone keeps it tidy, perhaps not the owner", "The owner must be a cold and distant person", "The owner is hiding something in it", "The owner has no work to do"], why: "It may be a cleaner, a visit today or a habit. The trace is real, but its cause is still open." }
  ]
},
{
  id: "writing-style", stage: 2, field: "deduction", min: 6,
  title: "What writing gives away",
  summary: "Small words are harder to disguise than big ones.",
  lead: "In 2013 a crime novel by an unknown author, Robert Galbraith, turned out to be the work of J. K. Rowling. Part of the evidence was how often the book used words like “the” and “of”.",
  body: [
    ["The core idea", "Language is a chain of choices, and most of them are made without thinking. You choose your topic on purpose. You hardly notice how often you write “of”, how long your words are, or whether you prefer “while” or “whilst”. The study of such habits is called *stylometry*."],
    ["How it works", "The classic case is the Federalist Papers, essays from 1787 and 1788, twelve of which were claimed for two different authors. In 1963, Frederick Mosteller and David Wallace counted small filler words. Topic words like “war” change with the subject, but words like “upon” stay fairly stable. Their conclusion was that James Madison had written all twelve.\n\nIn the Rowling case, a newspaper that had received a tip asked Patrick Juola to compare the novel with texts by four authors. He tested several features separately, among them word lengths and the 100 most common words. The results fitted Rowling best. He called it evidence and not proof. The proof was her confession."],
    ["Everyday clues", "Dates, spelling and punctuation also speak. “11/13” can only be a month followed by a day, an American habit. “Colour” and “theatre” point to British spelling. Each clue narrows the group. None of them names a person."]
  ],
  example: "Three colleagues deny that they wrote the anonymous note. It says “Kindly revert back by 5pm!!”. You don't look for *who would be angry*. You look for who usually writes “kindly”, “revert back” and two exclamation marks.",
  apply: ["Collect habits, not opinions: greetings, dates, commas, favourite fillers.", "Compare the text with *several* possible writers. A match with one means little if the others match too.", "Compare like with like: messages with messages, letters with letters."],
  terms: [["Stylometry", "Measuring the habits in a text, often to find out who wrote it."], ["Function words", "Small grammatical words such as “the”, “of” and “upon”. Their rates depend on the writer more than on the topic."]],
  limits: "Style can be faked. In a 2012 study, ordinary people who simply tried to hide their style brought the methods down to the level of guessing, and imitating somebody else often worked too. Short texts say little. And autocorrect and AI tools now write a part of many texts.",
  refs: [["Mosteller, F., & Wallace, D. L. (1963). Inference in an authorship problem. Journal of the American Statistical Association, 58, 275–309.", "https://doi.org/10.1080/01621459.1963.10500849"], ["Juola, P. (2013). Rowling and “Galbraith”: An authorial analysis. Language Log.", "https://languagelog.ldc.upenn.edu/nll/?p=5315"], ["Brennan, M., Afroz, S., & Greenstadt, R. (2012). Adversarial stylometry. ACM Transactions on Information and System Security, 15(3), 1–22.", "https://doi.org/10.1145/2382448.2382450"]],
  quiz: [
    { id: "ws-1", q: "Why are small filler words so useful for finding an author?", a: ["They depend on habit more than on the topic", "They are rare, so each of them is a strong clue", "They carry the main meaning of a text", "They can't be counted"], why: "Topic words change with every subject. “Of” and “upon” come along unnoticed." },
    { id: "ws-2", q: "A note says “See you on 11/13”. What is the most you can say?", a: ["The writer puts the month before the day", "The writer was born in the United States", "The writer lives in New York or nearby", "The note must be a forgery"], why: "There is no month 13, so the order is clear. Who uses that order is a second question; many people learn it abroad or from software." },
    { id: "ws-3", q: "The style of a text matches your suspect. What must you check next?", a: ["Whether other writers match just as well", "Whether the suspect enjoys writing long texts", "Whether the text is interesting", "Whether the suspect looks nervous"], why: "A match counts only as much as it is rare among the people who could have written the text." }
  ]
},
{
  id: "deductive-reasoning", stage: 3, field: "deduction", min: 7,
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
    { id: "deduction-check", q: "Which statement best describes a sound deductive argument?", a: ["It is valid and its premises are true", "It is presented by an expert whom people trust", "Its conclusion is popular", "It contains many examples"], why: "Soundness requires both a valid structure and true premises." },
    { id: "dr-2", q: "If it rained, the grass is wet. The grass is wet. What follows?", a: ["Nothing certain about the rain", "It certainly rained during the night", "It did not rain", "It will rain again"], why: "Concluding “it rained” is affirming the consequent. A sprinkler or dew would also explain the wet grass." },
    { id: "dr-3", q: "If she took the 8:00 train, she has a ticket for it. She has no such ticket. If both premises are true:", a: ["She did not take the 8:00 train", "She may still have taken the 8:00 train", "She took a later train", "She lost the ticket"], why: "This is modus tollens. The premise allows no exceptions, so no ticket means no 8:00 train. In real life you would question that premise." }
  ]
},
{
  id: "fallacies", stage: 3, field: "critical", min: 7,
  title: "Five broken arguments",
  summary: "Learn their shapes and you will hear them everywhere.",
  lead: "A bad argument rarely looks bad. It looks quick, confident and slightly unfair.",
  body: [
    ["The core idea", "A fallacy is an argument that seems to support its conclusion but doesn't. Its conclusion may still be true. It is the *support* that is broken."],
    ["Five shapes", "*Straw man.* You answer a distorted version that is easier to attack. “You want fewer cars in the centre? So you want to ban cars!”\n\n*Ad hominem.* You attack the person instead of the point. “He was divorced twice, so ignore his view on schools.”\n\n*False dilemma.* You offer two options when there are more. “Either you're with us or you're against us.”\n\n*Begging the question.* The conclusion hides in the premise. “He is honest, because he says so and he never lies.”\n\n*Appeal to ignorance.* Lack of proof becomes proof. “Nobody has shown that it's harmful, so it must be safe.”"],
    ["The trap for clever people", "Finding a fallacy shows that one argument fails. It does not show that the conclusion is false. People who forget this commit a mistake of their own: the *fallacy fallacy*."]
  ],
  example: "“We can't trust the report. The author once worked for a competitor.” That is a reason to check the data more carefully. It is not a reason to skip them.",
  apply: ["Repeat the other person's view until *they* say, “Yes, that's what I mean.” Then answer it.", "When you hear two options, look for a third.", "Ask, “If that were true, would the conclusion follow?”"],
  terms: [["Fallacy", "An argument that seems to support its conclusion but doesn't."], ["Straw man", "Attacking a distorted version of what someone said."], ["False dilemma", "Presenting two options as the only ones when others exist."]],
  limits: "Context decides. Asking about a source's interests is fair when you have to rely on their word. Shouting Latin names wins few friends. Point to the gap instead: “I don't see how that follows.”",
  refs: [["Hansen, H. Fallacies. Stanford Encyclopedia of Philosophy.", "https://plato.stanford.edu/entries/fallacies/"], ["Dowden, B. Fallacies. Internet Encyclopedia of Philosophy.", "https://iep.utm.edu/fallacy/"]],
  quiz: [
    { id: "fa-1", q: "“You think we should test the software longer? So you never want to release anything.” What is this?", a: ["A straw man", "An ad hominem", "An appeal to ignorance", "A valid deduction"], why: "“Longer” has been turned into “never”, which is much easier to attack." },
    { id: "fa-2", q: "You prove that your opponent used a fallacy. What have you shown?", a: ["That this argument fails", "That the conclusion is false", "That your own view must be right", "That your opponent is lying"], why: "A true conclusion can be defended badly. You still have to look for better evidence." },
    { id: "fa-3", q: "“Nobody saw him at the scene, so he wasn't there.” When would this be a reasonable argument?", a: ["If anyone there would surely have been seen", "If he is known as an honest and quiet person", "Always, because nobody can prove more", "If the police came to the same view"], why: "Missing evidence counts when you had good reason to expect it. In an empty street at night, it says little." }
  ]
},
{
  id: "abductive-reasoning", stage: 3, field: "deduction", min: 6,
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
    { id: "ab-1", q: "Which describes abduction?", a: ["Choosing the best explanation for the facts", "Drawing a conclusion that cannot be false", "Counting many cases to find an average", "Repeating an experiment under equal conditions"], why: "Abduction moves from facts to their best explanation. The result is plausible and not guaranteed." },
    { id: "ab-2", q: "What is the main hidden risk of choosing the “best” explanation?", a: ["The true explanation may not be on your list", "The best explanation is always too simple to be true", "It takes too long", "It can never be tested"], why: "Best of a bad list is still bad. Generating more candidates is the cheapest protection." },
    { id: "ab-3", q: "Your leading explanation seems strong. What should you do now?", a: ["Work out what else must be true, and check it", "Announce it before someone else does", "Look for more facts of the same kind as before", "Drop the alternatives for good"], why: "A prediction you haven't checked yet is where a wrong explanation gets caught." }
  ]
},
{
  id: "testing-hypotheses", stage: 3, field: "deduction", min: 7,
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
  id: "correlation-causation", stage: 3, field: "critical", min: 7,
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
    { id: "correlation-check", q: "Ice cream sales and swimming accidents both increase in summer. What is the most careful conclusion?", a: ["Hot weather may influence both", "Eating ice cream causes the accidents", "Accidents make people buy ice cream", "There is no relationship between the two"], why: "A correlation does not establish causation. A third variable, such as temperature, may influence both." },
    { id: "cc-2", q: "Towns with more police officers have more crime. Which explanation is a case of reverse causation?", a: ["High crime made the towns hire officers", "Officers commit most of the crimes themselves", "Bigger towns simply have more of both", "It is a coincidence without any cause"], why: "The supposed effect, crime, would be the cause of the police numbers. “Bigger towns” is a confounder." },
    { id: "cc-3", q: "Which study gives the strongest evidence that a pill works?", a: ["People assigned at random to the pill or to a placebo", "People who chose the pill compared with those who didn't", "Enthusiastic reviews from users", "One country that uses it, compared with one that doesn't"], why: "Random assignment tends to balance other differences, so a difference in outcome points to the pill." }
  ]
},
{
  id: "simpsons-paradox", stage: 3, field: "critical", min: 7,
  title: "Simpson's paradox",
  summary: "A total can say the opposite of all its parts.",
  lead: "One treatment works better for small stones and better for large stones. Yet overall it looks worse. Nobody made a mistake in the arithmetic.",
  body: [
    ["The core idea", "Simpson's paradox appears when a pattern that holds in every group disappears or turns around once the groups are added together. The cause is almost always the same: the groups differ in size and in difficulty."],
    ["How it works", "A 1986 British study compared treatments for kidney stones. Open surgery succeeded in 78% of patients, a newer and gentler method in 83%. So the newer one is better? Split by the size of the stone, the picture turns:\n\nSmall stones: open surgery 81 of 87 (93%), newer method 234 of 270 (87%).\nLarge stones: open surgery 192 of 263 (73%), newer method 55 of 80 (69%).\n\nSurgery did better in both groups. But it was mostly given to the hard cases, and hard cases pull down the average."],
    ["The university", "In 1973 the graduate school at Berkeley admitted 44% of the men and 35% of the women who applied. Department by department, there was no consistent pattern against women. Women had more often applied to departments that turned away most applicants of either sex. The authors placed the cause earlier, in schooling and upbringing that steered women towards crowded fields."]
  ],
  example: "The better hospital can have the higher death rate, because it receives the worst cases. Before you compare two totals, ask who went where.",
  apply: ["For every comparison of averages, ask, “Are the groups made up of similar cases?”", "Split the numbers by the most obvious difference and look again.", "Be careful with rankings of schools, doctors and hospitals that show only one number."],
  terms: [["Simpson's paradox", "A trend that holds within every group disappears or reverses when the groups are combined."], ["Lurking variable", "A factor that isn't shown but shapes the comparison, such as how hard the cases were."]],
  limits: "Splitting is not always right. With enough splitting you can make almost any pattern appear. You need a reason why the dividing factor matters, and that reason comes from knowing the subject and not from the table.",
  refs: [["Charig, C. R., Webb, D. R., Payne, S. R., & Wickham, J. E. (1986). Comparison of treatment of renal calculi. BMJ, 292, 879–882.", "https://doi.org/10.1136/bmj.292.6524.879"], ["Julious, S. A., & Mullee, M. A. (1994). Confounding and Simpson's paradox. BMJ, 309, 1480–1481.", "https://doi.org/10.1136/bmj.309.6967.1480"], ["Bickel, P. J., Hammel, E. A., & O'Connell, J. W. (1975). Sex bias in graduate admissions: Data from Berkeley. Science, 187, 398–404.", "https://doi.org/10.1126/science.187.4175.398"]],
  quiz: [
    { id: "sp-1", q: "Why did open surgery look worse overall, although it was better for both sizes of stone?", a: ["It was mostly used on the harder cases", "It was compared with a method that didn't work", "It was more expensive", "Small stones were left out"], why: "Large stones are harder to treat with any method, and surgery got most of them." },
    { id: "sp-2", q: "Teacher A's class has a lower average than teacher B's. What should you ask first?", a: ["How strong were the pupils at the start?", "Which of the two teachers is stricter in class?", "How old are the teachers?", "Who has the nicer classroom?"], why: "If A teaches those who began far behind, the averages compare the pupils and not the teaching." },
    { id: "sp-3", q: "When should you split the data into groups?", a: ["When you have a reason why that factor matters", "Always, and into as many groups as the data allow", "Never, because totals are more reliable", "When you don't like the result"], why: "Splitting until you like the answer is just another way to fool yourself." }
  ]
},
{
  id: "base-rates", stage: 3, field: "critical", min: 7,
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
    { id: "br-2", q: "A quiet man loves order and detail. Is he more likely to be a librarian or a farmer? What should you ask first?", a: ["How many men work in each of the two jobs", "How tidy librarians are compared with farmers", "Whether he wears glasses and reads a lot", "What his neighbours think of him"], why: "If there are far more farmers, even a description that “fits” a librarian may more often belong to a farmer." },
    { id: "br-3", q: "Which question exposes base-rate neglect?", a: ["“How many innocent people match too?”", "“How well does he match the description?”", "“How sure are you that it was him?”", "“Who else thinks that he did it?”"], why: "A match is only as strong as it is rare among everyone who could have matched." }
  ]
},
{
  id: "prosecutors-fallacy", stage: 3, field: "deduction", min: 7,
  title: "The prosecutor's fallacy",
  summary: "“One in a million” may still mean probably innocent.",
  lead: "This mistake has put innocent people in prison. It takes one sentence to make and one good question to prevent.",
  body: [
    ["The core idea", "Two questions sound almost the same. *How likely is this evidence if the person is innocent?* And: *How likely is it that the person is innocent, given this evidence?* Swapping one for the other is the prosecutor's fallacy."],
    ["How it works", "Traces at a scene match 1 person in 10,000. A suspect matches. “So there is only one chance in 10,000 that he is innocent.” Wrong.\n\nIn a city of 500,000 people, about 50 others match as well. If the match is *all* you have, he is one of about 51 candidates, so the chance that he is the source is about 2%. With other independent evidence against him, the match becomes very strong. It is an excellent filter and a poor verdict.\n\nIn 1987, William Thompson and Edward Schumann showed that most of their participants failed to see the error in at least one of two such arguments."],
    ["The case of Sally Clark", "In 1999 a British mother was convicted of murdering her two baby sons. An expert had told the jury that the chance of two natural cot deaths in such a family was 1 in 73 million. He had simply multiplied 1 in 8,500 by itself, as if the two deaths had nothing to do with each other. The Royal Statistical Society protested publicly. And the right comparison was missing: a double murder is also extremely rare. Her conviction was quashed in 2003, after it had emerged that medical findings had not been disclosed."]
  ],
  example: "“The chance of winning the lottery is one in millions. She won. So she must have cheated.” It is unlikely that *she* wins, but *someone* wins almost every week.",
  apply: ["When you hear “one in a million”, ask, “One in a million *what*, and how many millions are there?”", "Compare explanations with each other. A rare event may still be the most likely one if the alternatives are rarer.", "Multiply probabilities only when the events are truly independent."],
  terms: [["Prosecutor's fallacy", "Confusing the chance of the evidence if someone is innocent with the chance that they are innocent."], ["Random match probability", "How often an unrelated person would match a trace by coincidence."], ["Independence", "Two events are independent when one does not change the probability of the other."]],
  limits: "The opposite mistake exists too. “Fifty people match, so the match is worthless” is the *defence attorney's fallacy*: going from 500,000 people to 51 is a huge step. What counts is the match together with the rest of the evidence.",
  refs: [["Thompson, W. C., & Schumann, E. L. (1987). Interpretation of statistical evidence in criminal trials. Law and Human Behavior, 11, 167–187.", "https://doi.org/10.1007/BF01044641"], ["Hill, R. (2004). Multiple sudden infant deaths: Coincidence or beyond coincidence? Paediatric and Perinatal Epidemiology, 18, 320–326.", "https://doi.org/10.1111/j.1365-3016.2004.00560.x"], ["Nobles, R., & Schiff, D. (2005). Misleading statistics within criminal trials. Significance, 2, 17–19.", "https://doi.org/10.1111/j.1740-9713.2005.00078.x"]],
  quiz: [
    { id: "pf-1", q: "A trace matches 1 person in 1,000. The town has 20,000 people. About how many of them match by coincidence?", a: ["20", "1", "200", "None"], why: "20,000 divided by 1,000 is 20. The match narrows the search, but it doesn't end it." },
    { id: "pf-2", q: "Which sentence commits the prosecutor's fallacy?", a: ["“1 in 1,000 people match, so the chance that he is innocent is 1 in 1,000”", "“1 in 1,000 people match, so about 20 people in this town match as well as he does”", "“The match makes him more suspicious than before”", "“We need independent evidence before we decide”"], why: "It turns “the match is rare among the innocent” into “innocence is rare among those who match”." },
    { id: "pf-3", q: "What was wrong with multiplying 1 in 8,500 by itself?", a: ["Two deaths in one family may share a cause", "It should have been divided and not multiplied", "The number was too small to matter in court", "Courts may not use numbers of any kind"], why: "Shared genes or surroundings can make a second death more likely than the first." }
  ]
},
{
  id: "regression-to-mean", stage: 3, field: "critical", min: 6,
  title: "Regression to the mean",
  summary: "After the extreme comes the ordinary, without any cause.",
  lead: "You feel terrible, you drink the herbal tea, you feel better. Maybe it was the tea. Maybe you simply couldn't have felt much worse.",
  body: [
    ["The core idea", "Most results are a mixture of something stable and some luck. An extreme result usually contains a lot of luck, good or bad. Next time the luck is ordinary again, so the result moves back towards the average. That is regression to the mean."],
    ["How it works", "Francis Galton described it in 1886 for body height. Children of very tall parents were tall on average, but less extreme than their parents.\n\nTversky and Kahneman reported a famous misreading of it. Experienced flight instructors had noticed that after praise for an excellent landing the next one was usually worse, and after harsh criticism for a bad landing the next one was usually better. They concluded that criticism works and praise does harm. But the next landing would probably have been more average *whatever* they had said.\n\nThe trap is strongest when we act only at extremes, because then improvement follows almost any action."]
  ],
  example: "A town puts a speed camera at the crossing that had the most accidents last year. This year there are fewer. Part of that drop would have come without the camera. To see its real effect, compare similar crossings that got none.",
  apply: ["When something improves after an extreme low, ask, “What would have happened anyway?”", "Look for a comparison group that was just as extreme and got no treatment.", "Judge people and methods by many results, never by their best or worst day."],
  terms: [["Regression to the mean", "Extreme results tend to be followed by more ordinary ones, because part of the extreme was luck."], ["Comparison group", "Similar cases that did not get the treatment. They show what would have happened anyway."]],
  limits: "It is a tendency and not a law for the individual case, and it doesn't push results *below* the average. Nor does it prove that a treatment was useless. It shows that improvement alone is not enough evidence.",
  refs: [["Galton, F. (1886). Regression towards mediocrity in hereditary stature. Journal of the Anthropological Institute, 15, 246–263.", "https://doi.org/10.2307/2841583"], ["Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185, 1124–1131.", "https://doi.org/10.1126/science.185.4157.1124"], ["Barnett, A. G., van der Pols, J. C., & Dobson, A. J. (2005). Regression to the mean: What it is and how to deal with it. International Journal of Epidemiology, 34, 215–220.", "https://doi.org/10.1093/ije/dyh299"]],
  quiz: [
    { id: "rg-1", q: "A striker scores in five matches in a row, appears on a magazine cover, and then scores less. What is the simplest explanation?", a: ["The streak was partly luck", "The magazine cover brought him bad luck", "Fame made him lazy and careless", "The other teams had read the magazine"], why: "You get onto the cover at an extreme moment. What follows is usually more ordinary, cover or no cover." },
    { id: "rg-2", q: "Why did the instructors believe that criticism works?", a: ["Bad landings are mostly followed by better ones", "Criticism made the pilots more afraid of the school", "The praised pilots left the school early", "They had counted the landings wrongly"], why: "They criticised only after extreme lows, exactly when improvement was to be expected." },
    { id: "rg-3", q: "How can you find out whether a remedy really helped?", a: ["Compare with similar people who didn't take it", "Ask the people who took it whether they feel better", "Use it only on the worst cases", "Repeat it until it helps"], why: "Both groups move back towards the average. Only the difference between them can be credited to the remedy." }
  ]
},
{
  id: "survivorship-bias", stage: 3, field: "critical", min: 5,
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
    { id: "sb-1", q: "Returning planes have many holes in the wings and few in the engines. What may that suggest?", a: ["Planes hit in the engine often did not return", "Engines are hardly ever hit, because they are small", "Wings need the armour most", "The enemy aims at the wings"], why: "The sample contains only survivors. Few engine hits among them may mean that engine hits were fatal." },
    { id: "sb-2", q: "“Old buildings were built better, just look at those that still stand.” What is missing?", a: ["The old buildings that no longer exist", "The names of the architects who built them", "The price of stone in those days", "Modern buildings of the same size"], why: "We see only the old buildings that lasted. The weak ones have been removed from view." },
    { id: "sb-3", q: "Which question best reveals survivorship bias?", a: ["“Who is not in this sample?”", "“How successful are they?”", "“What do they have in common?”", "“How old are they?”"], why: "Common features of winners mean little until you know whether the losers had them too." }
  ]
},
{
  id: "lateral-reading", stage: 3, field: "critical", min: 6,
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
    { id: "lr-1", q: "You land on an unknown site. What does a fact-checker do first?", a: ["Leaves it to see what others say about it", "Reads it closely from the first line to the end", "Judges the design and the spelling", "Reads the “About us” page"], why: "A site controls everything on its own pages. It doesn't control what others say." },
    { id: "lr-2", q: "Which signal is weakest as evidence of reliability?", a: ["A professional logo and layout", "Independent confirmation", "A link to the original data", "A record of corrections"], why: "Appearance is cheap to produce, and it misled many of the participants." },
    { id: "lr-3", q: "Three articles repeat the same claim and all cite one blog. How many sources do you have?", a: ["One", "Three", "Four", "None that could ever be used"], why: "Repetition is not confirmation. Everything rests on the blog, so check the blog." }
  ]
},
{
  id: "fermi-estimation", stage: 3, field: "critical", min: 6,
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
    { id: "fe-1", q: "What is the goal of a Fermi estimate?", a: ["The right order of magnitude", "The exact number, without any error", "An impressive guess", "A figure that will stand up in court"], why: "Knowing whether the answer is near 100 or near 10,000 is often all that a decision needs." },
    { id: "fe-2", q: "Your heart beats about 70 times a minute. Roughly how many beats is that in a day?", a: ["100,000", "10,000", "1,000,000", "4,000"], why: "70 × 60 × 24 = 100,800." },
    { id: "fe-3", q: "Someone says they read 300 books of 300 pages last year. At 40 pages an hour, how long is that per day?", a: ["About 6 hours", "About 1 hour", "About 12 hours", "About 20 minutes"], why: "90,000 pages ÷ 40 = 2,250 hours. Divided by 365, that is a little over 6 hours a day. Possible, but worth a question." }
  ]
}
];
