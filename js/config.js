/* ============================================================
   Central configuration — edit details here, nothing else.
   Anything set to null stays hidden until you confirm it.
   ============================================================ */
window.INVITE = {
  siteUrl: "https://bilal-shifana.vercel.app", // replace via scripts/set-domain.mjs
  timezone: "Asia/Kolkata",

  reception: {                 // main event: Nikkah Function
    isoDate: "2026-12-31",     // "YYYY-MM-DD" once the date is confirmed (reveals date, countdown & calendar)
    time: "10:30",             // 24h, Asia/Kolkata
    endTime: "15:00",
    weekday: "Thursday", day: "31", monthYear: "December 2026",
    venue: { name: "Green Palace Auditorium", place: "Othukungal, Pookkunnu, Ponmala", pin: "PIN: 676528" },
    mapsUrl: null,             // optional: paste an exact Google Maps share link (overrides the search below)
    mapQuery: "Green Palace Auditorium, Othukungal, Pookkunnu, Ponmala, Kerala 676528, India" // used for the embedded map + directions
  },

  nikah: null,                 // separate Nikah section stays hidden (the Nikkah Function is the main event)

  families: {
    groom: {
      name: "Mohammed Bilal C",
      blocks: [
        { label: "Son of", lines: ["Moideenkutty.C", "&", "Jabeena.P.T"] },
        { label: "Residing at", lines: ["Chemmatt House", "Puthur"] }
      ]
    },
    bride: {
      name: "Shifana P",
      blocks: [
        { label: "Daughter of", lines: ["Muhamed Shareef.P", "&", "Arifa.CK"] },
        { label: "Residing at", lines: ["Paravakkal House", "Valiyaparambu"] }
      ]
    }
  },

  assets: {
    music: "assets/audio/wedding-song.mp3"   // set to null to disable music
  },
  music: { volume: 0.25, fadeMs: 3000 }
};
