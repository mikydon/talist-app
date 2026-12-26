/* Talist — versions, newest first. The first entry is the version of the app.
   A new version: add an entry here and set the same number in sw.js. Each item is [name, text, icon from art.js]. */
TALIST.news = [
  { v: "0.4.0", day: "2026-12-25", title: "Slovak, and rooms to look around in", items: [
    ["Slovak", "The whole app now speaks Slovak too: lessons, cases, exercises and buttons. It follows your device, and you can switch in Settings.", "book"],
    ["Settings", "The gear on Home opens one place for language, your name, backup and updates.", "gear"],
    ["Look around", "Every case picture is now a place. Tap Look around, then drag right, left, up and down. Two fingers zoom in.", "look"],
    ["Tidier pictures", "Books and tins no longer float in two of the case pictures.", "check"]
  ] },
  { v: "0.3.0", day: "2026-12-24", title: "More to learn, more to see", items: [
    ["12 new lessons", "Situation awareness, direction from the sky, anchoring, overconfidence, strangers' faces, better questions, influence, writing style, broken arguments, Simpson's paradox, the prosecutor's fallacy and regression to the mean.", "book"],
    ["10 new case files", "From a single line of footprints to one match in ten thousand. There are 20 now.", "folder"],
    ["A picture for every case", "Twenty low-poly scenes. Look at them the way an investigator would, before you read.", "eye"],
    ["Icons and figures", "Every lesson has its own icon, and twelve lessons have a figure, from finding north to Simpson's paradox.", "star"],
    ["12 new field notes", "They join your Recall cards a few at a time.", "cards"],
    ["Harder questions", "The wrong answers in many questions were too short and gave the right one away. They are rewritten.", "quiz"],
    ["Updates", "Talist now tells you when a new version is ready and installs it when you say so, never in the middle of an exercise.", "progress"],
    ["Knowledge map", "Redrawn to hold all 34 lessons, stage by stage, each with its icon.", "explore"]
  ] },
  { v: "0.2.0", day: "2026-12-24", title: "The new Talist", items: [
    ["A new design", "Built for the phone first, with its own layouts for tablets and computers.", "star"],
    ["Lessons with sources", "22 lessons in four stages, each with its limits and references.", "book"],
    ["Practice", "Case files, observation, Recall cards, quizzes and five memory exercises.", "practice"],
    ["Offline", "Everything works without the internet, and you can save a backup.", "save"]
  ] },
  { v: "0.1.0", day: "2026-11-17", title: "The first sketch", items: [["Where it began", "Five lessons, a quiz and a progress page.", "flame"]] }
];
TALIST.version = TALIST.news[0].v;
