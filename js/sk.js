/* Talist — Slovak: the interface, the grammar of generated sentences, and the content. js/lang.js puts it in place.
   Everything is matched by id or by order with the English files: first answer right, sort items in the same order.
   The reader is never addressed with a masculine or feminine form. */
TALIST.sk = {
  words: {
    /* everywhere */
    "Skip to content": "Prejsť na obsah", "Main": "Hlavná navigácia", "Home": "Domov", "Explore": "Lekcie", "Practice": "Tréning", "Progress": "Pokrok", "Back": "Späť", "Cancel": "Zrušiť", "Continue": "Pokračovať", "Close": "Zavrieť", "Level {0}": "Úroveň {0}", "Level {0} of 6": "Úroveň {0} zo 6", "Achievement": "Úspech",
    "today": "dnes", "yesterday": "včera", "{0} of {1}": "{0} z {1}", "of {0}": "z {0}", "Correct.": "Správne.", "Not quite.": "Nie celkom.", "Language": "Jazyk", "Settings": "Nastavenia", "Your name": "Tvoje meno", "Until you choose here, Talist follows the language of your device.": "Kým si tu jazyk nevyberieš, Talist sa riadi jazykom zariadenia.",
    "Your browser is blocking storage, so progress won't be kept.": "Tvoj prehliadač blokuje ukladanie, takže sa nič neuloží.",
    /* home */
    "Good morning": "Dobré ráno", "Good afternoon": "Dobrý deň", "Good evening": "Dobrý večer", "SMTWTFS": "NPUSŠPS",
    "What will you notice today?": "Čo si dnes všimneš?", "Start by learning to notice.": "Začni tým, že sa naučíš všímať si.", "Open progress": "Otvoriť pokrok", "of {0} lessons": "z {0} lekcií", "XP to next level": "XP do ďalšej úrovne", "{0} to level {1}": "{0} do úrovne {1}",
    "Next on your path": "Ďalej na tvojej ceste", "Start here": "Začni tu", "Read": "Prečítané", "Streak": "Séria", "Accuracy": "Presnosť", "{0} of {1} answers right": "Správne: {0} z {1}", "Answer a question to see it": "Uvidíš ju po prvej odpovedi",
    "Today": "Dnes", "Finish a lesson": "Dokonči lekciu", "All read. Revisit any of them": "Všetko máš prečítané. Vráť sa ku ktorejkoľvek", "Recall": "Opakovanie", "{0} waiting": "Čaká {0}", "Nothing due until tomorrow": "Do zajtra nič nečaká", "Train your eye": "Cvič si oko", "Case: {0}": "Prípad: {0}", "A round of observation": "Jedno kolo pozorovania", "Done for today": "Na dnes hotovo", "Recent activity": "Posledná aktivita",
    /* updates */
    "Talist {0} is ready": "Talist {0} je pripravený", "Your progress stays. If you wait, it starts by itself the next time you open Talist.": "Tvoj pokrok ostane. Ak počkáš, nová verzia sa spustí sama, keď Talist nabudúce otvoríš.", "Update now": "Aktualizovať", "Later": "Neskôr", "Updated to {0}": "Aktualizované na {0}", "See what's new": "Pozrieť novinky", "What's new": "Čo je nové", "Version {0}": "Verzia {0}",
    "Looking for a new version…": "Hľadám novú verziu…", "Downloading a new version…": "Sťahujem novú verziu…", "You have the newest version.": "Máš najnovšiu verziu.", "Version {0} is downloaded and ready.": "Verzia {0} je stiahnutá a pripravená.", "Couldn't check. Are you online?": "Nepodarilo sa to zistiť. Ide ti internet?", "The update couldn't be downloaded. Talist will try again later.": "Aktualizáciu sa nepodarilo stiahnuť. Talist to neskôr skúsi znova.", "Check for updates": "Skontrolovať aktualizácie",
    /* history */
    "Lessons, cases and rounds you finish will appear here.": "Tu sa objavia dokončené lekcie, prípady a kolá.", "Lesson": "Lekcia", "Lesson completed": "Lekcia dokončená", "Case": "Prípad", "{0} of {1} steps right": "správne kroky: {0} z {1}", "{0} of {1} right": "správne {0} z {1}", "{0} of {1} remembered": "zapamätané {0} z {1}", "Observation, level {0}": "Pozorovanie, úroveň {0}", "{0} quiz": "Kvíz: {0}", "Mixed quiz": "Zmiešaný kvíz",
    /* explore */
    "All": "Všetko", "Saved": "Uložené", "One path in four stages. Follow it, or go wherever you are curious.": "Jedna cesta v štyroch častiach. Choď po nej, alebo tam, kam ťa ťahá zvedavosť.", "Search lessons and terms": "Hľadať lekcie a pojmy", "Filter": "Filter", "completed": "dokončené", "{0}% read": "prečítané na {0} %", "next on your path": "ďalšia na tvojej ceste", "next lesson": "ďalšia lekcia",
    "Nothing saved yet. Use the bookmark at the top of a lesson to keep it here.": "Zatiaľ tu nič nie je. Lekciu si uložíš záložkou v jej hornej časti.", "No lesson matches. Try a shorter word or another field.": "Žiadna lekcia nevyhovuje. Skús kratšie slovo alebo inú oblasť.",
    /* lesson */
    "Save lesson": "Uložiť lekciu", "All lessons": "Všetky lekcie", "lesson {0} of {1}": "lekcia {0} z {1}", "In real life": "V skutočnom živote", "Put it to use": "Vyskúšaj to", "Key terms": "Kľúčové pojmy", "Know the limits": "Kde to má hranice", "Sources": "Zdroje",
    "Good, still there": "Dobre, stále to tam je", "Its key terms have joined your Recall cards. They will come back just before you would forget them.": "Jej kľúčové pojmy pribudli medzi tvoje kartičky na opakovanie. Vrátia sa tesne predtým, než by sa ti vytratili z pamäti.", "You answered all three correctly.": "Všetky tri odpovede sú správne.", "Next: {0}": "Ďalej: {0}", "Open a case file": "Otvoriť prípad",
    "Knowledge check": "Overenie vedomostí", "You have completed this lesson. Take the three questions again whenever you like.": "Túto lekciu už máš hotovú. Tri otázky si môžeš zopakovať, kedykoľvek chceš.", "Answer three questions to complete the lesson. If you miss one, it comes back.": "Lekciu dokončíš tromi otázkami. Ak niektorá nevyjde, vráti sa.", "Try again": "Skúsiť znova", "Start the check": "Začať", "{0} left": "Zostáva: {0}",
    "Saved. Find it in Explore under Saved.": "Uložené. Nájdeš ju v Lekciách pod Uložené.", "Removed from Saved": "Odstránené z uložených",
    /* practice and quiz */
    "Knowing about a skill is not the skill. This is the training room.": "Vedieť o schopnosti ešte neznamená mať ju. Tu sa trénuje.", "Observe": "Pozorovanie", "Study a tray for a few seconds, then say what was on it.": "Pár sekúnd si prezeraj tácku a potom povedz, čo na nej bolo.", "Memory": "Pamäť", "Names, routes, numbers, changes and a witness statement.": "Mená, trasy, čísla, zmeny a výpoveď svedka.", "Five exercises": "Päť cvičení", "Case files": "Prípady", "Small scenes. Separate what you see from what you assume, then conclude.": "Malé scény. Oddeľ, čo vidíš, od toho, čo si domýšľaš, a potom vyvoď záver.", "{0} of {1} opened": "Otvorené: {0} z {1}", "Field notes and key terms, repeated at growing intervals.": "Poznámky z terénu a kľúčové pojmy, ktoré sa vracajú v čoraz dlhších odstupoch.", "Done until tomorrow": "Do zajtra hotovo",
    "Quiz": "Kvíz", "Eight questions. The ones you missed come first.": "Osem otázok. Najprv tie, ktoré ti nevyšli.", "Mixed": "Zmiešaný", "Quiz progress": "Priebeh kvízu", "Question {0} of {1}": "Otázka {0} z {1}", "See result": "Zobraziť výsledok", "Next question": "Ďalšia otázka", "Every one right.": "Všetko správne.", "Solid. Look at what slipped.": "Slušné. Pozri sa, čo uniklo.", "Good. Now you know what to read.": "Dobre. Už vieš, čo si prečítať.", "Worth another look": "Oplatí sa pozrieť znova", "Another quiz": "Ďalší kvíz", "No new XP this time. Repeating still strengthens the memory.": "Tentoraz bez nových XP. Pamäť však opakovanie posilňuje aj tak.",
    /* cases */
    "Invented scenes with real reasoning. Take your time; there is no clock.": "Vymyslené scény so skutočným uvažovaním. Neponáhľaj sa, čas sa nemeria.", "easy": "ľahký", "medium": "stredný", "hard": "ťažký", "Open the file": "Otvoriť spis", "Case file": "Prípad", "Step {0} of {1}": "Krok {0} z {1}", "Close the case": "Uzavrieť prípad", "Next step": "Ďalší krok", "Clean reasoning.": "Čisté uvažovanie.", "Case closed, with lessons.": "Prípad uzavretý, s ponaučením.", "Work it again": "Riešiť znova", "Observed": "Vidím", "Inferred": "Usudzujem", "Check": "Skontrolovať",
    "Look around": "Obzrieť sa", "Loading the space…": "Načítavam priestor…", "Drag to look around": "Ťahaj a obzri sa", "Drag or use the arrow keys to look around.": "Obzrieť sa dá ťahaním alebo šípkami.", "The space couldn't be loaded. Are you online?": "Priestor sa nepodarilo načítať. Ide ti internet?",
    /* observe */
    "Level": "Úroveň", "Level {0}, locked": "Úroveň {0}, zamknutá", "What was on the tray?": "Čo bolo na tácke?", "You get {0} and {1}. Note shape, colour and place. Then the tray is covered and you answer four questions.": "Máš {0} a pred sebou {1}. Všímaj si tvar, farbu a miesto. Potom sa tácka zakryje a odpovieš na štyri otázky.", "Answer all four correctly to unlock the next level. The first three rounds each day earn XP.": "Štyri správne odpovede odomknú ďalšiu úroveň. XP dostaneš za prvé tri kolá dňa.", "Show the tray": "Ukázať tácku", "A tip that works": "Tip, ktorý funguje", "Don't stare at the whole. Go row by row and say each object to yourself: “red key, blue cup”. Words hold a scene together.": "Nepozeraj na celok. Choď rad po rade a každý predmet si v duchu pomenuj: „červený kľúč, modrý hrnček“. Slová držia scénu pohromade.", "I'm ready, cover it": "Hotovo, zakryť", "Round progress": "Priebeh kola", "Uncover the tray": "Odkryť tácku", "Perfect. Level {0} is open.": "Dokonalé. Úroveň {0} je otvorená.", "Nothing escaped you.": "Nič ti neuniklo.", "Here is the tray again. What slipped?": "Tu je tácka ešte raz. Čo uniklo?", "Another round": "Ďalšie kolo", "Which of these was *not* on the tray?": "Čo z tohto na tácke *nebolo*?", "Which of these *was* on the tray?": "Čo z tohto na tácke *bolo*?",
    /* recall */
    "Done for now.": "Zatiaľ hotovo.", "Nothing due today": "Dnes nič nečaká", "Your cards are resting. They come back when you are about to forget them, because that is when recalling helps most.": "Tvoje kartičky odpočívajú. Vrátia sa, keď ti začnú miznúť z pamäti, lebo vtedy vybavovanie pomáha najviac.", "Read a lesson": "Prečítať lekciu", "Finish a lesson for new cards": "Dokonči lekciu a pribudnú nové", "Cards": "Kartičky", "Not yet": "Ešte nie", "I knew it": "Viem to", "Answer in your head first, then turn the card.": "Najprv odpovedz v duchu, potom kartičku otoč.", "Show the answer": "Ukázať odpoveď", "What does “{0}” mean?": "Čo znamená „{0}“?",
    /* progress */
    "{0} XP to the next.": "Do ďalšej chýba {0} XP.", "Lessons": "Lekcie", "Best streak": "Najdlhšia séria", "Knowledge map": "Mapa vedomostí", "Each pin is a lesson. The bright one is next. Tap any to open it.": "Každý špendlík je lekcia. Svietiaca je na rade. Ťuknutím otvoríš ktorúkoľvek.", "Fields": "Oblasti", "{0} of {1} lessons": "lekcie: {0} z {1}", "{0}% right": "správne {0} %", "Last ten weeks": "Posledných desať týždňov", "Brighter means more XP.": "Jasnejšie políčko znamená viac XP.", "Achievements": "Úspechy", "History": "História", "Your data": "Tvoje údaje", "What should Talist call you?": "Ako ťa má Talist volať?", "Optional": "Nepovinné", "Everything stays in this browser, on this device. Clearing browser data deletes it, so save a backup now and then.": "Všetko ostáva v tomto prehliadači a na tomto zariadení. Vymazanie údajov prehliadača to zmaže, preto si občas ulož zálohu.", "Save backup": "Uložiť zálohu", "Restore backup": "Obnoviť zo zálohy", "Delete all progress": "Vymazať celý pokrok", "App version": "Verzia aplikácie",
    "Backup saved to your downloads": "Záloha je uložená medzi stiahnutými súbormi", "Delete all progress?": "Vymazať celý pokrok?", "XP, completed lessons, cards and history on this device will be gone. This can't be undone. Save a backup first if you are unsure.": "XP, dokončené lekcie, kartičky aj história v tomto zariadení zmiznú. Nedá sa to vrátiť. Ak váhaš, najprv si ulož zálohu.", "Delete everything": "Vymazať všetko", "All progress deleted": "Celý pokrok je vymazaný", "Restore this backup?": "Obnoviť túto zálohu?", "It holds {0} XP and {1}. It will replace the progress now on this device ({2} XP).": "Obsahuje {0} XP a {1}. Nahradí pokrok, ktorý je teraz v tomto zariadení ({2} XP).", "Restore": "Obnoviť", "Backup restored": "Záloha je obnovená", "That file isn't a Talist backup. Nothing was changed.": "Tento súbor nie je záloha Talistu. Nič sa nezmenilo.",
    "That page isn't here": "Táto stránka tu nie je", "The link may be old or mistyped.": "Odkaz môže byť starý alebo s preklepom.", "Go to Home": "Na úvod",
    /* achievements */
    "First clue": "Prvá stopa", "Complete your first lesson": "Dokonči svoju prvú lekciu", "Eyes open": "Otvorené oči", "Finish the Notice stage": "Dokonči časť Všímaj si", "Self-sceptic": "Zdravá pochybnosť", "Finish the Doubt yourself stage": "Dokonči časť Pochybuj o sebe", "People reader": "Čítanie ľudí", "Finish the Read people stage": "Dokonči časť Čítaj ľudí", "Reasoner": "Pevný úsudok", "Finish the Reason stage": "Dokonči časť Uvažuj", "Case closed": "Prípad uzavretý", "Solve a case without a mistake": "Vyrieš prípad bez chyby", "Cold cases, warm brain": "Chladné prípady, horúca hlava", "Solve every case without a mistake": "Vyrieš bez chyby všetky prípady", "Nothing escapes you": "Nič ti neunikne", "Perfect round at observation level 4": "Bezchybné kolo pozorovania na úrovni 4", "Good with names": "Pamäť na mená", "Perfect round of Names and faces at level 4": "Bezchybné kolo Mien a tvárí na úrovni 4", "Five kinds of memory": "Päť druhov pamäti", "Perfect round at level 3 in every memory exercise": "Bezchybné kolo na úrovni 3 v každom cvičení na pamäť", "Long memory": "Dlhá pamäť", "Review 100 cards": "Zopakuj 100 kartičiek", "Seven days": "Sedem dní", "Learn seven days in a row": "Uč sa sedem dní za sebou",
    /* memory: the five exercises */
    "Names and faces": "Mená a tváre", "Meet a few people, then recognise them.": "Zoznám sa s pár ľuďmi a potom ich spoznaj.", "The route": "Trasa", "Watch a path through the squares and walk it yourself.": "Sleduj cestu cez políčka a prejdi ju.", "Numbers": "Čísla", "Hold a number in mind and type it from memory.": "Udrž číslo v hlave a napíš ho spamäti.", "What changed?": "Čo sa zmenilo?", "Study the tray, look away, find the difference.": "Prezri si tácku, odvráť zrak a nájdi rozdiel.", "The statement": "Výpoveď", "Read what a witness saw, once. Then answer.": "Raz si prečítaj, čo videl svedok. Potom odpovedaj.",
    "You will meet {0} people. On the way you get a chance to recall the earlier ones. Then they come back without their names.": "Stretneš {0} ľudí. Priebežne si budeš môcť vybaviť tých predošlých. Potom sa vrátia bez mien.", "You will meet {0} people and learn what they do. On the way you get a chance to recall the earlier ones. Then they come back without their names.": "Stretneš {0} ľudí a dozvieš sa, čo robia. Priebežne si budeš môcť vybaviť tých predošlých. Potom sa vrátia bez mien.",
    "A route of {0} lights up, one square at a time. Tap it in the same order. Three routes make a round.": "Políčko za políčkom sa rozsvieti trasa dlhá {0}. Ťukaj v rovnakom poradí. Kolo majú tri trasy.", "A route of {0} lights up, one square at a time. Tap it in the opposite order, from the end back to the start. Three routes make a round.": "Políčko za políčkom sa rozsvieti trasa dlhá {0}. Ťukaj v opačnom poradí, od konca k začiatku. Kolo majú tri trasy.",
    "You see a number with {0} for up to {1}. Then you type it. Three numbers make a round.": "Uvidíš číslo, ktoré má {0}. Máš naň najviac {1}. Potom ho napíšeš. Kolo majú tri čísla.",
    "You get {0} and {1}. The tray is covered for a moment and one thing changes: an object moves, disappears, appears, or gets another colour or shape. Tap the place. Three trays make a round.": "Máš {0} a pred sebou {1}. Tácka sa na chvíľu zakryje a jedna vec sa zmení: predmet sa presunie, zmizne, pribudne alebo dostane inú farbu či tvar. Ťukni na to miesto. Kolo majú tri tácky.",
    "You read a short statement with {0}, once. Then come four questions. Some ask about things the witness never mentioned.": "Raz si prečítaš krátku výpoveď, ktorá má {0}. Potom prídu štyri otázky. Niektoré sa pýtajú na veci, ktoré svedok vôbec nespomenul.",
    "Test yourself: look away and say the name again after a few seconds, then after a minute. In a 2005 experiment at a real party, people who did this remembered 50% more names one to three days later. Giving the name a meaning helped too in the laboratory: Rose, a rose.": "Skúšaj sa: odvráť zrak a meno zopakuj po pár sekundách, potom po minúte. V pokuse z roku 2005 na skutočnom večierku si ľudia, ktorí to robili, po jednom až troch dňoch pamätali o 50 % viac mien. V laboratóriu pomohlo aj dať menu význam: Ružena, ruža.",
    "Don't store single squares. Look for the shape they draw: a hook, a staircase, a letter. One shape is easier to hold than seven positions.": "Neukladaj si jednotlivé políčka. Hľadaj tvar, ktorý kreslia: háčik, schody, písmeno. Jeden tvar sa drží ľahšie než sedem polôh.",
    "Cut the number into groups of three or four and give each one a meaning: a year, a time, a price. With such a system and more than 230 hours of practice, one volunteer went from 7 digits to 79.": "Rozdeľ číslo na skupiny po troch alebo štyroch a každej daj význam: rok, čas, cena. S takýmto systémom a s viac než 230 hodinami cvičenia sa jeden dobrovoľník dostal zo 7 číslic na 79.",
    "Give every row a short sentence, such as “red key, blue cup, gap”. When the tray returns, check it against your sentence instead of hoping that the change will jump out.": "Každému radu daj krátku vetu, napríklad „červený kľúč, modrý hrnček, medzera“. Keď sa tácka vráti, porovnaj ju so svojou vetou a nespoliehaj sa, že zmena vyskočí sama.",
    "Read it as a film, not as a list. And beware of a question that already contains an answer: “What colour was the hat?” suggests that there was a hat. If it wasn't said, say so.": "Čítaj to ako film, nie ako zoznam. A pozor na otázku, ktorá už obsahuje odpoveď: „Akej farby bol klobúk?“ naznačuje, že tam klobúk bol. Ak to nezaznelo, povedz to.",
    "People": "Ľudia", "Who is this?": "Kto je to?", "What does this person do?": "Čo robí tento človek?", "You have met": "Už sa poznáte", "Who was this?": "Kto to bol?", "Say it in your head before you look.": "Skôr než sa pozrieš, povedz si to v duchu.", "Did you have it?": "Máš to?", "This is": "Toto je", "Picture {0}.": "Predstav si {0}.", "Show the name": "Ukázať meno", "I'm ready for the questions": "Môžu prísť otázky",
    "Row {0}, column {1}": "Rad {0}, stĺpec {1}", "Routes": "Trasy", "Watch the route": "Sleduj trasu", "Now walk it backwards": "Teraz ju prejdi odzadu", "Now walk it": "Teraz ju prejdi", "You walked the whole route.": "Celá trasa je správne.", "The numbers show the right order.": "Čísla ukazujú správne poradie.", "Route {0} of {1}": "Trasa {0} z {1}", "Start from the last square": "Začni posledným políčkom", "Start from the first square": "Začni prvým políčkom",
    "I have it, let me type": "Mám ho, idem písať", "In groups: {0}": "Po skupinách: {0}", "Type the number": "Napíš číslo", "Number {0} of {1}": "Číslo {0} z {1}", "Delete the last digit": "Vymazať poslednú číslicu",
    "Trays": "Tácky", "Covered": "Zakryté", "One thing is changing": "Jedna vec sa mení", "Tap the place, even if it is empty now": "Ťukni na to miesto, aj keď je teraz prázdne",
    "The witness says": "Svedok hovorí", "I've read it": "Prečítané", "See the result": "Zobraziť výsledok", "Questions": "Otázky", "A round without a mistake opens the next level. Your first three memory rounds each day earn XP.": "Kolo bez chyby otvorí ďalšiu úroveň. XP dostaneš za prvé tri pamäťové kolá dňa.", "Start": "Začať", "The technique": "Technika", "Flawless.": "Bezchybné.", "Good training. The next round will be different.": "Dobrý tréning. Ďalšie kolo bude iné.", "All exercises": "Všetky cvičenia", "Five exercises. Each one teaches a technique you can use the same day.": "Päť cvičení. Každé učí techniku, ktorá sa dá použiť ešte dnes.", "mastered": "zvládnuté", "What to expect": "Čo od toho čakať",
    "You will get better at tasks like these. A 2019 review of meta-analyses found little or no spread from memory training to other abilities, such as reasoning. What you can carry into daily life is the technique, so that is what every exercise here is built on.": "V úlohách, ako sú tieto, sa zlepšíš. Prehľad metaanalýz z roku 2019 však zistil, že tréning pamäti sa na iné schopnosti, napríklad na uvažovanie, prenáša málo alebo vôbec. Do bežného života si odnesieš techniku, a preto na nej stojí každé cvičenie.",
    "“An older man in a grey coat…”": "„Starší muž v sivom kabáte…“",
    /* figures */
    "Three levels, each built on the one before.": "Tri úrovne, každá stojí na predošlej.", "Perceive": "Vnímať", "Understand": "Pochopiť", "Project": "Predvídať", "The floor is wet": "Podlaha je mokrá", "Wet tiles are slippery": "Mokrá dlažba je klzká", "Someone may fall": "Niekto môže spadnúť",
    "One familiar route, four visitors who behave like people.": "Jedna známa trasa a štyria návštevníci, ktorí sa správajú ako ľudia.", "Front door|milk": "Dvere|mlieko", "Mirror|batteries": "Zrkadlo|baterky", "Stairs|stamps": "Schody|známky", "Bed|bread": "Posteľ|chlieb",
    "The Plough on a summer evening. Go about five times the distance between the two end stars. It circles the North Star: high on spring evenings, low on autumn evenings.": "Veľký voz za letného večera. Vzdialenosť dvoch koncových hviezd nanes asi päťkrát. Okolo Severky krúži: na jar je večer vysoko, na jeseň nízko.", "Polaris": "Severka", "marks north": "ukazuje sever", "The Plough": "Veľký voz", "N": "S", "horizon": "obzor",
    "What the wheel showed, and the median answer that followed.": "Čo ukázalo koleso a aká bola potom stredná odpoveď (medián).", "wheel {0}": "koleso {0}", "answer {0}": "odpoveď {0}", "{0}%": "{0} %",
    "A sketch, not data. On the straight line, people are right as often as they say.": "Náčrt, nie údaje. Na priamke majú ľudia pravdu tak často, ako tvrdia.", "gap": "medzera", "well calibrated": "dobrá kalibrácia", "overconfident": "prílišná istota", "How sure people feel": "Ako veľmi si ľudia veria", "How often they are right": "Ako často majú pravdu", "0%": "0 %", "100%": "100 %",
    "Cards like Asch's. Which line on the right is as long as the one on the left?": "Karty ako v Aschovom pokuse. Ktorá čiara vpravo je rovnako dlhá ako tá vľavo?",
    "The two results rise together because they share a cause.": "Oba výsledky rastú spolu, lebo majú spoločnú príčinu.", "Hot weather": "Horúčava", "Ice cream sales": "Predaj zmrzliny", "Swim accidents": "Nehody pri vode", "a link, but not a cause": "súvislosť, ale nie príčina",
    "Success with kidney stones. The winner changes only in the total.": "Úspešnosť pri obličkových kameňoch. Víťaz sa zmení až v súčte.", "Open surgery": "Operácia", "Newer method": "Novšia metóda", "Small stones": "Malé kamene", "Large stones": "Veľké kamene", "All together": "Spolu",
    "1,000 people take the test. Of the 51 positive results, one is right.": "Test podstúpi 1 000 ľudí. Z 51 pozitívnych výsledkov je správny jeden.", "1 is ill and tests positive": "1 je chorý a test je pozitívny", "50 are healthy, false alarm": "50 je zdravých, falošný poplach", "949 are healthy and test negative": "949 je zdravých a test je negatívny",
    "51 people match. The trace alone can't tell you which of them left it.": "Zhoduje sa 51 ľudí. Samotná stopa ti nepovie, kto z nich ju zanechal.",
    "An invented series of landings. After an extreme, the next one is usually more ordinary.": "Vymyslená séria pristátí. Po extréme býva ďalšie zvyčajne bežnejšie.", "average": "priemer", "excellent": "vynikajúce", "“Well done!”": "„Výborne!“", "terrible": "hrozné", "“What was that?”": "„Čo to malo byť?“",
    "An invented pattern of hits on planes that came back. What do the clean places tell you?": "Vymyslené rozloženie zásahov na lietadlách, ktoré sa vrátili. Čo ti hovoria čisté miesta?", "engines": "motory"
  },
  counted: { card: ["kartička", "kartičky", "kartičiek"], question: ["otázka", "otázky", "otázok"], day: ["deň", "dni", "dní"], "active day": ["aktívny deň", "aktívne dni", "aktívnych dní"], second: ["sekundu", "sekundy", "sekúnd"], object: ["predmet", "predmety", "predmetov"], square: ["políčko", "políčka", "políčok"], digit: ["číslicu", "číslice", "číslic"], detail: ["detail", "detaily", "detailov"], "completed lesson": ["dokončená lekcia", "dokončené lekcie", "dokončených lekcií"] },
  levels: ["Nováčik", "Všímavé oko", "Pozorovateľský talent", "Prieskum poznania", "Analytická hlava", "Vyšetrovací duch", "Výklad súvislostí", "Strategické myslenie", "Bystrá myseľ", "Majstrovstvo pozorovania"],
  fields: {
    psychology: { name: "Psychológia", blurb: "Ako naozaj funguje pozornosť, pamäť a presvedčenie" }, behaviour: { name: "Ľudské správanie", blurb: "Čo ľudia prezradia a čo nie" },
    critical: { name: "Kritické myslenie", blurb: "Zváž dôkazy, čísla a zdroje" }, deduction: { name: "Dedukcia", blurb: "Od stopy k opatrnému záveru" }
  },
  stages: [{ name: "Všímaj si", blurb: "Uvidieť, čo máš pred sebou, a udržať si to v pamäti." }, { name: "Pochybuj o sebe", blurb: "Spoznaj, ako tvoja vlastná myseľ ohýba dôkazy." }, { name: "Čítaj ľudí", blurb: "Čo ti poctivo povedia tváre, slová a izby." }, { name: "Uvažuj", blurb: "Premeň stopy a čísla na závery, ktoré držia." }],
  names: [["Ružena", "ružu", "f"], ["Zora", "ranné zore", "f"], ["Snežana", "zasnežený kopec", "f"], ["Erika", "kvitnúcu eriku", "f"], ["Viola", "violu, sláčikový nástroj", "f"], ["Margaréta", "margarétku", "f"], ["Stela", "hviezdu", "f"], ["Kveta", "kyticu kvetov", "f"], ["Jarmila", "jarnú lúku", "f"], ["Zlatica", "zlatú mincu", "f"], ["Iris", "fialový kosatec", "f"], ["Jasmína", "kvet jazmínu", "f"],
    ["Leo", "leva", "m"], ["Viktor", "víťazný pohár", "m"], ["Peter", "veľkú skalu", "m"], ["Vavrinec", "vavrínový veniec", "m"], ["Florián", "hasiča s hadicou", "m"], ["Juraj", "rytiera s drakom", "m"], ["Mikuláš", "vrece s darčekmi", "m"], ["Oliver", "zelenú olivu", "m"], ["Dominik", "kocky domina", "m"], ["Martin", "bieleho koňa v snehu", "m"], ["Krištof", "Kolumbovu loď", "m"], ["Svetozár", "rozžiarenú lampu", "m"]],

  grammar: (function () {
    // [nominative, gender: m, f, n or p for plural]
    var THING = { key: ["kľúč", "m"], cup: ["hrnček", "m"], book: ["kniha", "f"], watch: ["hodinky", "p"], button: ["gombík", "m"], envelope: ["obálka", "f"], candle: ["sviečka", "f"], glasses: ["okuliare", "p"], pen: ["pero", "n"], die: ["hracia kocka", "f"], padlock: ["zámok", "m"], apple: ["jablko", "n"], umbrella: ["dáždnik", "m"], bell: ["zvonček", "m"] };
    var COLOUR = { red: "červen", blue: "modr", yellow: "žlt", green: "zelen", white: "biel" };
    var JOB = { nurse: ["zdravotník", "zdravotníčka"], baker: ["pekár", "pekárka"], pilot: ["pilot", "pilotka"], teacher: ["učiteľ", "učiteľka"], plumber: ["inštalatér", "inštalatérka"], judge: ["sudca", "sudkyňa"], vet: ["veterinár", "veterinárka"], chef: ["kuchár", "kuchárka"], "bus driver": ["vodič autobusu", "vodička autobusu"], tailor: ["krajčír", "krajčírka"], gardener: ["záhradník", "záhradníčka"], dentist: ["zubár", "zubárka"], sailor: ["námorník", "námorníčka"], librarian: ["knihovník", "knihovníčka"], electrician: ["elektrikár", "elektrikárka"], photographer: ["fotograf", "fotografka"] };
    var ROW = { 2: ["horn", "spodn"], 3: ["horn", "stredn", "spodn"], 4: ["prv", "druh", "treť", "štvrt"] }, SIDE = ["vľavo", "uprostred", "vpravo"];
    function cap(s) { return s[0].toUpperCase() + s.slice(1); }
    function verb(stem, g) { return stem + { m: "", f: "a", n: "o", p: "i" }[g]; } // bol, bola, bolo, boli
    function adj(c, g) { return COLOUR[c] + { m: "ý", f: "á", n: "é", p: "é" }[g]; }
    function g(o) { return THING[o.name || o][1]; }
    function one(o) { return adj(o.colour, g(o)) + " " + THING[o.name][0]; }
    function side(p) { return " " + SIDE[p[2]].replace(" ", "\u00a0"); }
    function row(p, end) { var r = ROW[p[0]][p[1]]; return r + (r === "treť" && end === "ého" ? "ieho" : end) + "\u00a0radu"; }
    function within(p) { return (ROW[p[0]][p[1]] === "štvrt" ? "vo" : "v") + "\u00a0" + ROW[p[0]][p[1]] + "om\u00a0rade" + side(p); }
    function from(p) { return (/^[sš]/.test(ROW[p[0]][p[1]]) ? "zo" : "z") + "\u00a0" + row(p, "ého") + side(p); }
    function to(p) { return "do\u00a0" + row(p, "ého") + side(p); }
    function job(j, sex) { return JOB[j][sex === "f" ? 1 : 0]; }
    return {
      thing: function (n) { return cap(THING[n][0]); }, colour: function (c) { return cap(COLOUR[c]) + "ú"; }, object: one, objectAt: function (o, p) { return (o ? one(o) : "prázdne miesto") + " " + within(p); },
      colourQ: function (n) { return "Akú farbu " + (THING[n][1] === "p" ? "mali" : verb("mal", THING[n][1])) + " " + THING[n][0] + "?"; }, colourWhy: function (n, c) { return cap(THING[n][0]) + " " + verb("bol", g(n)) + " " + adj(c, g(n)) + "."; },
      placeQ: function (p) { return "Čo bolo " + within(p) + "?"; }, placeWhy: function (o) { return cap(verb("bol", g(o))) + " tam " + one(o) + "."; },
      noneWhy: function (n) { return cap(THING[n][0]) + " tam " + verb("nebol", g(n)) + "."; }, onlyWhy: function (n) { return "Z týchto vecí tam " + verb("bol", g(n)) + " len " + THING[n][0] + "."; },
      countQ: function (c) { return "Koľko predmetov malo " + COLOUR[c] + "ú farbu?"; }, countWhy: function (c, names) { return cap(COLOUR[c]) + "ú farbu má: " + names.map(function (n) { return THING[n][0]; }).join(", ") + "."; },
      moved: function (o, a, b) { return cap(one(o)) + " sa " + verb("presunul", g(o)) + " " + from(a) + " " + to(b) + "."; },
      recoloured: function (o, c) { return cap(one(o)) + " " + verb("zmenil", g(o)) + " farbu na " + COLOUR[c] + "ú."; },
      replaced: function (o, x) { return "Predtým tam " + verb("bol", g(o)) + " " + one(o) + ", teraz " + (g(x) === "p" ? "sú" : "je") + " tam " + one(x) + "."; },
      gone: function (o, p) { return cap(from(p)) + " " + verb("zmizol", g(o)).replace("zmizola", "zmizla").replace("zmizolo", "zmizlo").replace("zmizoli", "zmizli") + " " + one(o) + "."; },
      added: function (o, p) { return cap(within(p)) + " " + verb("pribudol", g(o)).replace("pribudola", "pribudla").replace("pribudolo", "pribudlo").replace("pribudoli", "pribudli") + " " + one(o) + "."; },
      job: job, isJob: function (name, j, sex) { return name + " je " + job(j, sex) + "."; }, thisIs: function (name, j, sex) { return "Toto je " + name + (j ? ", " + job(j, sex) : "") + "."; }
    };
  })(),

  witness: (function () {
    var COL = ["červen", "modr", "zelen", "siv", "čiern", "biel"], CAR = ["dodávka", "taxík", "motorka", "pikap"];
    function names(list, end) { return list.map(function (x) { return x + end; }); }
    return {
      not: "Svedok to nepovedal", say: function (a) { return "Vo výpovedi to bolo: " + a[0].toLowerCase() + a.slice(1) + "."; }, gap: "Z výpovede sa to nedozvieš. Takú medzeru vie tvoja myseľ zaplniť aj bez opýtania.",
      tell: function (n, fact, plate) {
        var who = fact("Koho svedok opísal?", ["mladú ženu", "staršiu ženu", "mladého muža", "staršieho muža"]), f = /ženu$/.test(who), a = f ? "a" : "", tell = [], coat = fact("Akej farby bol kabát?", names(COL, "ý")).replace(/ý$/, "om");
        tell.push({ "mladú ženu": "Mladá žena", "staršiu ženu": "Staršia žena", "mladého muža": "Mladý muž", "staršieho muža": "Starší muž" }[who] + " v " + coat + " kabáte " + (f ? "vyšla " : "vyšiel ") + fact("Odkiaľ tá osoba vyšla?", ["z pekárne", "z lekárne", "z knižnice", "z banky", "z hotela"]) + ". " + (f ? "Niesla " : "Niesol ") + fact("Čo tá osoba niesla?", ["balík", "dáždnik", "puzdro na gitaru", "kufor", "tašku na notebook"]) + ".");
        if (n >= 5) tell.unshift("Bolo " + fact("Koľko bolo hodín?", ["desať minút po ôsmej", "o dvadsať minút deväť", "pol ôsmej", "o päť minút desať"]) + " večer.");
        if (n >= 7) tell.push("Zastavil" + a + " sa " + fact("Kde sa tá osoba zastavila?", ["pri fontáne", "pri poštovej schránke", "na autobusovej zastávke", "pri hodinovej veži"]) + " a skontroloval" + a + " si " + fact("Čo si tam tá osoba skontrolovala?", ["telefón", "hodinky", "mapu", "vrecká"]) + ".");
        if (n >= 9) tell.push("Potom " + (f ? "šla " : "šiel ") + fact("Ktorým smerom tá osoba šla?", ["doľava", "doprava", "rovno"]) + ", smerom " + fact("Kam tá osoba smerovala?", ["k stanici", "k trhovisku", "k parku", "k prístavu", "ku škole"]) + ".");
        if (n >= 11) { var c = fact("Akej farby bolo zaparkované vozidlo?", names(COL, "é")).slice(0, -1), car = fact("Aké vozidlo tam parkovalo?", CAR), fem = /a$/.test(car); tell.push("Na druhej strane ulice " + (fem ? "stála " + c + "á " : "stál " + c + "ý ") + car + "."); }
        if (n >= 13) tell.push("Posledné číslice " + (fem ? "jej" : "jeho") + " značky boli " + plate("Aké boli posledné dve číslice na značke vozidla?") + ". Práve okolo prechádzal " + fact("Kto prechádzal okolo?", ["cyklista", "bežec", "poštár", "zametač"]) + ".");
        return tell;
      },
      traps: [["Akej farby bol klobúk tej osoby?", ["Čierny", "Červený", "Hnedý"]], ["Akú farbu mali vlasy tej osoby?", ["Tmavohnedú", "Blond", "Sivú"]], ["Aké bolo počasie?", ["Pršalo", "Bolo jasno", "Bola hmla"]], ["V ktorej ruke to tá osoba niesla?", ["V ľavej", "V pravej", "V oboch"]]],
      late: ["Koľko bolo hodín?", ["Desať minút po ôsmej", "Pol ôsmej", "O päť minút desať"]]
    };
  })(),
  alt: {
    "dry-rectangle": "Mokré parkovisko po daždi. Medzi dvoma zaparkovanými autami je voľné miesto so suchým, svetlým obdĺžnikom veľkým asi ako auto.",
    "pale-band": "Muž na sedadle vo vlaku sa pozerá z okna. V pravej ruke drží telefón, opálená ľavá ruka leží na stehne. Okolo prstenníka má úzky pás svetlejšej kože.",
    "flashing-clock": "Nočný stolík ráno. Digitálne hodiny zapojené do zásuvky ukazujú 2:40. Telefón vedľa nich ukazuje 9:10.",
    "broken-window": "Tehlový dom pri pohľade zo záhrady. V okne je veľká diera, praskliny vedú až k rámu a kusy skla ležia vonku na terase. Na stole vnútri je lampa a voľný kábel.",
    "newspapers": "Vchodové dvere a na prahu troje noviny s nápismi utorok, streda a štvrtok (Tue, Wed, Thu). Cez okno vidno pondelkové noviny (Mon) otvorené na kuchynskom stole.",
    "three-colleagues": "Ana, Ben a Cara stoja za pultom so svojimi menovkami, ruky majú zložené na doske. Všetci traja majú rovnako pokojný výraz. Všetky háčiky na tabuli s kľúčmi za nimi sú prázdne.",
    "left-hand": "Otvorený zošit na stole v knižnici, písmo je mierne rozmazané. Naľavo od neho leží pero a stojí hrnček s uchom doľava.",
    "the-reading": "Veštkyňa a jej návštevník sedia oproti sebe pri krištáľovej guli v pásikavom stane. Ona drží dlane okolo gule. On sa nakláňa s predlaktiami na stole a vyzerá ohromene.",
    "the-screening": "Zamestnanci čakajú v rade pri dvoch kontrolných bránach vo vstupnej hale firmy. Ľavá brána svieti nazeleno a muž prechádza ďalej. Pravá sa rozsvietila načerveno a žena v nej dvíha ruky.",
    "nervous-witness": "Muž sedí pri stole vo výsluchovej miestnosti. Pravou rukou sa drží zozadu za krk, hlavu má naklonenú na druhú stranu a pozerá sa bokom.",
    "one-way-tracks": "Zrubová chata v čerstvom snehu vedľa odpratanej cesty. Jediný rad stôp vedie od kraja cesty cez zasnežený prah k dverám.",
    "sunrise-photo": "Fotka strešnej terasy nad červenými strechami a kostolnou vežou s nápisom Breakfast at sunrise (Raňajky pri východe slnka). Dlhé tiene stoličiek padajú doprava. Vedľa leží mapa s terasou, s vežou na sever od nej a so šípkou na sever.",
    "fast-drive": "Dva monitory s tým istým červeným autom: pri bráne firmy o 18:10 a na čerpacej stanici o 18:50. Tabuľka medzi nimi ukazuje 96 kilometrov.",
    "theater-note": "Ručne písaný odkaz na stole v kancelárii: „Meet me at the theater on 11/13. Bring the gray folder.“ Vedľa neho leží sivý fascikel. Za ním stojí malý model londýnskej hodinovej veže.",
    "silent-log": "Zatvorené dvere obchodu, otvorená prázdna pokladnička a záznam dverí s dvoma riadkami: piatok 18:02 zatvorené, pondelok 7:55 otvorené.",
    "four-rooms": "Chodba so štyrmi dverami očíslovanými zľava doprava 1 až 4. Spoza dverí 4 presvitá svetlo.",
    "two-interviews": "Tmavá ulica so starými mestskými domami v noci. Svedok sleduje, ako odchádza dodávka. Jej farba sa ťažko rozoznáva.",
    "speed-sign": "Križovatka v meste s kaviarňou na rohu, tromi autami a novou výstražnou značkou.",
    "two-hospitals": "Dve nemocnice vedľa seba, pred každou stojí sanitka. Na tabuliach je North (Severná) 73 % a South (Južná) 92 %.",
    "the-match": "Lupa nad neúplným odtlačkom prsta. Za oknom leží nočné mesto, dom za domom s rozsvietenými oknami."
  },
  news: {
    "0.4.0": ["Slovenčina a priestory na obzeranie", [
      ["Slovenčina", "Celá appka vie aj po slovensky: lekcie, prípady, cvičenia aj tlačidlá. Riadi sa jazykom zariadenia a prepnúť sa dá v Nastaveniach."],
      ["Nastavenia", "Ozubené koliesko na Domove otvorí jedno miesto pre jazyk, meno, zálohu a aktualizácie."],
      ["Obzeranie", "Každý obrázok prípadu je teraz miesto. Ťukni na Obzrieť sa a ťahaj doprava, doľava, hore aj dole. Dvoma prstami priblížiš."],
      ["Poupratované obrázky", "Knihy a plechovky v dvoch prípadoch už nevisia vo vzduchu."]]],
    "0.3.0": ["Viac na učenie, viac na pozeranie", [
      ["12 nových lekcií", "Situačné povedomie, smer podľa oblohy, ukotvenie, prílišná istota, tváre cudzích ľudí, lepšie otázky, ovplyvňovanie, štýl písania, zlomené argumenty, Simpsonov paradox, prokurátorov omyl a návrat k priemeru."],
      ["10 nových prípadov", "Od jediného radu stôp po jednu zhodu z desaťtisíc. Teraz ich je 20."],
      ["Obrázok ku každému prípadu", "Dvadsať low-poly scén. Skôr než začneš čítať, pozri sa na ne očami vyšetrovateľa."],
      ["Ikony a obrázky", "Každá lekcia má vlastnú ikonu a dvanásť lekcií má obrázok, od hľadania severu po Simpsonov paradox."],
      ["12 nových poznámok z terénu", "Medzi kartičky na opakovanie pribúdajú postupne."],
      ["Ťažšie otázky", "Nesprávne odpovede bývali príliš krátke a tú správnu prezradili. Sú prepísané."],
      ["Aktualizácie", "Talist ti povie, keď je pripravená nová verzia, a nainštaluje ju, keď povieš. Nikdy nie uprostred cvičenia."],
      ["Mapa vedomostí", "Nakreslená nanovo, aby sa do nej zmestilo všetkých 34 lekcií, časť po časti, každá s ikonou."]]],
    "0.2.0": ["Nový Talist", [
      ["Nový dizajn", "Najprv pre telefón, s vlastným rozložením pre tablety a počítače."],
      ["Lekcie so zdrojmi", "22 lekcií v štyroch častiach, každá so svojimi hranicami a zdrojmi."],
      ["Tréning", "Prípady, pozorovanie, kartičky na opakovanie, kvízy a päť cvičení na pamäť."],
      ["Bez internetu", "Všetko funguje aj offline a dá sa uložiť záloha."]]],
    "0.1.0": ["Prvý náčrt", [["Kde sa to začalo", "Päť lekcií, kvíz a stránka s pokrokom."]]]
  },
  lessons: {
"inattentional-blindness": {
  title: "Slepota z nepozornosti",
  summary: "Môžeš sa na niečo pozerať priamo a aj tak to nevidieť.",
  lead: "Vymyslený detektív vojde do izby a vidí všetko. Skutočný mozog to nedokáže. Vyberie si pár vecí, ktoré spracuje, a zvyšok potichu zahodí. A nepovie ti, že niečo zahodil.",
  body: [
    ["Hlavná myšlienka", "Slepota z nepozornosti znamená, že si nevšimneš niečo úplne viditeľné, lebo tvoja pozornosť je práve inde. Oči to zachytili. Vedomie nie. Zvláštne je, že sa to nijako neprejaví: necítiš žiadnu medzeru, jednoducho veríš, že tvoje oči zachytili celú scénu."],
    ["Ako to funguje", "V známom pokuse Daniela Simonsa a Christophera Chabrisa ľudia pozerali video a počítali basketbalové prihrávky. Pomedzi hráčov prešiel človek v kostýme gorily. Asi polovica divákov si ho nevšimla.\n\nTento jav nevypne ani odbornosť. V roku 2013 vložil Trafton Drew s kolegami do snímok pľúc obrázok gorily, 48-krát väčší než bežný uzlík. Z 24 rádiológov, ktorí hľadali uzlíky, ho 20 nenahlásilo.\n\nPríbuzným javom je slepota voči zmene. V pokuse na ulici sa cudzí človek pýtal na cestu a vo chvíli, keď medzi ním a chodcom prenášali dvere, ho vymenili za niekoho iného. Všimlo si to len 7 z 15 chodcov. Ostatní pokračovali v rozhovore."]
  ],
  example: "V kaviarni hľadáš červenú bundu svojho kamaráta. Prejdeš rovno okolo neho, lebo dnes má na sebe modrú. O tom, čo dokážeš vidieť, rozhodol obraz, ktorý v hlave hľadáš.",
  apply: ["Keď niekam vojdeš, najprv sa raz pomaly poobzeraj bez cieľa. Až potom začni niečo hľadať.", "Potom prejdi priestor zámerne: východy, ľudia, ruky, predmety a všetko, čo tam nepatrí.", "Opýtaj sa: „Čo by tu človek čakal, a chýba to?“ To, čo chýba, na seba samo nikdy neupozorní."],
  terms: [["Slepota z nepozornosti", "Prehliadnutie viditeľnej, ale nečakanej veci, lebo pozornosť je zamestnaná niečím iným."], ["Slepota voči zmene", "Prehliadnutie toho, že sa niečo v scéne zmenilo, najmä keď zmenu zakryje krátke prerušenie."], ["Výberová pozornosť", "Niektoré informácie spracujeme do hĺbky, ostatné sa odfiltrujú."]],
  limits: "Nikto sa nedokáže naučiť vidieť všetko. Natrénovať sa dá to, kam sa pozeráš, v akom poradí a ako ľahko si priznáš: „Toto moja pozornosť nesledovala.“",
  quiz: [
    { q: "Počítaš autá a cyklistu, ktorý prešiel priamo pred tebou, vôbec nezaregistruješ. Aké je najlepšie vysvetlenie?", a: ["Tvoja pozornosť bola venovaná inej úlohe", "Máš zlý zrak", "Cyklista sa ti neskôr zámerne vytratil z pamäti", "Cyklista bol niečím zakrytý"], why: "Nečakané veci môžu uniknúť, keď je pozornosť zamestnaná, aj pri dokonalom zraku a voľnom výhľade." },
    { q: "Čo ukázala štúdia s rádiológmi o odborníkoch?", a: ["Pri hľadaní môžu prehliadnuť niečo nečakané", "Výcvik ich pred týmto javom úplne ochráni", "Prehliadnu len veci menšie než uzlík", "Gorilu videli, ale označili ju za nepodstatnú"], why: "Dvadsať z 24 rádiológov gorilu nenahlásilo. Bola pritom oveľa väčšia než uzlíky, ktoré hľadali." },
    { q: "Ktorý zvyk najlepšie znižuje riziko, že ti unikne niečo dôležité?", a: ["Najprv sa pozrieť bez cieľa, potom prejsť priestor v pevnom poradí", "Viac sa sústrediť na detail, ktorý vyzerá najdôležitejšie", "Spoľahnúť sa, že dôležité veci vyniknú samy", "Poobzerať sa čo najrýchlejšie"], why: "Silnejšie sústredenie pozornosť ešte viac zúži. Zámerný prechod ju pošle aj tam, kam by sama nezašla." }
  ]
},
"observational-reasoning": {
  title: "Pozorovanie a úsudok",
  summary: "Oddeľ to, čo vidíš, od príbehu, ktorý si k tomu vymyslí hlava.",
  lead: "Toto je najužitočnejší návyk v celej appke. Skôr než rozhodneš, čo niečo znamená, povedz presne, čo to je.",
  body: [
    ["Hlavná myšlienka", "Pozorovanie je to, čo ti dodali zmysly alebo prístroj: „Jeho kabát je mokrý.“ Úsudok je záver, ktorý z toho vyvodíš: „Šiel sem v daždi.“ Užitočné je oboje. Problém nastane, keď si úsudok zapamätáš, akoby to bolo pozorovanie."],
    ["Ako to funguje", "Úsudky vznikajú rýchlo a pôsobia ako videnie. Málokedy si pomyslíš „usudzujem, že sa hnevá“. Jednoducho vidíš nahnevaného človeka. V skutočnosti bolo možno vidno a počuť len zvýšený hlas a krátku odpoveď.\n\nPomáha jednoduché poradie. Najprv si zapíš pozorovania. Potom nájdi viac než jedno vysvetlenie. Nakoniec sa opýtaj, ktorá nová skutočnosť by tieto vysvetlenia od seba odlíšila. Tvoja istota má rásť až vtedy, keď takú skutočnosť získaš."]
  ],
  example: "Stôl kolegyne je o 10:00 prázdny. Pozorovanie: žiadna taška, žiadny kabát, vypnutá obrazovka. Úsudok: mešká. Možné je však aj to, že má voľno, je v inej kancelárii alebo pracuje z domu. Jeden pohľad do spoločného kalendára tieto možnosti rozlíši.",
  apply: ["Používaj dva stĺpce: „Čo viem“ a „Čo si o tom myslím“.", "Ku každej stope nájdi aspoň dve vysvetlenia, z toho jedno nudné. Nudné býva často správne.", "Kým si to neoveríš, hovor „to naznačuje“, nie „to dokazuje“."],
  terms: [["Pozorovanie", "Informácia získaná priamo zmyslami alebo meraním, vyslovená bez výkladu."], ["Úsudok", "Záver vyvodený z pozorovaní. Môže byť správny aj nesprávny."], ["Alternatívne vysvetlenie", "Iný výklad, ktorý by viedol k rovnakým pozorovaniam."]],
  limits: "Žiadne pozorovanie nie je úplne neutrálne. To, čo čakáš a čo už vieš, ovplyvňuje, čo si všimneš a akými slovami to opíšeš. Dva stĺpce tento problém zmenšia, ale neodstránia.",
  quiz: [
    { q: "Vidíš mokrý kabát a usúdiš, že jeho majiteľ šiel v daždi. Čo je tento záver?", a: ["Úsudok", "Priame pozorovanie", "Overený fakt", "Deduktívny dôkaz"], why: "Pozorovať môžeš mokrý kabát. Vysvetlenie s dažďom je úsudok a možné sú aj iné vysvetlenia." },
    { q: "Ktorá veta je čisté pozorovanie?", a: ["Trikrát sa pozrela na hodinky", "Rozhovor ju nudil", "Chcela čo najskôr odísť", "Meškala na niečo dôležité"], why: "Len prvá veta opisuje, čo sa stalo. Ostatné tri to vysvetľujú a všetky sa môžu mýliť." },
    { q: "Máš dve vysvetlenia a obe sedia s faktmi. Čo urobiť ďalej?", a: ["Hľadať skutočnosť, ktorá by platila len pri jednom z nich", "Vybrať to, z ktorého je zaujímavejší príbeh", "Vybrať to, ktoré ti napadlo ako prvé", "Zozbierať čo najviac ďalších faktov, ktoré sedia s oboma"], why: "Fakty, ktoré sedia s oboma vysvetleniami, ich nerozlíšia, nech ich nazbieraš koľkokoľvek." }
  ]
},
"situation-awareness": {
  title: "Situačné povedomie",
  summary: "Vidieť, pochopiť a odhadnúť, čo príde ďalej.",
  lead: "Jack Reacher sedí chrbtom k stene a vie, kde sú dvere. Nie je to mágia ani paranoja. Je to rutina a tú istú trénujú aj piloti.",
  body: [
    ["Hlavná myšlienka", "Situačné povedomie znamená vedieť, čo sa okolo teba deje, dosť dobre na to, aby sa podľa toho dalo konať. V roku 1995 ho inžinierka Mica Endsleyová opísala v troch úrovniach. *Vnímať*: čo tu je? *Pochopiť*: čo to spolu znamená? *Predvídať*: čo sa pravdepodobne stane ďalej?"],
    ["Ako to funguje", "Úrovne stoja jedna na druhej. Ak ti ušla mokrá podlaha, pád ti nepomôže predpovedať žiadna bystrosť.\n\nZa hlavné obmedzenia označila Endsleyová pozornosť a pracovnú pamäť. Nedokážeš prijať všetko a z toho, čo prijmeš, udržíš len málo. Tieto hranice pomáhajú posunúť dve veci: cieľ, ktorý ti povie, na čom záleží, a skúsenosť s podobnými miestami, vďaka ktorej vieš, ako vyzerá *normálny stav*.\n\nPráve v tom druhom je užitočné tajomstvo. Ak poznáš normálny obraz, nemusíš sledovať všetko. Stačí si všimnúť, čo doň nezapadá."]
  ],
  example: "Nástupište. Vnímať: ľudia stoja bližšie k okraju než pred minútou a tabuľa sa zmenila. Pochopiť: o chvíľu príde vlak. Predvídať: dav sa potlačí k dverám, tak ustúp od kočíka a miesto si vyber už teraz.",
  apply: ["Pri vstupe na nové miesto si odpovedz na tri otázky: Čo tu je? Čo to znamená? Čo asi príde?", "Najprv spoznaj normálny obraz: aký je tu hluk, aké tempo, koľko ľudí. Až potom hľadaj výnimku.", "Urob jednu malú predpoveď a over si ju. Nič ťa nezlepší rýchlejšie než zistenie, že nevyšla."],
  terms: [["Situačné povedomie", "Vnímať, čo je okolo teba, chápať, čo to znamená, a predvídať, čo sa stane ďalej."], ["Normálny stav", "Bežný obraz miesta alebo človeka, na ktorého pozadí je vidno zmenu."], ["Predvídanie", "Tretia úroveň situačného povedomia: odhad blízkej budúcnosti z toho, čo vidíš a čomu rozumieš."]],
  limits: "Model vznikol pre pilotov a iných operátorov a vedci sa dodnes sporia, ako ho merať. Neustála ostražitosť navyše unavuje a z neškodných vecí robí podozrivé. Venuj tomu pár sekúnd pri dverách a potom sa uvoľni.",
  quiz: [
    { q: "Všimneš si, že kaviareň stíchla a všetci sa pozerajú na dvere. Ktorá úroveň nasleduje?", a: ["Pochopenie: čo môžu tieto znaky spolu znamenať?", "Predvídanie: rozhodnúť, čo bude o hodinu", "Vnímanie: spočítať stoličky", "Pamäť: spomenúť si na minulú návštevu"], why: "Znaky už vnímaš. Teraz si ich spojíš a až potom má zmysel predpovedať." },
    { q: "Prečo tak veľmi pomáha poznať normálny obraz?", a: ["Stačí si všimnúť, čo doň nezapadá", "Netreba už venovať pozornosť okoliu", "Miesta, ktoré vyzerajú normálne, sú vždy bezpečné", "Zväčšuje pracovnú pamäť"], why: "Pozornosť je obmedzená. Známy normálny stav zmení „sleduj všetko“ na „nájdi výnimku“." },
    { q: "Vodič vidí, ako sa na cestu vykotúľala lopta, a brzdí skôr, než sa objaví dieťa. Čo urobil?", a: ["Predvídal, čo sa pravdepodobne stane", "Vnímal dieťa", "Náhodne hádal", "Porušil poradie úrovní"], why: "Loptu videl, pochopil, čo znamená, a čakal dieťa. To je tretia úroveň v praxi." }
  ]
},
"reconstructive-memory": {
  title: "Ako sa pamäť prepisuje",
  summary: "Spomínať znamená stavať nanovo a stavebný materiál sa môže meniť.",
  lead: "Pamäť pôsobí ako prehrávanie záznamu. Správa sa však skôr ako rozprávanie príbehu a medzi jednotlivými rozprávaniami doň môžu vkĺznuť nové detaily.",
  body: [
    ["Hlavná myšlienka", "Pamäť je rekonštrukcia. Keď si spomínaš na nejakú udalosť, skladáš ju nanovo z uložených úlomkov, zo všeobecných vedomostí a zo všetkého, čo k tomu medzitým pribudlo. Výsledok môže byť živý, úprimný a nesprávny."],
    ["Ako to funguje", "V roku 1974 premietli Elizabeth Loftusová a John Palmer študentom filmy dopravných nehôd a potom sa pýtali, ako rýchlo autá šli. Menilo sa jediné sloveso. Pri „rozbili sa o seba“ (smashed) bol priemerný odhad asi 41 míľ za hodinu (66 km/h), pri „narazili“ (hit) 34 (55 km/h) a pri „dotkli sa“ (contacted) asi 32 (51 km/h).\n\nV druhom pokuse sa študentov o týždeň opýtali, či videli rozbité sklo. Žiadne tam nebolo. Z tých, ktorých otázka hovorila o „rozbití“, odpovedalo áno 32 %, zo skupiny s „narazili“ 14 %. Jediné slovo v otázke sa stalo súčasťou spomienky."],
    ["Znamená istota presnosť?", "Niekedy. John Wixted a Gary Wells v prehľade z roku 2017 dospeli k záveru, že istota svedka pri *prvej* identifikácii je silným vodidlom k presnosti, ak rekogníciu vykonajú správne. Istota vyjadrená neskôr pomáha oveľa menej, lebo ju môže nafúknuť spätná väzba a opakované vypočúvanie."]
  ],
  example: "Dvaja priatelia opisujú po roku ten istý večierok a obaja sú si istí. Medzitým počuli verziu toho druhého, videli fotky a desaťkrát to rozprávali. Každé rozprávanie spomienku trochu upravilo.",
  apply: ["Zapíš si, čo máš pred očami, skôr než sa o tom budeš s niekým baviť.", "Pýtaj sa otvorene: „Čo sa stalo potom?“, nie „Bol nahnevaný?“", "Hneď si poznač aj to, nakoľko je to pre teba isté. Neskoršia istota je slabšia stopa."],
  terms: [["Rekonštrukčná pamäť", "Pohľad, podľa ktorého sa udalosť pri spomínaní skladá z úlomkov a vedomostí, a nie prehráva ako záznam."], ["Efekt dezinformácie", "Spomienka na udalosť sa zmení pod vplyvom informácie, ktorá prišla až po nej."], ["Sugestívna otázka", "Otázka, ktorá svojím znením naznačuje určitú odpoveď."]],
  limits: "Pamäť nie je nanič. Za dobrých podmienok býva presná, najmä v tom hlavnom. Ponaučenie znie: chrániť ju včas, nie neveriť jej vôbec.",
  quiz: [
    { q: "Čo v štúdii Loftusovej a Palmera zmenilo odhady rýchlosti?", a: ["Jediné sloveso v otázke", "Dĺžka filmu", "Farba áut", "Ako dlho mali študenti vodičský preukaz"], why: "Všetci odpovedali na tú istú otázku o tých istých filmoch. Skupiny sa líšili len slovesom." },
    { q: "Chceš od svedka čo najčistejšiu výpoveď. Ktorá otázka je najlepšia?", a: ["„Povedzte mi všetko, na čo si spomínate.“", "„Videli ste jeho nôž?“", "„Ako veľmi bol nahnevaný?“", "„Utekal doľava, však?“"], why: "Ostatné tri otázky podsúvajú detail: nôž, hnev, smer. Otvorená otázka nepridáva nič." },
    { q: "Kedy istota svedka vypovedá najviac?", a: ["Pri prvej, správne vykonanej identifikácii", "Po viacerých výsluchoch o tej istej udalosti", "Na súde o niekoľko mesiacov, keď mal svedok čas premýšľať", "Nikdy"], why: "Prvotná istota pri dobrom postupe je silný ukazovateľ. Neskoršiu môže nafúknuť spätná väzba a opakovanie." }
  ]
},
"memory-palace": {
  title: "Pamäťový palác",
  summary: "Staroveká technika, vďaka ktorej aj bežná pamäť udrží dlhé zoznamy.",
  lead: "Patrick Jane ho používa na obrazovke. Pamäťoví športovci ho používajú na súťažiach. Je to jedna z mála „detektívnych superschopností“, ktorú sa naozaj dá naučiť.",
  body: [
    ["Hlavná myšlienka", "Metóda miest (loci) alebo pamäťový palác spája veci, ktoré si chceš zapamätať, s miestami na trase, ktorú už poznáš. Keď si ich chceš vybaviť, prejdeš v mysli trasu a pozrieš sa, čo kde leží."],
    ["Ako to funguje", "Metóda využíva našu silnú stránku. Väčšina ľudí si miesta pamätá oveľa lepšie než zoznamy. Živý obraz pripevnený k známemu miestu dá každej položke vlastný háčik a trasa udrží poradie.\n\nV štúdii z roku 2017, ktorú viedol Martin Dresler, trénovali ľudia s bežnou pamäťou túto metódu šesť týždňov, vždy po 30 minút. Potom si zo zoznamu zapamätali oveľa viac slov než predtým a výhoda bola merateľná ešte o štyri mesiace. Skupiny, ktoré trénovali pracovnú pamäť alebo netrénovali vôbec, sa porovnateľne nezlepšili. (Účastníkmi bolo 51 mladých mužov, takže rovnako veľký účinok nemôžeme čakať u každého.)"]
  ],
  example: "Potrebuješ mlieko, baterky, známky a chlieb. Fľaša mlieka ti zvoní pri dverách s kufrom v ruke. Baterka si pred zrkadlom v predsieni rovná motýlika. Poštová známka stúpa po schodoch s listom pod pazuchou. V tvojej posteli spí teplý bochník. Absurdné je dobré: drží sa v pamäti.",
  apply: ["Vyber si trasu, ktorú dobre poznáš: svoj byt alebo cestu do práce. Urči desať zastávok, vždy v rovnakom poradí.", "Na každú zastávku umiestni jeden prehnaný, pohyblivý obraz.", "Prejdi si ju raz hneď, raz večer a raz zajtra. Potom sa vyskúšaj bez pozerania."],
  terms: [["Metóda miest (loci)", "Zapamätanie položiek tak, že ich ako obrazy rozmiestniš pozdĺž známej trasy."], ["Mnemotechnická pomôcka", "Každá technika, ktorá uľahčuje uloženie a vybavenie informácie."], ["Vybavovanie z pamäti", "Posilňovanie pamäti tým, že si informáciu vybavíš, namiesto toho, aby sa znova čítala."]],
  limits: "Palác je výborný na zoznamy, mená a prejavy. Nedá ti porozumenie a nie je to fotografická pamäť. Vec si stále musíš najprv všimnúť, až potom sa dá uložiť.",
  quiz: [
    { q: "Prečo pamäťový palác používa trasu, ktorú už poznáš?", a: ["Známe poradie dá každej položke miesto, kde sa dá nájsť", "Nové miesta sú príliš vzrušujúce na zapamätanie čohokoľvek", "Pri známej trase netreba vôbec cvičiť", "Metóda funguje len v skutočných budovách"], why: "Trasu už máš uloženú. Pridávaš len jeden obraz na zastávku a poradie dostaneš zadarmo." },
    { q: "Ktorý obraz ti pri slove „mlieko“ poslúži asi najlepšie?", a: ["Z tvojich dverí sa valí mlieko priamo na tvoje topánky", "Slovo MLIEKO napísané úhľadnými čiernymi písmenami", "Zatvorená krabica mlieka stojaca na polici", "Biela farba"], why: "Živé, nezvyčajné obrazy spojené s miestom sa hľadajú ľahšie než obyčajné." },
    { q: "Na trase máš desať položiek. Ako si ich najlepšie udržíš?", a: ["Vybaviť si trasu z pamäti a neskôr to zopakovať", "Prečítať si celý zoznam ešte desaťkrát v ten istý večer", "Hneď pridať ďalších dvadsať položiek", "Nemyslieť na to, kým ich nebude treba"], why: "Vybavovanie posilňuje pamäť viac než opakované čítanie, najmä ak ťa niekto skúša až o niekoľko dní." }
  ]
},
"sky-compass": {
  title: "Smer a čas z oblohy",
  summary: "Nájdi sever a približnú hodinu aj bez telefónu.",
  lead: "Základné vedomosti sú tichou výhodou detektíva. Na tieň sa môže pozrieť každý. Málokto ho číta.",
  body: [
    ["Hlavná myšlienka", "Zem sa otočí raz za deň, takže Slnko sa po oblohe zdanlivo posunie každú hodinu o 15 stupňov. Severne od trópov vychádza približne na východe, najvyššie stojí presne na juhu a zapadá približne na západe. Tiene ukazujú opačne: ráno na západ, okolo poludnia na sever, večer na východ."],
    ["V noci", "Severka (Polárka) stojí takmer presne nad severným pólom, takže celú noc ukazuje sever. Nájdeš ju tak, že vezmeš dve hviezdy na konci „voza“ Veľkého voza, Merak a Dubhe, a predĺžiš čiaru, ktorá nimi prechádza. Jej výška nad obzorom v stupňoch je približne tvoja zemepisná šírka.\n\nMesiac v splne stojí oproti Slnku. Vychádza okolo západu Slnka a okolo polnoci je na juhu."],
    ["V meste", "Televízne satelity sú nad rovníkom a otáčajú sa spolu so Zemou, takže zo zeme sa zdá, že stoja na mieste. Paraboly v Európe preto mieria približne na juh. Ulica plná parabol je ulica plná kompasov.\n\nMach je slabý kompas. Na severnej pologuli síce uprednostňuje tienistú severnú stranu stromov, ale rastie všade, kde je dosť vlhko."]
  ],
  example: "Niekto ti ukáže fotku z Prahy: „Východ slnka pri našom hoteli.“ Tiene na nej smerujú na východ. Slnko teda musí byť na západe, takže fotka vznikla popoludní alebo večer.",
  apply: ["Raz denne odhadni sever podľa Slnka a over si to v telefóne.", "Zapichni do zeme palicu a označ koniec jej tieňa. Počkaj 20 minút a označ ho znova. Čiara od prvej značky k druhej vedie približne zo západu na východ.", "Spoj aspoň dve znamenia: Slnko, paraboly, mapu v hlave."],
  terms: [["Pravé poludnie", "Okamih, keď je Slnko najvyššie. Často sa líši od 12:00 na hodinách, najmä počas letného času."], ["Severka (Polárka)", "Hviezda, ktorá stojí takmer presne nad severným pólom, a preto označuje sever."], ["Geostacionárna dráha", "Dráha nad rovníkom, na ktorej sa satelit otáča spolu so Zemou, takže na oblohe zdanlivo stojí."]],
  limits: "Sú to hrubé nástroje. Presne na východe vychádza Slnko len okolo rovnodennosti; v lete vychádza a zapadá severnejšie, v zime južnejšie. Na južnej pologuli stojí poludňajšie Slnko na severe. Na skutočnú výpravu si vezmi mapu a kompas.",
  quiz: [
    { q: "Vo Viedni je skoré ráno. Kam smeruje tvoj tieň?", a: ["Približne na západ", "Približne na východ", "Presne na juh", "Priamo pod teba"], why: "Slnko je na východe a tieň padá vždy na opačnú stranu." },
    { q: "V Európe sú všetky paraboly na paneláku otočené k tebe. Ktorým smerom sa pozeráš?", a: ["Približne na sever", "Približne na juh", "Približne na západ", "To sa vôbec nedá povedať"], why: "Paraboly mieria približne na juh, teda k tebe. Stojíš na juh od nich a pozeráš sa na sever." },
    { q: "Prečo je samotný mach slabý kompas?", a: ["Riadi sa vlhkosťou a tá má veľa príčin", "Rastie len v mestách a na starých múroch", "Vždy rastie na slnečnej južnej strane", "Cez deň sa pomaly posúva okolo kmeňa"], why: "Tieň zo severu je len jeden z dôvodov, prečo povrch zostáva vlhký." }
  ]
},
"confirmation-bias": {
  title: "Konfirmačné skreslenie",
  summary: "Prečo dôkazy akoby vždy súhlasili s tým, čomu už veríš.",
  lead: "Len čo máš teóriu, svet začne vyzerať ako jej dôkaz. Toto skreslenie urobí z dobrého pozorovateľa sebavedomého hlupáka.",
  body: [
    ["Hlavná myšlienka", "Konfirmačné skreslenie je sklon vyhľadávať, vykladať a pamätať si informácie tak, aby podporovali to, čomu už veríme alebo čo čakáme. Nie je to nečestnosť. Zvyčajne sa deje bez akéhokoľvek zlého úmyslu."],
    ["Ako to funguje", "V roku 1960 povedal Peter Wason ľuďom, že čísla 2, 4, 6 sa riadia pravidlom, a požiadal ich, aby ho odhalili navrhovaním ďalších trojíc. Prvou odpoveďou ho trafilo len 6 z 29. Mnohí hádali niečo ako „párne čísla, ktoré rastú o dva“ a skúšali iba trojice, ktoré tomu vyhovovali: 8, 10, 12. Každá bola správna a ich istota rástla. Skutočné pravidlo znelo jednoducho *akékoľvek tri rastúce čísla*. Pokus ako 1, 2, 3 by omyl odhalil okamžite.\n\nPonaučenie je presné: skúšky, pri ktorých tvoja teória čaká úspech, ťa naučia málo. Skús takú, ktorá by ju zlomila."],
    ["Čo pomáha", "Dať si predsavzatie, že budeš posudzovať spravodlivo, je slabý liek. V pokusoch Charlesa Lorda, Marka Leppera a Elizabeth Prestonovej znížila skreslenie výzva *zvážiť opak* viac než výzva posudzovať čo najspravodlivejšie a nezaujato."]
  ],
  example: "Myslíš si, že nový sused je nepriateľský. Prejde bez pozdravu: dôkaz. Pomôže ti s nákupom: určite niečo chce. Jedno presvedčenie teraz vysvetlilo dve opačné udalosti, a to znamená, že nevysvetľuje nič.",
  apply: ["Povedz si, čo by bolo vidno, keby tvoja teória *neplatila*. Potom hľadaj práve to.", "Opýtaj sa: „Keby tento dôkaz ukazoval opačným smerom, uznám ho rovnako ľahko?“", "Nájdi najsilnejší argument proti sebe, nie ten najhlúpejší."],
  terms: [["Konfirmačné skreslenie", "Vyhľadávanie, výklad alebo zapamätanie informácií tak, aby podporovali doterajšie presvedčenie."], ["Zvážiť opak", "Nápravná technika: zámerne sa opýtať, ako by mohla platiť opačná možnosť."], ["Vyvracajúca skúška", "Skúška, ktorej výsledok by mohol ukázať, že tvoja myšlienka neplatí."]],
  limits: "Vedomosť o tomto skreslení ťa pred ním neochráni. A obviňovať z neho ostatných je obľúbený spôsob, ako ho prehliadnuť u seba.",
  quiz: [
    { q: "Štúdiu, ktorá podporuje tvoj názor, hneď zdieľaš, ale štúdie, ktoré mu odporujú, odmietaš. Ktorý pojem sa hodí najlepšie?", a: ["Konfirmačné skreslenie", "Heuristika dostupnosti", "Skreslenie spätným pohľadom", "Kognitívna disonancia"], why: "Konfirmačné skreslenie znamená uprednostňovať informácie, ktoré podporujú doterajšie presvedčenie, a protichodným dôkazom dávať menšiu váhu." },
    { q: "Tvoja teória: pravidlo znie „párne čísla, ktoré rastú o dva“. Ktorá skúška ťa naučí najviac?", a: ["1, 2, 3", "10, 12, 14", "20, 22, 24", "100, 102, 104"], why: "Podľa tvojej teórie trojica 1, 2, 3 neprejde. Ak prejde, teória padá. Ostatné ti môžu len prikývnuť." },
    { q: "Ktorá inštrukcia znížila v pokusoch Lorda, Leppera a Prestonovej skreslenie najviac?", a: ["Zváž opak", "Posudzuj čo najspravodlivejšie", "Dopraj si viac času", "Ver prvému dojmu"], why: "Konkrétny postup pomohol viac než všeobecná výzva posudzovať spravodlivo a nezaujato." }
  ]
},
"availability-heuristic": {
  title: "Heuristika dostupnosti",
  summary: "Ľahko si spomenúť neznamená, že je to časté.",
  lead: "Opýtaj sa svojej mysle, ako často sa niečo deje, a odpovie na inú otázku: ako ľahko mi napadne príklad?",
  body: [
    ["Hlavná myšlienka", "Heuristika dostupnosti je myšlienková skratka. O tom, aké časté alebo pravdepodobné niečo je, usudzujeme podľa toho, ako ľahko nám napadnú príklady. Často to funguje, lebo na bežné veci si spomenieme ľahko. Zlyhá to, keď sa niečo vybavuje ľahko z iného dôvodu: bolo to nedávno, bolo to šokujúce alebo to bolo v správach."],
    ["Ako to funguje", "Amos Tversky a Daniel Kahneman sa pýtali, či je v anglických slovách písmeno K častejšie na prvom, alebo na treťom mieste. Väčšina ľudí povedala na prvom. V bežnom texte však bolo K na treťom mieste asi dvakrát častejšie. Slová sa jednoducho ľahšie hľadajú podľa prvého písmena.\n\nTen istý mechanizmus ohýba náš odhad nebezpečenstva. Dramatická nehoda plní správy celý týždeň. Tiché, bežné príčiny škôd nie."]
  ],
  example: "Po správe o vlámaní v okolí kontroluješ zámok trikrát za noc. Skutočné riziko na tvojej ulici sa takmer nepohlo. Pohlo sa to, ako rýchlo ti vlámanie príde na um.",
  apply: ["Keď sa ti niečo zdá časté, opýtaj sa, *prečo* ti to napadá tak ľahko.", "Vymeň spomienky za počítanie: koľko prípadov, z koľkých možností, za aký čas?", "Zvlášť si dávaj pozor v dňoch po výrazných správach."],
  terms: [["Heuristika", "Myšlienková skratka, ktorá dá rýchlu odpoveď. Zvyčajne stačí, niekedy sa však systematicky mýli."], ["Heuristika dostupnosti", "Odhad častosti alebo pravdepodobnosti podľa toho, ako ľahko nám napadnú príklady."]],
  limits: "Dostupnosť nie je vždy chyba. Ak máš za sebou veľa typických prípadov, ľahké vybavenie je skutočná informácia. Najviac ju preveruj vtedy, keď tvoje príklady pochádzajú z médií, a nie zo skúsenosti.",
  quiz: [
    { q: "Po dokumente o žralokoch máš pocit, že ich útoky sú časté. Čo sa stalo?", a: ["Živé príklady sa ti teraz ľahko vybavia", "Z filmu ti vyšla základná častosť útokov", "Teraz si myslíš, že to bolo jasné odjakživa", "Dokumenty zvyšujú počet útokov"], why: "Vzrástlo to, ako ľahko ti to napadne. Skutočná častosť nie." },
    { q: "Prečo ľudia zle odhadli písmeno K?", a: ["Slová sa ľahšie hľadajú podľa prvého písmena", "Nevedeli slová správne napísať", "K je jedno z najvzácnejších písmen v angličtine", "Dostali príliš málo času na odpoveď"], why: "Ľahké vybavenie si zamenili s vysokou častosťou." },
    { q: "Čo je najlepšia náprava, keď sa ti riziko zdá vysoké?", a: ["Zistiť, ako často sa to stáva a z koľkých možností", "Opýtať sa priateľa, či sa mu zdá rovnako vysoké", "Spomenúť si na niekoľko ďalších podobných príkladov", "Nevšímať si riziko"], why: "Podiel má čitateľa aj menovateľa. Pamäť zvyčajne dodá iba čitateľa." }
  ]
},
"anchoring": {
  title: "Ukotvenie",
  summary: "Prvé číslo, ktoré počuješ, potichu nastaví mierku.",
  lead: "Kto prvý vysloví číslo, už pohol tvojím odhadom, aj keď je to číslo nezmysel.",
  body: [
    ["Hlavná myšlienka", "Ukotvenie je sila, ktorou východisková hodnota priťahuje tvoj neskorší úsudok. Od kotvy sa síce vzdiališ, ale zvyčajne nie dosť."],
    ["Ako to funguje", "V klasickej ukážke roztočili Amos Tversky a Daniel Kahneman koleso šťastia a potom sa pýtali, koľko percent afrických krajín je v Organizácii Spojených národov. Keď koleso zastalo na 10, stredná odpoveď (medián) bola 25. Keď zastalo na 65, bola 45.\n\nOdborníci nie sú výnimkou. V roku 2006 nechala Birte Englichová s kolegami právnikov hodiť kockami, ktoré určili návrh prokurátora vo vymyslenom trestnom prípade. Kocky boli tajne upravené tak, aby padlo nízke alebo vysoké číslo. Číslo z kociek nehovorí o vine nič, a predsa boli navrhnuté tresty dlhšie, keď padlo to vyššie. Skúsenosť právnikov neochránila.\n\nMnohé slávne zistenia psychológie pri opakovaní neobstáli. Ukotvenie áno. V roku 2014 zopakoval projekt s 36 samostatnými vzorkami štyri otázky na ukotvenie a účinok patril k najsilnejším zo všetkých skúmaných."]
  ],
  example: "Na bunde je napísané „predtým 240 €, teraz 120 €“. Porovnáš 120 s 240 a máš zo seba dobrý pocit. Zakry prvé číslo a opýtaj sa, koľko by ti za túto bundu nebolo ľúto zaplatiť.",
  apply: ["Vlastný odhad si zapíš *skôr*, než počuješ odhad niekoho iného.", "Keď narazíš na kotvu, hľadaj dôvody, prečo by skutočné číslo mohlo byť úplne iné.", "Pri vyjednávaní si všimni, kto povedal prvé číslo, a začni znova od faktov."],
  terms: [["Ukotvenie", "Vplyv východiskovej hodnoty na neskoršie odhady, aj keď s vecou nesúvisí."], ["Kotva", "Číslo alebo myšlienka, od ktorej sa úsudok odvíja."]],
  limits: "Nie každé prvé číslo je pasca. Dobre podložené číslo je informácia. A tam, kde sa v téme dobre vyznáš, má kotva menej priestoru, aby ťa potiahla.",
  quiz: [
    { q: "Čo bolo na pokuse s právnikmi také pozoruhodné?", a: ["Číslo z kociek zmenilo ich tresty", "Kvôli kockám odmietli prípad posúdiť", "Ovplyvnilo to len študentov, odborníkov nie", "Pre kocky boli vždy zhovievavejší"], why: "Vedieť, že kotva je náhodná, ju nevypne." },
    { q: "Tvoj tím má odhadnúť náklady. Čo odhad ochráni najlepšie?", a: ["Každý si zapíše číslo skôr, než niekto prehovorí", "Číslo povie ako prvý najskúsenejší člen", "Vychádzate z minuloročného čísla a zaokrúhlite ho", "Diskutujete, kým všetci nesúhlasia"], why: "Nezávislé odhady nemôže potiahnuť prvý hlas." },
    { q: "Predajca začne absurdne vysokou cenou. Čo je najlepší myšlienkový krok?", a: ["Opýtať sa, akú má vec hodnotu podľa iných hľadísk", "Stretnúť sa presne v strede medzi oboma cenami", "Tešiť sa z každej zľavy z tejto ceny", "Odpovedať rýchlo, kým cena nestúpne"], why: "Kto sa chce stretnúť v strede, stále prijíma kotvu ako jeden koniec mierky." }
  ]
},
"hindsight-bias": {
  title: "Skreslenie spätným pohľadom",
  summary: "„Veď to bolo jasné!“ Pravdepodobne nebolo.",
  lead: "Keď poznáš koniec príbehu, zdá sa ti samozrejmý. Minulosť preto pôsobí jednoduchšie, ostatní hlúpejšie a tvoj vlastný úsudok lepšie, než v skutočnosti bol.",
  body: [
    ["Hlavná myšlienka", "Skreslenie spätným pohľadom je sklon vnímať výsledok, ktorý už poznáme, ako predvídateľnejší, než v skutočnosti bol."],
    ["Ako to funguje", "V roku 1975 dal Baruch Fischhoff ľuďom opisy udalostí s niekoľkými možnými koncami. Tí, ktorým prezradili, ako sa to skončilo, považovali tento koniec za pravdepodobnejší už od začiatku. A väčšinou si neuvedomovali, že ich znalosť výsledku ovplyvnila.\n\nNeal Roese a Kathleen Vohsová opisujú tri vrstvy. Prvou je *skreslenie pamäti*: „Hovoril som, že sa to stane.“ Druhou je *nevyhnutnosť*: „Muselo sa to stať.“ Treťou je *predvídateľnosť*: „Vedel som, že sa to stane.“"],
    ["Prečo na tom pri úsudku záleží", "Dobré rozhodnutie môže dopadnúť zle a ľahkomyseľné dobre. Ak súdiš len podľa výsledku, z oboch si odnesieš nesprávne ponaučenie."]
  ],
  example: "Detektívny seriál je dokonalý stroj na spätný pohľad. V poslednej scéne ukazuje na páchateľa každá stopa. Zastav to desať minút pred koncom a zapíš si podozrivého aj to, nakoľko si veríš. To číslo je tvoja skutočná schopnosť.",
  apply: ["Predpovede si zapisuj aj s pravdepodobnosťou skôr, než zistíš výsledok.", "Keď hodnotíš rozhodnutie, vypíš, čo sa vedelo *vtedy*, a nič navyše.", "Postup a výsledok posudzuj zvlášť."],
  terms: [["Skreslenie spätným pohľadom", "Výsledok sa po jeho zistení zdá predvídateľnejší, než bol predtým."], ["Skreslenie výsledkom", "Kvalitu rozhodnutia posudzujeme podľa toho, ako dopadlo, a nie podľa úvahy, ktorá za ním stála."]],
  limits: "Niektoré výsledky sa naozaj dali predvídať. Zistiť to možno jedine zo záznamu, ktorý vznikol vopred.",
  quiz: [
    { q: "Po výhre tímu povieš, že to bolo celý čas jasné, hoci predtým ti to jasné nebolo. Je to:", a: ["Skreslenie spätným pohľadom", "Kognitívna disonancia", "Dedukcia", "Konfirmačné skreslenie"], why: "Skreslenie spätným pohľadom spôsobí, že sa výsledok zdá predvídateľnejší, keď ho už poznáme." },
    { q: "Čo pred ním chráni najspoľahlivejšie?", a: ["Zapísať si predpoveď vopred", "Snažiť sa spomenúť si, aký bol tvoj pôvodný názor", "Mať nadpriemernú inteligenciu", "Opýtať sa ľudí, ktorí výsledok tiež poznajú"], why: "Skresľuje sa práve spomienka na tvoj skorší názor. Poznámka s dátumom sa nezmení." },
    { q: "Lekárka sa na základe dostupných informácií rozhodla rozumne a pacientovi sa aj tak priťažilo. Spravodlivý záver znie:", a: ["Rozhodnutie môže byť dobré, aj keď výsledok bol zlý", "Rozhodnutie bolo zlé, lebo dobré by dopadlo dobre", "Výsledok bol od začiatku nevyhnutný", "Z jediného prípadu sa nedá naučiť nič"], why: "Úvahu posudzuj podľa toho, čo sa vtedy dalo vedieť. Do výsledkov hovorí aj náhoda." }
  ]
},
"fundamental-attribution": {
  title: "Základná atribučná chyba",
  summary: "Vinu dávame povahe a prehliadame situáciu.",
  lead: "Niekto ti skríži cestu autom: to je ale idiot. Ty skrížiš cestu niekomu: ponáhľaš sa a nebolo ho vidno. Rovnaký čin, dve úplne odlišné vysvetlenia.",
  body: [
    ["Hlavná myšlienka", "Základná atribučná chyba, nazývaná aj korešpondenčné skreslenie, je sklon vysvetľovať správanie druhých ich osobnosťou a podceňovať situáciu, v ktorej sú."],
    ["Ako to funguje", "V roku 1967 dali Edward Jones a Victor Harris ľuďom čítať eseje za Fidela Castra alebo proti nemu. Niektorým čitateľom povedali, že autor mal postoj *pridelený*. Aj tak usúdili, že autori esejí za Castra sú mu naklonení viac. Situácia esej úplne vysvetľovala, a predsa to nestačilo.\n\nČiastočne je to viditeľnosťou. Vidíš človeka a jeho čin. Uzávierku, zlú správu ani príkaz zhora väčšinou nevidíš."],
    ["Poctivá komplikácia", "Učebnice často dodávajú, že *vlastné* činy vysvetľujeme situáciou a cudzie povahou. Keď Bertram Malle v roku 2006 spojil 173 publikovaných štúdií, bol tento úhľadný rozdiel v priemere takmer nulový a objavoval sa len za určitých podmienok. Podceňovanie situácie je dobre doložené. Pekne učesaná verzia „ja verzus oni“ nie."]
  ],
  example: "Čašník je na teba strohý. Príbeh o povahe: je nezdvorilý. Príbeh o situácii: obsluhuje dva úseky a v kuchyni naňho práve nakričali. Poobzeraj sa. Koľko je tu personálu a koľko stolov?",
  apply: ["Skôr než pomenuješ vlastnosť, pomenuj dve situácie, ktoré by viedli k rovnakému správaniu.", "Hľadaj tlak: čas, peniaze, príkazy, publikum, únavu.", "Ak chceš posúdiť povahu, zbieraj rovnaké správanie v *rôznych* situáciách."],
  terms: [["Korešpondenčné skreslenie", "V správaní, ktoré by vysvetlila situácia, vidíme trvalú vlastnosť."], ["Dispozičná atribúcia", "Vysvetlenie správania povahou človeka."], ["Situačná atribúcia", "Vysvetlenie správania okolnosťami."]],
  limits: "Pochopenie situácie správanie vysvetľuje. Neospravedlňuje ho automaticky. A trvalé vlastnosti naozaj existujú.",
  quiz: [
    { q: "Čitatelia vedeli, že postoj v eseji bol pridelený. Čo aj tak urobili?", a: ["Usúdili, že autor tomu aspoň sčasti verí", "Odmietli autora hodnotiť", "Predpokladali, že autor verí opaku", "Esej si nevšímali"], why: "Pridelenie esej úplne vysvetľovalo, čitatelia v nej však aj tak videli autorov postoj." },
    { q: "Čo je najlepší dôkaz, že je niekto celkovo netrpezlivý?", a: ["Netrpezlivosť v mnohých rôznych situáciách", "Jeden veľmi dramatický výbuch pred svedkami", "Netrpezlivosť v jednom dlhom rade", "Názor kamaráta, ktorý ho pozná"], why: "Ak sa situácie menia a správanie ostáva, lepším vysvetlením je človek." },
    { q: "Čo spochybnila Malleho metaanalýza z roku 2006?", a: ["Že seba vysvetľujeme situáciou a druhých povahou", "Že situácie majú na správanie vôbec nejaký vplyv", "Že osobnosť existuje a rokmi ostáva dosť stála", "Že sa ľudia pri vysvetľovaní správania niekedy mýlia"], why: "Priemerný rozdiel medzi vysvetľovaním seba a druhých bol v 173 štúdiách takmer nulový." }
  ]
},
"cognitive-dissonance": {
  title: "Kognitívna disonancia",
  summary: "Nepohodlie z rozporu a šikovné spôsoby, ako mu uniknúť.",
  lead: "Keď sa to, čo robíme, nezhoduje s tým, čomu veríme, niečo musí ustúpiť. Prekvapivo často je to presvedčenie.",
  body: [
    ["Hlavná myšlienka", "Kognitívna disonancia je nepríjemné napätie, ktoré môže vzniknúť, keď máme protichodné presvedčenia alebo konáme proti vlastnému presvedčeniu. Leon Festinger navrhol, že nás to ženie napätie znížiť: zmenou správania, zmenou presvedčenia alebo pridaním ospravedlnenia."],
    ["Ako to funguje", "V klasickom pokuse Festingera a Jamesa Carlsmitha z roku 1959 robili študenti nudnú úlohu a potom dostali 1 alebo 20 dolárov za to, že ďalšiemu človeku povedia, aká bola zaujímavá. Tí, ktorí dostali len 1 dolár, ju potom hodnotili ako príjemnejšiu. Navrhnuté vysvetlenie: 20 dolárov je dobrá výhovorka na malú lož, 1 dolár nie, a tak sa namiesto toho posunie postoj."],
    ["Aké je to pevné?", "Na tom záleží, ak chceš túto myšlienku používať. V roku 2024 zopakovalo 39 laboratórií s takmer 4 900 účastníkmi príbuzný pokus: písanie eseje proti vlastnému názoru. Postoje ľudí sa naozaj posunuli k tomu, čo napísali. Lenže *slobodná voľba* esej napísať, na ktorej má podľa teórie záležať, neurobila významný rozdiel. Autori uzavreli, že tento postup možno neposkytuje pevný dôkaz pre teóriu. Disonancia ostáva vplyvná, ver jej však s menšou istotou než učebnice."]
  ],
  example: "Niekto si kúpi drahý telefón a potom číta už len dobré recenzie naň. Nákup je hotový, takže je ľahšie vylepšiť si názor než vrátiť rozhodnutie späť.",
  apply: ["Všímaj si ospravedlnenia, ktoré prídu až *po* rozhodnutí.", "U seba si všimni nutkanie brániť sa. Opýtaj sa: „Platila by táto voľba aj dnes?“", "Daj ľuďom možnosť zmeniť názor bez toho, aby stratili tvár."],
  terms: [["Kognitívna disonancia", "Nepohodlie spojené s rozporom medzi presvedčeniami alebo medzi presvedčením a konaním."], ["Racionalizácia", "Dôvod vymyslený dodatočne, aby voľba vyzerala rozumne."], ["Replikácia", "Zopakovanie štúdie, ktoré ukáže, či jej výsledok platí."]],
  limits: "Disonanciu zvonku nevidno. „Len si to racionalizuje“ je úsudok o cudzej mysli. Ber ho ako hypotézu.",
  quiz: [
    { q: "Čo z toho je spôsob, ako znížiť disonanciu?", a: ["Usúdiť, že to, čo človek spravil, nebolo až také zlé", "Merať, ako rýchlo zareaguješ na zvuk", "Všimnúť si dva fakty, ktoré spolu nesúvisia", "Zabudnúť, kde sú kľúče"], why: "Prispôsobiť presvedčenie činu je jedna cesta. Ďalšími sú zmena správania alebo pridanie ospravedlnenia." },
    { q: "Kto v štúdii z roku 1959 hodnotil nudnú úlohu neskôr ako príjemnejšiu?", a: ["Tí, čo dostali 1 dolár", "Tí, čo dostali 20 dolárov", "Obe skupiny rovnako", "Tí, čo odmietli klamať"], why: "Malá odmena bola slabou výhovorkou na lož, takže sa podľa autorov namiesto toho zmenil postoj." },
    { q: "Čo zistila replikácia viacerých laboratórií z roku 2024?", a: ["Slobodná voľba neurobila významný rozdiel", "Klasický účinok bol dvakrát silnejší než predtým", "Postoje sa neposunuli v žiadnej podmienke", "Účastníkov bolo primálo na akýkoľvek záver"], why: "Postoje sa po napísaní eseje posunuli, predpovedaný účinok voľby sa však neobjavil, a to tento druh dôkazu oslabuje." }
  ]
},
"overconfidence": {
  title: "Prílišná istota a kalibrácia",
  summary: "Ako veľmi si veríš a ako často máš pravdu, to sú dve rôzne veci.",
  lead: "Istota je pocit. Dá sa porovnať so skutočnosťou ako čokoľvek iné a zvyčajne z toho vyjde horšie.",
  body: [
    ["Hlavná myšlienka", "Dobre kalibrovaný odhad vyzerá takto: z vecí, pri ktorých si veríš na 80 %, sa asi 80 % naozaj potvrdí. Prílišná istota je medzera medzi tým, ako si veríme, a tým, ako často máme pravdu."],
    ["Ako to funguje", "V roku 1977 kládli Baruch Fischhoff, Paul Slovic a Sarah Lichtensteinová ľuďom otázky zo všeobecných vedomostí a pýtali sa aj na to, ako veľmi sú si istí. Odpovede, ktoré ľudia označili za isté, boli priveľmi často nesprávne. A ľudia svojej istote verili natoľko, že na ňu boli ochotní staviť peniaze.\n\nV roku 2008 oddelili Don Moore a Paul Healy tri veci, ktoré sa často miešajú: preceňovanie vlastného výkonu, presvedčenie, že sme lepší než ostatní, a *prílišnú presnosť*, teda to, že uvedieme priveľmi úzke rozpätie. Najvytrvalejšia bola tá tretia.\n\nExistuje jednoduchý liek, za ktorým stoja dôkazy. V štúdii z roku 1980 mali ľudia zapísať dôvod, prečo by ich odpoveď mohla byť *nesprávna*. Ich istota sa priblížila skutočnosti. Zapísať dôvod, ktorý odpoveď podporuje, nepomohlo."]
  ],
  example: "„Balík tu bude v utorok, určite.“ Skús radšej: „Osem šancí z desiatich, že príde do utorka.“ Teraz sa to dá overiť a ty sa z toho môžeš niečo naučiť.",
  apply: ["Týždeň pridávaj k svojim predpovediam percentá a počítaj zásahy.", "Skôr než sa rozhodneš, zapíš si jeden poctivý dôvod, prečo sa možno mýliš.", "Uvádzaj rozpätia a potom ich rozšír. Prvé je pravdepodobne príliš úzke."],
  terms: [["Kalibrácia", "Zhoda medzi tým, ako veľmi si veríš, a tým, ako často máš pravdu."], ["Prílišná presnosť", "Priveľká istota presnou hodnotou, napríklad keď uvedieš príliš úzke rozpätie."], ["Nadhodnotenie voči ostatným", "Presvedčenie, že si vedieš lepšie než ostatní, hoci to tak nie je."]],
  limits: "Ľudia sa nepreceňujú vo všetkom. Pri ľahkých úlohách svoj výsledok často podcenia. Cieľom nie je neustále o sebe pochybovať, ale zosúladiť istotu so svojimi skutočnými výsledkami.",
  quiz: [
    { q: "Máš za sebou desať predpovedí a každá znela „na 90 % isté“. Vyšlo ich šesť. Čo to naznačuje?", a: ["Tvoja istota bola priveľká", "Tvoja kalibrácia bola dobrá", "Tvoja istota bola primalá", "Percentá nefungujú"], why: "Tvojim slovám by zodpovedalo deväť z desiatich. Desať predpovedí je však malá vzorka, tak počítaj ďalej." },
    { q: "Čo v štúdii z roku 1980 zlepšilo odhad vlastnej istoty?", a: ["Zapísať dôvod proti vlastnej odpovedi", "Zapísať dôvod v prospech vlastnej odpovede", "Odpovedať na otázky rýchlejšie", "Výzva, aby sa ľudia viac sústredili"], why: "Dôvody „za“ si nájdeme sami. Chýba druhá polovica: dôvody proti." },
    { q: "Ktoré tvrdenie sa bude dať neskôr overiť najlepšie?", a: ["„Na 70 % verím, že do piatka zavolá“", "„Niekedy asi zavolá“", "„Mám z toho dobrý pocit“", "„Možno zavolá, možno nie“"], why: "Má číslo a termín. Bez nich sa vždy dá povedať, že to vyšlo." }
  ]
},
"reading-faces": {
  title: "Čo ti povie tvár",
  summary: "Tváre nesú informácie, ale slovník výrazov neexistuje.",
  lead: "Televízny expert pozrie na tvár a oznámi emóciu. Veda je oveľa opatrnejšia a keď spoznáš jej hranice, budeš na tom lepšie než experti v televízii.",
  body: [
    ["Hlavná myšlienka", "Pohyb tváre je pozorovanie. Emócia je úsudok. Súvisia spolu, ale voľne, a závisí to od človeka, kultúry a okolností."],
    ["Ako to funguje", "V roku 2019 uverejnilo päť vedcov pod vedením Lisy Feldman Barrettovej rozsiahly prehľad dôkazov. Dospeli k záveru, že ľudia sa niekedy naozaj usmievajú, keď sú šťastní, alebo mračia, keď sa hnevajú, a to častejšie, než by zodpovedalo náhode. Tá istá emócia sa však prejavuje mnohými spôsobmi a ten istý výraz môže sprevádzať rôzne emócie. Ľudia sa usmievajú aj v hneve a mračia sa aj od zmätku či obyčajného sústredenia.\n\nZamračenie teda zvyšuje možnosť, že ide o hnev. Nepotvrdzuje ju."]
  ],
  example: "Niekto sa mračí, kým rozprávaš. Hnev? Možno sa sústredí, svieti mu do očí slnko alebo si chce spomenúť na meno. Zastav sa a opýtaj sa: „Čo si o tom myslíš?“ Je to lepšie než akokoľvek dlhé pozorovanie.",
  apply: ["Najprv opíš pohyb: „obočie pri sebe, pery stisnuté“.", "Čítaj ho spolu s okolnosťami: čo sa stalo sekundu predtým?", "Hľadaj *zmenu* u tohto človeka, neporovnávaj ho s vymysleným priemerom.", "Potom si to over neutrálnou otázkou."],
  terms: [["Výraz tváre", "Viditeľný pohyb alebo postavenie tváre. Čo znamená, závisí od okolností."], ["Špecifickosť", "Nakoľko znak ukazuje na jedinú príčinu. Zamračenie má pre hnev nízku špecifickosť."], ["Spoľahlivosť", "Ako pravidelne sa znak objaví, keď je prítomná jeho údajná príčina."]],
  limits: "Osobitne opatrne postupuj pri iných kultúrach, pri ľuďoch, ktorých poznáš len chvíľu, a pri každom, koho výrazy fungujú inak, napríklad pri niektorých autistických ľuďoch alebo pri ľuďoch s ochrnutím tváre.",
  quiz: [
    { q: "Človek sa zamračí. Aký záver je najopatrnejší?", a: ["Hnev je možný, a rovnako aj iné príčiny", "Hnevá sa, nech hovorí čokoľvek", "Niečo pred tebou skrýva", "Zamračenie nenesie vôbec žiadnu informáciu"], why: "Mračenie sprevádza hnev častejšie, než by zodpovedalo náhode, ale objavuje sa aj v iných stavoch." },
    { q: "K čomu dospel prehľad z roku 2019?", a: ["Výrazy sa líšia podľa človeka, kultúry a situácie", "Každá emócia má jednu tvár, spoločnú všetkým", "Tváre o pocitoch nehovoria nič", "Tváre vedia spoľahlivo čítať len vyškolení agenti"], why: "Nepovedal, že tváre nič neznamenajú. Zistil, že súvislosti sú príliš premenlivé na jednoduchý slovník výrazov a emócií." },
    { q: "Čo z toho je pozorovanie, a nie úsudok?", a: ["Jej obočie sa stiahlo k sebe", "Otázka ju podráždila", "Nesúhlasí s tebou", "Je to napätý človek"], why: "Len prvé by sa dalo potvrdiť na videu bez akéhokoľvek výkladu." }
  ]
},
"strangers-faces": {
  title: "Tváre cudzích ľudí",
  summary: "Na známe tváre sme experti, na ostatné sme prekvapivo slabí.",
  lead: "„Jeho by som spoznal kdekoľvek.“ Pri priateľovi je to pravda. Pri mužovi, ktorého svedok raz videl desať sekúnd, je to jedna z najnebezpečnejších viet v súdnej sieni.",
  body: [
    ["Hlavná myšlienka", "Spoznať známeho človeka je ľahké aj na zlej fotke. Porovnať tvár *cudzieho* človeka je ťažké, aj keď máš obe fotky pred sebou."],
    ["Ako to funguje", "V štúdii z roku 2011 rozdal Rob Jenkins s kolegami 40 fotiek a pýtal sa, koľko ľudí na nich je. Typická odpoveď bola sedem až osem a správne neodpovedal nikto. Boli tam len dvaja: dve holandské celebrity, ktoré britskí účastníci nepoznali. Holanďania, ktorí ich poznali, kôpku roztriedili takmer bezchybne.\n\nPrax to nevyrieši. V roku 2014 porovnávali pasoví úradníci ľudí, ktorí pred nimi stáli, s fotkami. Prijali 14 % fotiek, na ktorých bol niekto iný. Neboli lepší než študenti a roky praxe na tom nič nemenili. Niektorí jednotlivci však boli veľmi dobrí."],
    ["Svedkovia", "Zbraň v scéne pritiahne pozornosť a zvyšok si človek pamätá horšie. Istota svedka je lepším vodidlom, než si mnohí myslia, ale len za prísnych podmienok: spravodlivá rekognícia, prvý pokus, žiadne náznaky a istota zaznamenaná okamžite. Istota vyslovená o niekoľko mesiacov na súde je niečo iné, lebo mohla cestou narásť."]
  ],
  example: "Dve kamery ukazujú muža v sivej bunde. Kolega vedľa teba tvrdí, že je to jednoznačne ten istý človek. Opýtaj sa, na čom zhoda stojí: na uchu, jazve, chôdzi? Alebo len na podobnom účese a rovnakej bunde?",
  apply: ["Cudzieho človeka opisuj podľa toho, čo sa nemení so svetlom a účesom: uši, jazvy, znamienka, proporcie.", "Pri porovnávaní dvoch fotiek hľadaj rozdiely rovnako ako podobnosti.", "Ak si niečoho svedkom, hneď si to zapíš aj s tým, nakoľko je to pre teba isté. Až potom sa s niekým rozprávaj."],
  terms: [["Porovnávanie neznámych tvárí", "Rozhodovanie, či dve snímky ukazujú toho istého cudzieho človeka. Ľudia sú v tom oveľa horší, než čakajú."], ["Zameranie na zbraň", "Horšia pamäť na zvyšok scény, ak v nej bola zbraň."], ["Rekognícia", "Postup, pri ktorom svedkovi ukážu podozrivého medzi ľuďmi, o ktorých sa vie, že sú nevinní."]],
  limits: "Miera chýb závisí od fotiek, úlohy aj človeka. Tieto čísla pochádzajú z konkrétnych štúdií a nie sú všeobecným „percentom svedkov, ktorí sa mýlia“.",
  quiz: [
    { q: "Ľudia roztriedili 40 fotiek na sedem až osem osôb. Koľko ľudí na nich v skutočnosti bolo?", a: ["Dvaja", "Ôsmi", "Dvadsiati", "Štyridsiati"], why: "Rôzne fotky jedného cudzieho človeka vyzerajú ako rôzni ľudia. Kto obe celebrity poznal, nemal s tým problém." },
    { q: "Čo ukázala štúdia s pasovými úradníkmi?", a: ["Prax ich nespravila presnejšími", "Úradníci sa takmer nikdy nepomýlili", "Študenti boli oveľa horší než úradníci", "Všetci úradníci boli rovnako dobrí"], why: "V priemere neboli lepší než študenti. Medzi jednotlivcami boli veľké rozdiely, ktoré nesúviseli s rokmi služby." },
    { q: "Kedy istota svedka vypovedá najviac?", a: ["Hneď po prvej, spravodlivej identifikácii", "Na súde, keď je prípad rok starý", "Po tom, čo polícia jeho výber potvrdí", "Keď svedok hovorí nahlas a zreteľne"], why: "Neskoršia istota môže rásť opakovaním a spätnou väzbou bez toho, aby rástla presnosť." }
  ]
},
"detecting-lies": {
  title: "Odhaľovanie lží: mýty a dôkazy",
  summary: "Prečo reč tela zlyháva a čo funguje o niečo lepšie.",
  lead: "Klamára neprezradí žmurknutie, mykanie ani pohľad doľava. V tejto lekcii sa filmy a dôkazy rozchádzajú najviac.",
  body: [
    ["Hlavná myšlienka", "Ľudia sú v odhaľovaní lží slabí. V roku 2006 spojili Charles Bond a Bella DePaulová výsledky z 206 dokumentov a od viac než 24 000 posudzovateľov. Priemerná presnosť pri rozlišovaní lži od pravdy bola asi 54 %. Hod mincou dá 50 %. Ľudia rozpoznali 61 % pravdivých výrokov, ale len 47 % lží, lebo máme sklon najprv veriť."],
    ["Ako to funguje", "Problém je v signáli. DePaulová s kolegami v roku 2003 preskúmala 158 možných znakov klamania. Mnohé s ním nesúviseli vôbec alebo len slabo. Klamári boli o niečo menej zdieľni a ich príbehy pôsobili menej presvedčivo.\n\nPrehľad Alderta Vrija, Marie Hartwigovej a Pära Andersa Granhaga z roku 2019 dospel k rovnakému záveru o reči tela: neverbálne znaky klamstva sú slabé a nespoľahlivé.\n\nVeľkou pascou je nervozita. Aj čestní ľudia znervóznejú, keď ich niekto podozrieva. Zachytíš stres zo situácie a nazveš ho vinou."],
    ["Čo funguje lepšie", "Presuň sa od tela k *obsahu*. Nechaj človeka voľne rozprávať. Pýtaj sa na detaily, ktoré sa dajú overiť. Porovnaj výpoveď s tým, čo vieš zistiť nezávisle: časy, účtenky, iní ľudia. Lži odhaľujú dôkazy, nie upreté pohľady."]
  ],
  example: "Niekto sa vyhýba tvojmu pohľadu, keď vysvetľuje, prečo meškal. Nehodnoť oči. Opýtaj sa, ktorým vlakom šiel, a pozri sa do cestovného poriadku.",
  apply: ["Zahoď tieto mýty: uhýbanie pohľadom, nepokojné ruky, pohľad hore na jednu stranu, dotyk nosa.", "Najprv sa pýtaj otvorene a to, čo vieš, prezraď až neskôr.", "Hľadaj overiteľné detaily a naozaj ich over.", "Ak poznáš bežné správanie človeka, zmena ti povie, že sa niečo zmenilo. Nepovie ti čo."],
  terms: [["Znak klamania", "Správanie, ktoré sa pri klamstve a pravde líši. Väčšina navrhovaných znakov je slabá alebo neexistuje."], ["Bežné správanie", "Ako sa konkrétny človek zvyčajne správa v porovnateľnej situácii."], ["Sklon veriť", "Tendencia predpokladať, že ostatní hovoria pravdu."]],
  limits: "Aj lepšie metódy len zlepšia šance, istotu nedá žiadna. Obviniť čestného človeka má skutočnú cenu. Podozrenie preto ber ako dôvod overovať, nikdy nie ako rozsudok.",
  quiz: [
    { q: "Ako presne ľudia približne rozlíšia lož od pravdy len vlastným úsudkom?", a: ["Asi na 54 %", "Asi na 75 %", "Asi na 90 %", "Asi na 20 %"], why: "Metaanalýza Bonda a DePaulovej zistila priemer len o niečo lepší než hod mincou." },
    { q: "Podozrivý sa vrtí a vyhýba sa očnému kontaktu. Čo to ukazuje?", a: ["Možno nepohodlie, rovnaké ako u čestných ľudí", "Klamstvo, lebo klamári sa vyhýbajú očnému kontaktu", "Vinu, ak sa oba znaky objavia naraz", "Dlhú prax v klamaní"], why: "Tieto znaky s klamstvom súvisia slabo alebo vôbec a samotné podozrenie znepokojí aj čestného človeka." },
    { q: "Pochybuješ o príbehu. Aký ďalší krok ti pomôže najviac?", a: ["Pýtať sa na overiteľné detaily a overiť ich", "Pri ďalšej odpovedi pozornejšie sledovať oči", "Obviniť dotyčného a sledovať reakciu", "Počítať, ako často žmurká"], why: "Vec môže rozhodnúť nezávislý dôkaz. Reč tela nie." }
  ]
},
"asking-questions": {
  title: "Otázky, ktoré ľudí otvoria",
  summary: "Pýtaj sa zoširoka, mlč a nechaj príbeh prísť.",
  lead: "Patrick Jane získava odpovede tým, že ľudí provokuje. V skutočnom živote dôkazy hovoria v prospech niečoho oveľa menej dramatického: dobrej otvorenej otázky, po ktorej nasleduje ticho.",
  body: [
    ["Hlavná myšlienka", "Pri otvorenej otázke („Povedzte mi, čo sa stalo“) si obsah vyberá druhý človek. Pri uzavretej („Bolo to auto červené?“) ho vyberáš *ty*. Sugestívna („To auto bolo červené, však?“) mu tvoju odpoveď vloží do úst a niekedy aj do pamäti."],
    ["Ako to funguje", "V 80. rokoch analyzoval Ronald Fisher s kolegami 11 nahraných policajných rozhovorov so svedkami. Po otvorenej otázke detektívi typicky skočili svedkovi do reči už po 7,5 sekundy. Ani jeden svedok nesmel dokončiť prvú výpoveď bez prerušenia.\n\n*Kognitívny rozhovor* vznikol, aby to robil lepšie. Svedka vyzvú, aby sa v mysli vrátil na miesto, povedal všetko, aj úlomky, a nehádal. Kto sa pýta, prerušuje čo najmenej. Prehľad 25 rokov výskumu z roku 2010 zistil veľký nárast správnych detailov a len malý nárast chýb."],
    ["Poradie", "Začni zoširoka a zúž to, ako lievik. Najprv voľné rozprávanie. Potom otvorené otázky na časti, na ktorých záleží. Uzavreté otázky prídu až nakoniec, aby doladili detaily."]
  ],
  example: "Namiesto „Pohádali ste sa s ním?“ skús „Povedzte mi o tom, keď ste ho videli naposledy.“ Potom čakaj. Väčšina ľudí ticho vyplní a už to, čím ho vyplní, je informácia.",
  apply: ["Začni slovami „Povedzte mi o…“, „Opíšte…“ alebo „Čo sa stalo potom?“.", "Skôr než znova prehovoríš, napočítaj v duchu do troch.", "Nikdy nevkladaj odpoveď do otázky. Používaj slová druhého človeka, nie svoje."],
  terms: [["Otvorená otázka", "Otázka, pri ktorej druhý človek sám rozhodne, čo povie a ako podrobne."], ["Sugestívna otázka", "Otázka, ktorá naznačuje vlastnú odpoveď."], ["Kognitívny rozhovor", "Metóda vedenia rozhovoru, ktorá oživí okolnosti, žiada úplnú výpoveď a vyhýba sa prerušovaniu."]],
  limits: "Kognitívny rozhovor vznikol pre spolupracujúcich svedkov a vyžaduje čas. Zvyšuje množstvo toho, čo ľudia povedia, ale neodhaľuje lži. A každý má právo ti neodpovedať.",
  quiz: [
    { q: "Ktorá otázka je pri svedkovi najlepší začiatok?", a: ["„Povedzte mi všetko, na čo si spomínate“", "„Bol ten muž vysoký a mal klobúk?“", "„Utekal preč, však?“", "„Ste si istý, že ste ho videli?“"], why: "Je otvorená, nič nenaznačuje a výber obsahu necháva na svedkovi." },
    { q: "Čo bolo v nahraných policajných rozhovoroch zle?", a: ["Svedkov po pár sekundách prerušili", "Otázky boli príliš otvorené na dobrú odpoveď", "Detektívi priveľmi dlho mlčali", "Svedkovia odmietli hovoriť"], why: "Typickú odpoveď na otvorenú otázku prerušili po 7,5 sekundy." },
    { q: "Kedy sa hodia uzavreté otázky?", a: ["Na konci, na doladenie detailov", "Na začiatku, aby sa ušetril čas", "Nikdy", "Vždy, keď nastane ticho"], why: "Lievik ide od širokého k úzkemu. Skoré uzavreté otázky určia tému skôr, než vieš, na čom záleží." }
  ]
},
"cold-reading": {
  title: "Studené čítanie",
  summary: "Ako môže cudzí človek pôsobiť, akoby o tebe vedel všetko.",
  lead: "Kým sa Patrick Jane stal konzultantom, vydával sa za jasnovidca. Toto je sada nástrojov, ktorú takíto ľudia používajú. Spoznaj ju, aby ťa neprekvapila.",
  body: [
    ["Hlavná myšlienka", "Studené čítanie je súbor techník, ktoré človeka presvedčia, že o ňom veľa vieš, hoci sa vidíte prvýkrát. V roku 1977 ho opísal psychológ Ray Hyman, ktorý kedysi sám čítal z ruky. Tajomstvo je v tom, že väčšinu práce urobí *klient*."],
    ["Ako to funguje", "Začína sa výrokmi, ktoré sedia takmer na každého. V roku 1949 dal Bertram Forer svojim študentom „osobný“ profil osobnosti. Jeho presnosť v priemere ohodnotili asi na 4,3 z 5. Všetkých 39 dostalo rovnaký text poskladaný z knihy o astrológii kúpenej v stánku. Keď človek prijme všeobecné výroky ako presne svoje, hovoríme o Barnumovom alebo Forerovom efekte.\n\nPotom sa okruh zužuje. Odhad sa vysloví ako polovičná otázka: „Je tam nejaké M… alebo N?“ Klient zareaguje a fakt dodá sám. O minútu mu ho veštec vráti ako vnuknutie. Zásahy si zapamätáme, omyly zabudneme."],
    ["Rozdiel medzi Janeom a podvodníkom", "Dobré pozorovanie povie, z čoho vychádza, a môže sa mýliť. Studené čítanie je postavené tak, aby sa mýliť nemohlo. Presne podľa toho ich rozlíšiš."]
  ],
  example: "„Vieš byť spoločenský človek, ale potrebuješ aj čas pre seba. Máš nedokončený plán, ktorý ťa trápi.“ Zapôsobilo to trochu osobne, však? Teraz skús nájsť niekoho, na koho to nesedí.",
  apply: ["Pri každom opise sa opýtaj: „Na koho by to *nesedelo*?“", "Počítaj aj omyly, nielen zásahy.", "Všimni si, kto dodal ktorý fakt: veštec, alebo ty?", "Rovnako preskúšaj horoskopy, testy osobnosti a lichotivé reči predajcov."],
  terms: [["Studené čítanie", "Vytváranie dojmu, že o cudzom človeku niečo vieme, pomocou všeobecných výrokov, odhadov a spätnej väzby."], ["Barnumov efekt", "Prijatie neurčitých, všeobecných opisov ako presne pravdivých o sebe."], ["Zásah a omyl", "Správny a nesprávny odhad. Ak si pamätáme len zásahy, hádanie vyzerá ako vedomosť."]],
  limits: "Nie každý, kto to robí, vedome podvádza. Niektorí veštci svojmu daru úprimne veria, lebo im ho klienti stále potvrdzujú.",
  quiz: [
    { q: "Čo mali všetci Forerovi študenti spoločné?", a: ["Dostali rovnaký profil", "Mali rovnaké znamenie zverokruhu", "Profil odmietli", "Vedeli, že je to trik"], why: "Text bol pre všetkých rovnaký, a predsa ho v priemere hodnotili ako veľmi dobrý opis seba samých." },
    { q: "Ktorý výrok je najlepší príklad Barnumovho výroku?", a: ["„Niekedy pochybuješ o svojich rozhodnutiach.“", "„Tvoje rodné mesto má prístav.“", "„Máš dvoch bratov a žiadnu sestru.“", "„V detstve ti dávali sadru na ľavú ruku.“"], why: "Sedí takmer na každého. Ostatné sú konkrétne a môžu byť jednoznačne nepravdivé." },
    { q: "Čím sa poctivý úsudok líši od studeného čítania?", a: ["Pomenuje svoje dôkazy a môže sa mýliť", "Zaznie s veľkou istotou", "Poslucháč cíti hlboké pochopenie", "Vyhýba sa detailom, ktoré sa dajú overiť"], why: "Tvrdenie, ktoré nemôže zlyhať, ti nič nehovorí. Poctivý úsudok riskuje." }
  ]
},
"influence": {
  title: "Ako tebou ľudia hýbu",
  summary: "Láskavosti, malé kroky a „robia to všetci“.",
  lead: "Nikto si o sebe nerád myslí, že sa dá ľahko ovplyvniť. Práve preto sa oplatí vedieť, ako sa to robí.",
  body: [
    ["Hlavná myšlienka", "Veľa vplyvu funguje bez jediného argumentu. Využíva pravidlá, ktoré sú bežne rozumné: oplať láskavosť, buď dôsledný, rob to, čo ostatní. Šikovný presviedčač spustí pravidlo vo chvíli, keď ti neslúži."],
    ["Láskavosti a malé kroky", "*Vzájomnosť.* V pokuse Dennisa Regana z roku 1971 priniesol cudzí človek niektorým účastníkom limonádu, o ktorú nežiadali. Neskôr predával lístky do tomboly. Tí, čo limonádu dostali, ich kúpili viac.\n\n*Noha vo dverách.* V roku 1966 požiadali Jonathan Freedman a Scott Fraser majiteľov domov, aby si na trávnik dali veľkú škaredú tabuľu o bezpečnosti na cestách. Súhlasilo menej než 20 %. Z tých, ktorí predtým prijali maličkú nálepku na tú istú tému, súhlasilo 76 %."],
    ["„Robia to všetci“", "V roku 2008 zistila štúdia v hoteloch, že hostia používali uteráky opakovane častejšie, keď na kartičke stálo, že to robí väčšina hostí. Stal sa z toho slávny príklad *sociálneho dôkazu*. Keď to však nemeckí vedci v roku 2014 zopakovali v dvoch hoteloch, táto správa nefungovala lepšie než bežná výzva chrániť prírodu. Myšlienka je rozumná, jej sila však závisí od miesta a situácie."]
  ],
  example: "Vzorka zadarmo, potom maličký formulár, potom „väčšina našich zákazníkov si vyberá ročný plán“. Tri pravidlá za dve minúty a stále ani jeden dôvod, prečo ten výrobok potrebuješ.",
  apply: ["Opýtaj sa: „Súhlasím s tým aj vtedy, keď si predstavím, že je to úplne prvá žiadosť?“", "Oddeľ láskavosť od žiadosti. Za prvú poďakuj, druhú posúď samostatne.", "Keď počuješ „robia to všetci“, opýtaj sa, kto to spočítal."],
  terms: [["Vzájomnosť", "Sklon oplatiť láskavosť, aj takú, o ktorú nikto nežiadal."], ["Noha vo dverách", "Najprv získať súhlas s malou žiadosťou, aby bol pravdepodobnejší súhlas s väčšou."], ["Sociálny dôkaz", "Správanie ostatných berieme ako dôkaz toho, čo je správne robiť."]],
  limits: "Poznať techniku znižuje riziko, ale nedáva imunitu. Klasické pokusy sú staré a väčšinou americké a veľkosť účinkov sa líši. Používať tieto nástroje poctivo znamená, že by ti nevadilo druhému človeku povedať, čo robíš.",
  quiz: [
    { q: "Charita ťa požiada, aby na tvojom kabáte bol jej malý odznak. O týždeň žiada veľký dar. Ktorá je to technika?", a: ["Noha vo dverách", "Vzájomnosť", "Sociálny dôkaz", "Ukotvenie"], why: "Najprv príde malé áno, lebo väčšie áno je potom pravdepodobnejšie." },
    { q: "Aký záver vyplýva z dvoch hotelových štúdií?", a: ["Účinok nie je všade rovnako silný", "Sociálny dôkaz funguje na každého a všade", "Hoteloví hostia uteráky nikdy nepoužívajú znova", "Prvá štúdia musela byť vymyslená"], why: "Výsledok, ktorý sa inde nezopakuje, vyžaduje skromnejšie tvrdenia, nie obvinenia." },
    { q: "Predajca ti dá darček a potom ponuku. Aká je najlepšia skúška?", a: ["Páčila by sa mi tá ponuka aj bez darčeka?", "Koľko darček stál a kto ho zaplatil?", "Je predajca milý?", "Prijali tú ponuku iní ľudia?"], why: "Táto otázka odstráni pocit dlhu a ponuka musí obstáť sama." }
  ]
},
"conformity": {
  title: "Konformita",
  summary: "Ako skupina mení to, čo je jeden človek ochotný povedať.",
  lead: "Desať ľudí opíše incident rovnako. Je to desať dôkazov, alebo jeden dôkaz zopakovaný desaťkrát?",
  body: [
    ["Hlavná myšlienka", "Konformita znamená prispôsobiť skupine to, čo hovoríš, robíš alebo čomu veríš. Niekedy je to rozumné, lebo ostatní môžu vedieť viac. Niekedy to robíme len preto, aby sme netrčali."],
    ["Ako to funguje", "V 50. rokoch žiadal Solomon Asch ľudí, aby porovnávali dĺžku čiar. Ľahká úloha. Všetci ostatní v miestnosti pracovali pre experimentátora a v určitých kolách dávali rovnakú nesprávnu odpoveď. V týchto kolách sa asi tretina odpovedí pridala ku skupine a približne tri štvrtiny účastníkov aspoň raz ustúpili.\n\nNa dva detaily sa ľahko zabúda. Väčšina odpovedí bola aj tak *samostatná*. A keď jednotu porušil čo i len jeden ďalší človek, konformita prudko klesla.\n\nV roku 1996 spojili Rod Bond a Peter Smith 133 takýchto štúdií zo 17 krajín. V amerických štúdiách konformita od 50. rokov klesala a vyššia bývala v kolektivistickejších kultúrach."]
  ],
  example: "Na porade povie vedúci: „Myslím, že sa všetci zhodneme.“ Nikto sa neozve. Ticho nie je súhlas. Vypýtaj si písomné názory pred diskusiou a možno dostaneš iný výsledok.",
  apply: ["Názory zbieraj oddelene, *skôr* než sa ľudia navzájom počujú.", "Zisti, či sú zdroje, ktoré sa zhodujú, nezávislé, alebo opakujú jeden pôvod.", "Keď na tom záleží, vyslov nesúhlas skôr než ostatní. Často stačí jeden hlas, aby sa odvážili aj ostatní.", "Všimni si, kto hovorí prvý."],
  terms: [["Konformita", "Zmena správania alebo vysloveného názoru, aby sa zhodoval so skupinou."], ["Normatívny vplyv", "Pridáme sa, aby nás skupina prijala alebo aby sme sa vyhli nesúhlasu."], ["Informačný vplyv", "Pridáme sa, lebo sa zdá, že ostatní to vedia lepšie."]],
  limits: "Zhoda nie je automaticky podozrivá. Nezávislá zhoda je silný dôkaz. Otázkou je, či je naozaj nezávislá.",
  quiz: [
    { q: "Čo v Aschových pokusoch prudko znížilo konformitu?", a: ["Jeden ďalší človek, ktorý porušil jednotu", "Väčšia skupina, ktorá bola úplne jednotná", "Ťažšia úloha", "Požiadavka, aby skupina hovorila hlasnejšie"], why: "Jediný nesúhlasný hlas stačil na to, aby skupina stratila veľkú časť svojej moci." },
    { q: "Päť svedkov sa zhoduje, ale predtým sa spolu rozprávali. Ako to brať?", a: ["Ako menej než päť nezávislých výpovedí", "Ako päť výpovedí, ktoré sa navzájom potvrdzujú", "Ako dôkaz, že sa dohodli na sprisahaní", "Ako bezcenné, nech hovoria čokoľvek"], why: "Mohli od seba prevziať detaily. Stále to za niečo stojí, len nie za päť výpovedí." },
    { q: "Ako najlepšie zistíš, čo si skupina naozaj myslí?", a: ["Vyzbierať písomné odpovede pred diskusiou", "Dať po diskusii hlasovať zdvihnutím ruky", "Nechať vedúceho hovoriť prvého a sledovať, kto sa pridá", "Opýtať sa, či niekto nesúhlasí"], why: "Oddelené odpovede nemôže ovplyvniť prvý hlas ani väčšina." }
  ]
},
"traces": {
  title: "Čo prezradia predmety a izby",
  summary: "Stopy, zvyky a pokiaľ sa v nich dá čítať.",
  lead: "Ľudia zanechávajú na svojom okolí značky: zodraté podrážky, usporiadaný stôl, odsunutú stoličku. Práve tu má detektívka najbližšie k niečomu skutočnému.",
  body: [
    ["Hlavná myšlienka", "Činy zanechávajú stopy. Francúzsky priekopník kriminalistiky Edmond Locard napísal, že zločinec nemôže konať bez toho, aby po sebe zanechal stopy svojej prítomnosti. Známa skratka „každý kontakt zanecháva stopu“ je neskoršie zhrnutie jeho práce."],
    ["Ako to funguje", "Stopy sa oplatí deliť na dva druhy. *Zvyšok* vzniká mimovoľne: prach, omrvinky, vychodený schod. *Usporiadanie* si niekto zvolil: fotky otočené k návšteve, zoradené knihy. Zvyšok ti povie o správaní. Usporiadanie o tom, čo chce človek vidieť alebo čo chce, aby videli iní.\n\nDokáže cudzí človek vyčítať osobnosť z izby? Sčasti. V roku 2002 nechal Sam Gosling s kolegami ľudí prezerať kancelárie a spálne bez toho, aby stretli tých, čo ich používajú. Najpresnejšie odhadli otvorenosť novým skúsenostiam a pomerne dobre dopadla aj svedomitosť. Prívetivosť sa z kancelárií nepodarilo odhadnúť vôbec. Izba ukáže zvyky lepšie než láskavosť."]
  ],
  example: "Pri stole je jedna veľmi zodratá stolička a jedna, ktorá vyzerá ako nová. Zvyšok: často tu sedáva jeden človek. Čo povedať nevieš: či je osamelý, nepriateľský alebo len pracuje sám.",
  apply: ["Opýtaj sa, ktorá *opakovaná* činnosť by viedla k takému opotrebovaniu alebo poriadku.", "Oddeľ to, čo vzniklo mimovoľne, od toho, čo je vystavené.", "Skôr než uveríš prvej stope, hľadaj druhú, nezávislú.", "Čítaj zvyky. S motívmi sa neponáhľaj."],
  terms: [["Stopy správania", "Fyzické stopy, ktoré po sebe zanechajú každodenné činnosti."], ["Princíp výmeny", "Kriminalistická myšlienka odvodená z Locardovej práce: pri kontakte sa medzi vecami prenáša materiál."], ["Platnosť znaku", "Ako silno viditeľný znak naozaj súvisí s tým, čo z neho vyvodzuješ."]],
  limits: "Izby sú spoločné, zdedené, upratané pred návštevou a zariadené podľa peňaženky. A čítanie stôp nie je povolenie sliediť: cvič na verejných miestach a na vlastných veciach.",
  quiz: [
    { q: "Čo z toho je stopa správania, a nie zámerné vystavenie?", a: ["Vychodené miesto na koberci", "Zarámovaný diplom nad stolom", "Plagát otočený k dverám", "Trofeje zoradené na poličke"], why: "Vychodené miesto si nikto nevyberie. Vznikne z opakovaného správania." },
    { q: "Ktorú vlastnosť odhadli pozorovatelia z izieb najpresnejšie?", a: ["Otvorenosť novým skúsenostiam", "Prívetivosť k druhým ľuďom", "Čestnosť", "Inteligenciu"], why: "Najlepšie dopadla otvorenosť. Prívetivosť patrila k tomu, čo sa odhaduje najťažšie." },
    { q: "Vidíš veľmi upratanú kanceláriu. Aký výklad je najopatrnejší?", a: ["Niekto ju udržiava v poriadku, možno nie majiteľ", "Majiteľ musí byť chladný a odmeraný človek", "Majiteľ v nej niečo skrýva", "Majiteľ nemá čo robiť"], why: "Môže to byť upratovačka, dnešná návšteva alebo zvyk. Stopa je skutočná, jej príčina je však stále otvorená." }
  ]
},
"writing-style": {
  title: "Čo prezradí písanie",
  summary: "Malé slová sa maskujú ťažšie než veľké.",
  lead: "V roku 2013 vyšlo najavo, že kriminálny román neznámeho autora Roberta Galbraitha napísala J. K. Rowlingová. K dôkazom patrilo aj to, ako často kniha používala slová ako anglické „the“ a „of“.",
  body: [
    ["Hlavná myšlienka", "Jazyk je reťaz volieb a väčšinu z nich robíme bez rozmýšľania. Tému si vyberáš zámerne. Takmer si však nevšimneš, ako často píšeš „že“, aké dlhé sú tvoje slová alebo či uprednostňuješ „pretože“, alebo „lebo“. Skúmanie takýchto zvykov sa volá *stylometria*."],
    ["Ako to funguje", "Klasickým prípadom sú Listy federalistov, americké eseje z rokov 1787 a 1788. Na dvanásť z nich si robili nárok dvaja rôzni autori. V roku 1963 spočítali Frederick Mosteller a David Wallace malé výplňové slová. Tematické slová ako „vojna“ sa menia podľa námetu, no slová ako anglické „upon“ (na) ostávajú pomerne stále. Dospeli k záveru, že všetkých dvanásť napísal James Madison.\n\nV prípade Rowlingovej požiadali noviny, ktoré dostali tip, Patricka Juolu, aby román porovnal s textami štyroch autorov. Osobitne preskúšal viacero znakov, medzi nimi dĺžku slov a 100 najčastejších slov. Výsledky najlepšie sedeli na Rowlingovú. Nazval to indíciou, nie dôkazom. Dôkazom bolo jej priznanie."],
    ["Každodenné stopy", "Hovoria aj dátumy, pravopis a interpunkcia. „11/13“ môže byť len mesiac a po ňom deň, teda americký zvyk. Anglické „colour“ a „theatre“ ukazujú na britský pravopis. Každá stopa zúži okruh. Žiadna nepomenuje človeka."]
  ],
  example: "Traja kolegovia popierajú, že napísali anonymný odkaz. Stojí v ňom: „Prosím láskavo o spätnú reakciu do 17 h!!“ Nehľadáš toho, *kto by sa mohol hnevať*. Hľadáš toho, kto bežne píše „prosím láskavo“, „spätnú reakciu“ a dva výkričníky.",
  apply: ["Zbieraj zvyky, nie názory: pozdravy, dátumy, čiarky, obľúbené výplňové slová.", "Text porovnaj s *viacerými* možnými autormi. Zhoda s jedným znamená málo, ak sa zhodujú aj ostatní.", "Porovnávaj rovnaké s rovnakým: správy so správami, listy s listami."],
  terms: [["Stylometria", "Meranie zvykov v texte, často s cieľom zistiť, kto ho napísal."], ["Funkčné slová", "Malé gramatické slová ako „a“, „na“ alebo „že“. Ich častosť závisí viac od pisateľa než od témy."]],
  limits: "Štýl sa dá predstierať. V štúdii z roku 2012 stačilo, aby sa bežní ľudia snažili svoj štýl skryť, a metódy klesli na úroveň hádania. Často vyšlo aj napodobňovanie niekoho iného. Krátke texty povedia málo. A časť mnohých textov dnes píšu automatické opravy a nástroje umelej inteligencie.",
  quiz: [
    { q: "Prečo sú malé výplňové slová pri hľadaní autora také užitočné?", a: ["Závisia viac od zvyku než od témy", "Sú vzácne, takže každé z nich je silná stopa", "Nesú hlavný význam textu", "Nedajú sa spočítať"], why: "Tematické slová sa menia s každým námetom. Slová ako „na“ a „že“ sa pridajú nepozorovane." },
    { q: "V anglickom odkaze stojí „See you on 11/13“. Čo najviac sa z toho dá povedať?", a: ["Pisateľ dáva mesiac pred deň", "Pisateľ sa narodil v Spojených štátoch", "Pisateľ žije v New Yorku alebo blízko neho", "Odkaz musí byť falzifikát"], why: "Trinásty mesiac neexistuje, takže poradie je jasné. Kto také poradie používa, je druhá otázka; mnohí sa ho naučia v zahraničí alebo od softvéru." },
    { q: "Štýl textu sedí na tvojho podozrivého. Čo musíš overiť ďalej?", a: ["Či rovnako dobre nesedí aj na iných pisateľov", "Či podozrivý rád píše dlhé texty", "Či je text zaujímavý", "Či podozrivý vyzerá nervózne"], why: "Zhoda má takú váhu, aká je vzácna medzi ľuďmi, ktorí text mohli napísať." }
  ]
},
"deductive-reasoning": {
  title: "Deduktívne uvažovanie",
  summary: "Keď sú predpoklady pravdivé, záver nemôže zlyhať.",
  lead: "Skutočná dedukcia je prísnejšia než čokoľvek, čo robí televízny detektív. Je to aj jediný druh uvažovania, ktorý dáva istotu.",
  body: [
    ["Hlavná myšlienka", "Argument je *platný*, ak záver musí byť pravdivý vždy, keď sú pravdivé predpoklady. Je *správny*, ak je platný a jeho predpoklady sú naozaj pravdivé. Platnosť sa týka stavby. Správnosť potrebuje aj fakty."],
    ["Dve formy, ktoré fungujú", "Z vety „Ak je to pes, je to cicavec“:\n\n*Modus ponens.* Je to pes. Teda je to cicavec.\n\n*Modus tollens.* Nie je to cicavec. Teda to nie je pes.\n\nTá druhá je obľúbená u detektívov. Vylučuje možnosti."],
    ["Dve formy, ktoré tak len vyzerajú", "*Potvrdenie následku.* Je to cicavec, teda je to pes. Nie: môže to byť mačka.\n\n*Popretie predpokladu.* Nie je to pes, teda to nie je cicavec. Nie: tá istá mačka.\n\nVäčšina zlej detektívnej práce je tá prvá: „Keby bol vinný, bol by nervózny. Je nervózny. Teda je vinný.“"]
  ],
  example: "Alarm sa spustí vždy, keď sa v noci otvoria predné dvere. Alarm sa nespustil. Predné dvere sa teda neotvorili. To je platné. Či je to aj *správne*, závisí od toho, či bol alarm zapnutý a funkčný.",
  apply: ["Prepíš tvrdenie na „Ak A, tak B“.", "Zisti, ktorý kúsok naozaj máš: A, B, nie-A, alebo nie-B. Záver dovoľujú len *A* a *nie-B*.", "Potom zaútoč na predpoklad: platí to „ak“ naozaj vždy?"],
  terms: [["Platný argument", "Ak sú pravdivé predpoklady, záver musí byť pravdivý."], ["Správny argument", "Platný argument, ktorého predpoklady sú naozaj pravdivé."], ["Modus tollens", "Ak A, tak B; nie B; teda nie A."], ["Potvrdenie následku", "Logická chyba: ak A, tak B; B; teda A."]],
  limits: "Dedukcia nevytvára nové fakty, len vytiahne to, čo už je v predpokladoch. V bežnom živote sú predpoklady málokedy isté, a preto je dôležitá ďalšia lekcia.",
  quiz: [
    { q: "Ktorý výrok najlepšie opisuje správny deduktívny argument?", a: ["Je platný a jeho predpoklady sú pravdivé", "Predniesol ho odborník, ktorému ľudia dôverujú", "Jeho záver je obľúbený", "Obsahuje veľa príkladov"], why: "Správnosť vyžaduje platnú stavbu aj pravdivé predpoklady." },
    { q: "Ak pršalo, tráva je mokrá. Tráva je mokrá. Čo z toho vyplýva?", a: ["O daždi nič isté", "V noci určite pršalo", "Nepršalo", "Bude znova pršať"], why: "Záver „pršalo“ je potvrdenie následku. Mokrú trávu by vysvetlil aj postrekovač alebo rosa." },
    { q: "Ak šla vlakom o 8:00, má naň lístok. Taký lístok nemá. Ak sú oba predpoklady pravdivé:", a: ["Vlakom o 8:00 nešla", "Stále mohla ísť vlakom o 8:00", "Šla neskorším vlakom", "Lístok stratila"], why: "Je to modus tollens. Predpoklad nepripúšťa výnimky, takže bez lístka niet vlaku o 8:00. V skutočnom živote treba ten predpoklad spochybniť." }
  ]
},
"fallacies": {
  title: "Päť zlomených argumentov",
  summary: "Spoznaj ich tvar a začneš ich počuť všade.",
  lead: "Zlý argument málokedy vyzerá zle. Vyzerá rýchlo, sebavedomo a trochu neférovo.",
  body: [
    ["Hlavná myšlienka", "Logický klam (argumentačný faul) je argument, ktorý akoby podporoval svoj záver, ale nepodporuje. Záver môže byť aj tak pravdivý. Zlomená je *podpora*."],
    ["Päť tvarov", "*Slamený panák.* Odpovedáš na prekrútenú verziu, na ktorú sa ľahšie útočí. „Chceš menej áut v centre? Takže chceš autá zakázať!“\n\n*Ad hominem (útok na osobu).* Útočíš na človeka namiesto jeho myšlienky. „Je dvakrát rozvedený, takže jeho názor na školy neberte vážne.“\n\n*Falošná dilema.* Ponúkneš dve možnosti, hoci ich je viac. „Buď si s nami, alebo proti nám.“\n\n*Dôkaz kruhom.* Záver sa skrýva v predpoklade. „Je čestný, lebo to sám hovorí a nikdy neklame.“\n\n*Odvolanie sa na nevedomosť.* Z chýbajúceho dôkazu sa stane dôkaz. „Nikto nepreukázal, že je to škodlivé, takže to musí byť bezpečné.“"],
    ["Pasca na bystrých", "Keď nájdeš klam, ukážeš, že zlyhal jeden argument. Neukážeš, že je nepravdivý záver. Kto na to zabudne, robí vlastnú chybu: *klam z klamu*."]
  ],
  example: "„Tej správe sa nedá veriť. Autor kedysi pracoval pre konkurenciu.“ To je dôvod dôkladnejšie skontrolovať údaje. Nie je to dôvod preskočiť ich.",
  apply: ["Opakuj názor druhého človeka, kým *sám* nepovie: „Áno, presne tak to myslím.“ Až potom odpovedz.", "Keď počuješ dve možnosti, hľadaj tretiu.", "Opýtaj sa: „Keby to bola pravda, vyplýval by z toho ten záver?“"],
  terms: [["Logický klam", "Argument, ktorý akoby podporoval svoj záver, ale v skutočnosti ho nepodporuje."], ["Slamený panák", "Útok na prekrútenú verziu toho, čo niekto povedal."], ["Falošná dilema", "Dve možnosti sa podajú ako jediné, hoci existujú aj ďalšie."]],
  limits: "Rozhodujú okolnosti. Pýtať sa na záujmy zdroja je férové, keď sa musíš spoľahnúť na jeho slovo. Vykrikovaním latinských názvov si veľa priateľov nezískaš. Radšej ukáž na medzeru: „Nevidím, ako to z toho vyplýva.“",
  quiz: [
    { q: "„Myslíš, že máme softvér testovať dlhšie? Takže ho nechceš vydať nikdy.“ Čo je to?", a: ["Slamený panák", "Ad hominem (útok na osobu)", "Odvolanie sa na nevedomosť", "Platná dedukcia"], why: "Z „dlhšie“ sa stalo „nikdy“, a na to sa útočí oveľa ľahšie." },
    { q: "Dokážeš, že tvoj súper použil klam. Čo to ukazuje?", a: ["Že tento argument zlyháva", "Že záver je nepravdivý", "Že tvoj vlastný názor musí byť správny", "Že súper klame"], why: "Aj pravdivý záver sa dá obhajovať zle. Stále treba hľadať lepší dôkaz." },
    { q: "„Nikto ho na mieste nevidel, takže tam nebol.“ Kedy by bol tento argument rozumný?", a: ["Ak by tam každého určite bolo vidno", "Ak je známy ako čestný a tichý človek", "Vždy, lebo viac sa dokázať nedá", "Ak k tomu istému dospela polícia"], why: "Chýbajúci dôkaz niečo znamená, keď bol dobrý dôvod čakať ho. Na prázdnej nočnej ulici hovorí málo." }
  ]
},
"abductive-reasoning": {
  title: "Abdukcia: skutočná metóda detektíva",
  summary: "To, čo Sherlock volá dedukcia, je zvyčajne niečo iné.",
  lead: "„Vidím, že ste boli v Afganistane.“ Geniálne, ale dedukcia to nie je. Fakty to nezaručovali. Holmes vybral najlepšie dostupné vysvetlenie.",
  body: [
    ["Hlavná myšlienka", "Abdukcia alebo usudzovanie na najlepšie vysvetlenie začína faktmi a pýta sa: čo by ich vysvetlilo najlepšie? Filozofi ju zvyčajne uvádzajú ako jeden z troch hlavných druhov usudzovania, vedľa dedukcie a indukcie. Dedukcia zaručuje. Indukcia zovšeobecňuje z pozorovaných prípadov. Abdukcia vysvetľuje."],
    ["Ako to funguje", "*Stanfordská encyklopédia filozofie* uvádza príklad zo života. Vieš, že dvaja priatelia sa strašne pohádali a ich priateľstvo sa skončilo. Teraz ich vidíš spolu behať. Najlepšie vysvetlenie je, že sa zmierili. Nevyplýva to s istotou, lebo možno majú spoločný problém, ktorý musia prebrať.\n\nDobré vysvetlenie pokrýva všetky fakty, potrebuje málo ďalších predpokladov, sedí s tým, čo už vieš, a predpovedá niečo, čo sa dá ísť overiť."],
    ["Skrytá slabina", "Vybrať môžeš len to najlepšie z vysvetlení, ktoré ti napadli. Ak to pravdivé na zozname nie je, víťaz je aj tak nesprávny. Preto zoznam najprv predĺž a až potom vyberaj."]
  ],
  example: "O siedmej ráno sú v kuchyni omrvinky, otvorený pohár s džemom a tanier. Najlepšie vysvetlenie: niekto si dal polnočnú maškrtu. Sedel by aj zlodej, ktorý sa zastavil na chlieb, ale to vyžaduje oveľa viac predpokladov.",
  apply: ["Skôr než začneš hodnotiť, napíš aspoň tri vysvetlenia.", "Každé oboduj: pokrýva všetky fakty? má málo predpokladov? sedí s tým, čo už vieme?", "Vezmi vedúce vysvetlenie a zisti, čo *ďalšie* musí platiť, ak je správne. Over to.", "Hovor „zatiaľ najlepšie vysvetlenie“."],
  terms: [["Abdukcia", "Usudzovanie na vysvetlenie, ktoré najlepšie zodpovedá dôkazom. Volá sa aj usudzovanie na najlepšie vysvetlenie."], ["Indukcia", "Zovšeobecnenie z pozorovaných prípadov na širšie tvrdenie alebo predpoveď."], ["Úspornosť", "Ak je všetko ostatné rovnaké, uprednostníme vysvetlenie, ktoré potrebuje menej nepodložených predpokladov."]],
  limits: "Jednoduchosť rozhoduje pri remíze, nie je to zákon. Skutočnosť býva niekedy zložitá. A vymyslení detektívi majú pravdu preto, lebo to tak zariadil autor.",
  quiz: [
    { q: "Čo opisuje abdukciu?", a: ["Výber najlepšieho vysvetlenia faktov", "Vyvodenie záveru, ktorý nemôže byť nepravdivý", "Spočítanie mnohých prípadov a výpočet priemeru", "Opakovanie pokusu za rovnakých podmienok"], why: "Abdukcia ide od faktov k ich najlepšiemu vysvetleniu. Výsledok je vierohodný, nie zaručený." },
    { q: "Aké je hlavné skryté riziko pri výbere „najlepšieho“ vysvetlenia?", a: ["Pravdivé vysvetlenie možno nie je na tvojom zozname", "Najlepšie vysvetlenie je vždy príliš jednoduché, aby platilo", "Trvá to príliš dlho", "Nikdy sa nedá overiť"], why: "Najlepšie zo zlého zoznamu je stále zlé. Vymyslieť viac kandidátov je najlacnejšia ochrana." },
    { q: "Tvoje hlavné vysvetlenie vyzerá silné. Čo teraz?", a: ["Zistiť, čo ďalšie musí platiť, a overiť to", "Oznámiť ho skôr než niekto iný", "Hľadať viac faktov rovnakého druhu ako doteraz", "Natrvalo zahodiť ostatné možnosti"], why: "Nesprávne vysvetlenie sa prichytí práve pri predpovedi, ktorá ešte nie je overená." }
  ]
},
"testing-hypotheses": {
  title: "Ako poriadne preskúšať myšlienku",
  summary: "Polož otázku, ktorá by ťa mohla vyvrátiť.",
  lead: "Štyri karty a jedno pravidlo. Patrí k najznámejším hádankám psychológie uvažovania a väčšina ľudí ju vyrieši zle.",
  body: [
    ["Hádanka", "Každá karta má na jednej strane písmeno a na druhej číslo. Vidíš: *A, K, 4, 7*. Pravidlo: „Ak je na jednej strane samohláska, na druhej je párne číslo.“ Ktoré karty treba otočiť, aby sa ukázalo, či je pravidlo porušené? Rozhodni sa skôr, než budeš čítať ďalej."],
    ["Odpoveď", "*A* a *7*. Nepárne číslo za A pravidlo poruší. Samohláska za 7 tiež. Štvorka nemôže porušiť nič: pravidlo nikdy netvrdilo, že spoluhlásky musia mať nepárne čísla. Peter Wason, ktorý úlohu vymyslel, zistil, že ju vyrieši menej než jeden človek z desiatich. Ľudia často volia A a 4, teda karty, ktoré by s pravidlom mohli *súhlasiť*, a na 7 zabudnú."],
    ["Prečo na tom záleží", "Skúška má hodnotu len vtedy, keď by niektorý výsledok hovoril proti tvojej myšlienke. Ak vyhovuje každá možná odpoveď, nie je to skúška. Len zbieraš potlesk."]
  ],
  example: "Myslíš si, že káva po piatej večer ti kazí spánok. Spomínať na zlé noci po káve je ako otáčať štvorku. Potrebuješ aj dobré noci po káve a zlé noci bez nej.",
  apply: ["Povedz to nahlas: „Mýlim sa, ak…“. Ak vetu nevieš dokončiť, myšlienka sa ešte nedá preskúšať.", "Skontroluj sedmičku: hľadaj prípady bez následku a pozri sa, či tam bola príčina.", "Čo sa bude počítať ako neúspech, rozhodni *skôr*, než sa pozrieš."],
  terms: [["Hypotéza", "Navrhnuté vysvetlenie alebo pravidlo, ktoré sa dá preskúšať."], ["Vyvrátiteľnosť", "Tvrdenie je vyslovené tak, že by ho nejaké možné pozorovanie mohlo vyvrátiť."], ["Výberová úloha", "Wasonova hádanka so štyrmi kartami o preverovaní podmieneného pravidla."]],
  limits: "Jedna nevydarená skúška myšlienku nie vždy zabije. Chybná môže byť aj samotná skúška. Mali by sme však vedieť povedať, čo by ju zabilo.",
  quiz: [
    { q: "Pravidlo: „Ak niekto pije pivo, má viac než 18 rokov.“ Koho treba skontrolovať?", a: ["Toho, kto pije pivo, a šestnásťročného", "Toho, kto pije pivo, a dvadsaťpäťročného", "Toho, kto pije kolu, a šestnásťročného", "Len toho, kto pije pivo"], why: "Pravidlo môže porušiť len priveľmi mladý človek s pivom. Je to hádanka so štyrmi kartami v bežnom oblečení." },
    { q: "Prečo je v hádanke s kartami zbytočné otáčať štvorku?", a: ["Nič za ňou nemôže pravidlo porušiť", "Párne čísla sú vždy správne", "Túto kartu už niekto skontroloval", "Určite je za ňou samohláska"], why: "Pravidlo hovorí, čo musí byť za samohláskou. Nehovorí, čo musí byť za párnym číslom." },
    { q: "Ktoré tvrdenie sa dá vyvrátiť?", a: ["Obchod je v nedeľu zatvorený", "Všetko sa deje z nejakého dôvodu", "Duchovia sa zjavujú len tým, ktorí veria", "Podarí sa to, keď príde správny čas"], why: "Stačila by jedna nedeľná návšteva. Ostatné sa dajú obhájiť, nech sa stane čokoľvek." }
  ]
},
"correlation-causation": {
  title: "Korelácia a príčina",
  summary: "Dve veci sa menia spolu a môže to mať štyri dôvody.",
  lead: "Krajiny, kde sa je viac čokolády, získavajú viac Nobelových cien. Je to skutočný, publikovaný výsledok. Treba teda kupovať čokoládu?",
  body: [
    ["Hlavná myšlienka", "Korelácia hovorí, že dve veci sa menia spolu. Príčinnosť hovorí, že zmena jednej by zmenila druhú. Prvé je stopou k druhému, samo osebe však nikdy nie dôkazom."],
    ["Ako to funguje", "V roku 2012 uviedol Franz Messerli v žartovne ladenej poznámke v poprednom lekárskom časopise koreláciu 0,79 medzi spotrebou čokolády a počtom nositeľov Nobelovej ceny na obyvateľa v 23 krajinách. Keď uvidíš takúto súvislosť, prejdi štyri vysvetlenia:\n\n1. A spôsobuje B.\n2. B spôsobuje A.\n3. Oboje spôsobuje niečo iné. Tu sa priam ponúka bohatstvo krajiny.\n4. Náhoda alebo spôsob, akým boli prípady vybrané."],
    ["Ako obhájiť príčinu", "Najsilnejším nástrojom je pokus s náhodným rozdelením. Kde sa nedá urobiť, vedci zvažujú viacero druhov dôkazov. Austin Bradford Hill navrhol v roku 1965 deväť hľadísk, medzi nimi silu súvislosti, opakovateľnosť a časové poradie. Zdôraznil, že žiadne z nich nie je nemenným pravidlom."]
  ],
  example: "Predaj zmrzliny a nehody pri kúpaní rastú spolu. Oboje poháňa horúce počasie. Zákaz zmrzliny by nezachránil nikoho.",
  apply: ["Pri každom „X súvisí s Y“ sa opýtaj: mohlo by Y spôsobovať X? Mohlo by oboje spôsobovať Z?", "Skontroluj časové poradie. Príčina neprichádza po svojom následku.", "Zisti, či niekto X naozaj *zmenil* a sledoval, čo sa stalo s Y."],
  terms: [["Korelácia", "Štatistický vzťah, pri ktorom majú dve premenné sklon meniť sa spolu."], ["Mätúci faktor", "Tretí činiteľ, ktorý ovplyvňuje obe premenné a môže vytvoriť klamlivú súvislosť."], ["Obrátená príčinnosť", "Keď je údajný následok v skutočnosti príčinou."], ["Náhodné rozdelenie", "Účastníkov zaradí do skupín náhoda, takže ostatné rozdiely sa zvyčajne vyrovnajú."]],
  limits: "Neprepadni do druhého extrému. „Korelácia nie je príčina“ neznamená, že korelácia je bezcenná. Súvislosť fajčenia s rakovinou pľúc sa začala ako korelácia, ktorá obstála pri každom spochybnení.",
  quiz: [
    { q: "V lete rastie predaj zmrzliny aj počet nehôd pri kúpaní. Aký záver je najopatrnejší?", a: ["Oboje môže ovplyvňovať horúce počasie", "Jedenie zmrzliny spôsobuje nehody", "Kvôli nehodám ľudia kupujú zmrzlinu", "Medzi nimi nie je žiadny vzťah"], why: "Korelácia nedokazuje príčinu. Oboje môže ovplyvňovať tretia premenná, napríklad teplota." },
    { q: "V mestách, kde je viac policajtov, je viac zločinov. Ktoré vysvetlenie je obrátená príčinnosť?", a: ["Vysoká zločinnosť prinútila mestá prijať policajtov", "Väčšinu zločinov páchajú sami policajti", "Väčšie mestá majú jednoducho viac oboch", "Je to náhoda bez príčiny"], why: "Údajný následok, zločinnosť, by bol príčinou počtu policajtov. „Väčšie mestá“ sú mätúci faktor." },
    { q: "Ktorá štúdia dáva najsilnejší dôkaz, že tabletka funguje?", a: ["Ľudia náhodne rozdelení na tabletku a placebo", "Ľudia, ktorí si tabletku zvolili, a tí, ktorí nie", "Nadšené recenzie používateľov", "Krajina, kde sa používa, a krajina, kde nie"], why: "Náhodné rozdelenie zvyčajne vyrovná ostatné rozdiely, takže rozdiel vo výsledku ukazuje na tabletku." }
  ]
},
"simpsons-paradox": {
  title: "Simpsonov paradox",
  summary: "Súčet môže hovoriť opak všetkých svojich častí.",
  lead: "Jedna liečba funguje lepšie na malé kamene a lepšie aj na veľké. Celkovo však vyzerá horšie. A v počítaní nikto chybu neurobil.",
  body: [
    ["Hlavná myšlienka", "Simpsonov paradox nastane, keď súvislosť, ktorá platí v každej skupine, po spojení skupín zmizne alebo sa obráti. Príčina je takmer vždy rovnaká: skupiny sa líšia veľkosťou aj náročnosťou."],
    ["Ako to funguje", "Britská štúdia z roku 1986 porovnala liečby obličkových kameňov. Otvorená operácia bola úspešná u 78 % pacientov, novšia a šetrnejšia metóda u 83 %. Je teda lepšia tá novšia? Keď výsledky rozdelíme podľa veľkosti kameňa, obraz sa otočí:\n\nMalé kamene: operácia 81 z 87 (93 %), novšia metóda 234 z 270 (87 %).\nVeľké kamene: operácia 192 z 263 (73 %), novšia metóda 55 z 80 (69 %).\n\nOperácia dopadla lepšie v oboch skupinách. Robili ju však prevažne pri ťažkých prípadoch a tie sťahujú priemer nadol."],
    ["Univerzita", "V roku 1973 prijali na postgraduálne štúdium v Berkeley 44 % mužov a 35 % žien, ktorí sa prihlásili. Pri pohľade na jednotlivé katedry sa neukázal jednotný vzorec v neprospech žien. Ženy sa častejšie hlásili na katedry, ktoré odmietali väčšinu uchádzačov oboch pohlaví. Autori hľadali príčinu skôr, v školách a vo výchove, ktoré ženy smerovali do preplnených odborov."]
  ],
  example: "Lepšia nemocnica môže mať vyššiu úmrtnosť, lebo dostáva najťažšie prípady. Skôr než porovnáš dva súčty, opýtaj sa, kto kam išiel.",
  apply: ["Pri každom porovnaní priemerov sa opýtaj: „Sú v skupinách podobné prípady?“", "Rozdeľ čísla podľa najzjavnejšieho rozdielu a pozri sa znova.", "Opatrne s rebríčkami škôl, lekárov a nemocníc, ktoré ukazujú jediné číslo."],
  terms: [["Simpsonov paradox", "Trend, ktorý platí v každej skupine, po spojení skupín zmizne alebo sa obráti."], ["Skrytá premenná", "Činiteľ, ktorý nevidno, ale formuje porovnanie, napríklad náročnosť prípadov."]],
  limits: "Delenie nie je vždy správne. Ak delíš dosť dlho, objaví sa takmer akýkoľvek vzorec. Potrebuješ dôvod, prečo na deliacom znaku záleží, a ten nájdeš v znalosti témy, nie v tabuľke.",
  quiz: [
    { q: "Prečo operácia vyzerala celkovo horšie, hoci bola lepšia pri oboch veľkostiach kameňa?", a: ["Používala sa hlavne pri ťažších prípadoch", "Porovnávali ju s metódou, ktorá nefungovala", "Bola drahšia", "Malé kamene vynechali"], why: "Veľké kamene sa liečia ťažšie akoukoľvek metódou a väčšina z nich pripadla operácii." },
    { q: "Trieda učiteľa A má nižší priemer než trieda učiteľa B. Čo sa opýtať najprv?", a: ["Ako na tom žiaci boli na začiatku?", "Ktorý z nich je na hodinách prísnejší?", "Koľko majú učitelia rokov?", "Kto má krajšiu triedu?"], why: "Ak A učí tých, ktorí začínali hlboko pozadu, priemery porovnávajú žiakov, nie vyučovanie." },
    { q: "Kedy údaje rozdeliť na skupiny?", a: ["Keď máš dôvod, prečo na tom činiteli záleží", "Vždy a na čo najviac skupín", "Nikdy, lebo súčty sú spoľahlivejšie", "Keď sa ti výsledok nepáči"], why: "Deliť, kým sa ti odpoveď nezapáči, je len ďalší spôsob, ako oklamať seba." }
  ]
},
"base-rates": {
  title: "Základná častosť",
  summary: "Najprv sa opýtaj, aké je to časté, až potom, ako dobre to sedí.",
  lead: "Test je na 95 % presný a hovorí áno. Ako veľmi sa treba báť? Mnohí lekári tu odpovedia zle.",
  body: [
    ["Hlavná myšlienka", "Základná častosť hovorí, aké bežné niečo je, ešte skôr, než sa pozrieš na konkrétny prípad. Keď ju ignorujeme a súdime len podľa toho, ako dobre dôkaz sedí, ide o zanedbanie základnej častosti."],
    ["Ako to funguje", "Choroba postihuje 1 človeka z 1 000. Test ju nikdy neprehliadne, ale u 5 % zdravých ľudí vyvolá falošný poplach. Tvoj test je pozitívny. Aká je šanca, že máš túto chorobu?\n\nPredstav si 1 000 ľudí. Jeden je chorý a test mu vyjde pozitívne. Z ostatných 999 vyjde omylom pozitívne asi 50. Pozitívny výsledok má teda asi 51 ľudí a chorý je z nich *jeden*: približne 2 %.\n\nV roku 2014 položili výskumníci túto otázku 61 lekárom a študentom medicíny v nemocnici v USA. Správne odpovedalo len 14."],
    ["Detektívna verzia", "„Dokonale sedí na profil“ znamená málo, ak naň sedia aj tisíce nevinných ľudí. Vždy sa opýtaj, koľko ďalších by sa zhodovalo."]
  ],
  example: "Dupot kopýt pod oknom v Európe: mysli na kone, nie na zebry. Zvuk sedí na oboje. Rozhoduje základná častosť.",
  apply: ["Percentá premeň na ľudí: „Z 1 000 takýchto prípadov…“.", "Začni základnou častosťou a potom ju uprav podľa dôkazu.", "Pýtaj sa na falošné poplachy rovnako ako na zásahy."],
  terms: [["Základná častosť", "Aké bežné je niečo v príslušnej skupine skôr, než zohľadníme konkrétny dôkaz."], ["Falošne pozitívny výsledok", "Pozitívny výsledok, hoci hľadaný stav nie je prítomný."], ["Zanedbanie základnej častosti", "Pravdepodobnosť odhadujeme z konkrétneho dôkazu a ignorujeme, aká bežná vec je."]],
  limits: "Odpoveď závisí od *správnej* porovnávacej skupiny. U niekoho s jasnými príznakmi je východisková šanca oveľa vyššia než v celej populácii. (Toto je lekcia o uvažovaní, nie lekárska rada.)",
  quiz: [
    { q: "Chorý je 1 z 1 000 ľudí. Test chorobu nikdy neprehliadne, ale omylom označí 5 % zdravých. Vyjde ti pozitívny. Šanca, že máš chorobu, je asi:", a: ["2 %", "95 %", "50 %", "5 %"], why: "Z 1 000 ľudí je 1 naozaj chorý a asi 50 sú falošné poplachy. 1 z 51 sú približne 2 %." },
    { q: "Tichý muž miluje poriadok a detaily. Je to skôr knihovník, alebo farmár? Čo sa opýtať najprv?", a: ["Koľko mužov pracuje v každom z týchto povolaní", "Akí poriadni sú knihovníci v porovnaní s farmármi", "Či nosí okuliare a veľa číta", "Čo si o ňom myslia susedia"], why: "Ak je farmárov oveľa viac, aj opis, ktorý „sedí“ na knihovníka, môže častejšie patriť farmárovi." },
    { q: "Ktorá otázka odhalí zanedbanie základnej častosti?", a: ["„Koľko nevinných ľudí tiež sedí?“", "„Ako dobre zodpovedá opisu?“", "„Ako ste si istí, že to bol on?“", "„Kto ďalší si myslí, že to urobil?“"], why: "Zhoda je len taká silná, aká je vzácna medzi všetkými, ktorí sa mohli zhodovať." }
  ]
},
"prosecutors-fallacy": {
  title: "Prokurátorov omyl",
  summary: "„Jeden z milióna“ môže stále znamenať pravdepodobne nevinný.",
  lead: "Táto chyba už dostala do väzenia nevinných ľudí. Na jej vyslovenie stačí jedna veta a na jej zastavenie jedna dobrá otázka.",
  body: [
    ["Hlavná myšlienka", "Dve otázky znejú takmer rovnako. *Aký pravdepodobný je tento dôkaz, ak je človek nevinný?* A: *Aké pravdepodobné je, že je človek nevinný, ak máme tento dôkaz?* Zamieňať jednu za druhú je prokurátorov omyl."],
    ["Ako to funguje", "Stopy z miesta činu sa zhodujú s 1 človekom z 10 000. Podozrivý sa zhoduje. „Takže šanca, že je nevinný, je len jedna ku 10 000.“ Nesprávne.\n\nV meste s 500 000 obyvateľmi sa zhoduje aj asi 50 ďalších. Ak je zhoda *všetko*, čo máš, je jedným z asi 51 kandidátov, takže šanca, že stopa patrí jemu, je približne 2 %. Ak proti nemu hovoria aj iné, nezávislé dôkazy, zhoda sa stáva veľmi silnou. Je to výborné sito a slabý rozsudok.\n\nV roku 1987 ukázali William Thompson a Edward Schumann, že väčšina ich účastníkov prehliadla chybu aspoň v jednom z dvoch takýchto argumentov."],
    ["Prípad Sally Clarkovej", "V roku 1999 odsúdili britskú matku za vraždu jej dvoch malých synov. Znalec povedal porote, že šanca na dve prirodzené náhle úmrtia dojčiat v takejto rodine je 1 k 73 miliónom. Jednoducho vynásobil 1 k 8 500 samým sebou, akoby tie dve úmrtia spolu vôbec nesúviseli. Kráľovská štatistická spoločnosť verejne protestovala. Chýbalo aj správne porovnanie: dvojnásobná vražda je tiež mimoriadne vzácna. Rozsudok zrušili v roku 2003, keď vyšlo najavo, že sa zatajili lekárske nálezy."]
  ],
  example: "„Šanca vyhrať v lotérii je jedna k miliónom. Vyhrala. Takže musela podvádzať.“ Je nepravdepodobné, že vyhrá práve *ona*, ale *niekto* vyhrá takmer každý týždeň.",
  apply: ["Keď počuješ „jeden z milióna“, opýtaj sa: „Jeden z milióna *čoho* a koľko tých miliónov je?“", "Porovnávaj vysvetlenia medzi sebou. Aj vzácna udalosť môže byť najpravdepodobnejšia, ak sú ostatné možnosti ešte vzácnejšie.", "Pravdepodobnosti násob len vtedy, keď sú udalosti naozaj nezávislé."],
  terms: [["Prokurátorov omyl", "Zámena pravdepodobnosti dôkazu, ak je človek nevinný, s pravdepodobnosťou, že je nevinný."], ["Pravdepodobnosť náhodnej zhody", "Ako často by sa so stopou náhodou zhodoval človek, ktorý s ňou nemá nič spoločné."], ["Nezávislosť", "Dve udalosti sú nezávislé, keď jedna nemení pravdepodobnosť druhej."]],
  limits: "Existuje aj opačná chyba. „Zhoduje sa päťdesiat ľudí, takže zhoda nemá cenu“ je *omyl obhajcu*: dostať sa z 500 000 ľudí na 51 je obrovský krok. Počíta sa zhoda spolu s ostatnými dôkazmi.",
  quiz: [
    { q: "Stopa sa zhoduje s 1 človekom z 1 000. Mesto má 20 000 obyvateľov. Približne koľko z nich sa zhoduje náhodou?", a: ["20", "1", "200", "Nikto"], why: "20 000 delené 1 000 je 20. Zhoda hľadanie zúži, ale neskončí." },
    { q: "Ktorá veta obsahuje prokurátorov omyl?", a: ["„Zhoduje sa 1 z 1 000 ľudí, takže šanca, že je nevinný, je 1 k 1 000“", "„Zhoduje sa 1 z 1 000 ľudí, takže v tomto meste sa okrem neho zhoduje asi 20 ďalších“", "„Zhoda ho robí podozrivejším než predtým“", "„Skôr než rozhodneme, potrebujeme nezávislý dôkaz“"], why: "Z „zhoda je medzi nevinnými vzácna“ urobí „nevina je medzi zhodujúcimi sa vzácna“." },
    { q: "Čo bolo zlé na vynásobení 1 k 8 500 samým sebou?", a: ["Úmrtia v rodine môžu mať spoločnú príčinu", "Malo sa deliť, nie násobiť", "Číslo bolo na súd príliš malé", "Súdy nesmú používať vôbec žiadne čísla"], why: "Spoločné gény alebo prostredie môžu spôsobiť, že druhé úmrtie je pravdepodobnejšie než prvé." }
  ]
},
"regression-to-mean": {
  title: "Návrat k priemeru",
  summary: "Po extréme príde bežný výsledok, a to bez akejkoľvek príčiny.",
  lead: "Je ti hrozne, vypiješ bylinkový čaj a je ti lepšie. Možno to bol čaj. A možno ti už jednoducho nemohlo byť oveľa horšie.",
  body: [
    ["Hlavná myšlienka", "Väčšina výsledkov je zmes niečoho stáleho a trochy šťastia. V extrémnom výsledku býva veľa šťastia alebo smoly. Nabudúce je šťastie zase obyčajné, a tak sa výsledok posunie späť k priemeru. To je návrat k priemeru, odborne regresia k priemeru."],
    ["Ako to funguje", "Francis Galton ho v roku 1886 opísal pri telesnej výške. Deti veľmi vysokých rodičov boli v priemere vysoké, ale menej extrémne než ich rodičia.\n\nTversky a Kahneman opísali slávny prípad, keď si ho ľudia zle vyložili. Skúsení leteckí inštruktori si všimli, že po pochvale za vynikajúce pristátie býva ďalšie zvyčajne horšie a po ostrej kritike za zlé pristátie býva ďalšie zvyčajne lepšie. Usúdili, že kritika funguje a pochvala škodí. Ďalšie pristátie by však bolo pravdepodobne bližšie k priemeru, *nech by povedali čokoľvek*.\n\nPasca je najsilnejšia, keď konáme len pri extrémoch, lebo vtedy nasleduje zlepšenie takmer po každom zásahu."]
  ],
  example: "Mesto dá radar na križovatku, kde bolo vlani najviac nehôd. Tento rok ich je menej. Časť poklesu by prišla aj bez radaru. Jeho skutočný účinok uvidíš, keď križovatku porovnáš s podobnými, ktoré radar nedostali.",
  apply: ["Keď sa niečo zlepší po extrémne zlom období, opýtaj sa: „Čo by sa stalo aj tak?“", "Hľadaj porovnávaciu skupinu, ktorá bola rovnako extrémna a zostala bez zásahu.", "Ľudí aj metódy hodnoť podľa mnohých výsledkov, nikdy nie podľa najlepšieho alebo najhoršieho dňa."],
  terms: [["Návrat k priemeru", "Po extrémnych výsledkoch zvyčajne nasledujú bežnejšie, lebo časť extrému bola náhoda."], ["Porovnávacia skupina", "Podobné prípady bez zásahu. Ukazujú, čo by sa stalo aj tak."]],
  limits: "Je to sklon, nie zákon pre jednotlivý prípad, a netlačí výsledky *pod* priemer. Nedokazuje ani to, že liečba bola zbytočná. Ukazuje, že samotné zlepšenie nie je dostatočný dôkaz.",
  quiz: [
    { q: "Útočník dá gól v piatich zápasoch za sebou, objaví sa na obálke časopisu a potom skóruje menej. Aké je najjednoduchšie vysvetlenie?", a: ["Za sériou bolo sčasti šťastie", "Obálka časopisu mu priniesla smolu", "Pre slávu zlenivel a spohodlnel", "Súperi ten časopis čítali"], why: "Na obálku sa dostaneš v extrémnej chvíli. Potom zvyčajne príde niečo bežnejšie, s obálkou aj bez nej." },
    { q: "Prečo inštruktori verili, že kritika funguje?", a: ["Po zlých pristátiach väčšinou nasledujú lepšie", "Piloti sa po kritike školy viac báli", "Pochválení piloti odišli zo školy skôr", "Pristátia nesprávne spočítali"], why: "Kritizovali len po extrémne zlých výsledkoch, teda presne vtedy, keď sa zlepšenie dalo čakať." },
    { q: "Ako zistíš, či liek naozaj pomohol?", a: ["Porovnáš ho s podobnými ľuďmi, ktorí ho nebrali", "Opýtaš sa tých, čo ho brali, či sa cítia lepšie", "Použiješ ho len na najhoršie prípady", "Budeš ho opakovať, kým nepomôže"], why: "K priemeru sa vracajú obe skupiny. Lieku možno pripísať len rozdiel medzi nimi." }
  ]
},
"survivorship-bias": {
  title: "Skreslenie prežitím",
  summary: "Najdôležitejší dôkaz môže byť ten, ktorý nikdy neuvidíš.",
  lead: "Lietadlá sa vrátili plné dier. Kam treba dať pancier? Odpoveď je malé majstrovské dielo uvažovania o tom, čo chýba.",
  body: [
    ["Hlavná myšlienka", "Skreslenie prežitím znamená robiť závery len z prípadov, ktoré prešli nejakým sitom, zatiaľ čo tie ostatné nevidno."],
    ["Ako to funguje", "Počas druhej svetovej vojny štatistik Abraham Wald odvodil, ako odhadnúť zraniteľnosť lietadiel z poškodenia tých, ktoré sa *vrátili*. Kľúčové je spomenúť si na chýbajúce stroje. Ak sú zásahy do určitej časti medzi vrátenými lietadlami vzácne, jedným vysvetlením je, že lietadlá zasiahnuté práve tam sa nevrátili. Nedotknuté miesta na tých, čo prežili, môžu byť tie smrteľné.\n\nWaldove správy sú skutočné a v roku 1980 vyšli znova. Populárna verzia s nedôverčivými dôstojníkmi a kresbou lietadla s červenými bodkami ide ďaleko za ne: o tejto epizóde sa zachovalo veľmi málo prameňov."]
  ],
  example: "„Týchto päť milionárov odišlo zo školy predčasne.“ Koľko ľudí odišlo zo školy predčasne a milionármi sa nestali? Rozhovory do novín nedávajú.",
  apply: ["Opýtaj sa: „Kto v tejto vzorke nie je a prečo?“", "Hľadaj neúspechy: zatvorené firmy, opustené plány, ľudí, ktorí odišli.", "Keď sú všetky príklady úspešné, zastav sa a hľadaj sito."],
  terms: [["Skreslenie prežitím", "Chyba, ktorá vzniká, keď sa pozeráme len na prípady, čo prežili výber."], ["Výberový efekt", "Skreslenie spôsobené tým, ako sa prípady do tvojej vzorky dostali."]],
  limits: "Aj tí, čo prežili, ťa niečo naučia. Len sa nedozvieš, čo *rozhodlo*, kým ich neporovnáš s tými, ktorí neuspeli.",
  quiz: [
    { q: "Vrátené lietadlá majú veľa dier v krídlach a málo v motoroch. Čo to môže naznačovať?", a: ["Lietadlá zasiahnuté do motora sa často nevrátili", "Motory takmer nikto nezasiahne, lebo sú malé", "Pancier najviac potrebujú krídla", "Nepriateľ mieri na krídla"], why: "Vo vzorke sú len tie, čo prežili. Málo zásahov motora medzi nimi môže znamenať, že také zásahy boli osudné." },
    { q: "„Staré budovy sa stavali lepšie, stačí sa pozrieť na tie, čo ešte stoja.“ Čo tu chýba?", a: ["Staré budovy, ktoré už neexistujú", "Mená architektov, ktorí ich postavili", "Vtedajšia cena kameňa", "Rovnako veľké moderné budovy"], why: "Vidíme len staré budovy, ktoré vydržali. Tie slabé už z dohľadu zmizli." },
    { q: "Ktorá otázka najlepšie odhalí skreslenie prežitím?", a: ["„Kto v tejto vzorke chýba?“", "„Akí sú úspešní?“", "„Čo majú spoločné?“", "„Koľko majú rokov?“"], why: "Spoločné znaky víťazov znamenajú málo, kým nevieš, či ich nemali aj porazení." }
  ]
},
"lateral-reading": {
  title: "Over si zdroj ako profesionál",
  summary: "Odíď zo stránky. To je celý trik.",
  lead: "Keď máme posúdiť neznámu webstránku, väčšina z nás ju pozorne číta. Profesionálni overovatelia faktov robia opak: odídu z nej.",
  body: [
    ["Hlavná myšlienka", "Laterálne čítanie znamená otvoriť si nové karty a zistiť, čo o zdroji hovoria *iní*, skôr než začneš skúmať, čo hovorí sám o sebe."],
    ["Ako to funguje", "Sam Wineburg a Sarah McGrewová zo Stanfordu sledovali, ako 45 skúsených používateľov internetu hodnotí skutočné webstránky: 10 historikov, 10 profesionálnych overovateľov faktov a 25 študentov. Historici a študenti zvyčajne zostali na stránke a často ich presvedčilo to, čo sa dá ľahko napodobniť, napríklad oficiálne vyzerajúce logo alebo doména. Overovatelia faktov odišli takmer hneď, vyhľadali organizáciu, ktorá za stránkou stojí, a za zlomok času dospeli k lepšie podloženým záverom.\n\nPraktizovali aj *zdržanlivé klikanie*: namiesto toho, aby klikli na prvý výsledok, najprv prešli očami celý zoznam a až potom si vybrali."]
  ],
  example: "Ústav s vážnym názvom zverejní prekvapivé tvrdenie o zdraví. Nečítaj najprv jeho stránku „O nás“. Vyhľadaj jeho názov spolu so slovom „financovanie“ alebo „kritika“.",
  apply: ["Kto za tým stojí? Názov vyhľadaj mimo danej stránky.", "Aký je dôkaz? Nájdi pôvodnú štúdiu alebo dokument, nie článok o článku.", "Čo hovoria iné spoľahlivé zdroje? Hľadaj nezávislé potvrdenie.", "Skôr než klikneš, prejdi očami celú stránku s výsledkami."],
  terms: [["Laterálne čítanie", "Odchod zo zdroja s cieľom zistiť, čo o ňom hovoria iné zdroje."], ["Vertikálne čítanie", "Zotrvanie na stránke a jej posudzovanie podľa vlastného obsahu a vzhľadu."], ["Zdržanlivé klikanie", "Najprv si prezrieť výsledky vyhľadávania a až potom vybrať, ktorý otvoriť."], ["Primárny zdroj", "Pôvodný dokument, údaje alebo svedectvo."]],
  limits: "Štúdia porovnávala malé skupiny vybrané pre ich odbornosť. Ber ju ako pohľad zblízka na prácu odborníkov, nie ako prieskum verejnosti.",
  quiz: [
    { q: "Ocitneš sa na neznámej stránke. Čo by overovateľ faktov urobil ako prvé?", a: ["Odišiel by z nej a zistil, čo o nej hovoria iní", "Pozorne by ju prečítal od prvého riadka po posledný", "Posúdil by dizajn a pravopis", "Prečítal by si stránku „O nás“"], why: "Stránka má pod kontrolou všetko, čo je na nej. To, čo hovoria iní, pod kontrolou nemá." },
    { q: "Ktorý znak je najslabším dôkazom spoľahlivosti?", a: ["Profesionálne logo a vzhľad", "Nezávislé potvrdenie", "Odkaz na pôvodné údaje", "Záznam o opravách"], why: "Vzhľad sa dá vyrobiť lacno a mnohých účastníkov zmiatol." },
    { q: "Tri články opakujú to isté tvrdenie a všetky citujú jeden blog. Koľko zdrojov máš?", a: ["Jeden", "Tri", "Štyri", "Žiadny, ktorý by sa vôbec dal použiť"], why: "Opakovanie nie je potvrdenie. Všetko stojí na blogu, tak over blog." }
  ]
},
"fermi-estimation": {
  title: "Odhadni takmer čokoľvek",
  summary: "Rozlož veľkú neznámu na malé veci, ktoré poznáš.",
  lead: "Reacher počíta v hlave, kým ostatní siahajú po telefóne. Metóda, ktorá je za tým, nesie meno fyzika Enrica Fermiho a stačí na ňu násobenie.",
  body: [
    ["Hlavná myšlienka", "Fermiho odhad rozdelí otázku, na ktorú odpovedať nevieš, na niekoľko takých, na ktoré približne odpovieš. Nejde o presné číslo. Ide o správny rád: je to desať, sto alebo tisíc?"],
    ["Ako to funguje", "Koľko kaderníkov pracuje v meste so 400 000 obyvateľmi?\n\nPovedzme, že každý ide na strihanie asi 5-krát za rok: 2 000 000 strihaní. Kaderník zvládne možno 8 za deň a pracuje 230 dní: asi 1 800 za rok. Dva milióny delené 1 800 je približne 1 100 kaderníkov.\n\nKaždý vstup je odhad, ale niektoré sú privysoké a iné prinízke, takže chyby sa sčasti vyrušia. Ak niekto tvrdí, že ich je 30 alebo 40 000, už vieš, že niečo nesedí."]
  ],
  example: "Muž tvrdí, že včera v noci ručne prepočítal milión v hotovosti v 20-eurových bankovkách. To je 50 000 bankoviek. Pri jednej za sekundu je to takmer 14 hodín bez prestávky. A pritom netreba sledovať jeho oči.",
  apply: ["Napíš reťaz: celok = ľudia × podiel × koľkokrát za rok…", "Zaokrúhľuj bez milosti. Použi 400, nie 387.", "Pri každom odhade si predstav nízku a vysokú hodnotu a mier medzi ne.", "Na záver si výsledok over z iného smeru."],
  terms: [["Fermiho odhad", "Hrubý výpočet, ktorý spája niekoľko jednoduchých odhadov."], ["Rád", "Veľkosť čísla zaokrúhlená na najbližšiu mocninu desiatich."], ["Kontrola zdravým rozumom", "Rýchla skúška, či je výsledok vôbec možný."]],
  limits: "Ak sa všetky tvoje odhady nakláňajú na jednu stranu, chyby sa násobia, namiesto aby sa vyrušili. Povedz svoje predpoklady nahlas, aby ich iní mohli opraviť.",
  quiz: [
    { q: "Čo je cieľom Fermiho odhadu?", a: ["Správny rád", "Presné číslo bez akejkoľvek chyby", "Pôsobivý tip", "Údaj, ktorý obstojí na súde"], why: "Na rozhodnutie často stačí vedieť, či je odpoveď blízko 100, alebo blízko 10 000." },
    { q: "Srdce ti bije asi 70-krát za minútu. Koľko úderov je to približne za deň?", a: ["100 000", "10 000", "1 000 000", "4 000"], why: "70 × 60 × 24 = 100 800." },
    { q: "Niekto hovorí, že minulý rok prečítal 300 kníh po 300 strán. Koľko je to denne pri 40 stranách za hodinu?", a: ["Asi 6 hodín", "Asi 1 hodinu", "Asi 12 hodín", "Asi 20 minút"], why: "90 000 strán ÷ 40 = 2 250 hodín. Delené 365 je to o niečo viac než 6 hodín denne. Možné, ale zaslúži si to otázku." }
  ]
}
  },
  cases: {
"dry-rectangle": { title: "Suchý obdĺžnik",
  scene: ["Parkovisko, dvadsať minút po tretej. Od druhej do tretej vytrvalo pršalo a potom prestalo.", "Asfalt je všade tmavý a mokrý, okrem jedného čistého suchého obdĺžnika veľkého asi ako auto. Miesto je prázdne."],
  steps: [
    { q: "Roztrieď tvrdenia.", items: ["Obdĺžnik je suchý", "Parkovalo tu auto", "Ostatný asfalt je mokrý", "Vodič odchádzal v náhlení"], why: "Suchý a mokrý asfalt vidíš. Auto je veľmi dobrý úsudok, ale stále úsudok. Náhlenie nemá žiadnu oporu." },
    { q: "Kedy auto najpravdepodobnejšie odišlo?", a: ["Medzi treťou a dvadsať minút po tretej", "Tesne pred druhou, keď začalo pršať", "Asi o pol tretej", "Vôbec sa to nedá zúžiť"], why: "Keby odišlo počas dažďa, obdĺžnik by zmokol. Stálo tam teda už pred druhou, zostalo približne do tretej a o 15:20 bolo preč." },
    { q: "Ktorý údaj by tvoj záver preskúšal najlepšie?", a: ["Čas na kamere pri výjazde", "Značka auta", "Či má vodič dáždnik", "Aká mokrá je tráva"], why: "Kamera by mohla ukázať, že sa mýliš. Práve preto je to skutočná skúška." }] },
"pale-band": { title: "Svetlý prúžok",
  scene: ["Muž vo vlakovom kupé má opálené ruky. Okolo jeho ľavého prstenníka vedie úzky pás svetlejšej kože. Prsteň tam nie je.", "Pozerá sa z okna a hodinu nepovie ani slovo."],
  steps: [
    { q: "Roztrieď tvrdenia.", items: ["Na prste je svetlý prúžok", "Nedávno sa rozviedol", "Hodinu mlčí", "Je smutný"], why: "Svetlú kožu vidno a ticho počuť. Rozvod a smútok sú príbehy, a poriadne dramatické." },
    { q: "Čo svetlý prúžok podporuje najlepšie?", a: ["Na slnku tam často niečo nosil", "Jeho manželstvo sa nedávno skončilo", "Manželstvo pred tebou skrýva", "Obrúčku dnes stratil"], why: "Viac z tej stopy nevyťažíš. Prstene sa skladajú aj pri práci, športe, opuchu, oprave alebo čistení." },
    { q: "Prečo je „nedávno sa rozviedol“ taká lákavá odpoveď?", a: ["Vytvorí príbeh, ktorý vysvetlí všetko", "Je to jediné vysvetlenie svetlého prúžku", "Jeho mlčanie dokazuje, že je nešťastný", "Väčšina mužov, čo cestujú sami, je rozvedená"], why: "Živý príbeh pôsobí pravdepodobnejšie než nudný. Opýtaj sa, koľko iných vysvetlení by zanechalo rovnakú stopu." }] },
"flashing-clock": { title: "Blikajúce hodiny",
  scene: ["O 9:10 ráno prídeš na chatu. Digitálne hodiny pri posteli blikajú 2:40.", "V návode stojí: „Po výpadku prúdu začnú hodiny od 12:00 a blikajú, kým ich niekto nenastaví.“ Čas ukazujú po dvanástich hodinách, takže po 12:59 nasleduje 1:00. Keď už bežia, idú presne."],
  steps: [
    { q: "Kedy sa prúd vrátil?", a: ["O 6:30 ráno", "O 2:40 v noci", "O 23:50 predošlý večer", "O 9:10 ráno"], why: "Hodiny bežia od reštartu 2 hodiny a 40 minút. 9:10 mínus 2:40 je 6:30." },
    { q: "Čo vieš o tom, kedy prúd *vypadol*?", a: ["Len to, že pred 6:30", "Bolo to o polnoci", "Bolo to o 2:40", "Výpadok trval 2 hodiny a 40 minút"], why: "Hodiny počítajú od reštartu. O tom, ako dlho prúd nešiel, nehovoria nič." },
    { q: "Od ktorého skrytého predpokladu závisí čas 6:30?", a: ["Že ďalší výpadok už nenastal", "Že chata bola celú noc prázdna", "Že v posteli tú noc niekto spal", "Že to boli drahé hodiny"], why: "Každá dedukcia stojí na svojich predpokladoch. Ďalší výpadok by odpočet spustil odznova, takže 6:30 je čas *posledného* návratu prúdu." }] },
"broken-window": { title: "Sklo na terase",
  scene: ["Majiteľ domu hlási vlámanie. „Rozbili okno zo záhrady a vliezli dnu.“", "Takmer všetko sklo leží vonku, na terase. Na koberci je len pár črepín. Chýba notebook."],
  steps: [
    { q: "Roztrieď tvrdenia.", items: ["Väčšina skla je vonku", "Okno rozbili zvnútra", "Majiteľ hovorí, že zlodeji prišli zo záhrady", "Majiteľ klame"], why: "Že to majiteľ *povedal*, je pozorovanie. Či je to pravda, je samostatná otázka." },
    { q: "Čo naznačujú črepiny?", a: ["Hlavná sila prišla pravdepodobne zvnútra", "Hlavná sila prišla zo záhrady", "Sklo premiestnil vietor", "Vôbec nič"], why: "Väčšina skla zvyčajne letí v smere úderu, hoci časť padne späť. Obraz preto s výpoveďou majiteľa dobre nesedí." },
    { q: "Aký ďalší krok je najspravodlivejší?", a: ["Zistiť, čo iné by dostalo sklo von", "Obviniť majiteľa z poisťovacieho podvodu", "Sklo si nevšímať, lebo nič nedokazuje", "Sledovať, či majiteľovi nevidno klamstvo na tvári"], why: "Možno sa zlodej lámal von alebo niekto koberec pozametal. Nesúlad je dôvod overovať, ešte nie rozsudok." }] },
"newspapers": { title: "Štyri rána",
  scene: ["Je štvrtok popoludní. Do domu každé ráno nosia noviny.", "Na prahu ležia utorkové, stredajšie a štvrtkové. Cez okno vidíš pondelkové, otvorené na kuchynskom stole."],
  steps: [
    { q: "Kedy naposledy niekto vzal noviny dnu?", a: ["Po pondelkovej a pred utorkovou donáškou", "V utorok večer, keď prišiel majiteľ domov", "V nedeľu, deň pred pondelkovými novinami", "Vo štvrtok ráno"], why: "Pondelkové noviny sa dostali dnu a utorkové nie. To je tvoje časové okno." },
    { q: "Teraz roztrieď tieto.", items: ["Na prahu sú troje noviny", "Obyvateľ domu je na dovolenke", "Pondelkové noviny sú na stole", "Od utorka v dome nikto nebol"], why: "Niekto môže byť vnútri a nevládať alebo nechcieť prísť k dverám. Neprítomnosť je len jedno z vysvetlení." },
    { q: "Čo urobiť ako prvé?", a: ["Zaklopať, zavolať a opýtať sa suseda", "Usúdiť, že sú na dovolenke", "Noviny pozbierať a vziať si ich domov", "Vrátiť sa koncom budúceho týždňa"], why: "Ak je jedným z možných vysvetlení núdza, over ju ako prvú, aj keď nie je najpravdepodobnejšia." }] },
"three-colleagues": { title: "Jedna pravdivá veta",
  scene: ["Presne jeden z troch kolegov vzal posledný kľúč. Z troch viet nižšie je pravdivá presne jedna.", "Ana: „Vzal ho Ben.“\nBen: „Anina veta je nepravdivá.“\nCara: „Ja som ho nevzala.“"],
  steps: [
    { q: "Pozri sa na Anu a Bena. Čo musí platiť?", a: ["Jedna veta je pravdivá, druhá nepravdivá", "Obe ich vety sú pravdivé", "Obe ich vety sú nepravdivé", "Zatiaľ sa o nich nedá povedať nič"], why: "Ben tvrdí presne to, že Anina veta je nepravdivá. Ak je teda jej veta pravdivá, jeho je nepravdivá, a naopak." },
    { q: "Čo teda vieme o Carinej vete?", a: ["Je nepravdivá", "Je pravdivá", "Môže byť aj taká, aj taká", "Odporuje Aninej"], why: "Pravdivá je len jedna veta a tú už minula Ana alebo Ben." },
    { q: "Kto vzal kľúč?", a: ["Cara", "Ben", "Ana", "Nedá sa to určiť"], why: "„Ja som ho nevzala“ je nepravda, takže ho vzala Cara. Kontrola: Anina veta je nepravdivá, Benova pravdivá, Carina nepravdivá. Pravdivá je presne jedna." }] },
"left-hand": { title: "Tá druhá ruka",
  scene: ["Stôl v knižnici, človek, ktorý pri ňom sedí, si na chvíľu odskočil. Ucho hrnčeka smeruje doľava. Naľavo od otvoreného zošita leží pero.", "Písmo je mierne rozmazané, akoby po čerstvom atramente prešla ruka."],
  steps: [
    { q: "Ľavou rukou píše asi jeden človek z desiatich. Ako stôl prečítať najlepšie?", a: ["Ľaváctvo je teraz oveľa pravdepodobnejšie", "Ten človek je nepochybne ľavák", "Šanca je stále presne jedna k desiatim", "Ten človek je pravák"], why: "Každá stopa je sama osebe slabá, ale tri rovnakým smerom šancu poriadne zvýšia. Istotu stále nedajú." },
    { q: "Ktorá nová stopa by pridala najviac?", a: ["Nožnice pre ľavákov v peračníku", "Druhý hrnček s uchom doľava", "Ľavá topánka zodratá viac než pravá", "Knižka z knižnice o Leonardovi da Vincim"], why: "Nožnice pre ľavákov nenosí takmer žiadny pravák. Silná stopa je taká, ktorá by sa málokedy objavila, keby sa tvoj záver mýlil." },
    { q: "Kamarátka dodá: „Takže musí byť kreatívny.“ Čo je na tom zle?", a: ["Na stole pre to nie je žiadny dôkaz", "Kreatívni ľudia sú naopak väčšinou praváci", "Je to pravda, ale nezdvorilá", "Hrnček na stole to vyvracia"], why: "Jeden podložený záver nepožičia oporu ďalšiemu. Každý krok potrebuje vlastný dôkaz." }] },
"the-reading": { title: "Veštba na jarmoku",
  scene: ["Žena na jarmoku hovorí tvojmu kamarátovi: „Sklamal vás niekto blízky. Vidím J… alebo je to G?“ Kamarát zalapá po dychu: „Moja teta Jana!“ Žena prikývne. „Stále na vás dáva pozor.“", "Kamarát potom povie: „Vedela, ako sa volala moja teta.“"],
  steps: [
    { q: "Kto povedal meno Jana?", a: ["Tvoj kamarát", "Tá žena", "Vedeli ho obaja", "Nikto"], why: "Žena ponúkla dve bežné začiatočné písmená. Kamarát prehľadal vlastnú pamäť a zvyšok doplnil sám." },
    { q: "„Sklamal vás niekto blízky.“ Aký je to výrok?", a: ["Barnumov výrok, ktorý platí takmer o každom", "Konkrétna predpoveď, ktorá mohla ľahko zlyhať", "Dedukcia z dôkazov", "Zámerná lož"], why: "Pôsobí osobne, a pritom takmer nikoho nevylučuje." },
    { q: "Ako by sa dala schopnosť tej ženy spravodlivo preskúšať?", a: ["Nech napíše konkrétne tvrdenia, nedostane žiadnu reakciu, a potom spočítať zásahy", "Opýtať sa viacerých ľudí, ktorí boli s veštbou na jarmoku spokojní", "Požiadať ju, aby hovorila istejšie a povedala viac mien", "Pozrieť si ďalšiu veštbu a sledovať, či to klienta dojme"], why: "Odstráň spätnú väzbu, žiadaj konkrétne tvrdenia a počítaj všetko. Ak je to vedomosť, obstojí." }] },
"the-screening": { title: "Desať zlodejov",
  scene: ["Firma s 1 000 zamestnancami vie, že 10 z nich kradne. Kúpi si preverovací test.", "Test označí 90 % zlodejov. Omylom označí aj 10 % čestných ľudí. Tvoju kolegyňu Evu označil."],
  steps: [
    { q: "Koľko čestných ľudí test označí?", a: ["99", "10", "9", "90"], why: "Čestných zamestnancov je 990 a 10 % z 990 je 99." },
    { q: "Aká je len podľa testu šanca, že Eva kradne?", a: ["Asi 8 %", "Asi 90 %", "Asi 50 %", "Asi 1 %"], why: "Test označí 9 zlodejov a 99 čestných ľudí, spolu 108. 9 zo 108 je približne 8 %." },
    { q: "Čo by si z toho firma mala odniesť?", a: ["Označenie je dôvod hľadať ďalšie dôkazy", "Všetkých označených treba prepustiť", "Test firme nehovorí vôbec nič", "Neoznačení sú určite čestní"], why: "Označenie zvýšilo Evinu šancu z 1 % na približne 8 %. To je informácia, ale asi jedenásti z dvanástich označených sú nevinní. A jeden zlodej označený nebol." }] },
"nervous-witness": { title: "Nervózny svedok",
  scene: ["Pýtaš sa svedka na počasie, cestu a raňajky. Chytá sa za krk, odvracia pohľad a zakoktáva sa.", "Potom sa opýtaš, kde bol v piatok večer. Chytá sa za krk, odvracia pohľad a zakoktáva sa."],
  steps: [
    { q: "Čo ti jeho správanie hovorí o piatkovej odpovedi?", a: ["Nič; robí to aj pri neškodných otázkach", "O piatku klame, o raňajkách nie", "O piatkovom večere hovorí pravdu", "Je vinný z niečoho iného"], why: "Správanie sa s otázkou nezmenilo, takže o otázke nemôže nič povedať." },
    { q: "Čo keby pri otázke na piatok náhle stíchol a znehybnel? Čo by to ukázalo?", a: ["Že sa niečo zmenilo, ale nie prečo", "Že o piatkovom večere klame", "Že je pokojný a nemá čo skrývať", "Že si túto odpoveď nacvičil"], why: "Zmena ti povie, kam sa pozrieť, nie čo tam nájdeš. Neverbálne znaky klamania sú slabé a nespoľahlivé." },
    { q: "Ako zistíš, kde v piatok bol?", a: ["Vypýtaš si detaily, ktoré sa dajú overiť", "Zopakuješ otázku hlasnejšie a pomalšie", "Spočítaš, ako často sa chytí za krk", "Povieš mu, že vieš, že klame"], why: "Vec môže rozhodnúť lístok, správa alebo iný človek. Krk nie." }] },
"one-way-tracks": { title: "Jedným smerom",
  scene: ["Horská chata, sedem hodín ráno. Do desiatej večer snežilo, potom ostala jasná obloha a bezvetrie.", "Od cesty k dverám chaty vedie jeden rad stôp. Smerom preč nevedú žiadne."],
  steps: [
    { q: "Roztrieď tvrdenia.", items: ["K dverám vedie jeden rad stôp", "Niekto prišiel po desiatej večer", "Od dverí nevedú žiadne stopy", "Vnútri niekto spí"], why: "Stopy vidno. Čas príchodu vyplýva zo snehu a je to silný úsudok. Spánok je len tip." },
    { q: "Prečo sa dá povedať, že ten človek prišiel po desiatej?", a: ["Padajúci sneh by staršie stopy zakryl", "Na horskú chatu ľudia zvyčajne prichádzajú neskoro", "Dvere chaty sú zatvorené", "Stopy vedú k dverám, a nie od nich"], why: "Sneh funguje ako hodiny. Všetko, čo je na ňom, je mladšie než koniec sneženia." },
    { q: "„Vnútri je teda presne jeden človek.“ Čo je na tom zle?", a: ["Iní mohli byť vnútri už predtým", "Jeden človek by dvere neotvoril", "Stopy ti nikdy nič nepovedia", "Ten človek musel odísť oknom"], why: "Stopy hovoria o príchodoch po desiatej. O tých, čo už boli vnútri, nehovoria nič." }] },
"sunrise-photo": { title: "Fotka východu slnka",
  scene: ["Kolega tvrdí, že v piatok na úsvite bol v Prahe, a ukáže ti fotku: „Raňajky pri východe slnka.“ Vznikla na strešnej terase.", "Na mape nájdeš terasu aj kostolnú vežu z fotky. Fotoaparát mieril na sever. Tiene stoličiek sú dlhé a padajú doprava."],
  steps: [
    { q: "Fotoaparát mieri na sever. Ktorým smerom padajú tiene?", a: ["Na východ", "Na západ", "Na sever", "Na juh"], why: "Keď stojíš tvárou na sever, pravá ruka ti ukazuje na východ." },
    { q: "Kedy teda fotka vznikla?", a: ["Večer", "Pri východe slnka", "Na poludnie", "O polnoci"], why: "Tiene padajú smerom od Slnka. Ak ukazujú na východ, Slnko je na západe, a dlhé tiene znamenajú, že je nízko." },
    { q: "Čo by bolo najspravodlivejšie povedať?", a: ["„To vyzerá ako večerné svetlo. Je to správna fotka?“", "„Toto dokazuje, že si v Prahe vôbec nebol.“", "„Klameš a viem to dokázať na mape.“", "„Aký zločin sa týmto snažíš zakryť?“"], why: "Na fotke nie je východ slnka. Prečo to kolega povedal, je otvorené: omyl, zrkadlovo otočená snímka, žart alebo lož." }] },
"fast-drive": { title: "Deväťdesiatšesť kilometrov",
  scene: ["Pondelok večer. Kamera pri bráne ukazuje, ako auto pána Halea odchádza z firmy o 18:10. Čerpacia stanica vzdialená 96 kilometrov ho má na kamere o 18:50. Cesta vedie cez dediny a nikde sa nesmie ísť viac než 90.", "Obe kamery tlačia čas priamo do obrazu. V noci predtým sa hodiny v krajine posunuli o hodinu dopredu."],
  steps: [
    { q: "Aká priemerná rýchlosť vychádza z oboch časov?", a: ["144 km/h", "96 km/h", "72 km/h", "120 km/h"], why: "96 kilometrov za 40 minút. To je 2,4 kilometra za minútu, teda 144 za hodinu. Na takej ceste sa tomu ťažko verí." },
    { q: "Aké je najlepšie nudné vysvetlenie?", a: ["Hodiny na čerpacej stanici nikto neposunul", "Má pretekárske auto, o ktorom nikto nevie", "V druhom aute šiel jeho brat, dvojča", "V noci je cesta kratšia"], why: "Zabudnuté hodiny by ukazovali 18:50, keď bolo v skutočnosti 19:50. Za čudným výsledkom je často prístroj." },
    { q: "Ak je to tak, ako rýchlo šiel v priemere?", a: ["Asi 58 km/h", "Asi 90 km/h", "Asi 144 km/h", "Asi 40 km/h"], why: "Od 18:10 do 19:50 je 100 minút. 96 kilometrov za 100 minút je 57,6 km/h, a to na tú cestu sedí." },
    { q: "Ako sa dajú tie hodiny overiť?", a: ["Porovnať ich s časom platby kartou", "Opýtať sa pána Halea, ako rýchlo zvyčajne jazdí", "Prejsť celú cestu rýchlosťou 144 km/h", "Pozrieť sa na farbu auta na snímke"], why: "Čas platby určuje banka, nie kamera. Rozhodnú nezávislé hodiny." }] },
"theater-note": { title: "Stretneme sa v divadle",
  scene: ["Na stole v londýnskej kancelárii leží nepodpísaný odkaz: „Meet me at the theater on 11/13. Bring the gray folder.“ Po slovensky: Stretneme sa v divadle 13. 11. Prines sivý fascikel.", "Pracuje tu dvanásť ľudí. Dvaja z nich vyrastali v Spojených štátoch. Britský pravopis je „theatre“ a „grey“, americký „theater“ a „gray“."],
  steps: [
    { q: "Roztrieď tvrdenia.", items: ["V odkaze je napísané „gray“", "Pisateľ používa americký pravopis zo zvyku", "Dátum je napísaný ako 11/13", "Napísal ho jeden z tých dvoch Američanov"], why: "Slová sú na papieri. Zvyk a autorstvo sú závery a ten druhý je oveľa odvážnejší než prvý." },
    { q: "Ktoré vysvetlenie ešte nie je vylúčené?", a: ["Niekto Američana napodobňuje", "Odkaz vznikol v roku 1311", "Pisateľ nevie napísať správne ani slovo", "Divadlo je už roky zatvorené"], why: "Štýl sa dá napodobniť. Keď stopa ukazuje na jednu skupinu až priveľmi pekne, opýtaj sa, komu by to prospelo." },
    { q: "Ktoré porovnanie by pomohlo najviac?", a: ["Staršie odkazy a správy všetkých dvanástich", "Reakcie oboch Američanov, keď im odkaz ukážeš", "Rukopis jedného Američana", "Cena papiera"], why: "Porovnaj všetkých možných pisateľov. Ak „gray“ píše päť z nich, stopa sa scvrkne." }] },
"silent-log": { title: "Mlčiace dvere",
  scene: ["V piatok o 18:02 zamkne obchod posledný zamestnanec. V pondelok o 7:55 ho majiteľ otvorí. Pokladnička je prázdna.", "Alarm zaznamenáva každé otvorenie jediných dverí. Medzi piatkom 18:02 a pondelkom 7:55 nie je žiadny záznam."],
  steps: [
    { q: "Ak je záznam úplný, čo ti to ticho hovorí?", a: ["Cez víkend dvere nikto nepoužil", "Peniaze v pokladničke nikdy neboli", "Vzal ich majiteľ", "Alarm bol zapnutý"], why: "Záznam, ktorý by otvorenie ukázal, neukazuje žiadne. Taká neprítomnosť je skutočný dôkaz, kým záznam funguje." },
    { q: "Ktoré vysvetlenie s úplným záznamom *nesedí*?", a: ["Zlodej prišiel v sobotu dverami", "Peniaze niekto vzal v piatok pred 18:02", "Niekto sa pred zatvorením schoval vnútri a odišiel po 7:55", "Majiteľ sa mýli v tom, koľko tam bolo"], why: "Ostatné tri nepotrebujú, aby sa dvere cez víkend otvorili." },
    { q: "Čo preveriť skôr než čokoľvek iné?", a: ["Či systém otvorenie naozaj zaznamená", "Či posledný odchádzajúci zamestnanec nemá dlhy", "Či susedia nepočuli hluk", "Či je pokladnička stará"], why: "Všetko stojí na zázname. Otvor dvere, pozri sa do záznamu a zisti, či sa dajú položky vymazať." }] },
"four-rooms": { title: "Štyri izby",
  scene: ["Adam, Bela, Cyril a Dana majú každý jednu izbu v rade, očíslované sú zľava doprava 1 až 4.", "Vieš tri veci. Dana nie je na žiadnom kraji. Adamova izba je hneď napravo od Daninej. Bela je niekde naľavo od Cyrila.", "V noci sa v izbe 4 niekto hlasno hádal."],
  steps: [
    { q: "Čiu izbu už poznáš s istotou?", a: ["Belinu", "Adamovu", "Cyrilovu", "Ničiu"], why: "Dana je v 2 alebo v 3. Ak je v 2, Adam je v 3 a Bela s Cyrilom majú 1 a 4. Ak je v 3, Adam je v 4 a Bela s Cyrilom majú 1 a 2. Bela je v oboch prípadoch v izbe 1." },
    { q: "Kto môže byť v izbe 4?", a: ["Adam alebo Cyril", "Len Adam", "Len Cyril", "Ktokoľvek zo štvorice"], why: "Možné sú dve usporiadania: Bela, Dana, Adam, Cyril a Bela, Cyril, Dana, Adam." },
    { q: "Cyril hovorí, že jeho izba je hneď vedľa Daninej, a je to overené. Kto má izbu 4?", a: ["Adam", "Cyril", "Dana", "Stále je to otvorené"], why: "Cyrila vedľa Dany má len druhé usporiadanie: Bela, Cyril, Dana, Adam." },
    { q: "Dokazuje to, že sa hádal Adam?", a: ["Nie, len to, že hádka bola v jeho izbe", "Áno, lebo v jeho izbe nemohol byť nikto iný", "Áno, lebo bol hlučný", "Nie, lebo Adam je tichý muž"], why: "Vieš už, čia je to izba. Kto v nej bol v tú noc, je nová otázka a potrebuje nové dôkazy." }] },
"two-interviews": { title: "Dva výsluchy",
  scene: ["Ten istý svedok hovorí s dvoma vyšetrovateľmi. Prvý sa pýta: „Ako rýchlo išla tá modrá dodávka, keď odtiaľ vyrazila?“", "Druhý povie: „Povedzte mi od začiatku, čo ste videli.“ Potom čaká. Svedok hovorí: „Odišla dodávka. Bola tma, myslím, že bola zelená alebo sivá.“"],
  steps: [
    { q: "Vieš, čo zaznelo v oboch rozhovoroch. Roztrieď tvrdenia.", items: ["Prvý vyšetrovateľ použil slovo „modrá“", "Dodávka bola modrá", "Svedok povedal „zelená alebo sivá“", "Svedok je nespoľahlivý"], why: "Čo zaznelo, je pozorovanie. Skutočná farba nie. A neistota v tme je čestná, nie nespoľahlivá." },
    { q: "Čo je zle na prvej otázke?", a: ["Už obsahuje farbu a rýchlosť", "Na poriadny policajný výsluch je prikrátka", "Je priveľmi otvorená na odpoveď", "Je nezdvorilá"], why: "„Modrá“ a „vyrazila“ pochádzajú od vyšetrovateľa. Svedok ich môže prevziať a ani si to nevšimnúť." },
    { q: "Čo by sa mal druhý vyšetrovateľ opýtať ďalej?", a: ["„Povedzte mi o tej dodávke viac.“", "„Takže bola zelená?“", "„Nebola modrá?“", "„Prečo ste si taký neistý?“"], why: "Drží sa témy a nič nepridáva. Vedú slová samotného svedka." }] },
"speed-sign": { title: "Značka, ktorá zabrala",
  scene: ["Mesto má 60 križovatiek. Na tej najhoršej bolo vlani 12 nehôd, na priemernej 5. Mesto tam dalo výstražnú značku.", "Tento rok tam bolo 8 nehôd. Primátorka vyhlási: „Značka znížila nehodovosť o tretinu.“"],
  steps: [
    { q: "Čo iné by mohlo vysvetliť pokles z 12 na 8?", a: ["Vlaňajšok bol sčasti smola", "Nič, lebo tretina je veľa", "Mesto muselo nesprávne počítať", "Vodiči výstražné značky nečítajú"], why: "Križovatku vybrali práve *preto*, že jej rok bol extrémny. Po extrémnom roku je pravdepodobný bežnejší, so značkou aj bez nej." },
    { q: "Ktoré porovnanie by ti povedalo najviac?", a: ["Iné veľmi zlé križovatky, ktoré značku nedostali", "Najlepšia križovatka v meste", "Tá istá križovatka počas jediného týždňa", "Názor vodičov"], why: "Boli rovnako extrémne. Ak sa bez značky zlepšili o rovnako veľa, zásluhy značke nepatria." },
    { q: "Čo môže primátorka dnes poctivo povedať?", a: ["„Nehôd ubudlo. Zatiaľ nevieme prečo.“", "„Značka zabránila štyrom nehodám.“", "„Značka je mrhanie verejnými peniazmi.“", "„Túto značku potrebuje všetkých 60 križovatiek.“"], why: "Pokles je fakt. Jeho príčina je stále otvorená, a to oboma smermi." }] },
"two-hospitals": { title: "Dve nemocnice",
  scene: ["Tvoj priateľ potrebuje operáciu. Na webe stojí: Severná nemocnica 73 % úspešných, Južná nemocnica 92 % úspešných. „Jasné, že Južná,“ povie priateľ.", "Nájdeš podrobnosti. Severná: 900 ťažkých prípadov, 630 úspešných; 100 ľahkých prípadov, 98 úspešných.\nJužná: 100 ťažkých prípadov, 60 úspešných; 900 ľahkých prípadov, 855 úspešných."],
  steps: [
    { q: "Ktorá nemocnica si vedie lepšie pri *ťažkých* prípadoch?", a: ["Severná, 70 % oproti 60 %", "Južná, 92 % oproti 73 %", "Južná, 60 % oproti 70 %", "Sú na tom rovnako"], why: "630 z 900 je 70 %. 60 zo 100 je 60 %." },
    { q: "A pri *ľahkých* prípadoch?", a: ["Severná, 98 % oproti 95 %", "Južná, 95 % oproti 90 %", "Južná, 92 % oproti 73 %", "Sú na tom rovnako"], why: "98 zo 100 je 98 %. 855 z 900 je 95 %. Severná vedie v oboch skupinách." },
    { q: "Prečo Severná celkovo vyzerá horšie?", a: ["Prijíma oveľa viac ťažkých prípadov", "Jej lekári majú menej skúseností", "Web niektoré prípady započítal dvakrát", "Celkovo lieči menej ľudí"], why: "V Severnej je ťažký prípad deväť pacientov z desiatich, v Južnej len jeden z desiatich. Súčty porovnávajú pacientov, nie lekárov." },
    { q: "Čo treba mať stále na pamäti?", a: ["Dve skupiny sú malé, takže svoje robí aj náhoda", "Percentá vždy klamú, takže ich treba ignorovať", "Správnu odpoveď dá vždy väčší súčet", "Nič, lebo Severná je už preukázateľne lepšia"], why: "Malé skupiny kolíšu viac. Podľa týchto čísel je Severná lepšia stávka, a stále je to stávka." }] },
"the-match": { title: "Jeden z desaťtisíc",
  scene: ["Stopa po vlámaní sa zhoduje s 1 človekom z 10 000. Mesto má 500 000 obyvateľov a môžeš predpokladať, že zlodej je jedným z nich.", "Polícia porovná stopu s databázou obyvateľov a nájde zhodu: pán Orlov. S prípadom ho nespája nič iné. Noviny napíšu: „Šanca, že je nevinný, je len 1 k 10 000.“"],
  steps: [
    { q: "Približne koľko nevinných obyvateľov by sa so stopou zhodovalo?", a: ["50", "1", "500", "5"], why: "500 000 delené 10 000 je 50." },
    { q: "Okrem zhody nie je nič. Aké pravdepodobné je, že stopu zanechal pán Orlov?", a: ["Asi 2 %", "Asi 99,99 %", "Asi 50 %", "Presne 0 %"], why: "Je jedným z asi 51 ľudí, ktorí sa zhodujú: zlodej a približne 50 ďalších. 1 z 51 sú asi 2 %." },
    { q: "Čo si noviny poplietli?", a: ["Aká vzácna je zhoda a aká pravdepodobná je nevina", "Aké veľké je mesto a aká veľká je krajina", "Čo je stopa a čo je svedok", "Čo je krádež a čo je vlámanie"], why: "„Zhodoval by sa 1 z 10 000 nevinných ľudí“ nie je to isté ako „nevinný je 1 z 10 000 ľudí, ktorí sa zhodujú“. Toto je prokurátorov omyl." },
    { q: "Ktoré zistenie by obraz zmenilo najviac?", a: ["Ukradnuté veci z vlámania v jeho byte", "Pri výsluchu vyzerá veľmi nervózne", "V tú noc bol sám doma, bez alibi", "Býva v tom istom meste"], why: "Tie veci by nemal takmer nikto z ostatných 50 ľudí. Nervóznych ľudí a ľudí, čo sú sami doma, sú tisíce." }] }
  },
  notes: {
"thunder": ["Obloha", "Vidíš blesk a o 9 sekúnd počuješ hrom. Ako ďaleko udrel?", "Asi 3 km. Zvuk potrebuje na kilometer približne 3 sekundy. Do vzdialenosti asi 10 km ti už hrozí nebezpečenstvo, tak choď dnu."],
"moon-side": ["Obloha", "Na severnej pologuli svieti pravá polovica Mesiaca. Dorastá, alebo ubúda?", "Dorastá. Svetlo vpravo znamená, že dorastá (tvar písmena D), svetlo vľavo, že cúva (tvar písmena C). Na južnej pologuli je to naopak."],
"full-moon": ["Obloha", "Svedok videl pri západe slnka vysoko na oblohe vychádzať Mesiac v splne. Čo je na tom čudné?", "Mesiac v splne okolo západu slnka práve *vychádza*, a to na opačnej strane oblohy než Slnko. Vtedy je nízko nad obzorom, nie vysoko."],
"quarter-moon": ["Obloha", "Približne kedy zapadá Mesiac v prvej štvrti?", "Okolo polnoci. Vychádza okolo poludnia a najvyššie je okolo západu slnka. Presné časy sa menia podľa ročného obdobia a miesta."],
"polaris": ["Obloha", "Ako ti Severka prezradí zemepisnú šírku?", "Jej výška nad obzorom v stupňoch je približne tvoja zemepisná šírka. Na 48° severnej šírky stojí asi 48° vysoko."],
"sun-speed": ["Obloha", "O koľko sa Slnko po oblohe zdanlivo posunie za hodinu?", "Asi o 15 stupňov, lebo Zem sa otočí o 360° za 24 hodín."],
"fist": ["Obloha", "Ako odmeriaš 10 stupňov bez akéhokoľvek nástroja?", "Tvoja päsť pri vystretej ruke zakryje približne 10°. Šírka malíčka zakryje asi 1°. Dve päste medzi Slnkom a obzorom znamenajú pri rovníku o niečo viac než hodinu svetla a ďalej od neho ešte viac."],
"sunrise-east": ["Obloha", "Vychádza Slnko presne na východe?", "Len okolo rovnodennosti v marci a septembri. V lete na severnej pologuli vychádza severnejšie od východu, v zime južnejšie."],
"noon-shadow": ["Obloha", "Kam ukazuje severne od trópov tvoj tieň, keď je najkratší?", "Na sever. Najkratší je na pravé poludnie, a to sa od 12:00 na hodinách často líši, najmä počas letného času."],
"dew": ["Obloha", "Ráno je tráva celá mokrá, ale cesta suchá. Pršalo?", "Pravdepodobne nie. Vyzerá to na rosu, ktorá vzniká za jasných a tichých nocí, keď sa povrchy ako tráva rýchlo ochladia. Dážď by zmáčal aj cestu."],
"horizon": ["Vzdialenosti", "Ako ďaleko je obzor, keď stojíš na pláži?", "Len asi 5 km. Pre oči vo výške h metrov nad morom je vzdialenosť približne 3,6 × √h kilometrov."],
"walk": ["Vzdialenosti", "Ako ďaleko prejde človek pešo za 10 minút?", "Asi 800 metrov pri bežnom tempe 5 km/h. Hodí sa to na overenie, či je niečí časový plán možný."],
"speed": ["Vzdialenosti", "Auto ide 90 km/h. Koľko metrov prejde za jednu sekundu?", "25. Kilometre za hodinu vydeľ číslom 3,6 a dostaneš metre za sekundu."],
"tyre": ["Predmety", "Posledné štyri číslice kódu DOT na pneumatike sú 2319. Čo znamenajú?", "Pneumatiku vyrobili v 23. týždni roku 2019. Pri pneumatikách vyrobených od roku 2000 je to najprv týždeň, potom rok."],
"barcode": ["Predmety", "Ukazuje začiatok čiarového kódu, kde výrobok vyrobili?", "Nie. Ukazuje, ktorá organizácia GS1 číslo pridelila. Samotný výrobok môže pochádzať odkiaľkoľvek."],
"fuel": ["Predmety", "Ako zo sedadla vodiča zistíš, na ktorej strane je nádrž?", "V mnohých moderných autách na ňu ukazuje malá šípka vedľa symbolu paliva na ukazovateli."],
"card": ["Predmety", "Načo je posledná číslica čísla platobnej karty?", "Je to kontrolná číslica vypočítaná z ostatných podľa Luhnovho vzorca. Zachytí väčšinu preklepov. Nedokazuje, že karta je pravá."],
"runway": ["Predmety", "Dráha na letisku má číslo 27. Ktorým smerom sa pozeráš, keď na ňu pristávaš?", "Približne na západ. Číslo je magnetický kurz vydelený desiatimi a zaokrúhlený, takže 27 znamená asi 270°."],
"aircraft": ["Predmety", "V noci vidíš na lietadle červené svetlo vľavo a zelené vpravo. Letí k tebe, alebo od teba?", "Od teba. Červené má na ľavom krídle a zelené na pravom. Keby letelo k tebe, boli by naopak."],
"left-handed": ["Ľudia", "Aká časť ľudí sú ľaváci?", "Asi 10,6 % podľa metaanalýzy z roku 2020, ktorá zahŕňala viac než 2 milióny ľudí. Číslo sa mení podľa toho, ako sa ľaváctvo meria."],
"birthday": ["Čísla", "Koľko ľudí musí byť v miestnosti, aby bola šanca, že dvaja majú narodeniny v ten istý deň, vyššia než polovičná?", "Len 23. Tvoria 253 rôznych dvojíc. Náhodné zhody sú častejšie, než sa zdá."],
"rule72": ["Čísla", "Peniaze rastú o 6 % ročne. Za ako dlho sa zdvojnásobia?", "Asi za 12 rokov. Číslo 72 vydeľ percentami. Je to približný výpočet, ktorý dobre funguje pri miernych úrokoch."],
"million": ["Čísla", "Ako dlho trvá milión sekúnd? A miliarda?", "Milión je asi 11 a pol dňa. Miliarda je takmer 32 rokov."],
"percent-back": ["Čísla", "Cena stúpne o 50 % a potom klesne o 50 %. Kde skončí?", "Na 75 % začiatku. Zo 100 je 150 a polovica zo 150 je 75. Percentá sa vždy počítajú z nejakého základu, tak sa pýtaj, z ktorého."],
"moon-south": ["Obloha", "V Európe stojí Mesiac v splne najvyššie. Ktorým smerom sa pozeráš a koľko je približne hodín?", "Na juh, okolo polnoci (v letnom čase o hodinu neskôr). Mesiac v splne je oproti Slnku, takže stojí tam, kde bolo Slnko na poludnie."],
"planet": ["Obloha", "Jedna jasná „hviezda“ svieti pokojne, kým ostatné sa trblietajú. Čo to asi je?", "Planéta. Hviezda je len svetelný bod, takže ju pohyb vzduchu ľahko rozkolíše. Planéta je maličký kotúčik a chvenie sa na ňom spriemeruje."],
"dish": ["Vzdialenosti", "Blúdiš v európskom meste a vidíš rady parabol. Čo ti prezradia?", "Približne to, kde je juh. Televízne satelity stoja nad rovníkom, takže paraboly v Európe mieria približne na juh."],
"braking": ["Vzdialenosti", "Auto ide dvakrát rýchlejšie. Koľkokrát dlhšia je jeho brzdná dráha?", "Asi štyrikrát, lebo energia rastie s druhou mocninou rýchlosti. Dráha, ktorú prejde, kým vodič zareaguje, sa len zdvojnásobí."],
"paper": ["Predmety", "List je napísaný na bežnom papieri A4. Koľko váži jeden hárok?", "5 gramov. Bežný papier má 80 gramov na meter štvorcový a A4 je šestnástina metra štvorcového. Štyri hárky teda vážia 20 gramov bez obálky."],
"iban": ["Predmety", "Čo ti prezradia prvé dve písmená čísla IBAN?", "Krajinu, v ktorej je účet vedený, napríklad SK pre Slovensko alebo DE pre Nemecko. O štátnej príslušnosti majiteľa nehovoria nič."],
"footprint": ["Ľudia", "Odtlačok bosej nohy je dlhý 27 cm. Aký vysoký je približne ten človek?", "Okolo 180 cm. Dĺžka chodidla sa často berie ako asi 15 % výšky. Je to hrubá pomôcka s chybou niekoľkých centimetrov a odtlačok topánky je dlhší než chodidlo."],
"benford": ["Čísla", "Ako často je v mnohých skutočných zoznamoch čísel, napríklad vo faktúrach alebo počtoch obyvateľov, prvou číslicou 1?", "Asi v 30 % prípadov, a 9 v menej než 5 %. Je to Benfordov zákon. Vymyslené čísla ho často porušujú, takže audítorom napovie, kam sa pozrieť bližšie. Nehodí sa na každý druh údajov."],
"doomsday": ["Čísla", "Čo majú spoločné dni 4. 4., 6. 6., 8. 8., 10. 10. a 12. 12.?", "V danom roku pripadnú všetky na ten istý deň v týždni. Ak poznáš jeden z nich, väčšinu ostatných dátumov si vypočítaš v hlave."],
"next-year": ["Čísla", "Tento rok máš narodeniny v pondelok. Ktorý deň to bude o rok?", "Utorok, lebo 365 dní je 52 týždňov a jeden deň. Ak medzi oboma narodeninami leží 29. február, je to streda."],
"fahrenheit": ["Čísla", "Američan hovorí, že je 70 stupňov. Ako to prepočítaš v hlave?", "Odčítaj 30 a vydeľ dvomi: asi 20 °C. Presná hodnota je 21,1 °C. Pri bežnom počasí táto skratka funguje dobre."],
"points": ["Čísla", "Podpora strany stúpne z 10 % na 15 %. Je to o 5 %, alebo o 50 % viac?", "Je to o 5 percentuálnych *bodov* a o 50 % viac. Správne je oboje, tak si over, čo si vybral titulok."]
  }
};
