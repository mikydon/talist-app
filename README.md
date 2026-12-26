# Talist

Learn to notice more, doubt better and reason from evidence.

Talist is a free personal learning app about psychology, human behaviour, critical thinking and deduction. It is built mobile first, works offline and keeps your progress on your own device.

**Live app:** https://mikydon.github.io/talist-app/

## What is inside

| Section | What it does |
| --- | --- |
| **Home** | Level, knowledge map, the lesson to continue, today's three activities, recent activity |
| **Explore** | 34 lessons on one path in four stages: Notice, Doubt yourself, Read people, Reason. Search, filters and saved lessons |
| **Practice** | *Observe* (memorise a tray of objects), *Memory* (five exercises: names and faces, routes, numbers, spotting a change, a witness statement), *Case files* (20 scenes you can look around in: observation or inference, then a conclusion), *Recall* (spaced repetition of field notes and key terms), *Quiz* (102 questions, missed ones first) |
| **Progress** | XP, accuracy, streak, map, progress by field, ten-week activity, achievements |
| **Settings** | Language, your name, backup and restore, app version and updates. The gear on Home and Progress; on a tablet it is in the side bar |

## Open it

- **On the web:** use the live link. On Android, open Chrome's menu and choose **Add to Home screen** to use it like an app, offline too.
- **From a ZIP:** choose **Code → Download ZIP**, extract *the whole folder*, then double-click `index.html`.

There is nothing to install or build.

## Phone, tablet, computer

One app, laid out by the width of the window. Rotating the device keeps what you were doing.

| Width | Layout |
| --- | --- |
| under 600 px | Phone: one column, menu at the bottom |
| from 600 px | Menu on the left edge, larger exercises |
| from 760 px | Upright tablet: two columns, each stage beside its lessons |
| from 960 px | Tablet on its side and computer: the whole path beside the lesson, the scene beside the questions, the tray beside its clock |

## Updates

Talist looks for a new version when it starts, when you come back to it after half an hour, and when you tap **Settings → Check for updates**. The new version is downloaded in the background, whole, while the old one keeps working. Then Home shows a card:

- **Update now** switches to it at once.
- **Later** hides the card. The new version starts by itself the next time you open Talist.

An exercise in progress is never interrupted, and saved progress stays. After an update, Home offers **See what's new** once. If you open `index.html` from a folder, there is nothing to update from, so the button is not shown; download the new ZIP instead.

**To release a version:** add an entry at the top of `js/news.js`, set the same number in `VERSION` in `sw.js`, and push to `main`. The deploy stops if the two numbers differ. A push without a new number still reaches everyone, quietly and without a card.

## How XP works

XP rewards learning, not repeated clicking.

| Activity | XP |
| --- | --- |
| Completing a lesson (all three questions answered correctly) | 20, once |
| A question | 10 if right the first time, 5 if learned later, once |
| A case step solved at the first try | 10; replays pay only for improvement |
| Observation, per right answer | 3, first three rounds a day |
| A memory round | up to 12, first three rounds a day |
| A recalled card | 2, only when it is due |

## Content rules

- Every lesson names its sources and has a "Know the limits" section.
- Popular claims that failed or weakened under testing are described that way, for example in the lessons on cognitive dissonance and lie detection.
- Case files are invented scenes. They are exercises, not real events.
- Memory exercises teach techniques. The app says openly that memory training has not been shown to raise other abilities.
- A case picture shows only what the text says and never gives the answer away. A figure with invented shapes says so in its caption.
- A number goes into a lesson only after it has been checked against a source.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell |
| `css/talist.css` | The complete design system |
| `js/content-lessons.js` | Lessons, questions and sources |
| `js/content-practice.js` | Case files, field notes, level names |
| `js/pictures.js` | Descriptions of the case pictures, and the figures in lessons |
| `pictures/` | One picture for every case, named after its `id`, and the four scenes of the memory palace |
| `tools/pictures/` | The Blender scenes behind the pictures. The app doesn't need them |
| `js/memory.js` | The five memory exercises |
| `js/news.js` | Versions and what is new in them; the first entry is the version of the app |
| `js/sk.js` | Everything in Slovak: interface, grammar of generated sentences, lessons, cases, notes, news |
| `js/lang.js` | Picks the language and puts the Slovak texts in place |
| `js/space.js` | Look around inside a case picture (WebGL) |
| `spaces/` | The view around each case, 95° to both sides. Named after the case `id` and a version number, which is also in `js/space.js` |
| `js/update.js` | Finds, announces and starts a new version |
| `js/store.js` | Saved progress, XP, streaks, spaced repetition, migration from the first version |
| `js/art.js` | Icons, knowledge map, observation objects |
| `js/app.js` | Screens and interaction |
| `sw.js`, `manifest.webmanifest` | Offline use, installation, the download of new versions |

To add a lesson, copy a block in `js/content-lessons.js` and edit it. The correct answer is always written first; the app shuffles the order. Never change an existing `id`, because saved progress refers to it. The knowledge map places new lessons by itself. A new lesson can get its own icon in `js/art.js`, and a new case its picture in `pictures/`. When you add a new file, list it in `sw.js` too.

**Languages.** Talist speaks English and Slovak. It follows the device and can be switched in Settings. English is written in the code and content files; `js/sk.js` holds the Slovak, matched by `id` or by order, with the correct answer first as well. A text without a translation appears in English, so add both when you write something new.

### Drawing a picture

1. **Look first.** Find photographs of the real thing before you model it: the pose, the grip, the building, the object. For a person doing something (holding a phone, swinging a golf club) look at how the joints, the hands and the weight are placed, from more than one side. Never pose a body from memory.
2. **Build it.** `people.py` moves arms and fingers the way joints do and prints `IMPOSSIBLE` when a pose goes past what a person can do. `houses.py` builds town houses.
3. **Check the touch.** What a hand holds must lie against the skin of the fingers. `contact()` in `people.py` measures the gap in millimetres.
4. **Look again** at full size, next to the photographs. Use photographs as a reference only; nothing from them goes into the app.
5. **Build what is around it** in `spaces.py`. It must not decide the case or contradict its text. Check the finished view in close-up: gaps between pieces of ground, two faces at the same height (they render black) and light through the corners of a room only show at full size.

## Privacy

No account, no analytics, no server. Progress lives in the browser's storage on your device. Use **Settings → Save backup** before you switch devices or clear browser data.

## Next

1. Feedback on this version, then release `v1.0.0`.
2. More lessons and harder cases.
3. Android package (APK) made from the same app.

## Licences

The fonts Hanken Grotesk and Literata are used under the SIL Open Font License (see `fonts/`).

The scenes in the case pictures were made for Talist. They contain free CC0 models: people, clothes and hair from [MakeHuman](http://www.makehumancommunity.org), vehicles by [rgsdev](https://opengameart.org/content/free-low-poly-vehicles-pack) and some of the furniture by [Quaternius](https://opengameart.org/content/lowpoly-house-interior-pack). CC0 asks for no credit; they get it anyway. The handwriting is set in Homemade Apple and Nothing You Could Do from Google Fonts. The models are not stored here; `tools/pictures/models.py` downloads them. The houses, the hands and the snow were modelled after photographs from [Poly Haven](https://polyhaven.com), [ambientCG](https://ambientcg.com), [WordPress Photos](https://wordpress.org/photos/) and [Pakutaso](https://www.pakutaso.com/en/) and after the [normal range of human joints](https://www.physio-pedia.com/Range_of_Motion_Normative_Values).
