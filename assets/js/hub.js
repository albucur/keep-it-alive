/* Keep It Alive · hub.js · THE TANK: top tabs, chapter list, chapter detail with Shift cards, five library drawers */
(function () {
  'use strict';
  var K = window.KIA, A = window.KIA_ADMIN, S = window.KIASH;
  var CH = [
    ['I', 'The Leaky Bubble', ''], ['II', 'The Chemical Workshop', 'Water, the four bricks, enzymes, doors'], ['III', 'Power Plant', 'Fire, ATP, the proton dam'],
    ['IV', 'Catching Light', 'Photosynthesis and plant plumbing'], ['V', 'The Code and the Copy', 'DNA, copying, reading'], ['VI', 'Splitting and Shuffling', 'One cell becomes two'],
    ['VII', 'Packets, Not Paint', 'Inheritance'], ['VIII', 'The Merger', 'The partners inside your cells'], ['IX', 'The Tree of Life', 'Selection and kinship'],
    ['X', 'Too Big to Breathe', 'Gills, lungs, pumps, digestion'], ['XI', 'Out of Water & Holding Steady', 'Frames, water, heat, hormones'],
    ['XII', 'Fast Signals', 'Nerves, senses, behaviour'], ['XIII', 'The Arms Race', 'Defences and infection'], ['Finale', 'The Living Web', 'Keep the whole tank alive']
  ];
  var SH = [
    { id: 'f1', n: 1, title: 'Oil and Water', thumb: 'ch01-s1-thumb', sub: 'Robert Hooke (1665)' },
    { id: 'f2', n: 2, title: 'Bigger Is Not Better', thumb: 'ch01-s2-thumb', sub: 'Antonie van Leeuwenhoek' },
    { id: 'f3', n: 3, title: 'The Water Rush', thumb: 'ch01-s3-thumb', sub: 'Leeuwenhoek and Hooke' }
  ];
  var SH2 = [
    { id: 'g1', n: 1, title: 'The Strange Liquid', thumb: 'ch02-s1-thumb', sub: 'Cavendish and Lavoisier' },
    { id: 'g2', n: 2, title: 'Four Kinds of Brick', thumb: 'ch02-s2-thumb', sub: 'Emil Fischer' },
    { id: 'g3', n: 3, title: 'The Catalyst Bench', thumb: 'ch02-s3-thumb', sub: 'Eduard Buchner' },
    { id: 'g4', n: 4, title: 'Doors and Gates', thumb: 'ch02-s4-thumb', sub: 'Singer and Nicolson' }
  ];
  var SH3 = [
    { id: 'h1', n: 1, title: 'Slow Fire', thumb: 'ch03-s1-thumb', sub: 'Lavoisier and Laplace' },
    { id: 'h2', n: 2, title: 'The Energy Coin', thumb: 'ch03-s2-thumb', sub: 'Lohmann and Lipmann' },
    { id: 'h3', n: 3, title: 'The Proton Dam', thumb: 'ch03-s3-thumb', sub: 'Mitchell and Glynn House' },
    { id: 'h4', n: 4, title: 'Running on Empty', thumb: 'ch03-s4-thumb', sub: 'Pasteur and Buchner' }
  ];
  var SH4 = [
    { id: 'i1', n: 1, title: 'Where Does the Tree Come From?', thumb: 'ch04-s1-thumb', sub: 'Van Helmont and Sachs' },
    { id: 'i2', n: 2, title: 'Splitting Water', thumb: 'ch04-s2-thumb', sub: 'Ingenhousz and Engelmann' },
    { id: 'i3', n: 3, title: 'Building Sugar', thumb: 'ch04-s3-thumb', sub: 'Hill, Calvin and Benson' },
    { id: 'i4', n: 4, title: 'Plumbing Without a Pump', thumb: 'ch04-s4-thumb', sub: 'Dixon, Joly and Darwin' }
  ];
  var SH5 = [
    { id: 'j1', n: 1, title: 'What Carries the Recipe?', thumb: 'ch05-s1-thumb', sub: 'Avery, Hershey and Chase' },
    { id: 'j2', n: 2, title: 'Photo 51 and the Copy', thumb: 'ch05-s2-thumb', sub: 'Franklin, Meselson and Stahl' },
    { id: 'j3', n: 3, title: 'Reading the Recipe', thumb: 'ch05-s3-thumb', sub: 'Beadle, Tatum and Nirenberg' },
    { id: 'j4', n: 4, title: 'Switches and Typos', thumb: 'ch05-s4-thumb', sub: 'Jacob, Monod and McClintock' }
  ];
  var SH6 = [
    { id: 'k1', n: 1, title: 'One Becomes Two', thumb: 'ch06-s1-thumb', sub: 'Flemming and Virchow' },
    { id: 'k2', n: 2, title: 'Checkpoints', thumb: 'ch06-s2-thumb', sub: 'Boveri, Hartwell, Nurse and Hunt' },
    { id: 'k3', n: 3, title: 'Shuffle the Deck', thumb: 'ch06-s3-thumb', sub: 'Weismann and van Beneden' }
  ];
  var SH7 = [
    { id: 'l1', n: 1, title: 'Pea Counts', thumb: 'ch07-s1-thumb', sub: 'Mendel (1866) & 1900 Rediscovery' },
    { id: 'l2', n: 2, title: 'Genes Ride Chromosomes', thumb: 'ch07-s2-thumb', sub: 'Sutton, Boveri, Morgan & Sturtevant' },
    { id: 'l3', n: 3, title: 'Family Trees', thumb: 'ch07-s3-thumb', sub: 'Garrod & Royal Pedigrees' },
    { id: 'l4', n: 4, title: 'Beyond Simple Dominance', thumb: 'ch07-s4-thumb', sub: 'Landsteiner & Nilsson-Ehle' }
  ];
  var SH8 = [
    { id: 'm1', n: 1, title: 'The Energy-per-Gene Wall', thumb: 'ch08-s1-thumb', sub: 'Margulis, Lane & Martin' },
    { id: 'm2', n: 2, title: 'Swallowed, Not Digested', thumb: 'ch08-s2-thumb', sub: 'Mereschkowski & Margulis' },
    { id: 'm3', n: 3, title: 'Tour Inside the Cell', thumb: 'ch08-s3-thumb', sub: 'Schleiden, Schwann & Palade' }
  ];
  var SH9 = [
    { id: 'n1', n: 1, title: 'The Grinder’s Ledger', thumb: 'ch09-s1-thumb', sub: 'Wallace, Darwin, Hardy & Kettlewell' },
    { id: 'n2', n: 2, title: 'Splitting Lineages', thumb: 'ch09-s2-thumb', sub: 'Darwin’s Tree & the Grants’ Finches' },
    { id: 'n3', n: 3, title: 'Three Domains and the Small', thumb: 'ch09-s3-thumb', sub: 'Woese, Fox, Redi & Pasteur' },
    { id: 'n4', n: 4, title: 'Fungi, Plants, Animals', thumb: 'ch09-s4-thumb', sub: 'Linnaeus & Whittaker' }
  ];
  var SH10 = [
    { id: 'o1', n: 1, title: 'The Square-Cube Wall', thumb: 'ch10-s1-thumb', sub: 'Galileo & the Cork Cold Case' },
    { id: 'o2', n: 2, title: 'Gills and Lungs', thumb: 'ch10-s2-thumb', sub: 'Malpighi & Countercurrent Flow' },
    { id: 'o3', n: 3, title: 'The Pump and the Pipes', thumb: 'ch10-s3-thumb', sub: 'Harvey & Malpighi' },
    { id: 'o4', n: 4, title: 'Breaking Food Down', thumb: 'ch10-s4-thumb', sub: 'Spallanzani, Beaumont & Pavlov' }
  ];
  var SH11 = [
    { id: 'p1', n: 1, title: 'Standing Up and Pulling', thumb: 'ch11-s1-thumb', sub: 'Anning, Tiktaalik & Antagonistic Pairs' },
    { id: 'p2', n: 2, title: 'Water on Land', thumb: 'ch11-s2-thumb', sub: 'Bernard, Cannon & the Nephron' },
    { id: 'p3', n: 3, title: 'Holding Temperature', thumb: 'ch11-s3-thumb', sub: 'Thermoregulation & Kleiber Scaling' },
    { id: 'p4', n: 4, title: 'Slow Signals: Hormones & Signalling', thumb: 'ch11-s4-thumb', sub: 'Bayliss, Starling, Banting, Best & Auxin' }
  ];
  var SH12 = [
    { id: 'q1', n: 1, title: 'Frog Legs and the Spike', thumb: 'ch12-s1-thumb', sub: 'Galvani, Volta, Hodgkin & Huxley' },
    { id: 'q2', n: 2, title: 'Across the Gap', thumb: 'ch12-s2-thumb', sub: 'Loewi’s Frog Hearts & Sherrington' },
    { id: 'q3', n: 3, title: 'Senses and the Control Room', thumb: 'ch12-s3-thumb', sub: 'Müller, Cajal, Golgi & Reflex Arcs' },
    { id: 'q4', n: 4, title: 'Behaviour and Clocks', thumb: 'ch12-s4-thumb', sub: 'Tinbergen, Siffre & Hamilton' }
  ];
  var SH13 = [
    { id: 'r1', n: 1, title: 'Walls and Alarms', thumb: 'ch13-s1-thumb', sub: 'Metchnikoff’s Starfish & Pasteur' },
    { id: 'r2', n: 2, title: 'Self, Not-Self and Memory', thumb: 'ch13-s2-thumb', sub: 'Jenner & Burnet’s Clonal Selection' },
    { id: 'r3', n: 3, title: 'Infection and Resistance', thumb: 'ch13-s3-thumb', sub: 'Fleming, Marshall & Selection' }
  ];
  var SH14 = [
    { id: 's1', n: 1, title: 'Populations and Limits', thumb: 'fin-s1-thumb', sub: 'Gause, Verhulst & Lincoln Index' },
    { id: 's2', n: 2, title: 'Webs and Cycles', thumb: 'fin-s2-thumb', sub: 'Lindeman, Simard & O₂ Curves' },
    { id: 's3', n: 3, title: 'Niches, Stability and Change', thumb: 'fin-s3-thumb', sub: 'MacArthur’s Warblers & Paine’s Starfish' },
    { id: 's4', n: 4, title: 'Synthesis · Keep It Alive', thumb: 'fin-s4-thumb', sub: 'Cascades, Miller–Urey & Dawn' }
  ];
  var sel = 0;
  function $(s) { return document.querySelector(s); }
  function stars(n) { return '<span class="stars" aria-label="' + n + ' of 3 stars">' + '★★★'.slice(0, n) + '<span class="off">' + '★★★'.slice(n) + '</span></span>'; }
  function nextShift() { return SH.filter(function (s) { return !K.lessonDone(s.id); })[0]; }
  function cardCount() { return window.KIA_DECK ? KIA_DECK.cards.filter(function (c) { return K.unlockedCards(c.lesson); }).length : 0; }
  function records() { return (window.KIA_RECORDS || []); }

  function list() {
    var host = $('#hub-list'), done = K.chapterDone();
    host.innerHTML = CH.map(function (c, i) {
      var state = i === 0 ? (done ? '<span class="stable">✓ STABLE</span>' : '<span class="next-chip">NEXT</span>') : i === 1 && K.chapter2Open() ? (K.chapter2Done() ? '<span class="stable">✓ STABLE</span>' : (done || K.preview()) ? '<span class="next-chip">NEXT</span>' : '<span class="sealed">SEALED</span>') : i === 2 && K.chapter3Open() ? (K.chapter3Done() ? '<span class="stable">✓ STABLE</span>' : (K.chapter2Done() || K.preview()) ? '<span class="next-chip">NEXT</span>' : '<span class="sealed">SEALED</span>') : i === 3 && K.chapter4Open() ? (K.chapter4Done() ? '<span class="stable">✓ STABLE</span>' : (K.chapter3Done() || K.preview()) ? '<span class="next-chip">NEXT</span>' : '<span class="sealed">SEALED</span>') : i === 4 && K.chapter5Open() ? (K.chapter5Done() ? '<span class="stable">✓ STABLE</span>' : (K.chapter4Done() || K.preview()) ? '<span class="next-chip">NEXT</span>' : '<span class="sealed">SEALED</span>') : '<span class="sealed">SEALED</span>';
      return '<button type="button" class="ch-row' + (i === 0 && !done ? ' is-next' : '') + '" data-ch="' + i + '" aria-pressed="' + (i === sel) + '"><span class="ch-no">' + (c[0] === 'Finale' ? 'FINALE' : 'CHAPTER ' + c[0]) + '</span><span class="ch-name">' + c[1] + '</span>' + state + '</button>';
    }).join('');
    host.querySelectorAll('.ch-row').forEach(function (b) { b.onclick = function () { sel = +b.getAttribute('data-ch'); var y = host.scrollTop; list(); host.scrollTop = y; detail(); }; });
  }
  function detail() {
    var c = CH[sel], host = $('#hub-detail'), h;
    if (sel === 13 && K.chapter14Open()) {
      var nx14 = SH14.filter(function (s) { return !K.lessonDone(s.id); })[0], done14 = K.chapter14Done(), courseDone = K.viableOf(14);
      h = '<div class="ch-hero"><img src="assets/art/fin/' + (done14 || courseDone ? 'fin-close' : 'fin-open') + '.webp" alt="' + (done14 || courseDone ? 'Finale dawn closing art: all Tidewell zones stable, Organism alive in the living web, tardigrade bonus revealed, and Mira’s first full smile' : 'Finale opening art: Tidewell biodome control room at night with all five zones visible through glass') + '" width="1152" height="864"><div><div class="sh-kicker">FINALE · KEEP IT ALIVE</div><h2>The Living Web</h2><p class="sh-muted">Populations &amp; limits, energy flow &amp; nutrient cycles, niches &amp; keystone species, and full-biodome cascade synthesis.</p>' + (courseDone ? '<span class="stable">✓ COURSE COMPLETE · 13/13 TARDIGRADES</span>' : done14 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH14.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx14 && nx14.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Finale Part ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/fin/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/fin/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">PART ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done14 ? ' teal hub-next' : '') + '" data-board="The Long Night: course-wide MIRA ASKS is open." href="chapters/fin/ride.html?from=hub">MIRA ASKS · THE LONG NIGHT</a><a class="btn ghost" href="chapters/fin/index.html?from=hub">FINALE PAGE</a></div>';
    } else if (sel === 12 && K.chapter13Open()) {
      var nx13 = SH13.filter(function (s) { return !K.lessonDone(s.id); })[0], done13 = K.chapter13Done();
      var hero13 = done13
        ? '<div style="position:relative"><img src="assets/art/ch13/ch13-close.webp" alt="Chapter XIII closing art: agar plate with antimicrobial disks, clear zones of inhibition, one resistant colony inside a zone, and Spore still present beside the plate" width="1152" height="864"><svg viewBox="0 0 1152 864" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true"><circle cx="480" cy="286" r="82" fill="none" stroke="#5ce1e6" stroke-width="4" stroke-dasharray="10 6"/><circle cx="664" cy="364" r="82" fill="none" stroke="#5ce1e6" stroke-width="4" stroke-dasharray="10 6"/><circle cx="344" cy="416" r="82" fill="none" stroke="#5ce1e6" stroke-width="4" stroke-dasharray="10 6"/><circle cx="466" cy="548" r="78" fill="none" stroke="#5ce1e6" stroke-width="4" stroke-dasharray="10 6"/><circle cx="660" cy="530" r="78" fill="none" stroke="#ff8a65" stroke-width="5"/><circle cx="664" cy="526" r="24" fill="none" stroke="#ffd166" stroke-width="4"/></svg></div>'
        : '<img src="assets/art/ch13/ch13-open.webp" alt="Chapter XIII opening art: dim Tidewell biosafety bench with agar plates, incubator, microscope, stained blood-smear slides, and Spore peeking from behind the incubator" width="1152" height="864">';
      h = '<div class="ch-hero">' + hero13 + '<div><div class="sh-kicker">CHAPTER XIII</div><h2>The Arms Race</h2><p class="sh-muted">Innate barriers and phagocytosis, adaptive clonal selection and immune memory, vaccination, and antibiotic resistance.</p>' + (done13 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH13.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx13 && nx13.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch13/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch13/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done13 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch13/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch13/index.html?from=hub">CHAPTER XIII PAGE</a></div>';
    } else if (sel === 11 && K.chapter12Open()) {
      var nx12 = SH12.filter(function (s) { return !K.lessonDone(s.id); })[0], done12 = K.chapter12Done();
      h = '<div class="ch-hero"><img src="assets/art/ch12/' + (done12 ? 'ch12-close' : 'ch12-open') + '.webp" alt="' + (done12 ? 'Chapter XII closing art: Organism reacting instantly to a shadow with glowing myelinated nerve pathway from eye to brain to muscle' : 'Chapter XII opening art: dim Tidewell neuro lab with oscilloscope trace, squid specimen tray, reflex hammer, model brain, and choice chamber') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER XII</div><h2>Fast Signals</h2><p class="sh-muted">All-or-nothing action potentials, chemical synapses, spinal reflex arcs, and innate vs learned behaviour.</p>' + (done12 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH12.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx12 && nx12.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch12/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch12/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done12 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch12/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch12/index.html?from=hub">CHAPTER XII PAGE</a></div>';
    } else if (sel === 10 && K.chapter11Open()) {
      var nx11 = SH11.filter(function (s) { return !K.lessonDone(s.id); })[0], done11 = K.chapter11Done();
      h = '<div class="ch-hero"><img src="assets/art/ch11/' + (done11 ? 'ch11-close' : 'ch11-open') + '.webp" alt="' + (done11 ? 'Chapter XI closing art: warm-bodied land vertebrate on savanna deck at sunset with glowing skeleton, kidney, and hormone glands' : 'Chapter XI opening art: savanna deck bench with bone specimens, joint model, kidney tray, thermometers, and plant leaning toward lamp') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER XI</div><h2>Out of Water &amp; Holding Steady</h2><p class="sh-muted">Antagonistic levers, kidney osmoregulation, negative-feedback thermoregulation, and slow chemical signals.</p>' + (done11 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH11.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx11 && nx11.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch11/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch11/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done11 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch11/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch11/index.html?from=hub">CHAPTER XI PAGE</a></div>';
    } else if (sel === 9 && K.chapter10Open()) {
      var nx10 = SH10.filter(function (s) { return !K.lessonDone(s.id); })[0], done10 = K.chapter10Done();
      h = '<div class="ch-hero"><img src="assets/art/ch10/' + (done10 ? 'ch10-close' : 'ch10-open') + '.webp" alt="' + (done10 ? 'Chapter X closing art: small fish-like vertebrate swimming in reef tank with glowing cutaway gills, heart, and branching vessels' : 'Chapter X opening art: Tidewell physiology bench with preserved fish, heart specimen jar, indicator agar cubes, and stethoscope') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER X</div><h2>Too Big to Breathe</h2><p class="sh-muted">Square-cube wall, countercurrent gills, one-way circulation, and digestive enzymes.</p>' + (done10 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH10.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx10 && nx10.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch10/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch10/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done10 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch10/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch10/index.html?from=hub">CHAPTER X PAGE</a></div>';
    } else if (sel === 8 && K.chapter9Open()) {
      var nx9 = SH9.filter(function (s) { return !K.lessonDone(s.id); })[0], done9 = K.chapter9Done();
      h = '<div class="ch-hero"><img src="assets/art/ch09/' + (done9 ? 'ch09-close' : 'ch09-open') + '.webp" alt="' + (done9 ? 'Chapter IX closing art: back-wall branching diagram filled with painted specimens from bacteria to animals joined by glowing teal lines' : 'Chapter IX opening art: Tidewell specimen hall with jars, fossils, microscope station, and Charlie hologram') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER IX</div><h2>The Tree of Life</h2><p class="sh-muted">Selection, genetic drift, speciation, three domains, and body plans.</p>' + (done9 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH9.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx9 && nx9.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch9/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch09/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done9 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch9/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch9/index.html?from=hub">CHAPTER IX PAGE</a></div>';
    } else if (sel === 4 && K.chapter5Open()) {
      var nx5 = SH5.filter(function (s) { return !K.lessonDone(s.id); })[0], done5 = K.chapter5Done();
      h = '<div class="ch-hero"><img src="assets/art/ch05/' + (done5 ? 'ch05-close' : 'ch05-open') + '.webp" alt="' + (done5 ? 'Chapter V closing art: dawn molecular lab with double helix unwinding beside a ribosome model' : 'Chapter V opening art: darkened molecular lab with strawberry DNA and X-ray diffraction photo on a light box') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER V</div><h2>The Code and the Copy</h2><p class="sh-muted">DNA as carrier, the double helix, three-letter codons, and gene switches.</p>' + (done5 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH5.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx5 && nx5.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch5/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch05/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done5 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch5/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch5/index.html?from=hub">CHAPTER V PAGE</a></div>';
    } else if (sel === 3 && K.chapter4Open()) {
      var nx4 = SH4.filter(function (s) { return !K.lessonDone(s.id); })[0], done4 = K.chapter4Done();
      h = '<div class="ch-hero"><img src="assets/art/ch04/' + (done4 ? 'ch04-close' : 'ch04-open') + '.webp" alt="' + (done4 ? 'Chapter IV closing art: dusk over kelp tank with cutaway leaf, glowing chloroplasts, pondweed bubbles, and xylem tubes' : 'Chapter IV opening art: sunlit kelp-forest tank at midday with pondweed funnel and {P} holding a leaf to the light') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER IV</div><h2>Catching Light</h2><p class="sh-muted">Air into wood, splitting water, building sugar, and plumbing without a pump.</p>' + (done4 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH4.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx4 && nx4.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch4/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch04/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done4 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch4/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch4/index.html?from=hub">CHAPTER IV PAGE</a></div>';
    } else if (sel === 2 && K.chapter3Open()) {
      var nx3 = SH3.filter(function (s) { return !K.lessonDone(s.id); })[0], done3 = K.chapter3Done();
      h = '<div class="ch-hero"><img src="assets/art/ch03/' + (done3 ? 'ch03-close' : 'ch03-open') + '.webp" alt="' + (done3 ? 'Chapter III closing art: glowing mitochondrion cutaway with spinning ATP synthase turbines while The Drain frowns at his ledger' : 'Chapter III opening art: deep-vent sub-bay with respirometer, yeast flasks and The Drain holding his ledger') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER III</div><h2>Power Plant</h2><p class="sh-muted">Slow fire, ATP, the proton dam and running on empty.</p>' + (done3 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH3.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx3 && nx3.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch3/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch03/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done3 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch3/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch3/index.html?from=hub">CHAPTER III PAGE</a></div>';
    } else if (sel === 1 && K.chapter2Open()) {
      var nx2 = SH2.filter(function (s) { return !K.lessonDone(s.id); })[0], done2 = K.chapter2Done();
      h = '<div class="ch-hero"><img src="assets/art/ch02/' + (done2 ? 'ch02-close' : 'ch02-open') + '.webp" alt="' + (done2 ? 'Chapter II closing art: night bench with colour tests and teal doors in the Organism’s wall' : 'Chapter II opening art: sunlit wet-lab bench') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER II</div><h2>The Chemical Workshop</h2><p class="sh-muted">Water, the four bricks, enzymes and doors.</p>' + (done2 ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH2.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx2 && nx2.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch2/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch02/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done2 ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch2/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch2/index.html?from=hub">CHAPTER II PAGE</a></div>';
    } else if (sel > 0) {
      h = '<div class="sh-kicker">' + (c[0] === 'Finale' ? 'FINALE' : 'CHAPTER ' + c[0]) + '</div><h2>' + c[1] + '</h2><p class="sh-muted">' + c[2] + '.</p><p class="sh-muted">Sealed. This part of Tidewell is still being built.</p>';
    } else {
      var nx = nextShift(), done = K.chapterDone();
      h = '<div class="ch-hero"><img src="assets/art/ch01/' + (done ? 'ch01-close' : 'ch01-open') + '.webp" alt="' + (done ? 'Chapter I closing art: the Organism intact at dusk' : 'Chapter I opening art: dawn over the tide-pool tray') + '" width="1152" height="864"><div><div class="sh-kicker">CHAPTER I</div><h2>The Leaky Bubble</h2><p class="sh-muted">Build a wall that builds itself, keep it small enough to feed, and stop the water rush.</p>' + (done ? '<span class="stable">✓ STABLE</span>' : '') + '</div></div><div class="shift-grid">' +
        SH.map(function (s) {
          var open = K.lessonOpen(s.id), l = K.les(s.id), isNext = nx && nx.id === s.id;
          return '<a class="shift-card' + (isNext ? ' is-next hub-next' : '') + (open ? '' : ' locked') + '" data-shift="' + s.id + '" data-board="Open Shift ' + s.n + ': ' + s.title + '."' + (open ? ' href="chapters/ch1/' + s.id + '/index.html?from=hub"' : ' aria-disabled="true"') + '><img src="assets/art/ch01/' + s.thumb + '.webp" alt="" width="1152" height="864"><span class="sh-kicker">SHIFT ' + s.n + '</span><b>' + s.title + '</b><span class="sh-muted">' + s.sub + '</span><span class="card-state">' + (K.lessonDone(s.id) ? '<span class="stable">✓ STABLE</span> ' : isNext ? '<span class="next-chip">NEXT</span> ' : open ? '' : 'SEALED ') + stars(l.toy.stars) + '</span></a>';
        }).join('') + '</div><div class="hub-row"><a class="btn' + (done ? ' teal hub-next' : '') + '" data-board="Chapter Rounds: MIRA ASKS is open." href="chapters/ch1/ride.html?from=hub">MIRA ASKS · ROUNDS</a><a class="btn ghost" href="chapters/ch1/index.html?from=hub">CHAPTER I PAGE</a></div>';
    }
    host.innerHTML = h; host.scrollTop = 0; S.refresh();
  }
  function drawers() {
    var n = records().filter(function (r) { return K.lessonDone(r.gate) || K.preview(); }).length;
    var allSh = SH.concat(SH2, SH3, SH4, SH5);
    var files = allSh.filter(function (s) { return K.lessonDone(s.id) || K.preview(); }).length;
    var D = [['code', 'LIFE CODE', cardCount() + ' / ' + KIA_DECK.cards.length + ' cards'], ['slides', 'Living Slides', '4 slides'], ['files', 'Discovery Files', files + ' / ' + allSh.length + ' files'], ['drawer', 'Specimen Drawer', n + ' / ' + records().length + ' records'], ['notes', '<span class="p-name">{P}</span>’s Lab Notes', K.stars() + ' / ' + (6 * allSh.length) + ' stars']];
    $('#hub-drawers').innerHTML = D.map(function (d) { return '<button type="button" class="drawer" data-drawer="' + d[0] + '"><b>' + S.fill(d[1]) + '</b><span>' + d[2] + '</span></button>'; }).join('');
    document.querySelectorAll('.drawer').forEach(function (b) { b.onclick = function () { open(b.getAttribute('data-drawer')); }; });
  }
  function open(k) {
    if (k === 'code') { location.href = 'deck/index.html?from=hub'; return; }
    if (k === 'drawer') { location.href = 'archive/index.html?from=hub'; return; }
    if (k === 'slides') {
      var p = S.popup({ kicker: 'LIBRARY', title: 'Living Slides', html: '<p>Diagrams you can drag. Pick one to put it under the lens.</p><div class="hub-row"><button type="button" class="btn" data-slide="exp">EXPONENTIALS</button><button type="button" class="btn" data-slide="log">LOG SCALE</button><button type="button" class="btn" data-slide="pow">POWER LAWS</button><button type="button" class="btn" data-slide="diff">DIFFUSION</button></div>' });
      p.body.querySelectorAll('[data-slide]').forEach(function (b) { b.onclick = function () { var t = KIA_DECK.tools; p.close(); var x = t.button(b.getAttribute('data-slide')); x.click(); }; });
    }
    if (k === 'files') {
      var rows = SH.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT ' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch1/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH2.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT II.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch2/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH3.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT III.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch3/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH4.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT IV.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch4/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH5.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT V.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch5/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH6.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT VI.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch6/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH7.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT VII.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch7/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH8.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT VIII.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch8/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH9.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT IX.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch9/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      rows += SH10.map(function (s) { var got = K.lessonDone(s.id) || K.preview(); return '<div class="file-row"><div><div class="sh-kicker">SHIFT X.' + s.n + '</div><b>' + (got ? s.sub : 'Sealed file') + '</b></div>' + (got ? '<a class="btn" href="chapters/ch10/' + s.id + '/index.html?from=hub#story">OPEN SHIFT ' + s.n + ' STORY</a>' : '<span class="sh-muted">Pass the Shift ' + s.n + ' Wet Lab</span>') + '</div>'; }).join('');
      S.popup({ kicker: 'LIBRARY', title: 'Discovery Files', html: rows });
    }
    if (k === 'notes') notes();
  }
  function notes() {
    var rows = SH.map(function (s) { var l = K.les(s.id); return '<tr><td>Shift ' + s.n + ' · ' + s.title + '</td><td>Wet Lab ' + stars(l.toy.stars) + '</td><td>Field Trial ' + stars(l.field.stars) + '</td></tr>'; }).join('') + SH2.map(function (s) { var l = K.les(s.id); return '<tr><td>Shift II.' + s.n + ' · ' + s.title + '</td><td>Wet Lab ' + stars(l.toy.stars) + '</td><td>Field Trial ' + stars(l.field.stars) + '</td></tr>'; }).join('') + SH3.map(function (s) { var l = K.les(s.id); return '<tr><td>Shift III.' + s.n + ' · ' + s.title + '</td><td>Wet Lab ' + stars(l.toy.stars) + '</td><td>Field Trial ' + stars(l.field.stars) + '</td></tr>'; }).join('') + SH4.map(function (s) { var l = K.les(s.id); return '<tr><td>Shift IV.' + s.n + ' · ' + s.title + '</td><td>Wet Lab ' + stars(l.toy.stars) + '</td><td>Field Trial ' + stars(l.field.stars) + '</td></tr>'; }).join('') + SH5.map(function (s) { var l = K.les(s.id); return '<tr><td>Shift V.' + s.n + ' · ' + s.title + '</td><td>Wet Lab ' + stars(l.toy.stars) + '</td><td>Field Trial ' + stars(l.field.stars) + '</td></tr>'; }).join('');
    var p = S.popup({ kicker: 'LAB NOTEBOOK', title: '<span class="p-name">{P}</span>’s Lab Notes', html: '<form class="name-form"><label for="p-name">Your name</label><input id="p-name" class="inp" maxlength="14" autocomplete="off"><button type="submit" class="btn teal">SAVE NAME</button></form><table class="notes-table">' + rows + '</table><div class="hub-row"><button type="button" class="btn ghost" data-save>SAVE / RESTORE</button></div><p class="sh-muted sh-ver">Keep It Alive · build ' + S.build + ' · works offline once loaded · progress stays on this device</p>' });
    var inp = p.body.querySelector('input'); inp.value = S.player();
    p.body.querySelector('form').onsubmit = function (e) { e.preventDefault(); S.setPlayer(inp.value); location.reload(); };
    p.body.querySelector('[data-save]').onclick = function () { p.close(); KIA_SAVEPANEL.open(); };
  }
  function boot() {
    list(); detail(); drawers();
    S.scroller($('#hub-list')); S.scroller($('#hub-detail'));
    $('[data-act="save"]').onclick = function () { KIA_SAVEPANEL.open(); };
    $('[data-act="intro"]').onclick = function () { KIA_INTRO.play(true); };
    if (window.KIA_INTRO) KIA_INTRO.autoplay();
    window.addEventListener('kia:change', function () { drawers(); });
  }
  boot();
})();
