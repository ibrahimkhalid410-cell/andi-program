/* =====================================================================
   ANDI'S TRAINING PLAN  ·  This is the only file you need to edit, Ibrahim.

   How to edit on GitHub: open plan.js, tap the pencil, change it, press
   "Commit changes". After 1 or 2 minutes the page is updated.

   One exercise is one line:
     { ex:"back-squat", sets:4, reps:"5–6", rest:"2–3 min" },

   ex    exercise name from the list at the bottom of this file
   sets  number of sets
   reps  "8", "10–12" or "max"
   rest  "90 s", "2 min", "2–3 min", or leave it out for no rest timer
   kg    optional: the weight you want him to use, e.g. kg:60
   tip   optional: your own tip for this exercise, e.g. tip:"Slow on the way down"
   tag   optional: a small label, e.g. tag:"MAIN"

   Exercise not in the list? Use name instead of ex:
     { name:"Hip abduction machine", sets:3, reps:"12", rest:"60 s" },

   Texts can be one text "..." or German and English: { de:"...", en:"..." }

   New training block? Change `block` (e.g. "Block 2"). The page then starts
   a fresh round. Andi's old weights stay in his history.

   Careful: keep every quote " and every comma , in place. If something is
   broken, the page shows the last version that worked and says so.
   ===================================================================== */
window.PLAN = {
  block: "Comeback",
  message: "",          // optional note from you to Andi, shown at the top
  firstDay: "2027-01-06", // no training days are shown before this date (holidays, travel)
  alreadyDone: [1],     // sessions he had already finished before using this page

  food: { kcal: "2.700", protein: "130 g", meals: "3–4" },

  sessions: [
    {
      id: 1,
      title: { de: "Oberkörper", en: "Upper body" },
      sub:   { de: "Maschinen · Brust, Rücken, Schultern", en: "Machines · chest, back, shoulders" },
      why:   { de: "Einstieg: alle Druck- und Zugbewegungen an Maschinen, um Technik und Gewichte zu finden.",
               en: "Start: every push and pull on machines to find technique and weights." },
      warmup: [
        { ex: "easy-rower", time: "3 min" },
        { ex: "arm-circles", time: "20" },
      ],
      main: [
        { ex: "chest-press",    sets: 3, reps: "10–12", rest: "90 s" },
        { ex: "lat-pulldown",   sets: 3, reps: "10–12", rest: "90 s" },
        { ex: "shoulder-press-machine", sets: 3, reps: "10–12", rest: "90 s" },
        { ex: "cable-row",      sets: 3, reps: "10–12", rest: "90 s" },
        { ex: "pec-fly",        sets: 3, reps: "12–15", rest: "60 s" },
      ],
    },
    {
      id: 2,
      title: { de: "Unterkörper", en: "Lower body" },
      sub:   { de: "Kniebeuge · Hüfte · Stabilität", en: "Squat · hinge · stability" },
      why:   { de: "Schwere Grundübungen für die Beine, dazu Anti-Rotation für Tennis und Golf.",
               en: "Heavy basics for the legs, plus anti-rotation for tennis and golf." },
      warmup: [
        { ex: "easy-bike", time: "3 min" },
        { ex: "hip-switches", time: "8" },
        { ex: "lateral-lunges", time: "6/6" },
        { ex: "goblet-hold", time: "30 s" },
      ],
      main: [
        { ex: "back-squat",     sets: 4, reps: "5–6", rest: "2–3 min", tag: "MAIN" },
        { ex: "romanian-deadlift", sets: 3, reps: "8", rest: "2 min" },
        { ex: "bulgarian-split-squat", sets: 3, reps: "8", rest: "90 s" },
        { ex: "pallof-press",   sets: 3, reps: "10" },
        { ex: "leg-curl",       sets: 2, reps: "10–12", rest: "60 s" },
        { ex: "calf-raise",     sets: 2, reps: "12–15", rest: "60 s" },
      ],
      finisher: [
        { ex: "bike-intervals", sets: 5, reps: "20 s / 40 s" },
      ],
    },
    {
      id: 3,
      title: { de: "Athletic", en: "Athletic" },
      sub:   { de: "Power · Rotation · Kraft", en: "Power · rotation · strength" },
      why:   { de: "Mit 46 geht Schnellkraft als Erstes verloren. Hier trainieren wir sie, plus Rotation für Schlag und Schwung.",
               en: "At 46, power is the first thing to fade. We train it here, plus rotation for your stroke and swing." },
      warmup: [
        { ex: "t-spine-rotations", time: "8/8" },
        { ex: "greatest-stretch", time: "4/4" },
        { ex: "band-pull-aparts", time: "15" },
      ],
      main: [
        { ex: "med-ball-throw", sets: 3, reps: "5" },
        { ex: "box-jump",       sets: 3, reps: "3", rest: "90 s" },
        { ex: "trap-bar-deadlift", sets: 4, reps: "5", rest: "2–3 min", tag: "MAIN" },
        { ex: "incline-db-press", sets: 3, reps: "8–10" },
        { ex: "pull-ups",       sets: 3, reps: "8–10", rest: "90 s" },
        { ex: "reverse-lunge",  sets: 3, reps: "8" },
        { ex: "cable-woodchop", sets: 3, reps: "10", rest: "60 s" },
      ],
      finisher: [
        { ex: "farmer-carry", sets: 3, reps: "30 m", rest: "60 s" },
      ],
    },
    {
      id: 4,
      title: { de: "Test + Plan", en: "Test + plan" },
      sub:   { de: "Topsatz · Ganzkörper · EMOM", en: "Top set · full body · EMOM" },
      why:   { de: "Wir messen, wo du stehst. Dein Topsatz wird der Startwert für deinen Monatsplan.",
               en: "We measure where you are. Your top set becomes the starting number for your monthly plan." },
      warmup: [
        { ex: "easy-rower", time: "3 min" },
        { ex: "bodyweight-squats", time: "10" },
        { ex: "band-pull-aparts", time: "15" },
      ],
      main: [
        { ex: "top-set",        sets: 3, reps: "3–5", rest: "3 min", tag: "TEST" },
        { ex: "pull-ups",       sets: 3, reps: "max −2",
          tip: { de: "Jeder Satz 2 Wiederholungen vor dem Versagen stoppen.", en: "Stop every set 2 reps before failure." } },
        { ex: "db-shoulder-press", sets: 3, reps: "8–10", rest: "90 s" },
        { ex: "single-leg-rdl", sets: 3, reps: "8" },
        { ex: "hanging-knee-raise", sets: 3, reps: "10–12", rest: "60 s" },
      ],
      finisher: [
        { ex: "emom-swings-pushups", sets: 8, reps: { de: "ungerade: Swings · gerade: Liegestütze", en: "odd: swings · even: push-ups" } },
      ],
    },
  ],
};

/* EXERCISES YOU CAN USE FOR ex
   With camera check:   chest-press  lat-pulldown  shoulder-press-machine  db-shoulder-press
                        cable-row  pec-fly  back-squat  romanian-deadlift  bulgarian-split-squat
                        leg-curl  trap-bar-deadlift  incline-db-press  bench-press  pull-ups
                        reverse-lunge  single-leg-rdl  hanging-knee-raise  kb-swings  push-ups  top-set
   With voice coach:    pallof-press  calf-raise  bike-intervals  med-ball-throw  box-jump
                        cable-woodchop  farmer-carry  emom-swings-pushups
   Without coach:       hip-thrust  leg-press  leg-extension  step-up  lateral-raise  biceps-curl
                        triceps-pushdown  face-pull  dead-bug  cable-pull-through
   Warm-up:             easy-rower  easy-bike  arm-circles  hip-switches  lateral-lunges  goblet-hold
                        t-spine-rotations  greatest-stretch  band-pull-aparts  bodyweight-squats        */
