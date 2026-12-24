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
    { type: "pick", q: "When did the car most likely leave?", a: ["Between three o'clock and twenty past", "Just before two o'clock, when the rain began", "At about half past two", "It can't be narrowed down at all"], why: "If it had left during the rain, the rectangle would have got wet. So it was there before two, stayed until about three, and was gone by 3:20." },
    { type: "pick", q: "Which fact would test your conclusion best?", a: ["The time on the car park's exit camera", "The make of the car", "Whether the driver owns an umbrella", "How wet the grass is"], why: "The camera could show that you are wrong. That is what makes it a real test." }
  ]
},
{
  id: "pale-band", title: "The pale band", field: "behaviour", level: 1,
  scene: ["A man in a train compartment has tanned hands. Around his left ring finger runs a narrow band of paler skin. There is no ring.", "He looks out of the window and says nothing for an hour."],
  steps: [
    { type: "sort", q: "Sort the statements.", items: [["There is a pale band on the finger", "o"], ["He is recently divorced", "i"], ["He has been silent for an hour", "o"], ["He is sad", "i"]], why: "Pale skin and silence are visible. Divorce and sadness are stories, and quite dramatic ones." },
    { type: "pick", q: "What does the pale band support best?", a: ["Something was often worn there in the sun", "His marriage has ended not long ago", "He is hiding his marriage from you", "He lost his wedding ring earlier today"], why: "This is the most that the mark can carry. Rings also come off for work, sport, swelling, repair or cleaning." },
    { type: "pick", q: "Why is “recently divorced” a tempting answer?", a: ["It makes a story that explains everything", "It is the only explanation for a pale band", "His silence proves that he is unhappy", "Most men who travel alone are divorced"], why: "A vivid story feels more likely than a dull one. Ask how many other explanations would leave the same mark." }
  ]
},
{
  id: "flashing-clock", title: "The flashing clock", field: "deduction", level: 2,
  scene: ["You arrive at a holiday cottage at 9:10 in the morning. The digital clock by the bed is flashing 2:40.", "The manual says: “After a power cut the clock restarts at 12:00 and flashes until it is set.” It keeps good time once it is running."],
  steps: [
    { type: "pick", q: "When did the power come back?", a: ["At 6:30 in the morning", "At 2:40 in the night", "At 11:50 the evening before", "At 9:10 in the morning"], why: "The clock has been running for 2 hours and 40 minutes since it restarted. 9:10 minus 2:40 is 6:30." },
    { type: "pick", q: "What do you know about when the power went *out*?", a: ["Only that it was before 6:30", "It was at midnight", "It was at 2:40", "It lasted 2 hours and 40 minutes"], why: "The clock counts from the restart. It says nothing about how long the power had been off." },
    { type: "pick", q: "What hidden assumption does the 6:30 depend on?", a: ["That there was no further power cut", "That the cottage was empty all night", "That the bed was slept in that night", "That the clock was an expensive one"], why: "Every deduction stands on its premises. Another cut would restart the count, so 6:30 is the time of the *last* return." }
  ]
},
{
  id: "broken-window", title: "Glass on the patio", field: "deduction", level: 2,
  scene: ["A homeowner reports a burglary. “They smashed the window from the garden and climbed in.”", "Nearly all of the glass lies outside, on the patio. There are only a few splinters on the carpet. A laptop is missing."],
  steps: [
    { type: "sort", q: "Sort the statements.", items: [["Most of the glass is outside", "o"], ["The window was broken from the inside", "i"], ["The owner says that burglars came in from the garden", "o"], ["The owner is lying", "i"]], why: "That the owner *said* it is observed. Whether it is true is a separate question." },
    { type: "pick", q: "What do the shards suggest?", a: ["The main force probably came from inside", "The main force came from the garden", "The glass was moved by the wind", "Nothing at all"], why: "Most of the glass usually travels in the direction of the blow, although some falls back. So the picture doesn't fit the owner's account well." },
    { type: "pick", q: "What is the fairest next step?", a: ["Ask what else would put the glass outside", "Accuse the owner of insurance fraud", "Ignore the glass, since it proves nothing", "Watch the owner's face for signs of lying"], why: "Perhaps the thief broke out, or someone swept the carpet. A mismatch is a reason to check and not yet a verdict." }
  ]
},
{
  id: "newspapers", title: "Four mornings", field: "deduction", level: 2,
  scene: ["It is Thursday afternoon. A newspaper is delivered to the house every morning.", "Tuesday's, Wednesday's and Thursday's papers are lying on the doorstep. Through the window you can see Monday's paper, open on the kitchen table."],
  steps: [
    { type: "pick", q: "When was a paper last taken in?", a: ["After Monday's delivery and before Tuesday's", "On Tuesday evening, after the owner came home", "On Sunday, one day before Monday's paper", "On Thursday morning"], why: "Monday's paper went in and Tuesday's did not. That is your window of time." },
    { type: "sort", q: "Now sort these.", items: [["Three papers are on the doorstep", "o"], ["The resident is on holiday", "i"], ["Monday's paper is on the table", "o"], ["Nobody has been in the house since Tuesday", "i"]], why: "Someone could be inside and unable, or unwilling, to go to the door. Absence is only one of the explanations." },
    { type: "pick", q: "What should you do first?", a: ["Knock, call out and ask a neighbour", "Conclude that they are away on holiday", "Collect the papers and take them home", "Come back at the end of next week"], why: "When one possible explanation is an emergency, check that one first, even if it isn't the most likely." }
  ]
},
{
  id: "three-colleagues", title: "One true sentence", field: "deduction", level: 3,
  scene: ["Exactly one of three colleagues took the last key. Exactly one of the three sentences below is true.", "Ana: “Ben took it.”\nBen: “Ana's sentence is false.”\nCara: “I didn't take it.”"],
  steps: [
    { type: "pick", q: "Look at Ana and Ben. What must be true?", a: ["One sentence is true, the other is false", "Both of their sentences are true", "Both of their sentences are false", "Nothing can be said about them yet"], why: "Ben says exactly that Ana's sentence is false. So if hers is true his is false, and the other way round." },
    { type: "pick", q: "So what do we know about Cara's sentence?", a: ["It is false", "It is true", "It could be either", "It contradicts Ana's"], why: "Only one sentence is true, and it is already used up by Ana or Ben." },
    { type: "pick", q: "Who took the key?", a: ["Cara", "Ben", "Ana", "It can't be determined"], why: "“I didn't take it” is false, so Cara took it. Check: Ana's sentence is false, Ben's is true, Cara's is false. Exactly one is true." }
  ]
},
{
  id: "left-hand", title: "The other hand", field: "deduction", level: 2,
  scene: ["A table in a library, its owner away for a moment. The mug's handle points to the left. A pen lies to the left of an open notebook.", "The handwriting is slightly smudged, as if a hand had passed over the fresh ink."],
  steps: [
    { type: "pick", q: "About one person in ten is left-handed. What is the best reading of the table?", a: ["Left-handedness is now much more likely", "The person is left-handed beyond any doubt", "The chance is still exactly one in ten", "The person is right-handed"], why: "Each clue is weak alone, but three that point the same way raise the odds a good deal. They still don't reach certainty." },
    { type: "pick", q: "Which new clue would add the most?", a: ["Left-handed scissors in the pencil case", "A second mug with its handle to the left", "A left shoe that is more worn than the right", "A library book about Leonardo da Vinci"], why: "Hardly any right-hander carries left-handed scissors. A strong clue is one that would rarely appear if you were wrong." },
    { type: "pick", q: "A friend adds, “So they must be creative.” What is wrong with that?", a: ["Nothing on the table is evidence for it", "Creative people are mostly right-handed instead", "It is true but impolite", "The mug on the table disproves it"], why: "One supported conclusion doesn't lend its support to the next. Each step needs its own evidence." }
  ]
},
{
  id: "the-reading", title: "The reading at the fair", field: "behaviour", level: 2,
  scene: ["A woman at a fair tells your friend: “You have been let down by someone close. I see a J… or perhaps a G?” Your friend gasps: “My aunt Jana!” The woman nods. “She is still watching over you.”", "Afterwards your friend says, “She knew my aunt's name.”"],
  steps: [
    { type: "pick", q: "Who supplied the name Jana?", a: ["Your friend", "The woman", "They both knew it", "Nobody"], why: "The woman offered two common initials. Your friend searched their own memory and filled in the rest." },
    { type: "pick", q: "“You have been let down by someone close.” What kind of statement is it?", a: ["A Barnum statement, true of nearly everyone", "A specific prediction that could easily have failed", "A deduction from evidence", "A deliberate lie"], why: "It feels personal and excludes almost nobody." },
    { type: "pick", q: "How could you test the woman's ability fairly?", a: ["Let her write specific claims, get no reaction, then count the hits", "Ask many more people who were happy with their reading at the fair", "Ask her to be more confident and to say more names", "Watch another reading and see whether the client is moved"], why: "Remove the feedback, make the claims specific and count everything. If it is knowledge, it will survive." }
  ]
},
{
  id: "the-screening", title: "Ten thieves", field: "critical", level: 3,
  scene: ["A company with 1,000 employees knows that 10 of them steal. It buys a screening test.", "The test flags 90% of thieves. It also wrongly flags 10% of honest people. Your colleague Eva has been flagged."],
  steps: [
    { type: "pick", q: "How many honest people will be flagged?", a: ["99", "10", "9", "90"], why: "There are 990 honest employees, and 10% of 990 is 99." },
    { type: "pick", q: "What is the chance that Eva is a thief, judging from the test alone?", a: ["About 8%", "About 90%", "About 50%", "About 1%"], why: "9 thieves and 99 honest people are flagged, 108 in total. 9 out of 108 is about 8%." },
    { type: "pick", q: "What should the company conclude?", a: ["A flag is a reason to look for other evidence", "Everyone who was flagged should be dismissed", "The test tells the company nothing whatever", "Those who were not flagged are certainly honest"], why: "The flag raised Eva's chance from 1% to about 8%. That is information, but about eleven of twelve flagged people are innocent. And one thief was not flagged." }
  ]
},
{
  id: "nervous-witness", title: "The nervous witness", field: "behaviour", level: 2,
  scene: ["You ask a witness about the weather, his journey and his breakfast. He touches his neck, looks away and stumbles over his words.", "Then you ask where he was on Friday night. He touches his neck, looks away and stumbles over his words."],
  steps: [
    { type: "pick", q: "What does his behaviour tell you about the Friday answer?", a: ["Nothing; he does it with harmless questions too", "He is lying about Friday but not about breakfast", "He is telling the truth about Friday night", "He is guilty of something else"], why: "The behaviour did not change with the question, so it can't say anything about the question." },
    { type: "pick", q: "Suppose he had suddenly gone calm and still at the Friday question. What would that show?", a: ["That something changed, but not why", "That he is lying about Friday night", "That he is relaxed and has nothing to hide", "That he rehearsed this answer"], why: "A change tells you where to look and not what you will find. Nonverbal cues to lying are faint and unreliable." },
    { type: "pick", q: "How do you find out where he was on Friday?", a: ["Ask for details that you can check", "Repeat the question louder and more slowly", "Count how often he touches his neck", "Tell him that you know he is lying"], why: "A ticket, a message or another person can settle it. A neck can't." }
  ]
},
{
  id: "one-way-tracks", title: "One way in", field: "deduction", level: 1,
  scene: ["A cabin in the mountains, seven in the morning. It snowed until ten in the evening, and then the sky stayed clear and windless.", "One line of footprints leads from the road to the cabin door. No footprints lead away from it."],
  steps: [
    { type: "sort", q: "Sort the statements.", items: [["One line of footprints leads to the door", "o"], ["Someone arrived after ten in the evening", "i"], ["No footprints lead away from the door", "o"], ["Someone is asleep inside", "i"]], why: "The prints can be seen. The time of arrival follows from the snow, and it is a strong inference. Sleep is only a guess." },
    { type: "pick", q: "Why can you say that the person came after ten?", a: ["Falling snow would have covered older prints", "People usually reach a mountain cabin late", "The door of the cabin is closed", "The prints lead to the door and not away"], why: "The snow works like a clock. Everything on top of it is younger than the end of the snowfall." },
    { type: "pick", q: "“So exactly one person is inside.” What is wrong with that?", a: ["Others may have been inside before", "One person couldn't have opened the door", "Footprints never tell you anything", "The person must have left through a window"], why: "The prints tell you about arrivals after ten. About those who were already inside they say nothing." }
  ]
},
{
  id: "sunrise-photo", title: "The sunrise photo", field: "deduction", level: 2,
  scene: ["A colleague claims to have been in Prague at dawn on Friday and shows you a photo: “Breakfast at sunrise.” It was taken on a rooftop terrace.", "On the map you find the terrace and the church tower in the picture. The camera was facing north. The shadows of the chairs are long and fall to the right."],
  steps: [
    { type: "pick", q: "The camera faces north. In which direction do the shadows fall?", a: ["East", "West", "North", "South"], why: "When you face north, your right hand points east." },
    { type: "pick", q: "So when was the photo taken?", a: ["In the evening", "At sunrise", "At midday", "At midnight"], why: "Shadows fall away from the Sun. If they point east, the Sun is in the west, and long shadows mean that it is low." },
    { type: "pick", q: "What would be the fairest thing to say?", a: ["“That looks like evening light. Is this the right photo?”", "“This proves that you were never in Prague at all.”", "“You are lying, and I can prove it with the map.”", "“What crime are you trying to hide with this?”"], why: "The photo doesn't show a sunrise. Why the colleague said so is open: a mix-up, a mirrored picture, a joke, or a lie." }
  ]
},
{
  id: "fast-drive", title: "Ninety-six kilometres", field: "deduction", level: 2,
  scene: ["Monday evening. A gate camera shows Mr Hale's car leaving the office at 18:10. A petrol station 96 kilometres away has him on camera at 18:50. The road goes through villages and the limit is never above 90.", "Both cameras print the time on the picture. The clocks in the country went forward by one hour during the night before."],
  steps: [
    { type: "pick", q: "What average speed do the two times give?", a: ["144 km/h", "96 km/h", "72 km/h", "120 km/h"], why: "96 kilometres in 40 minutes. That is 2.4 kilometres a minute, or 144 in an hour. On such a road it is hardly believable." },
    { type: "pick", q: "What is the best boring explanation?", a: ["The petrol station's clock was not changed", "He has a racing car that nobody knows about", "His twin brother drove a second car", "The road is shorter at night"], why: "A forgotten clock would show 18:50 when it was really 19:50. A strange result often comes from the instrument." },
    { type: "pick", q: "If that is right, how fast did he drive on average?", a: ["About 58 km/h", "About 90 km/h", "About 144 km/h", "About 40 km/h"], why: "From 18:10 to 19:50 is 100 minutes. 96 kilometres in 100 minutes is 57.6 km/h, which fits the road." },
    { type: "pick", q: "How can you check the clock?", a: ["Compare it with the time of a card payment", "Ask Mr Hale how fast he usually drives", "Drive the whole road yourself at 144 km/h", "Look at the colour of the car in the picture"], why: "A payment is timed by the bank and not by the camera. An independent clock settles it." }
  ]
},
{
  id: "theater-note", title: "Meet me at the theater", field: "deduction", level: 2,
  scene: ["A note without a signature lies on the desk in a London office: “Meet me at the theater on 11/13. Bring the gray folder.”", "Twelve people work here. Two of them grew up in the United States."],
  steps: [
    { type: "sort", q: "Sort the statements.", items: [["The note says “gray”", "o"], ["The writer uses American spelling out of habit", "i"], ["The date is written 11/13", "o"], ["One of the two Americans wrote it", "i"]], why: "The words are on the paper. Habit and authorship are conclusions, the second one much bolder than the first." },
    { type: "pick", q: "Which explanation have you not ruled out?", a: ["Someone is imitating an American", "The note was written in the year 1311", "The writer can't spell a single word", "The theatre has been closed for years"], why: "Style can be imitated. When a clue points very neatly at one group, ask who would benefit from that." },
    { type: "pick", q: "Which comparison would help most?", a: ["Earlier notes and messages by all twelve people", "The two Americans' reactions when you show them the note", "The handwriting of one American", "The price of the paper"], why: "Compare all the possible writers. If five of them write “gray”, the clue shrinks." }
  ]
},
{
  id: "silent-log", title: "The silent door", field: "deduction", level: 2,
  scene: ["On Friday at 18:02 the last employee locks the shop. On Monday at 7:55 the owner opens it. The cash box is empty.", "The alarm system records every opening of the only door. Between Friday 18:02 and Monday 7:55 there is no entry."],
  steps: [
    { type: "pick", q: "If the log is complete, what does the silence tell you?", a: ["Nobody used the door at the weekend", "The money was never in the cash box at all", "The owner took it", "The alarm was switched on"], why: "A record that would have shown an opening shows none. Such an absence is real evidence, as long as the record works." },
    { type: "pick", q: "Which explanation does *not* fit a complete log?", a: ["A thief came through the door on Saturday", "The money was taken before 18:02 on Friday", "Someone hid inside before closing and left after 7:55", "The owner is mistaken about how much was there"], why: "The other three need no opening of the door during the weekend." },
    { type: "pick", q: "What should you test before anything else?", a: ["Whether the system really records an opening", "Whether the last employee to leave has any debts", "Whether the neighbours heard a noise", "Whether the cash box is old"], why: "Everything rests on the log. Open the door, look at the record, and check whether entries can be deleted." }
  ]
},
{
  id: "four-rooms", title: "Four rooms", field: "deduction", level: 3,
  scene: ["Adam, Bela, Cyril and Dana have one room each in a row, numbered 1 to 4 from left to right.", "You know three things. Dana is not at either end. Adam's room is directly to the right of Dana's. Bela is somewhere to the left of Cyril.", "In the night there was a loud argument in room 4."],
  steps: [
    { type: "pick", q: "Whose room do you already know for certain?", a: ["Bela's", "Adam's", "Cyril's", "Nobody's"], why: "Dana is in 2 or 3. If she is in 2, Adam is in 3, and Bela and Cyril have 1 and 4. If she is in 3, Adam is in 4, and Bela and Cyril have 1 and 2. Bela is in room 1 both times." },
    { type: "pick", q: "Who can be in room 4?", a: ["Adam or Cyril", "Only Adam", "Only Cyril", "Any of the four"], why: "The two arrangements are Bela, Dana, Adam, Cyril and Bela, Cyril, Dana, Adam." },
    { type: "pick", q: "Cyril says that his room is right next to Dana's, and you have checked it. Who has room 4?", a: ["Adam", "Cyril", "Dana", "It is still open"], why: "Only the second arrangement puts Cyril beside Dana: Bela, Cyril, Dana, Adam." },
    { type: "pick", q: "Does that prove that Adam was arguing?", a: ["No, only that the argument was in his room", "Yes, because nobody else can have been in his room", "Yes, because he was loud", "No, because Adam is a quiet man"], why: "You worked out whose room it is. Who was in it that night is a new question that needs new evidence." }
  ]
},
{
  id: "two-interviews", title: "Two interviews", field: "behaviour", level: 1,
  scene: ["The same witness talks to two investigators. The first asks: “How fast was the blue van going when it raced off?”", "The second asks: “Tell me what you saw, from the beginning.” Then he waits. The witness says: “A van drove away. It was dark, I think it was green or grey.”"],
  steps: [
    { type: "sort", q: "You heard both conversations. Sort the statements.", items: [["The first investigator used the word “blue”", "o"], ["The van was blue", "i"], ["The witness said “green or grey”", "o"], ["The witness is unreliable", "i"]], why: "What was said is observed. The true colour is not, and uncertainty in the dark is honest and not unreliable." },
    { type: "pick", q: "What is wrong with the first question?", a: ["It already contains a colour and a speed", "It is too short for a proper police interview", "It is far too open to be answered", "It is impolite"], why: "“Blue” and “raced” come from the investigator. The witness may take them over without noticing it." },
    { type: "pick", q: "What should the second investigator ask next?", a: ["“Tell me more about the van.”", "“So it was green?”", "“Wasn't it blue?”", "“Why are you so unsure?”"], why: "It stays with the topic and adds nothing. The witness's own words lead." }
  ]
},
{
  id: "speed-sign", title: "The sign that worked", field: "critical", level: 2,
  scene: ["A town has 60 crossings. Last year the worst one had 12 accidents, while an average crossing had 5. The town put up a warning sign there.", "This year the crossing had 8 accidents. The mayor announces: “The sign has cut accidents by a third.”"],
  steps: [
    { type: "pick", q: "What else could explain a drop from 12 to 8?", a: ["Last year was partly bad luck", "Nothing, because a third is a lot", "The town must have counted wrongly", "Drivers don't read warning signs"], why: "The crossing was picked *because* its year was extreme. After an extreme year a more ordinary one is likely, sign or no sign." },
    { type: "pick", q: "Which comparison would tell you most?", a: ["Other very bad crossings that got no sign", "The best crossing in town", "The same crossing in one single week", "The opinion of the drivers"], why: "They were just as extreme. If they improved by the same amount without a sign, the sign gets no credit." },
    { type: "pick", q: "What may the mayor honestly say today?", a: ["“Accidents fell. We don't know yet why.”", "“The sign has prevented four accidents.”", "“The sign is a waste of public money.”", "“We need this sign at all 60 crossings.”"], why: "The drop is a fact. Its cause is still open, in both directions." }
  ]
},
{
  id: "two-hospitals", title: "Two hospitals", field: "critical", level: 3,
  scene: ["Your friend needs an operation. A website says: North Hospital 73% successful, South Hospital 92% successful. “South, obviously,” says your friend.", "You find the details. North: 900 severe cases, 630 successful; 100 mild cases, 98 successful.\nSouth: 100 severe cases, 60 successful; 900 mild cases, 855 successful."],
  steps: [
    { type: "pick", q: "Which hospital does better with *severe* cases?", a: ["North, 70% against 60%", "South, 92% against 73%", "South, 60% against 70%", "They are equal"], why: "630 of 900 is 70%. 60 of 100 is 60%." },
    { type: "pick", q: "And with *mild* cases?", a: ["North, 98% against 95%", "South, 95% against 90%", "South, 92% against 73%", "They are equal"], why: "98 of 100 is 98%. 855 of 900 is 95%. North is ahead in both groups." },
    { type: "pick", q: "Why does North look worse overall?", a: ["It takes far more severe cases", "Its doctors are less experienced", "The website counted some cases twice", "It treats fewer people in total"], why: "Nine of ten patients in the North are severe cases, and only one of ten in the South. The totals compare the patients and not the doctors." },
    { type: "pick", q: "What should you still keep in mind?", a: ["Two of the groups are small, so chance plays a part", "Percentages are always misleading, so ignore all of them", "The bigger total always gives the right answer", "Nothing, since North is now proven to be better"], why: "Small groups vary more. North is the better bet on these figures, and it is still a bet." }
  ]
},
{
  id: "the-match", title: "One in ten thousand", field: "critical", level: 3,
  scene: ["A trace left at a break-in matches 1 person in 10,000. The city has 500,000 inhabitants, and you may assume that the burglar is one of them.", "The police run the trace through a database of residents and find a match: Mr Orlov. Nothing else connects him with the case. A newspaper writes: “Only a 1 in 10,000 chance that he is innocent.”"],
  steps: [
    { type: "pick", q: "About how many innocent residents would match the trace?", a: ["50", "1", "500", "5"], why: "500,000 divided by 10,000 is 50." },
    { type: "pick", q: "The match is all there is. How likely is it that Mr Orlov left the trace?", a: ["About 2%", "About 99.99%", "About 50%", "Exactly 0%"], why: "He is one of about 51 matching people: the burglar and roughly 50 others. 1 in 51 is about 2%." },
    { type: "pick", q: "What did the newspaper mix up?", a: ["How rare a match is and how likely innocence is", "How large the city is and how large the country is", "What a trace is and what a witness is", "What theft is and what burglary is"], why: "“1 in 10,000 innocent people would match” is not “1 in 10,000 matching people is innocent”. This is the prosecutor's fallacy." },
    { type: "pick", q: "Which finding would change the picture most?", a: ["Stolen goods from the break-in in his flat", "He looks very nervous during the interview", "He was at home alone that night, without an alibi", "He lives in the same city"], why: "Hardly any of the other 50 people would have those goods. Being nervous or alone at home fits thousands." }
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
  ["percent-back", "Numbers", "A price rises by 50% and then falls by 50%. Where does it end?", "At 75% of the start. 100 becomes 150, and half of 150 is 75. Percentages always refer to a base, so ask which one."],
  ["moon-south", "Sky", "In Europe, a full Moon stands at its highest. Which way are you facing, and about what time is it?", "South, around midnight (an hour later by the clock in summer time). A full Moon is opposite the Sun, so it stands where the Sun stood at noon."],
  ["planet", "Sky", "One bright “star” shines steadily while the others twinkle. What is it probably?", "A planet. A star is only a point of light, so moving air disturbs it easily. A planet is a tiny disc, and the flicker averages out."],
  ["dish", "Distance", "You are lost in a European city and see rows of satellite dishes. What do they tell you?", "Roughly where south is. Television satellites stand above the equator, so dishes in Europe point approximately south."],
  ["braking", "Distance", "A car drives twice as fast. How much longer is its braking distance?", "About four times as long, because the energy grows with the square of the speed. The distance covered before the driver reacts only doubles."],
  ["paper", "Objects", "A letter is written on ordinary A4 paper. How much does one sheet weigh?", "5 grams. Ordinary paper has 80 grams per square metre, and an A4 sheet is one sixteenth of a square metre. So 4 sheets weigh 20 grams without the envelope."],
  ["iban", "Objects", "What do the first two letters of an IBAN tell you?", "The country in which the account is held, for example SK for Slovakia or DE for Germany. They don't tell you the nationality of the owner."],
  ["footprint", "People", "A bare footprint is 27 cm long. How tall is the person, roughly?", "Around 180 cm. Foot length is often taken as about 15% of height. It is a rough guide with an error of several centimetres, and a shoe print is longer than the foot."],
  ["benford", "Numbers", "In many real lists of numbers, such as invoices or populations, how often is the first digit a 1?", "About 30% of the time, and a 9 less than 5%. This is Benford's law. Invented figures often break it, so auditors use it to decide where to look closer. It doesn't fit every kind of data."],
  ["doomsday", "Numbers", "What do 4 April, 6 June, 8 August, 10 October and 12 December have in common?", "They all fall on the same day of the week in any given year. If you know one of them, you can work out most other dates in your head."],
  ["next-year", "Numbers", "Your birthday is on a Monday this year. Which day will it be next year?", "Tuesday, because 365 days are 52 weeks and one day. If a 29 February lies between the two birthdays, it is Wednesday."],
  ["fahrenheit", "Numbers", "An American says it is 70 degrees. How can you convert that in your head?", "Subtract 30 and halve: about 20 °C. The exact value is 21.1 °C. The shortcut works well in everyday weather."],
  ["points", "Numbers", "Support for a party rises from 10% to 15%. Is that 5% or 50% more?", "It is 5 percentage *points*, and it is 50% more. Both are correct, so check which one the headline chose."]
].map(function (n) { return { id: n[0], topic: n[1], q: n[2], a: n[3] }; });

TALIST.levels = ["Newcomer", "Noticer", "Observer", "Knowledge Explorer", "Analyst", "Investigator", "Interpreter", "Strategist", "Sharp Mind", "Master Observer"];
