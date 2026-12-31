/* ═══════════════════════════════════════
   stats.js — Saved master-game statistics
   Shown when Lichess cannot be reached.
   Source: Lichess masters database, position after the first STATS_PLIES half-moves
═══════════════════════════════════════ */

const STATS_PLIES = 6;
const SAVED_STATS_DATE = '31 December 2026';
const SAVED_STATS = {
  "sicilian": {"white":55215,"draws":90957,"black":42719,"moves":[{"san":"Nxd4","white":52738,"draws":88118,"black":40654},{"san":"Qxd4","white":2449,"draws":2801,"black":2014},{"san":"c3","white":19,"draws":16,"black":35},{"san":"Bb5+","white":7,"draws":18,"black":10},{"san":"Bc4","white":2,"draws":3,"black":4},{"san":"Qd2","white":0,"draws":1,"black":1}]},
  "french": {"white":10707,"draws":14936,"black":6797,"moves":[{"san":"e5","white":5812,"draws":7971,"black":3304},{"san":"Bg5","white":4710,"draws":6702,"black":3304},{"san":"exd5","white":113,"draws":198,"black":127},{"san":"Bd3","white":64,"draws":58,"black":51},{"san":"Qd3","white":3,"draws":5,"black":3},{"san":"Nf3","white":3,"draws":0,"black":5}]},
  "italian": {"white":7305,"draws":13742,"black":5932,"moves":[{"san":"c3","white":3918,"draws":8013,"black":3065},{"san":"O-O","white":1477,"draws":2570,"black":1220},{"san":"d3","white":1287,"draws":2064,"black":1024},{"san":"b4","white":479,"draws":778,"black":510},{"san":"Nc3","white":108,"draws":224,"black":87},{"san":"d4","white":20,"draws":70,"black":21}]},
  "ruy-lopez": {"white":35424,"draws":65190,"black":22977,"moves":[{"san":"Ba4","white":32698,"draws":59244,"black":20814},{"san":"Bxc6","white":2716,"draws":5917,"black":2147},{"san":"Bc4","white":10,"draws":28,"black":13},{"san":"O-O","white":0,"draws":0,"black":2},{"san":"d4","white":0,"draws":1,"black":0},{"san":"Be2","white":0,"draws":0,"black":1}]},
  "queens-gambit": {"white":12019,"draws":18289,"black":6089,"moves":[{"san":"cxd5","white":6840,"draws":9433,"black":3253},{"san":"Bg5","white":2621,"draws":4349,"black":1412},{"san":"Nf3","white":2454,"draws":4344,"black":1346},{"san":"Bf4","white":66,"draws":79,"black":30},{"san":"e3","white":29,"draws":70,"black":36},{"san":"g3","white":9,"draws":9,"black":8}]},
  "kings-indian": {"white":30919,"draws":32198,"black":19674,"moves":[{"san":"e4","white":28414,"draws":29577,"black":17927},{"san":"Nf3","white":1638,"draws":1656,"black":1124},{"san":"g3","white":564,"draws":664,"black":405},{"san":"Bg5","white":265,"draws":249,"black":182},{"san":"Bf4","white":22,"draws":24,"black":19},{"san":"e3","white":7,"draws":7,"black":8}]},
  "caro-kann": {"white":5621,"draws":10059,"black":4685,"moves":[{"san":"Nxe4","white":5612,"draws":10047,"black":4663},{"san":"Bc4","white":4,"draws":4,"black":14},{"san":"f3","white":3,"draws":7,"black":8},{"san":"Nge2","white":1,"draws":1,"black":0},{"san":"h3","white":1,"draws":0,"black":0}]},
  "london": {"white":782,"draws":955,"black":509,"moves":[{"san":"Nf3","white":379,"draws":457,"black":223},{"san":"Nd2","white":331,"draws":427,"black":244},{"san":"c3","white":24,"draws":33,"black":20},{"san":"Bd3","white":22,"draws":20,"black":11},{"san":"c4","white":15,"draws":13,"black":6},{"san":"Nc3","white":8,"draws":4,"black":1}]}
};
