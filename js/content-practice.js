/* Talist — case files and field notes. */

/* Case steps:
   sort — tap "Observed" (o) or "Inferred" (i) for every statement
   pick — one best answer; the correct one is always written first and shuffled on screen */
TALIST.cases = [
{
  id: "dry-rectangle", title: "The dry rectangle", field: "deduction", level: 1,
  scene: ["A car park, twenty past three. It rained steadily from two o'clock until three, and then stopped.", "The tarmac is dark and wet everywhere, except for one clean, dry rectangle about the size of a car. The bay is empty."],
  steps: [
    { type: "sort", q: "Sort the statements.", items: [["The rectangle is dry", "o"], ["A car was parked here", "i"], ["The rest of the tarmac is wet", "o"], ["The driver left in a hurry", "i"]], why: "You can see dry and wet tarmac. The car is a very good inference, but still an inference. The hurry has no support at all." },
    { type: "pick", q: "When did the car most likely leave?", a: ["Between three o'clock and twenty past", "Just before two o'clock", "At about half past two", "It can't be narrowed down"], why: "If it had left during the rain, the rectangle would have got wet. So it was there before two, stayed until about three, and was gone by 3:20." },
    { type: "pick", q: "Which fact would test your conclusion best?", a: ["The time on the car park's exit camera", "The make of the car", "Whether the driver owns an umbrella", "How wet the grass is"], why: "The camera could show that you are wrong. That is what makes it a real test." }
  ]
},
{
  id: "pale-band", title: "The pale band", field: "behaviour", level: 1,
  scene: ["A man in a train compartment has tanned hands. Around his left ring finger runs a narrow band of paler skin. There is no ring.", "He looks out of the window and says nothing for an hour."],
  steps: [
    { type: "sort", q: "Sort the statements.", items: [["There is a pale band on the finger", "o"], ["He is recently divorced", "i"], ["He has been silent for an hour", "o"], ["He is sad", "i"]], why: "Pale skin and silence are visible. Divorce and sadness are stories, and quite dramatic ones." },
    { type: "pick", q: "What does the pale band support best?", a: ["Something was worn there often while he was getting the tan", "His marriage has ended", "He is hiding his marriage from you", "He lost the ring today"], why: "This is the most that the mark can carry. Rings also come off for work, sport, swelling, repair or cleaning." },
    { type: "pick", q: "Why is “recently divorced” a tempting answer?", a: ["It makes a good story that explains everything at once", "It is the only explanation", "Silence proves it", "Most men on trains are divorced"], why: "A vivid story feels more likely than a dull one. Ask how many other explanations would leave the same mark." }
  ]
},
{
  id: "flashing-clock", title: "The flashing clock", field: "deduction", level: 2,
  scene: ["You arrive at a holiday cottage at 9:10 in the morning. The digital clock by the bed is flashing 2:40.", "The manual says: “After a power cut the clock restarts at 12:00 and flashes until it is set.” It keeps good time once it is running."],
  steps: [
    { type: "pick", q: "When did the power come back?", a: ["At 6:30 in the morning", "At 2:40 in the night", "At 11:50 the evening before", "At 9:10 in the morning"], why: "The clock has been running for 2 hours and 40 minutes since it restarted. 9:10 minus 2:40 is 6:30." },
    { type: "pick", q: "What do you know about when the power went *out*?", a: ["Only that it was before 6:30", "It was at midnight", "It was at 2:40", "It lasted 2 hours and 40 minutes"], why: "The clock counts from the restart. It says nothing about how long the power had been off." },
    { type: "pick", q: "What hidden assumption does the 6:30 depend on?", a: ["That there was no further power cut and the clock hasn't been touched", "That it is summer", "That the cottage is empty", "That the clock is expensive"], why: "Every deduction stands on its premises. Another cut would restart the count, so 6:30 is the time of the *last* return." }
  ]
},
{
  id: "broken-window", title: "Glass on the patio", field: "deduction", level: 2,
  scene: ["A homeowner reports a burglary. “They smashed the window from the garden and climbed in.”", "Nearly all of the glass lies outside, on the patio. There are only a few splinters on the carpet. A laptop is missing."],
  steps: [
    { type: "sort", q: "Sort the statements.", items: [["Most of the glass is outside", "o"], ["The window was broken from the inside", "i"], ["The owner says that burglars came in from the garden", "o"], ["The owner is lying", "i"]], why: "That the owner *said* it is observed. Whether it is true is a separate question." },
    { type: "pick", q: "What do the shards suggest?", a: ["The main force probably came from inside", "The main force came from the garden", "The glass was moved by the wind", "Nothing at all"], why: "Most of the glass usually travels in the direction of the blow, although some falls back. So the picture doesn't fit the owner's account well." },
    { type: "pick", q: "What is the fairest next step?", a: ["Ask what else would put the glass outside, and check it", "Accuse the owner of fraud", "Ignore the glass", "Watch the owner's face for signs of lying"], why: "Perhaps the thief broke out, or someone swept the carpet. A mismatch is a reason to check and not yet a verdict." }
  ]
},
{
  id: "newspapers", title: "Four mornings", field: "deduction", level: 2,
  scene: ["It is Thursday afternoon. A newspaper is delivered to the house every morning.", "Tuesday's, Wednesday's and Thursday's papers are lying on the doorstep. Through the window you can see Monday's paper, open on the kitchen table."],
  steps: [
    { type: "pick", q: "When was a paper last taken in?", a: ["After Monday's delivery and before Tuesday's", "On Tuesday evening", "On Sunday", "On Thursday morning"], why: "Monday's paper went in and Tuesday's did not. That is your window of time." },
    { type: "sort", q: "Now sort these.", items: [["Three papers are on the doorstep", "o"], ["The resident is on holiday", "i"], ["Monday's paper is on the table", "o"], ["Nobody has been in the house since Tuesday", "i"]], why: "Someone could be inside and unable, or unwilling, to go to the door. Absence is only one of the explanations." },
    { type: "pick", q: "What should you do first?", a: ["Knock, call out, and ask a neighbour whether the person is all right", "Conclude that they are away", "Collect the papers", "Come back next week"], why: "When one possible explanation is an emergency, check that one first, even if it isn't the most likely." }
  ]
},
{
  id: "three-colleagues", title: "One true sentence", field: "deduction", level: 3,
  scene: ["Exactly one of three colleagues took the last key. Exactly one of the three sentences below is true.", "Ana: “Ben took it.”\nBen: “Ana's sentence is false.”\nCara: “I didn't take it.”"],
  steps: [
    { type: "pick", q: "Look at Ana and Ben. What must be true?", a: ["One of their two sentences is true and the other is false", "Both are true", "Both are false", "Nothing can be said"], why: "Ben says exactly that Ana's sentence is false. So if hers is true his is false, and the other way round." },
    { type: "pick", q: "So what do we know about Cara's sentence?", a: ["It is false", "It is true", "It could be either", "It contradicts Ana's"], why: "Only one sentence is true, and it is already used up by Ana or Ben." },
    { type: "pick", q: "Who took the key?", a: ["Cara", "Ben", "Ana", "It can't be determined"], why: "“I didn't take it” is false, so Cara took it. Check: Ana's sentence is false, Ben's is true, Cara's is false. Exactly one is true." }
  ]
},
{
  id: "left-hand", title: "The other hand", field: "deduction", level: 2,
  scene: ["A table in a library, its owner away for a moment. The mug's handle points to the left. A pen lies to the left of an open notebook.", "The handwriting is slightly smudged, as if a hand had passed over the fresh ink."],
  steps: [
    { type: "pick", q: "About one person in ten is left-handed. What is the best reading of the table?", a: ["Left-handedness is now much more likely than one in ten", "The person is certainly left-handed", "It is still exactly one in ten", "The person is right-handed"], why: "Each clue is weak alone, but three that point the same way raise the odds a good deal. They still don't reach certainty." },
    { type: "pick", q: "Which new clue would add the most?", a: ["Scissors made for left-handers in the pencil case", "A second mug", "A left shoe that is more worn", "A book about da Vinci"], why: "Hardly any right-hander carries left-handed scissors. A strong clue is one that would rarely appear if you were wrong." },
    { type: "pick", q: "A friend adds, “So they must be creative.” What is wrong with that?", a: ["Nothing on the table is evidence for it", "Creative people are right-handed", "It is true but impolite", "The mug disproves it"], why: "One supported conclusion doesn't lend its support to the next. Each step needs its own evidence." }
  ]
},
{
  id: "the-reading", title: "The reading at the fair", field: "behaviour", level: 2,
  scene: ["A woman at a fair tells your friend: “You have been let down by someone close. I see a J… or perhaps a G?” Your friend gasps: “My aunt Jana!” The woman nods. “She is still watching over you.”", "Afterwards your friend says, “She knew my aunt's name.”"],
  steps: [
    { type: "pick", q: "Who supplied the name Jana?", a: ["Your friend", "The woman", "They both knew it", "Nobody"], why: "The woman offered two common initials. Your friend searched their own memory and filled in the rest." },
    { type: "pick", q: "“You have been let down by someone close.” What kind of statement is it?", a: ["A Barnum statement, true of nearly everyone", "A specific prediction", "A deduction from evidence", "A lie"], why: "It feels personal and excludes almost nobody." },
    { type: "pick", q: "How could you test the woman's ability fairly?", a: ["Have her write down specific claims without any reaction from the client, then count hits and misses", "Ask more people who liked her", "Ask her to be more confident", "Watch another reading"], why: "Remove the feedback, make the claims specific and count everything. If it is knowledge, it will survive." }
  ]
},
{
  id: "the-screening", title: "Ten thieves", field: "critical", level: 3,
  scene: ["A company with 1,000 employees knows that 10 of them steal. It buys a screening test.", "The test flags 90% of thieves. It also wrongly flags 10% of honest people. Your colleague Eva has been flagged."],
  steps: [
    { type: "pick", q: "How many honest people will be flagged?", a: ["99", "10", "9", "90"], why: "There are 990 honest employees, and 10% of 990 is 99." },
    { type: "pick", q: "What is the chance that Eva is a thief, judging from the test alone?", a: ["About 8%", "About 90%", "About 50%", "About 1%"], why: "9 thieves and 99 honest people are flagged, 108 in total. 9 out of 108 is about 8%." },
    { type: "pick", q: "What should the company conclude?", a: ["A flag is a reason to look for independent evidence, and no more", "Everyone flagged should be dismissed", "The test proves nothing whatever", "Those who were not flagged are certainly honest"], why: "The flag raised Eva's chance from 1% to about 8%. That is information, but about eleven of twelve flagged people are innocent. And one thief was not flagged." }
  ]
},
{
  id: "nervous-witness", title: "The nervous witness", field: "behaviour", level: 2,
  scene: ["You ask a witness about the weather, his journey and his breakfast. He touches his neck, looks away and stumbles over his words.", "Then you ask where he was on Friday night. He touches his neck, looks away and stumbles over his words."],
  steps: [
    { type: "pick", q: "What does his behaviour tell you about the Friday answer?", a: ["Nothing special; he behaves the same with harmless questions", "He is lying about Friday", "He is telling the truth about Friday", "He is guilty of something"], why: "The behaviour did not change with the question, so it can't say anything about the question." },
    { type: "pick", q: "Suppose he had suddenly gone calm and still at the Friday question. What would that show?", a: ["That something changed, for a reason you don't know yet", "That he is lying", "That he is relaxed", "That he rehearsed a lie"], why: "A change tells you where to look and not what you will find. Nonverbal cues to lying are faint and unreliable." },
    { type: "pick", q: "How do you find out where he was on Friday?", a: ["Ask for details that can be checked, and check them", "Repeat the question louder", "Count how often he touches his neck", "Tell him that you know he is lying"], why: "A ticket, a message or another person can settle it. A neck can't." }
  ]
}
];

/* Field notes: basic facts about the world that become useful once you notice something. */
TALIST.notes = [
  ["thunder", "Sky", "You see lightning and hear thunder 9 seconds later. How far away was it?", "About 3 km. Sound needs roughly 3 seconds per kilometre (5 per mile). Within about 10 km you are already in danger, so go indoors."],
  ["moon-side", "Sky", "In the northern hemisphere, the right half of the Moon is lit. Is it growing or shrinking?", "Growing. Lit on the right means waxing, lit on the left means waning. In the southern hemisphere it is the other way round."],
  ["full-moon", "Sky", "A witness saw a full Moon rising high at sunset. What is odd?", "A full Moon *rises* at about sunset, on the opposite side of the sky from the Sun. At that moment it is low on the horizon and not high up."],
  ["quarter-moon", "Sky", "At about what time does a first-quarter Moon set?", "Around midnight. It rises around midday and is highest around sunset. Exact times shift with season and place."],
  ["polaris", "Sky", "How can the North Star tell you your latitude?", "Its height above the horizon in degrees is roughly your latitude. At 48° north it stands about 48° high."],
  ["sun-speed", "Sky", "How far does the Sun appear to move across the sky in one hour?", "About 15 degrees, because the Earth turns 360° in 24 hours."],
  ["fist", "Sky", "How can you measure 10 degrees without any tools?", "Your fist at arm's length covers roughly 10°. The width of your little finger covers about 1°. Two fists between the Sun and the horizon mean a little over an hour of light near the equator, and longer further away from it."],
  ["sunrise-east", "Sky", "Does the Sun rise exactly in the east?", "Only around the equinoxes in March and September. In the northern summer it rises north of east, and in winter south of east."],
  ["noon-shadow", "Sky", "North of the tropics, which way does your shadow point when it is shortest?", "North. The shadow is shortest at solar noon, which often differs from 12:00 on the clock, especially during summer time."],
  ["dew", "Sky", "The grass is soaked in the morning, but the road is dry. Did it rain?", "Probably not. It looks like dew, which forms on clear, calm nights when surfaces such as grass cool quickly. Rain would have wetted the road too."],
  ["horizon", "Distance", "How far away is the horizon when you stand on a beach?", "Only about 5 km. For eyes h metres above the sea, the distance is roughly 3.6 × √h kilometres."],
  ["walk", "Distance", "How far does a person walk in 10 minutes?", "About 800 metres at a normal pace of 5 km/h. Useful for checking whether someone's timetable is possible."],
  ["speed", "Distance", "A car is travelling at 90 km/h. How many metres does it cover in one second?", "25. Divide km/h by 3.6 to get metres per second."],
  ["tyre", "Objects", "The last four digits of a tyre's DOT code are 2319. What do they mean?", "The tyre was made in week 23 of 2019. The format is week, then year, for tyres made since 2000."],
  ["barcode", "Objects", "Does the start of a barcode show where a product was made?", "No. It shows which GS1 organisation issued the number. The product itself may come from anywhere."],
  ["fuel", "Objects", "How can you tell from the driver's seat which side the fuel cap is on?", "On many modern cars, a small arrow beside the fuel symbol on the gauge points to it."],
  ["card", "Objects", "What is the last digit of a payment card number for?", "It is a check digit, calculated from the others with the Luhn formula. It catches most typing mistakes. It does not show that the card is genuine."],
  ["runway", "Objects", "A runway is marked 27. Which way are you facing as you land on it?", "Roughly west. The number is the magnetic heading divided by 10 and rounded, so 27 means about 270°."],
  ["aircraft", "Objects", "At night you see an aircraft's red light on the left and its green light on the right. Is it coming or going?", "Going away. Red is on its left wing and green on its right. If it were coming towards you, they would appear swapped."],
  ["left-handed", "People", "What share of people is left-handed?", "About 10.6%, according to a 2020 meta-analysis covering more than 2 million people. The figure varies with how handedness is measured."],
  ["birthday", "Numbers", "How many people must be in a room for a better-than-even chance that two share a birthday?", "Only 23. They form 253 different pairs. Coincidences are more common than they feel."],
  ["rule72", "Numbers", "Money grows at 6% a year. How long until it doubles?", "About 12 years. Divide 72 by the percentage. It is an approximation that works well for modest rates."],
  ["million", "Numbers", "How long is a million seconds? And a billion?", "A million is about 11 and a half days. A billion (a thousand million) is almost 32 years."],
  ["percent-back", "Numbers", "A price rises by 50% and then falls by 50%. Where does it end?", "At 75% of the start. 100 becomes 150, and half of 150 is 75. Percentages always refer to a base, so ask which one."]
].map(function (n) { return { id: n[0], topic: n[1], q: n[2], a: n[3] }; });

TALIST.levels = ["Newcomer", "Noticer", "Observer", "Knowledge Explorer", "Analyst", "Investigator", "Interpreter", "Strategist", "Sharp Mind", "Master Observer"];
