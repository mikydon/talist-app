# Talist

Learn to notice more, doubt better and reason from evidence.

Talist is a free personal learning app about psychology, human behaviour, critical thinking and deduction. It is built mobile first, works offline and keeps your progress on your own device.

**Live app:** https://mikydon.github.io/talist-app/

## What is inside

| Section | What it does |
| --- | --- |
| **Home** | Level, knowledge map, the lesson to continue, today's three activities, recent activity |
| **Explore** | 22 lessons on one path in four stages: Notice, Doubt yourself, Read people, Reason. Search, filters and saved lessons |
| **Practice** | *Observe* (memorise a tray of objects), *Memory* (five exercises: names and faces, routes, numbers, spotting a change, a witness statement), *Case files* (10 scenes: observation or inference, then a conclusion), *Recall* (spaced repetition of field notes and key terms), *Quiz* (66 questions, missed ones first) |
| **Progress** | XP, accuracy, streak, map, progress by field, ten-week activity, achievements, backup and restore |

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
- A number goes into a lesson only after it has been checked against a source.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell |
| `css/talist.css` | The complete design system |
| `js/content-lessons.js` | Lessons, questions and sources |
| `js/content-practice.js` | Case files, field notes, level names |
| `js/memory.js` | The five memory exercises |
| `js/store.js` | Saved progress, XP, streaks, spaced repetition, migration from the first version |
| `js/art.js` | Icons, knowledge map, observation objects |
| `js/app.js` | Screens and interaction |
| `sw.js`, `manifest.webmanifest` | Offline use and installation |

To add a lesson, copy a block in `js/content-lessons.js` and edit it. The correct answer is always written first; the app shuffles the order. Never change an existing `id`, because saved progress refers to it. When you add a new file, list it in `sw.js` too.

## Privacy

No account, no analytics, no server. Progress lives in the browser's storage on your device. Use **Progress → Save backup** before you switch devices or clear browser data.

## Next

1. Feedback on this version, then release `v1.0.0`.
2. More lessons and harder cases.
3. Android package (APK) made from the same app.

## Licences

The fonts Hanken Grotesk and Literata are used under the SIL Open Font License (see `fonts/`).
