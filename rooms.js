/* Demodata for lokalebooking. Én række pr. lokale. */
const roomFeatures = {
  "level": ["Niveaufri adgang", "level"],
  "lift-15": ["Elevator 15 m væk", "lift"],
  "door-width-90": ["Dørbredde 90 cm", "door-width"],
  "auto-door": ["Automatisk døråbner", "auto-door"],
  "adjustable-table": ["Hæve-sænkebord", "adjustable-table"],
  "hearing-loop": ["Teleslynge", "hearing-loop"],
  "daylight": ["Dagslys", "daylight"],
  "led": ["LED-lys", "led"],
  "motion": ["Bevægelsessensor", "motion"],
  "entrance": ["Niveaufri indgang", "level"],
  "door-width-100": ["Dørbredde 100 cm", "door-width"],
  "accessible-wc": ["Handicaptoilet på gangen", "accessible-wc"],
  "lift-30": ["Elevator 30 m væk", "lift"],
  "daylight-two": ["Dagslys fra to sider", "daylight"],
  "ventilation": ["Behovsstyret ventilation", "ventilation"],
  "lift-10": ["Elevator 10 m væk", "lift"],
  "door-width-85": ["Dørbredde 85 cm", "door-width"],
  "lift-40": ["Elevator 40 m væk", "lift"],
};

const equipmentLabels = { projektor: "Projektor", whiteboard: "Whiteboard", skaerm: "Storskærm", video: "Videokonference", lyd: "Højttalere" };

const demoSlots = {
  a214: [{ day: 1, from: 8, duration: 2 }],
  a112: [{ day: 2, from: 10, duration: 2 }]
};

const roomCatalog = [
  ["a214", "A2.14 Grupperum Lys", "Grupperum", "Bygning A, 2. sal", 20, ["projektor", "whiteboard"], ["level", "lift-15", "door-width-90", "auto-door", "adjustable-table", "hearing-loop"], ["daylight", "led", "motion"], [["Projektor med HDMI og trådløs deling", "Whiteboard · 20 stole, flytbare borde"], ["Niveaufri adgang, 15 m fra elevator 2", "Dørbredde 90 cm, automatisk døråbner", "Hæve-sænkebord og teleslynge"], ["Naturligt lys det meste af dagen", "LED-lys og bevægelsessensor"]]],
  ["a105", "A1.05 Undervisningslokale", "Undervisningslokale", "Bygning A, stueplan", 24, ["projektor", "whiteboard"], ["entrance", "door-width-100", "auto-door", "hearing-loop", "accessible-wc"], ["led", "motion"], [["Projektor med HDMI", "Whiteboard · 24 stole, faste borde"], ["Niveaufri indgang direkte fra gården", "Dørbredde 100 cm, automatisk døråbner", "Teleslynge og handicaptoilet på gangen"], ["Nordvendt – kræver lys det meste af dagen", "LED-lys og bevægelsessensor"]]],
  ["a208", "A2.08 Projektrum", "Grupperum", "Bygning A, 2. sal", 22, ["projektor", "whiteboard", "skaerm"], ["level", "lift-30", "door-width-90", "adjustable-table"], ["daylight-two", "led", "ventilation"], [["Projektor og storskærm med trådløs deling", "2 whiteboards · 22 stole, gruppeborde"], ["Niveaufri adgang, 30 m fra elevator 2", "Dørbredde 90 cm, manuel dør", "Hæve-sænkebord"], ["Naturligt lys fra to sider", "LED-lys og behovsstyret ventilation"]]],
  ["a302", "A3.02 Seminarrum", "Undervisningslokale", "Bygning A, 3. sal", 20, ["projektor", "whiteboard"], ["level", "lift-10", "door-width-85"], ["led"], [["Projektor med HDMI", "Whiteboard · 20 stole i U-opstilling"], ["Niveaufri adgang, 10 m fra elevator 1", "Dørbredde 85 cm, manuel dør"], ["Ældre ventilationsanlæg", "LED-lys"]]],
  ["b003", "B0.03 Studie", "Mødelokale", "Bygning B, stueplan", 18, ["skaerm", "video", "whiteboard"], ["entrance", "door-width-100", "auto-door", "hearing-loop"], ["led", "motion"], [["Storskærm og videokonference", "Whiteboard-væg · 18 stole, flytbare borde"], ["Niveaufri indgang fra parkeringen", "Dørbredde 100 cm, automatisk døråbner", "Teleslynge"], ["Ingen dagslys – lys tændt hele dagen", "LED-lys og bevægelsessensor"]]],
  ["c110", "C1.10 Undervisningslokale", "Undervisningslokale", "Bygning C, 1. sal", 28, ["projektor", "whiteboard"], ["level", "lift-40", "door-width-90"], [], [["Projektor med HDMI", "Whiteboard · 28 stole, faste borde"], ["Niveaufri adgang, 40 m fra elevator 3", "Dørbredde 90 cm, manuel dør"], []]],
  ["a101", "A1.01 Studiehjørnet", "Grupperum", "Bygning A, stueplan", 6, ["whiteboard", "skaerm"], ["entrance", "door-width-90"], ["daylight", "led"]],
  ["a107", "A1.07 Samtalerum", "Mødelokale", "Bygning A, stueplan", 8, ["skaerm", "video"], ["entrance", "door-width-100", "auto-door"], ["led", "motion"]],
  ["a112", "A1.12 Undervisningslokale", "Undervisningslokale", "Bygning A, stueplan", 18, ["projektor", "whiteboard"], ["entrance", "lift-10", "door-width-90", "adjustable-table"], ["daylight", "led", "motion"]],
  ["a216", "A2.16 Grupperum Udsigt", "Grupperum", "Bygning A, 2. sal", 12, ["projektor", "whiteboard", "skaerm"], ["level", "lift-15", "door-width-90"], ["daylight-two", "led"]],
  ["a223", "A2.23 Undervisningslokale", "Undervisningslokale", "Bygning A, 2. sal", 32, ["projektor", "whiteboard", "lyd"], ["level", "lift-15", "door-width-100", "hearing-loop"], ["led", "ventilation"]],
  ["a307", "A3.07 Projektrum", "Grupperum", "Bygning A, 3. sal", 16, ["whiteboard", "skaerm"], ["level", "lift-30", "door-width-85"], ["daylight", "led"]],
  ["a009", "A0.09 Auditorium", "Auditorium", "Bygning A, stueplan", 90, ["projektor", "whiteboard", "lyd"], ["entrance", "lift-10", "door-width-100", "hearing-loop", "accessible-wc"], ["led", "ventilation"]],
  ["b011", "B0.11 Mødelokale Gården", "Mødelokale", "Bygning B, stueplan", 10, ["skaerm", "video", "whiteboard"], ["entrance", "lift-15", "door-width-100", "auto-door"], ["daylight", "led", "motion"]],
  ["b106", "B1.06 Undervisningslokale", "Undervisningslokale", "Bygning B, 1. sal", 26, ["projektor", "whiteboard", "skaerm"], ["level", "lift-10", "door-width-90", "hearing-loop"], ["daylight", "led"]],
  ["b115", "B1.15 Undervisningslokale", "Undervisningslokale", "Bygning B, 1. sal", 22, ["projektor", "whiteboard", "video"], ["level", "lift-15", "door-width-100", "adjustable-table"], ["led", "motion", "ventilation"]],
  ["b207", "B2.07 Grupperum", "Grupperum", "Bygning B, 2. sal", 8, ["whiteboard"], ["level", "lift-10", "door-width-90"], ["daylight", "led"]],
  ["b209", "B2.09 Mødelokale", "Mødelokale", "Bygning B, 2. sal", 20, ["projektor", "whiteboard", "skaerm", "video"], ["level", "lift-10", "door-width-90", "adjustable-table"], ["daylight-two", "led"]],
  ["b303", "B3.03 Undervisningslokale", "Undervisningslokale", "Bygning B, 3. sal", 40, ["projektor", "whiteboard", "lyd"], ["level", "lift-30", "door-width-100", "hearing-loop"], ["led", "ventilation"]],
  ["b012", "B0.12 Auditorium", "Auditorium", "Bygning B, stueplan", 140, ["projektor", "skaerm", "video", "lyd"], ["entrance", "lift-15", "door-width-100", "auto-door", "hearing-loop"], ["led", "motion", "ventilation"]],
  ["c004", "C0.04 Mødelokale Haven", "Mødelokale", "Bygning C, stueplan", 14, ["skaerm", "video"], ["entrance", "door-width-100", "auto-door", "accessible-wc"], ["daylight", "led"]],
  ["c106", "C1.06 Undervisningslokale", "Undervisningslokale", "Bygning C, 1. sal", 30, ["projektor", "whiteboard", "lyd"], ["level", "lift-15", "door-width-90", "hearing-loop"], ["daylight", "led", "motion"]],
  ["c208", "C2.08 Grupperum", "Grupperum", "Bygning C, 2. sal", 20, ["projektor", "whiteboard"], ["level", "lift-10", "door-width-90", "adjustable-table"], ["daylight-two", "led"]],
  ["c215", "C2.15 Mødelokale", "Mødelokale", "Bygning C, 2. sal", 24, ["projektor", "whiteboard", "skaerm", "video"], ["level", "lift-15", "door-width-100", "hearing-loop"], ["led", "ventilation"]],
  ["c303", "C3.03 Undervisningslokale", "Undervisningslokale", "Bygning C, 3. sal", 50, ["projektor", "whiteboard", "skaerm", "lyd"], ["level", "lift-10", "door-width-100", "auto-door", "hearing-loop"], ["led", "ventilation"]],
  ["c002", "C0.02 Auditorium", "Auditorium", "Bygning C, stueplan", 220, ["projektor", "whiteboard", "skaerm", "video", "lyd"], ["entrance", "lift-10", "door-width-100", "auto-door", "hearing-loop", "accessible-wc"], ["led", "motion", "ventilation"]],
].map(([code, name, type, place, capacity, equipment, access, sustainability, facts], index) => ({
  code, name, type, place, capacity, equipment, access, sustainability, facts,
  // Faste, forskellige ugeplaner til prototypen. 0 er søndag.
  busy: [
    ...(demoSlots[code] || []),
    { day: index % 7, from: 8 + (index * 2) % 9, duration: 2 },
    { day: (index + 3) % 7, from: 9 + (index * 3) % 8, duration: 2 }
  ]
}));
