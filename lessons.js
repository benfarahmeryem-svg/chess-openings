/* ═══════════════════════════════════════
   lessons.js — Strategy lessons (content only; strategy.js runs them)

   Each lesson is a list of steps. A step sets up a position with one of:
     moves   moves from the starting position
     after   an opening id: the end of its line, plus any extra `moves`
     fen     a position in FEN
   and then either explains it (text, marks, arrows) or asks for a move:
     ask     the question
     best    { from+to square: why it is right }
     also    { from+to square: why it is reasonable, but not the answer }
     wrong   { from+to square: why this tempting move fails }
     hint    shown by the Hint button
   `view: 'black'` turns the board round.
═══════════════════════════════════════ */

const LESSONS = [

  /* ── BASICS ── */
  {
    id: 'center', group: 'Strategy basics', title: 'Own the center',
    blurb: 'Why almost every opening fights for four squares',
    steps: [
      { moves: '', marks: ['d4', 'e4', 'd5', 'e5'],
        text: 'These four squares are the center. A piece near the center reaches both sides of the board: a knight on e4 controls eight squares, a knight in the corner only two. That is why openings begin with a fight over them.' },
      { moves: 'e4 h6',
        ask: 'Black spent a move on the edge of the board. How does White take the whole center?',
        hint: 'White already has a pawn on e4. Put another next to it.',
        best: { d2d4: 'Two pawns side by side control c5, d5, e5 and f5. Black’s pieces now have fewer good squares, and both of White’s bishops are free to move.' },
        also: { g1f3: 'A good developing move, but there is a chance to take more space first.', b1c3: 'A good developing move, but there is a chance to take more space first.' } },
      { moves: 'e4 e6 d4', view: 'black',
        ask: 'Now you are Black. White has the full center. How do you challenge it at once?',
        hint: 'Your last move, …e6, prepared a pawn move.',
        best: { d7d5: 'This is the idea of the French Defense. If you can’t occupy the center first, attack it. White must now decide what to do about e4.' },
        also: { c7c5: 'This attacks the center too, but …e6 prepared something more direct.' } },
      { moves: 'e4 e6 d4 d5', view: 'black', arrows: ['d5e4', 'e4d5'],
        text: '<strong>Remember:</strong> take space in the center when you can. When your opponent has it, attack it with a pawn. In your own games, ask before each opening move: “What does this do for the center?”' }
    ]
  },
  {
    id: 'development', group: 'Strategy basics', title: 'Develop with a purpose',
    blurb: 'Bring out pieces with threats, and punish an early queen',
    steps: [
      { moves: 'e4 e5 Nf3 Nc6 Bc4', marks: ['f3', 'c4', 'c6'], arrows: ['f3e5', 'c4f7'],
        text: 'Good developing moves do two jobs. White’s knight came out and attacked e5. The bishop came out and aimed at f7, the square only Black’s king protects. White is also ready to castle.' },
      { moves: 'e4 e5 Qh5', view: 'black', arrows: ['h5e5', 'h5f7'],
        ask: 'White’s queen is out early and attacks the e5 pawn. How do you defend it and develop?',
        hint: 'A knight can do both jobs.',
        best: { b8c6: 'The knight protects e5 and develops at the same time. You did not lose any time answering the threat.' },
        also: { d7d6: 'This protects e5, but it shuts in your dark-squared bishop and develops nothing.', d8e7: 'This protects e5, but the queen blocks your bishop.', d8f6: 'This protects e5, but it takes the best square from your knight.' } },
      { moves: 'e4 e5 Qh5 Nc6 Bc4', view: 'black', arrows: ['h5f7', 'c4f7'],
        ask: 'White threatens checkmate on f7. Stop it and make the queen move again.',
        hint: 'A pawn can block the queen’s path to f7 and attack it.',
        best: { g7g6: 'The mate is stopped and the queen must move again. If it goes to f3, you play …Nf6 and develop while White’s queen has nothing.' },
        also: { d8e7: 'This stops the mate, but the queen blocks your bishop. You can attack White’s queen instead.', d8f6: 'This stops the mate, but there is a move that also attacks White’s queen.' } },
      { moves: 'e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6', view: 'black', marks: ['c6', 'f6', 'f3'],
        text: 'Count the pieces. Black has two knights out and will follow with …Bg7 and castling. White’s queen has moved twice and stands on the knight’s best square.<br><br><strong>Remember:</strong> develop knights and bishops first, and don’t move the same piece twice without a reason.' }
    ]
  },
  {
    id: 'king-safety', group: 'Strategy basics', title: 'Keep your king safe',
    blurb: 'Castle early, and see what happens on an open e-file',
    steps: [
      { moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
        ask: 'White’s kingside is clear. Which move protects the king and brings a rook into the game?',
        hint: 'Click the king, then the square two steps to its right.',
        best: { e1g1: 'Castling does two jobs in one move. The king hides behind three pawns, and the rook heads for the center.' },
        also: { c2c3: 'This is a main line of the Italian Game and a fine move. Here, look for the move that makes the king safe.' } },
      { moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6', arrows: ['e2e8'],
        text: 'Both e-pawns are gone. White’s queen looks straight down the open e-file at a king that has not castled. Only White’s own knight on e5 stands in between, so when it moves, Black is in check.' },
      { moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6',
        ask: 'Move the knight with check from the queen. Where does it do the most damage?',
        hint: 'Black must answer the check, so the knight can attack something valuable. Look at the queen on d8.',
        best: { e5c6: 'Discovered check! Black must save the king, and the knight takes the queen on d8 next move.' },
        also: { e5g6: 'This is also a discovered check, and it wins the rook on h8. But you can win something bigger.' } },
      { moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+', arrows: ['c6d8', 'e2e8'],
        text: '<strong>Remember:</strong> a king in the middle is most at risk when the center opens. If the e-file or d-file is about to open, castle first. If your opponent has not castled, look for ways to open those files.' }
    ]
  },
  {
    id: 'bishops', group: 'Strategy basics', title: 'Good and bad bishops',
    blurb: 'Your own pawns decide how strong a bishop is',
    steps: [
      { moves: 'e4 e6 d4 d5 e5', view: 'black', marks: ['c8', 'e6', 'd5'],
        text: 'Look at Black’s bishop on c8. It moves on light squares, and Black’s pawns on e6 and d5 stand on light squares too. They block it. A bishop stuck behind its own pawns is called a <strong>bad bishop</strong>.' },
      { moves: 'e4 c6 d4 d5 e5', view: 'black',
        ask: 'This is the Caro-Kann. The e-pawn has not moved yet. How do you avoid a bad bishop?',
        hint: 'Bring the bishop out before you play …e6.',
        best: { c8f5: 'The bishop is outside the pawn chain. Now you can play …e6 and have a solid center and an active bishop.' },
        also: { c6c5: 'This is a real plan here and it attacks d4. But it does not solve the bishop problem.', e7e6: 'This locks the bishop in, just like the French. Bring it out first.' },
        wrong: { c8g4: 'White’s queen on d1 takes the bishop for free. Choose a square White can’t attack.' } },
      { moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 Be2', view: 'black', arrows: ['e2b5'],
        ask: 'Back to the French. Your light-squared bishop is bad and White’s is good. Offer a trade.',
        hint: 'Which square on the a6–f1 diagonal can your bishop reach?',
        best: { d7b5: 'You trade your worst piece for one of White’s good ones. This is a typical French idea.' },
        also: { c5d4: 'A normal move that adds pressure on d4. But look for the bishop trade.', b8c6: 'A normal developing move, but it blocks the bishop’s way out.' } },
      { moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 Be2 Bb5', view: 'black', marks: ['b5', 'e2'],
        text: '<strong>Remember:</strong> look at the color of your center pawns. A bishop on the other color is good. If yours is bad, bring it outside the pawns early, trade it, or change the pawns.' }
    ]
  },
  {
    id: 'outposts', group: 'Strategy basics', title: 'Give your knight a home',
    blurb: 'Find a square no enemy pawn can attack',
    steps: [
      { fen: 'r4rk1/1pqbbppp/p1np1n2/4p1B1/4P3/1NN5/PPP1BPPP/R2Q1RK1 w', marks: ['d5'],
        text: 'Look at d5. Black has no c-pawn, and the e-pawn has already gone past to e5. No black pawn can ever attack a piece on d5. A square like this is called an <strong>outpost</strong>, and it is perfect for a knight.' },
      { fen: 'r4rk1/1pqbbppp/p1np1n2/4p1B1/4P3/1NN5/PPP1BPPP/R2Q1RK1 w', arrows: ['f6d5'],
        ask: 'One black knight guards d5. Remove it.',
        hint: 'Your bishop on g5 is already looking at that knight.',
        best: { g5f6: 'You give up a bishop for the knight that guards d5. After Black takes back, the square is yours.' },
        wrong: { c3d5: 'The right square, too soon. After …Nxd5 your bishop on g5 is left hanging and you lose a piece. First remove the guard.' } },
      { fen: 'r4rk1/1pqb1ppp/p1np1b2/4p3/4P3/1NN5/PPP1BPPP/R2Q1RK1 w',
        ask: 'Black took back on f6. Now use the outpost.',
        hint: 'The knight on c3 can jump there.',
        best: { c3d5: 'The knight stands in the middle of Black’s position. It attacks the queen on c7 and the bishop on f6, and no pawn can chase it away.' },
        wrong: { d1d6: 'The queen on c7 protects that pawn, so you would lose your queen. Use the outpost.' } },
      { fen: 'r4rk1/1pqb1ppp/p1np1b2/3Np3/4P3/1N6/PPP1BPPP/R2Q1RK1 b', arrows: ['d5f6', 'd5c7'], marks: ['d5'],
        text: '<strong>Remember:</strong> pawns can’t move backwards, so every pawn move leaves squares behind. Look for squares your opponent’s pawns can no longer guard, and put a knight there.' }
    ]
  },
  {
    id: 'rooks', group: 'Strategy basics', title: 'Put rooks on open files',
    blurb: 'Take the open file, then the seventh rank',
    steps: [
      { fen: 'r4rk1/pp3ppp/2p3n1/4p3/4P3/2N2P2/PPP3PP/R4RK1 w', marks: ['d1', 'd8'],
        text: 'There are no pawns on the d-file, so it is an <strong>open file</strong>. Rooks are weak behind their own pawns and strong on open files, because they can reach the other side of the board.' },
      { fen: 'r4rk1/pp3ppp/2p3n1/4p3/4P3/2N2P2/PPP3PP/R4RK1 w',
        ask: 'It is White’s move. Take the open file before Black does.',
        hint: 'Either rook can go to d1.',
        best: { a1d1: 'White has the d-file. The other rook can join on the same file and double the pressure.', f1d1: 'White has the d-file. The other rook can join on the same file and double the pressure.' } },
      { fen: '1r4k1/pp3ppp/2p3n1/4p3/4P3/2N2P2/PPP3PP/3R2K1 w',
        ask: 'White controls the file. Where does the rook attack the most pawns?',
        hint: 'Black’s pawns on b7 and f7 stand on the same rank.',
        best: { d1d7: 'A rook on the seventh rank attacks pawns from the side and keeps the king on the back rank. Black’s pieces must now defend.' },
        also: { d1d6: 'Active, but Black’s king or knight can chase it. One square further it attacks two pawns.' } },
      { fen: '1r4k1/pp1R1ppp/2p3n1/4p3/4P3/2N2P2/PPP3PP/6K1 b', arrows: ['d7b7', 'd7f7'],
        text: '<strong>Remember:</strong> when pawns are traded, ask which file opened and which rook can get there first. A file with only an enemy pawn on it, called half-open, is useful too: your rook can attack that pawn.' }
    ]
  },
  {
    id: 'weak-pawns', group: 'Strategy basics', title: 'Attack weak pawns',
    blurb: 'Block the pawn, then count attackers and defenders',
    steps: [
      { fen: 'r1bq1rk1/pp2bppp/2n2n2/3p4/8/2N1PN2/PP2BPPP/R1BQ1RK1 w', marks: ['d5', 'd4'],
        text: 'Black’s pawn on d5 has no pawns on the c-file or e-file beside it. It is an <strong>isolated pawn</strong>: only pieces can protect it. The square in front, d4, is a safe home for White’s pieces because no pawn can attack it.' },
      { fen: 'r1bq1rk1/pp2bppp/2n2n2/3p4/8/2N1PN2/PP2BPPP/R1BQ1RK1 w',
        ask: 'Stop the isolated pawn from moving forward, using your best blocking piece.',
        hint: 'Knights are the best blockers. Which one reaches d4?',
        best: { f3d4: 'The knight blocks the pawn and controls the center. A blocked pawn is easier to attack because it can’t run away.' },
        also: { b2b3: 'A useful move, but first make sure the pawn can’t advance.' },
        wrong: { d1d4: 'The knight on c6 takes your queen. A blocker should be a piece you can afford to have attacked.' } },
      { fen: '4r1k1/pp3ppp/5n2/3p4/8/2N1P1P1/PP3P1P/3R2K1 w', arrows: ['c3d5', 'd1d5', 'f6d5'],
        ask: 'Count: White attacks d5 twice and Black defends it once. Win the pawn.',
        hint: 'Take with the less valuable piece first.',
        best: { c3d5: 'If the black knight takes back, your rook takes on d5 and you have won a pawn. Two attackers beat one defender.' },
        wrong: { d1d5: 'Black’s knight takes the rook, and you get only a knight and a pawn for it. Take with the cheaper piece first.' } },
      { fen: '4r1k1/pp3ppp/5n2/3N4/8/4P1P1/PP3P1P/3R2K1 b', marks: ['d5'],
        text: '<strong>Remember:</strong> to win a weak pawn, first block it, then attack it more times than your opponent can defend it. If you have the isolated pawn yourself, use the open files beside it to attack before the endgame.' }
    ]
  },
  {
    id: 'pawn-breaks', group: 'Strategy basics', title: 'Open the game with a pawn break',
    blurb: 'Attack a pawn chain and choose which side to play on',
    steps: [
      { moves: 'e4 e6 d4 d5 e5', view: 'black', marks: ['d4', 'e5'],
        text: 'The center is locked, so pieces have no open lines. A <strong>pawn break</strong> is a pawn move that attacks an enemy pawn and opens the position. White’s chain is d4–e5. The pawn at the back, d4, is its base.' },
      { moves: 'e4 e6 d4 d5 e5', view: 'black',
        ask: 'Attack the base of White’s chain.',
        hint: 'Which pawn can attack d4?',
        best: { c7c5: 'If d4 falls, e5 becomes weak too. This one move gives Black a plan: …Nc6, …Qb6, and more pressure on d4.' },
        also: { f7f6: 'This is also a pawn break, but it attacks the front of the chain and loosens your king. It usually comes later.' } },
      { moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5 Bd2 Nf6 f3 f4', marks: ['d5', 'd6', 'f4'], arrows: ['d5d6', 'e5f4'],
        text: 'A useful trick for locked centers: play on the side your pawns point to. White’s chain e4–d5 points to the queenside. Black’s chain d6–e5–f4 points to the kingside. Each side attacks where it has more space.' },
      { moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5 Bd2 Nf6 f3 f4',
        ask: 'You are White, so your side is the queenside. Play the pawn break.',
        hint: 'Attack the pawn on d6, the base of Black’s chain.',
        best: { c4c5: 'White attacks the base on d6 and will open the c-file for a rook. Black will answer with …g5 and …g4 on the other side. It becomes a race.' },
        also: { b2b4: 'This supports the break and is a fair idea. But the break is already possible, and in a race every move counts.' } }
    ]
  },
  {
    id: 'trades', group: 'Strategy basics', title: 'Know when to trade pieces',
    blurb: 'Trades help one side more than the other',
    steps: [
      { fen: '6k1/5ppp/4p3/3q4/3Q4/8/PP3PPP/6K1 w', marks: ['a2', 'b2'],
        text: 'White has two extra pawns on the queenside, and Black has one extra pawn in the center. White is a pawn ahead. With queens on the board Black can look for checks and tricks. Without them, the extra pawns simply run.' },
      { fen: '6k1/5ppp/4p3/3q4/3Q4/8/PP3PPP/6K1 w',
        ask: 'You are ahead. Make the game simpler.',
        hint: 'The queens face each other.',
        best: { d4d5: 'After …exd5 only kings and pawns are left. White’s two connected queenside pawns will decide the game.' } },
      { fen: '6k1/5ppp/8/3p4/8/8/PP3PPP/6K1 w', arrows: ['b2b4', 'a2a4'], marks: ['d5'],
        text: '<strong>Remember:</strong><br>• Ahead in material: trade pieces, not pawns.<br>• Behind: keep pieces and look for complications.<br>• Short of space: trades help you, because fewer pieces need room.<br>• Always ask which piece is better, yours or theirs, before you trade it.' }
    ]
  },
  {
    id: 'planning', group: 'Strategy basics', title: 'Make a plan',
    blurb: 'Three questions to ask when you don’t know what to do',
    steps: [
      { moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7',
        text: 'The opening is over and there is nothing to capture. Ask three questions:<br>1. What does my opponent want to do?<br>2. Where are the weak pawns and squares?<br>3. Which of my pieces is doing the least?<br><br>The third one almost always gives you a good move.' },
      { moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8', view: 'black', arrows: ['b8d7'], marks: ['b8'],
        text: 'Strong players do this all the time. Here Black moved a developed knight all the way back to b8! On d7 it protects e5, and the c-pawn and the bishop on b7 are free again. This is the Breyer Variation of the Ruy López.' },
      { moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7',
        ask: 'Now you are White. Improve your least active piece.',
        hint: 'One knight has not moved, and your own pawn stands on c3.',
        best: { b1d2: 'The knight begins a trip: d2, f1, then g3 or e3, close to Black’s king. It also protects e4 on the way.' },
        also: { c3c4: 'Strong players do play this. But your knight on b1 is still asleep.', c1g5: 'This develops a piece, but the knight on b1 is doing even less.', a2a4: 'A real idea against b5. But your knight on b1 is still asleep.' } },
      { moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7 Nbd2 Bb7', arrows: ['d2f1', 'f1g3'],
        text: '<strong>Remember:</strong> a plan can be small. Find your worst piece, pick a better square, and take the moves to get it there. Then ask the three questions again.' }
    ]
  },

  /* ── PLANS AFTER EACH OPENING ── */
  {
    id: 'plan-sicilian', opening: 'sicilian', group: 'Plans for your openings', title: 'Sicilian Defense',
    blurb: 'Black: use the c-file and win the race',
    steps: [
      { after: 'sicilian', view: 'black', marks: ['d6', 'e7'], arrows: ['c8c3'],
        text: 'You traded your c-pawn for White’s d-pawn. You now have two center pawns against one, and a half-open c-file for your rook. White has more space and faster development, so White usually attacks your king.' },
      { after: 'sicilian', view: 'black',
        ask: 'Choose your setup. There are several good moves here. Which small pawn move prepares …b5 and keeps pieces off b5?',
        hint: 'It is the Najdorf Variation.',
        best: { a7a6: 'The Najdorf. White’s knights and bishop can’t use b5, and you are ready to expand with …b5.' },
        also: { g7g6: 'This is the Dragon: the bishop goes to g7 and looks down the long diagonal. A good system, but the question is about b5.', b8c6: 'This is the Classical: simple development. A good system, but the question is about b5.', e7e6: 'This is the Scheveningen: a small, solid center. A good system, but the question is about b5.' } },
      { after: 'sicilian', moves: 'a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7 g4', view: 'black', arrows: ['g4g5'],
        ask: 'The kings are on opposite sides, so it is a race. White is pushing pawns at your king. What do you do?',
        hint: 'Attack White’s king with your own pawns.',
        best: { b7b5: 'In a race, attack first and defend only when you must. Next come …b4 to push the knight away, and a rook on the c-file.' },
        also: { h7h6: 'This gives White’s pawns a target and helps them open lines. Use the move for your own attack.', a8c8: 'A useful square for the rook, but pawns should open the way first.' } },
      { after: 'sicilian', moves: 'a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7 g4 b5', view: 'black', arrows: ['b5b4', 'd6d5'],
        text: '<strong>Your plan in the Sicilian:</strong><br>• Put a rook on the half-open c-file.<br>• Push …a6, …b5 and …b4 against the knight on c3.<br>• Watch for …d5. If you can play it safely, you usually solve all your problems.' }
    ]
  },
  {
    id: 'plan-french', opening: 'french', group: 'Plans for your openings', title: 'French Defense',
    blurb: 'Black: break down White’s pawn chain',
    steps: [
      { after: 'french', view: 'black', arrows: ['g5d8', 'e4d5'],
        text: 'White’s bishop pins your knight, and White wants to push e5. A calm answer is …Be7, which ends the pin. After e5 the center closes and your plan is clear: attack the pawns that hold it.' },
      { after: 'french', moves: 'Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3', view: 'black', marks: ['d4', 'e5'],
        ask: 'White has built a big chain. Strike at its base.',
        hint: 'The base of the chain is d4.',
        best: { c7c5: 'The key French move. You put pressure on d4 and gain space, and your knights can come to c6 and b6.' },
        also: { f7f6: 'This attacks the front of the chain. It is a real idea, but it is stronger after …c5 and …Nc6.', a7a6: 'This helps you later on the queenside, but strike at the center first.' } },
      { after: 'french', moves: 'Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5 Qd2 Nc6 O-O-O', view: 'black', arrows: ['c5d4', 'f7f6'], marks: ['c8'],
        text: '<strong>Your plan in the French:</strong><br>• Play …c5 and …Nc6 against d4.<br>• Later, …f6 attacks e5 and opens the f-file.<br>• Look after the bishop on c8. Bring it out with …b6 and …Ba6, or by way of d7.<br>• White has more space on the kingside, so watch for an attack there.' }
    ]
  },
  {
    id: 'plan-italian', opening: 'italian', group: 'Plans for your openings', title: 'Italian Game',
    blurb: 'White: use your active pieces before the endgame',
    steps: [
      { after: 'italian', arrows: ['d4e5', 'd4c5'],
        text: 'The pawn on d4 attacks both e5 and the bishop on c5. Black usually takes it, and you take back to get two pawns side by side in the center.' },
      { after: 'italian', moves: 'exd4',
        ask: 'Black took on d4. Take back and build your center.',
        hint: 'That is why you played c3.',
        best: { c3d4: 'Now e4 and d4 stand side by side, and the bishop on c5 is attacked. This was the point of c3.' },
        also: { f3d4: 'This gives up the big center you prepared. Use the c-pawn.', e4e5: 'An interesting attacking move that is really played. But the plan here is a pawn center.' } },
      { after: 'italian', moves: 'exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5', marks: ['d4', 'd5'],
        ask: 'Black struck back in the center. Your d4 pawn is isolated, but your pieces are active. Find a move that attacks the knight on d5 again.',
        hint: 'The queen can line up behind the bishop on c4.',
        best: { d1b3: 'The queen and bishop both attack d5, and the queen also looks at b7. Black must react.' },
        also: { e1g1: 'A very good move too: it makes your king safe. But look for the move that attacks d5.' } },
      { after: 'italian', moves: 'exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O O-O Rfe1 c6', arrows: ['f3e5', 'd2e4', 'a1c1'],
        text: '<strong>Your plan in the Italian:</strong><br>• An isolated pawn gives you open lines now and a weakness later. Play actively.<br>• Put rooks on the c-file and e-file, and knights on e4 and e5.<br>• Keep pieces on the board. Trades help Black attack d4.' }
    ]
  },
  {
    id: 'plan-ruy', opening: 'ruy-lopez', group: 'Plans for your openings', title: 'Ruy López',
    blurb: 'White: prepare d4 and build up slowly',
    steps: [
      { after: 'ruy-lopez', arrows: ['a4c6', 'f3e5'], marks: ['e5'],
        text: 'Your bishop attacks the knight that protects e5. You don’t win the pawn at once, but Black has to keep it in mind. Your long-term goal is a pawn on d4, supported by a pawn on c3.' },
      { after: 'ruy-lopez', moves: 'Be7 Re1 b5 Bb3 d6', arrows: ['c6a5'],
        ask: 'You want to play d4 and keep a pawn there. Black also wants …Na5 to trade your bishop. Which move helps with both?',
        hint: 'It supports d4 and leaves an empty square behind it for the bishop.',
        best: { c2c3: 'The pawn supports d4 and the bishop gets c2 as a safe square. One move, two jobs.' },
        also: { d2d4: 'Too early. After …Nxd4, Nxd4 exd4, taking back with the queen runs into …c5 and …c4, which traps your bishop.', a2a4: 'A real idea against b5, but it does not prepare d4.', h2h3: 'This is useful soon, but the bishop on b3 needs an escape square first.' } },
      { after: 'ruy-lopez', moves: 'Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5',
        ask: 'Everything is ready. Take your share of the center.',
        hint: 'This is what c3 was for.',
        best: { d2d4: 'You have your center. If Black takes, you take back with the c-pawn and keep two pawns side by side.' },
        also: { d2d3: 'Solid, but you prepared for more.' } },
      { after: 'ruy-lopez', moves: 'Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7', arrows: ['b1d2', 'd2f1', 'f1g3'],
        text: '<strong>Your plan in the Ruy López:</strong><br>• Keep the tension in the center. Don’t hurry to trade pawns.<br>• Bring the knight from b1 to d2, f1 and g3.<br>• The bishop on c2 supports e4 and points at Black’s king. If the center closes with d5, attack on the kingside.' }
    ]
  },
  {
    id: 'plan-qg', opening: 'queens-gambit', group: 'Plans for your openings', title: 'Queen’s Gambit',
    blurb: 'White: use the minority attack',
    steps: [
      { after: 'queens-gambit', arrows: ['c4d5', 'g5f6'], marks: ['d5'],
        text: 'Everything White has played presses on d5: the c-pawn, the knight on c3, and the bishop that attacks the knight defending it. Black is solid, but the bishop on c8 is shut in.' },
      { after: 'queens-gambit', moves: 'O-O cxd5 exd5 Bd3 Nbd7 Qc2 Re8 Nge2 c6 O-O Nf8', marks: ['a2', 'b2', 'a7', 'b7', 'c6'],
        text: 'White traded on d5. Now count the queenside pawns: White has two and Black has three. It sounds strange, but White attacks there with fewer pawns. The goal is to give Black a weak pawn on c6. This is the <strong>minority attack</strong>.' },
      { after: 'queens-gambit', moves: 'O-O cxd5 exd5 Bd3 Nbd7 Qc2 Re8 Nge2 c6 O-O Nf8 Rab1 Be6',
        ask: 'The rook on b1 is ready to help. Start the minority attack.',
        hint: 'You want to reach b5 and attack c6.',
        best: { b2b4: 'Next comes b5. If Black takes, d5 is weak. If you take on c6, the pawn on c6 is weak. Black has a problem either way.' },
        also: { f2f3: 'This is another real plan: prepare e4 in the center. But here, play on the queenside.' } },
      { after: 'queens-gambit', moves: 'O-O cxd5 exd5 Bd3 Nbd7 Qc2 Re8 Nge2 c6 O-O Nf8 Rab1 Be6 b4', arrows: ['b4b5', 'c2c6'], marks: ['c6'],
        text: '<strong>Your plan in the Queen’s Gambit:</strong><br>• Put pressure on d5, then trade there at a good moment.<br>• Push b4–b5 to create a weakness on c6, then attack it on the c-file.<br>• Black’s chances are on the kingside, so keep an eye on your king.' }
    ]
  },
  {
    id: 'plan-kid', opening: 'kings-indian', group: 'Plans for your openings', title: 'King’s Indian Defense',
    blurb: 'Black: attack on the kingside',
    steps: [
      { after: 'kings-indian', view: 'black', marks: ['c4', 'd4', 'e4'], arrows: ['g7d4'],
        text: 'White has a big pawn center. You let that happen on purpose. Your king is already safe, and your bishop on g7 looks at d4. Now it is time to hit back.' },
      { after: 'kings-indian', moves: 'Be2', view: 'black',
        ask: 'Challenge the center with a pawn.',
        hint: 'The pawn on d6 supports it.',
        best: { e7e5: 'If White takes twice, the queens come off and you are fine: Nxe5 is answered by …Nxe4. Usually White closes the center with d5.' },
        also: { c7c5: 'This is also a good way to hit the center and leads to different positions. Here we look at …e5.' } },
      { after: 'kings-indian', moves: 'Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3', view: 'black',
        ask: 'The center is closed and your chain points to the kingside. Start your attack.',
        hint: 'You moved the knight from f6 to make room for this pawn.',
        best: { f7f5: 'This is the main idea of the King’s Indian. Next come …f4, …g5 and …g4, straight at White’s king.' },
        also: { a7a5: 'This slows White down on the queenside. But your attack is on the other side, and time matters.' } },
      { after: 'kings-indian', moves: 'Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5 Bd2 Nf6 f3 f4', view: 'black', arrows: ['g6g5', 'e7g6', 'c4c5'],
        text: '<strong>Your plan in the King’s Indian:</strong><br>• Push …f5, …f4, …g5 and …g4.<br>• Bring your pieces to the kingside. Keep the bishop on c8, because it helps you attack h3.<br>• White will break through with c5 on the other side. Don’t defend too much: your attack is aimed at the king.' }
    ]
  },
  {
    id: 'plan-caro', opening: 'caro-kann', group: 'Plans for your openings', title: 'Caro-Kann Defense',
    blurb: 'Black: stay solid, then play …c5',
    steps: [
      { after: 'caro-kann', view: 'black', marks: ['f5'], arrows: ['f5e4'],
        text: 'Your bishop is outside the pawns and attacks the knight on e4. You have no weaknesses. White has a little more space, so your aim is to finish development safely and then free your position.' },
      { after: 'caro-kann', moves: 'Ng3', view: 'black', arrows: ['g3f5'],
        ask: 'White attacks your bishop. Where does it go?',
        hint: 'Keep it on the same diagonal.',
        best: { f5g6: 'The bishop stays active on the b1–h7 diagonal. If White ever takes it, …hxg6 opens the h-file for your rook.' },
        also: { f5d7: 'Too passive. You brought the bishop out to keep it outside the pawns.', f5e6: 'The bishop blocks your e-pawn there, so your kingside develops slowly.' } },
      { after: 'caro-kann', moves: 'Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bf4 Ngf6 O-O-O Be7 Kb1 O-O Ne4 Nxe4 Qxe4 Nf6 Qd3', view: 'black',
        ask: 'You are developed and castled. Use the pawn break that frees your position.',
        hint: 'Attack the pawn on d4.',
        best: { c6c5: 'This challenges White’s only center pawn and opens the c-file toward White’s king.' },
        also: { d8d5: 'A good active square for the queen. But look for the pawn break.', b7b5: 'This gains space, but it leaves c6 weak. There is a more direct break.' } },
      { after: 'caro-kann', moves: 'Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bf4 Ngf6 O-O-O Be7 Kb1 O-O Ne4 Nxe4 Qxe4 Nf6 Qd3 c5', view: 'black', arrows: ['c5d4', 'a8c8'],
        text: '<strong>Your plan in the Caro-Kann:</strong><br>• Bring the light-squared bishop out before …e6.<br>• Trade a pair or two of minor pieces, because White has more space.<br>• Finish development, then play …c5.<br>• Your pawns are healthy, so a quiet endgame is often good for you.' }
    ]
  },
  {
    id: 'plan-london', opening: 'london', group: 'Plans for your openings', title: 'London System',
    blurb: 'White: put a knight on e5 and attack',
    steps: [
      { after: 'london', marks: ['c3', 'd4', 'e3', 'e5'], arrows: ['f4e5', 'f3e5'],
        text: 'Your pawns on c3, d4 and e3 form a triangle that is very hard to break. They stand on dark squares, so it matters that your dark-squared bishop is already outside. Your key square is e5.' },
      { after: 'london', moves: 'Nc6 Nbd2 Bd6', arrows: ['d6f4'],
        ask: 'Black offers to trade bishops. Move yours so that a trade on that square helps you.',
        hint: 'If Black takes there, your h-pawn takes back.',
        best: { f4g3: 'If Black takes on g3, you play hxg3 and your rook on h1 gets an open file toward Black’s king.' },
        also: { f4d6: 'This is playable, but Black’s queen takes back on a good square. Let Black decide to trade.', f3e5: 'This is also played and fights for your key square. But look for the bishop move.' } },
      { after: 'london', moves: 'Nc6 Nbd2 Bd6 Bg3 O-O Bd3 b6',
        ask: 'You are ready. Put a piece on your key square.',
        hint: 'The knight on f3 can go there.',
        best: { f3e5: 'The knight on e5 is supported by the d4 pawn and the bishop. It clears the way for f4 and for your queen to go to f3 or h5.' },
        also: { e1g1: 'Safe and good. But Black is ready to play …Bb7 and take control of e4 and e5, so go there first.', e3e4: 'Strong too: it opens the center for your pieces. The plan in this lesson uses the e5 square.' } },
      { after: 'london', moves: 'Nc6 Nbd2 Bd6 Bg3 O-O Bd3 b6 Ne5 Bb7 f4', arrows: ['d1f3', 'd3h7'], marks: ['e5'],
        text: '<strong>Your plan in the London:</strong><br>• Build the triangle, then put a knight on e5 and support it with f4.<br>• Point the bishop on d3 at h7 and bring the queen to the kingside.<br>• If Black stops you from using e5, play e4 to open the center instead.' }
    ]
  }
];
