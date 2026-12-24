/* Talist — versions, newest first. The first entry is the version of the app.
   A new version: add an entry here and set the same number in sw.js. */
TALIST.news = [
  { v: "0.3.0", day: "2026-12-24", title: "More to learn, and updates you can see", items: [
    ["12 new lessons", "Situation awareness, direction from the sky, anchoring, overconfidence, strangers' faces, better questions, influence, writing style, broken arguments, Simpson's paradox, the prosecutor's fallacy and regression to the mean."],
    ["10 new case files", "From a single line of footprints to one match in ten thousand. There are 20 now."],
    ["12 new field notes", "They join your Recall cards a few at a time."],
    ["Harder questions", "The wrong answers in many questions were too short and gave the right one away. They are rewritten."],
    ["Updates", "Talist now tells you when a new version is ready and installs it when you say so, never in the middle of an exercise."],
    ["Knowledge map", "Redrawn to hold all 34 lessons, stage by stage."]
  ] },
  { v: "0.2.0", day: "2026-12-24", title: "The new Talist", items: [
    ["A new design", "Built for the phone first, with its own layouts for tablets and computers."],
    ["Lessons with sources", "22 lessons in four stages, each with its limits and references."],
    ["Practice", "Case files, observation, Recall cards, quizzes and five memory exercises."],
    ["Offline", "Everything works without the internet, and you can save a backup."]
  ] },
  { v: "0.1.0", day: "2026-11-17", title: "The first sketch", items: [["Where it began", "Five lessons, a quiz and a progress page."]] }
];
TALIST.version = TALIST.news[0].v;
