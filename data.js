/* ═══════════════════════════════════════
   data.js — Openings data & localStorage
   ChessOpener · Meryem Benfarah
═══════════════════════════════════════ */

const OPENINGS = [
  {
    id: "sicilian", name: "Sicilian Defense", eco: "B20–B99", color: "Black",
    fm: ["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3"],
    why: [
      "Takes space in the center and opens lines for the queen and bishop.",
      "Attacks d4 from the side, so White can’t easily build a two-pawn center.",
      "Develops a knight and prepares d4.",
      "Guards e5 and opens a path for the light-squared bishop.",
      "Opens the center so White’s pieces come out fast.",
      "Trades a side pawn for a center pawn. Black also gets the half-open c-file.",
      "The knight takes a strong central square.",
      "Develops and attacks the e4 pawn.",
      "Protects e4 and finishes the basic Open Sicilian setup."
    ],
    yt: "qM4e7g2RukI", ytTitle: "Sicilian Defense | 10-Minute Chess Openings",
    desc: "The most popular response to 1.e4. Black fights for the center from the flank, creating sharp asymmetrical battles.",
    ideas: ["Control d4 without allowing e5","Queenside counterplay with b5 and a5","Sharp middlegame tactics on both wings","Sub-variations: Najdorf, Dragon, Scheveningen"],
    alts: ["Najdorf (5…a6)","Dragon (5…g6)","Classical (5…Nc6)"]
  },
  {
    id: "french", name: "French Defense", eco: "C00–C19", color: "Black",
    fm: ["e4","e6","d4","d5","Nc3","Nf6","Bg5"],
    why: [
      "Takes space in the center and opens lines for the queen and bishop.",
      "Prepares …d5. The cost is that the bishop on c8 is shut in for now.",
      "Takes the full center.",
      "Challenges e4 at once. White must protect it, trade it or push it.",
      "Protects e4 and keeps the tension in the center.",
      "Adds a second attacker to e4.",
      "Pins the knight to the queen, so e5 becomes a real threat."
    ],
    yt: "V3OhmZUfC-0", ytTitle: "French Defense | 10-Minute Chess Openings",
    desc: "Solid pawn chain e6–d5. Black concedes space but builds a resilient structure and counterattacks the queenside.",
    ideas: ["Establish pawn chain e6–d5","Counterattack d4 with …c5","Activate the light-squared bishop","Queenside counterplay"],
    alts: ["Winawer (3…Bb4)","Classical (3…Nf6)","Tarrasch (3.Nd2)"]
  },
  {
    id: "italian", name: "Italian Game", eco: "C50–C59", color: "White",
    fm: ["e4","e5","Nf3","Nc6","Bc4","Bc5","c3","Nf6","d4"],
    why: [
      "Takes space in the center and opens lines for the queen and bishop.",
      "Claims an equal share of the center.",
      "Develops and attacks the e5 pawn.",
      "Protects e5 while developing.",
      "Aims at f7, the square only Black’s king protects.",
      "Aims back at f2 and controls d4.",
      "Prepares d4, so White can take back with a pawn.",
      "Develops and attacks e4.",
      "Strikes in the center and attacks the bishop on c5."
    ],
    yt: "fEAOp3XO_4A", ytTitle: "Italian Game | Chess Openings",
    desc: "One of the oldest openings. White aims the bishop at f7 and builds a strong center with c3 and d4.",
    ideas: ["Aim bishop at the weak f7 pawn","Build center with c3 and d4","Control the e5 square","Giuoco Piano: solid and positional"],
    alts: ["Evans Gambit (4.b4)","Two Knights (3…Nf6)","Giuoco Pianissimo (d3)"]
  },
  {
    id: "ruy-lopez", name: "Ruy López", eco: "C60–C99", color: "White",
    fm: ["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6","O-O"],
    why: [
      "Takes space in the center and opens lines for the queen and bishop.",
      "Claims an equal share of the center.",
      "Develops and attacks the e5 pawn.",
      "Protects e5 while developing.",
      "Attacks the knight that protects e5. The pressure is slow but lasting.",
      "Asks the bishop to decide: trade or retreat.",
      "Keeps the bishop and keeps the pressure on c6.",
      "Develops and attacks e4.",
      "Makes the king safe. White lets Black take e4, because Re1 or d4 wins the pawn back."
    ],
    yt: "_Bs7UtQR58Y", ytTitle: "Chess Openings: Ruy Lopez",
    desc: "The 'Spanish Torture' — pressures Black's e5 pawn indirectly by attacking the knight that defends it. One of the deepest openings in theory.",
    ideas: ["Pressure e5 by attacking its defender on c6","Play d4 to contest the center","Open lines for rooks","Long strategic battles reward patience"],
    alts: ["Marshall Attack (…d5)","Breyer (…Nb8)","Chigorin (…Na5)"]
  },
  {
    id: "queens-gambit", name: "Queen's Gambit", eco: "D06–D69", color: "White",
    fm: ["d4","d5","c4","e6","Nc3","Nf6","Bg5","Be7","e3"],
    why: [
      "Takes space in the center. The queen already protects this pawn.",
      "Stops White from playing e4.",
      "Offers a side pawn to pull Black’s d-pawn away from the center.",
      "Holds d5 firmly. The cost is that the bishop on c8 is shut in.",
      "Develops and adds pressure on d5.",
      "Develops and protects d5.",
      "Attacks the knight that protects d5.",
      "Ends the pin on the knight and prepares to castle.",
      "Supports d4 and opens the way for the other bishop."
    ],
    yt: "YPGMnZyQEn8", ytTitle: "How To Play The Queen's Gambit",
    desc: "Offers a pawn to gain central control. If accepted White recaptures and dominates; if declined, positional battles ensue.",
    ideas: ["Control center with d4 and c4","Develop pieces to active squares","Open the c-file for queenside pressure","Minority attack: push b4–b5 to weaken c6"],
    alts: ["QGA (2…dxc4)","QGD (2…e6)","Slav (2…c6)","Tarrasch (2…c5)"]
  },
  {
    id: "kings-indian", name: "King's Indian Defense", eco: "E60–E99", color: "Black",
    fm: ["d4","Nf6","c4","g6","Nc3","Bg7","e4","d6","Nf3","O-O"],
    why: [
      "Takes space in the center. The queen already protects this pawn.",
      "Stops e4 for now without showing where the pawns will go.",
      "Takes more space and controls d5.",
      "Makes room for the bishop on g7, where it looks at the center.",
      "Prepares e4.",
      "The bishop takes the long diagonal and looks at d4.",
      "Builds a big center. Black allows it and plans to attack it later.",
      "Stops White from playing e5 and prepares Black’s own …e5.",
      "Develops and protects d4.",
      "The king is safe, so Black is ready to hit the center with …e5 or …c5."
    ],
    yt: "J3fOI5QFmVs", ytTitle: "King's Indian Defense | Chess Openings",
    desc: "Hyper-modern — Black lets White build a large center, then attacks it. The fianchettoed g7 bishop becomes devastating.",
    ideas: ["Let White build center, then counterattack with …e5 or …c5","g7 bishop is a long-term weapon","Kingside attack with …f5–f4","Sharp imbalanced positions"],
    alts: ["Classical (6.Be2)","Sämisch (5.f3)","Four Pawns Attack (5.f4)"]
  },
  {
    id: "caro-kann", name: "Caro-Kann Defense", eco: "B10–B19", color: "Black",
    fm: ["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Bf5"],
    why: [
      "Takes space in the center and opens lines for the queen and bishop.",
      "Prepares …d5 without shutting in the bishop on c8.",
      "Takes the full center.",
      "Challenges e4, with the c-pawn ready to take back.",
      "Protects e4.",
      "Trades a pawn and removes White’s strong center.",
      "Takes back, and the knight stands in the center.",
      "The bishop comes out with an attack on the knight, before …e6 closes its path."
    ],
    yt: "hzlLGr9MVBY", ytTitle: "Caro-Kann Defense | 10-Minute Chess Openings",
    desc: "Solid response to 1.e4 — supports the d5 push with c6, and keeps the light-squared bishop free, unlike the French Defense.",
    ideas: ["Support …d5 with …c6 for solid structure","Develop the light bishop before closing it in","Less committal than the French","Good endgame pawn structure"],
    alts: ["Classical (4…Bf5)","Advance (3.e5)","Exchange (3.exd5)"]
  },
  {
    id: "london", name: "London System", eco: "D02", color: "White",
    fm: ["d4","d5","Bf4","Nf6","e3","e6","Nf3","c5","c3"],
    why: [
      "Takes space in the center. The queen already protects this pawn.",
      "Stops White from playing e4.",
      "The bishop comes out before e3 would shut it in.",
      "Develops and controls e4.",
      "Protects d4 and opens the way for the other bishop.",
      "Protects d5 and lets the bishop on f8 out.",
      "Develops and controls e5, White’s key square.",
      "Attacks White’s center from the side.",
      "Supports d4. If Black takes, White can take back with a pawn."
    ],
    yt: "Y3C5hOcKS80", ytTitle: "Learn the London System",
    desc: "A solid system-based opening. Easy to learn, hard to refute, leads to comfortable middlegames at all levels.",
    ideas: ["Develop bishop to f4 before closing it with e3","Build solid structure: e3, c3, Nf3","No long theory lines to memorize","Put a knight on the key square e5"],
    alts: ["Colle System","Torre Attack","Barry Attack"]
  }
];

/* ── localStorage progress helpers ── */
const PROGRESS_KEY = "chessopener_v4";

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
  catch { return {}; }
}

function saveProgress(data) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
}

function recordMove(openingId, correct) {
  const p = loadProgress();
  if (!p[openingId]) p[openingId] = { a: 0, c: 0 };
  p[openingId].a++;
  if (correct) p[openingId].c++;
  saveProgress(p);
}
