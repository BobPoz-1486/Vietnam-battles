/* =====================================================================
   SETTINGS: change the numbers here. Sizes are in metres, speeds in metres per second.
   ===================================================================== */
const CONFIG = {
  detail: 'auto',            // 'auto', or a number: 0.5 = lighter and faster, 1 = full, 1.4 = extra grass
  films: true,               // the short films before each part and at the end (false = straight into the game)
  huey: {
    speed: 50,               // top speed forward (50 = about 97 knots)
    back: 9,                 // top speed backward
    side: 9,                 // top speed sideways
    climb: 9,                // how fast UP lifts you
    sink: 8,                 // how fast DOWN lowers you
    turn: 0.95,              // how fast she turns when slow
    push: 0.55,              // how eagerly she follows the stick (lower = heavier)
    shake: 1,                // cockpit shaking (0 = none)
  },
  start: { x: 2150, z: 420, height: 85 }, // where the flight begins
  easy:   { help: 1,    hurt: 0.5 },  // help: 1 = DOWN always sets you down gently, 0 = no help
  normal: { help: 0.6,  hurt: 1 },
  hard:   { help: 0,    hurt: 1.6 },
  landing: {                 // marks for the landing: speed downward, metres from the smoke
    gold: [1.8, 9], silver: [3.2, 18], area: 45, hard: 4.5, crash: 9,
  },
  foot: { walk: 3.4, run: 5.6, jump: 4.2, eye: 1.66 },
  fight: {
    attacks: [10, 14, 18],    // how many men in each attack on the creek (Normal)
    atOnce: 10,              // how many of them can be in the open at the same time
    aim: 0.34,               // how well they shoot (0.34 = Normal)
    squadAim: 0.018,         // how often your squad's shots hit
    hurt: 9,                 // health you lose for each hit (out of 100)
    heal: 14,                // health back each second, once nobody has hit you for 4 seconds
    easy: { men: 0.7, aim: 0.55, hurt: 0.8 }, normal: { men: 1, aim: 1, hurt: 1 }, hard: { men: 1.25, aim: 1.3, hurt: 1.2 },
    helpAim: 0.03,           // on a touch screen, shots this close to a man bend toward him (0 = off)
  },
  part1: {                   // the mission Hot Landing
    start: { x: 1500, z: 300, height: 70 }, // where the ride in begins
    edge: 7,                 // riflemen at the edge of the clearing (Normal)
    dash: 0.25,              // how well they shoot while you run from the Huey to the hill, and on to the creek (1 = as usual)
    hillWait: 60,            // the squad moves on from the termite hill after this many seconds at most
    attacks: [9, 12, 17],    // men in the two attacks on the creek, and in the last one
    guards: 2,               // riflemen round the bunker
    arc: 46,                 // how far the machine gun can turn to each side, in degrees
    gunHits: 0.13, gunHurt: 11, // the machine gun: how often it hits when it sees you, and how hard
    strikeAfter: 75,         // the planes come after this many seconds of the last attack, or sooner if you do well
    gold: { easy: 420, normal: 420, hard: 480 }, silver: { easy: 600, normal: 600, hard: 660 }, // time for the medals, in seconds
  },
  part2: {                   // the mission The Lost Platoon
    mist: 0.0075,            // how thick the morning mist is
    sight: 44,               // how far a patrol can see you, in metres, when you stand up
    notice: 0.75,            // how quickly they notice you (lower = slower)
    shout: 30,               // when one of them sees you, others this close know too
    forget: 16,              // stay out of sight this many seconds and they give up looking
    gunNoise: 45,            // how far your shots are heard
    saveEvery: 45,           // your place is saved about every so many metres, when nobody is near
    attacks: [11, 17], atOnce: 9, // the two attacks on the hill
    chasers: 10,             // men who follow you on the way home
    guns: { wait: 13, delay: 2.6, shells: 8, spread: 9, reach: 9.5, close: 15 }, // artillery: seconds between calls, seconds to land, shells, how spread out, how far each one hits, nearest allowed
    gold: { easy: 540, normal: 540, hard: 600 }, silver: { easy: 780, normal: 780, hard: 840 }, // time for the medals, in seconds
  },
  part3: {                   // the mission Hold the Line
    moon: 0.26,              // how light the night is without flares (higher = easier to see)
    attacks: [14, 18, 22], atOnce: 11, // men in the three attacks on the foxholes (Normal)
    hidden: 6,               // men hiding in the trees at dawn
    woods: [6, 7],           // men in the two parts of the push into the forest
    darkAim: 0.8, quietAim: 0.45, // how well they shoot in the dark, and when you have not fired for 2 seconds (1 = as by day)
    flareWait: 9, flareBurn: 21, handFlare: 0.95, // your own flares: seconds between them, how long they burn, how bright
    guns: { wait: 16, delay: 2.6, shells: 7, spread: 9, close: 20 }, // artillery at night; close = nearest it may land to your line
    planes: { wait: 17, reach: 12, close: 23 },   // Skyraiders at dawn; reach = how far each bomb hits
    gold: { easy: 420, normal: 420, hard: 480 }, silver: { easy: 600, normal: 600, hard: 660 }, // time for the medals, in seconds
  },
  cuchi1: {                  // the Cu Chi mission The Hole
    snipers: 9, atOnce: 3,   // men to beat in the woods (Normal), and how many can be up at the same time
    every: [1.4, 3.2],       // seconds between one coming up and the next
    first: 0.95,             // seconds before he shoots, once he is up
    stay: [3.2, 5.4],        // the longest he stays up
    depth: 0.72,             // how deep he stands in the hole
    gold: { easy: 420, normal: 420, hard: 480 }, silver: { easy: 600, normal: 600, hard: 660 }, // time for the medals, in seconds
  },
  cuchi2: {                  // the Cu Chi mission The Maze
    breath: { easy: 19, normal: 15, hard: 12.5 }, // how many seconds you can hold your breath
    murk: 0.5,               // how muddy the water is (higher = you see less)
    walk: 0.75,              // how fast the guard with the lantern walks
    gold: { easy: 270, normal: 270, hard: 300 }, silver: { easy: 450, normal: 450, hard: 480 }, // time for the medals, in seconds
  },
  cuchi3: {                  // the Cu Chi mission The Headquarters
    time: { easy: 120, normal: 90, hard: 75 }, least: 40, // seconds to get out once the charges are lit, and the least you get back after being knocked down higher up
    lighter: 0.5,            // how bright your lighter is
    gold: { easy: 300, normal: 300, hard: 330 }, silver: { easy: 480, normal: 480, hard: 510 }, // time for the medals, in seconds
  },
  khesanh: {                 // the mortar at Khe Sanh
    near: 150, farthest: 1300, // the shortest and the longest range, in metres
    turn: 0.9,               // how fast the tube turns while you hold LEFT or RIGHT (it starts slowly)
    reachSpeed: 260,         // how fast the range changes while you hold FARTHER or CLOSER, in metres a second
    reload: 0.9,             // seconds before the next round is ready (much quicker in fire for effect)
    flight: [3, 330],        // seconds a round flies: 3, and one more for every 330 metres
    scatter: 0.006,          // how much two rounds with the same aim differ (0 = they land in the same hole)
    blast: 2.4,              // how big the explosions look
    reach: { easy: 34, normal: 27, hard: 21 }, // how close to the target counts as a hit, in metres
    round: { easy: 10, normal: 25, hard: 25 }, // the spotter rounds off his corrections to this many metres
    names: { easy: true, normal: true, hard: false }, // the name over the target, and his last call kept on the screen
    ring: { easy: true, normal: true, hard: false }, // the yellow ring on the ground where your shell will land
    glasses: 17,             // how strong the field glasses are (lower = closer)
    moon: 0.3,               // how light the night is without flares
    flare: { high: 150, power: 8, burn: 30, reach: 130 }, // how high it bursts, how bright, how many seconds it burns, how near the target it must be
  },
  khesanh1: {                // the Khe Sanh mission Fire Mission
    men: { easy: 10, normal: 12, hard: 14 }, pace: { easy: 1.3, normal: 1.7, hard: 2.1 }, // men in a squad, and how fast they climb
    size: 2.6,               // how big the far-away men are drawn (1 = true size, hard to see)
    kill: { easy: 17, normal: 14, hard: 12.5 }, pinned: 3, // how far one shell reaches, and how many seconds a near miss stops a squad
    light: 170,              // a flare lights up this far round it
    wire: 66, tooClose: 40, ownHit: 14, // metres from the top of 861: the wire, shells that hit your own side, and what each of those costs
    drain: { easy: 1.3, normal: 1.9, hard: 2.7 }, // what 861 loses each second while a squad is at the wire
    gunHits: 2, every: { easy: 8.5, normal: 7, hard: 5.5 }, warn: 2.1, hurt: { easy: 20, normal: 28, hard: 36 }, // their mortars: hits to destroy one, seconds between rounds at you, seconds of warning, damage
    glasses: 9,             // how strong the field glasses are (lower = closer)
    gold: { easy: 420, normal: 420, hard: 450 }, silver: { easy: 600, normal: 600, hard: 640 }, // time for the medals, in seconds
  },
  khesanh2: {                // the Khe Sanh mission Incoming
    rounds: { easy: 12, normal: 9, hard: 7 }, // shells in a box
    heavy: 0.8,              // your speed with a box in your arms (1 = as fast as without)
    every: { easy: 5.5, normal: 4.2, hard: 3.5 }, warn: 2, // seconds between shells at you (twice as often where the walls are low), and seconds of warning
    hurt: { easy: 45, normal: 64, hard: 84 }, // damage in the open; far less in a trench or lying down, none under a roof
    tell: { easy: 9, normal: 16, hard: 30 }, // seconds before the spotter tells you the range to a gun
    raise: 7, dash: { easy: 6, normal: 4.6, hard: 3.8 }, // seconds to raise the flag, then to reach the trench
    gold: { easy: 300, normal: 300, hard: 330 }, silver: { easy: 440, normal: 440, hard: 480 }, // time for the medals, in seconds
  },
  hamburger: {               // Hamburger Hill: the climb, the mud and the M60
    m60: { mag: 100, spare: 300, every: 0.108, spread: 0.05, kick: 0.016, slow: 0.86, // like the weapons below, but only on this hill: it is wilder in your hands
      rest: 0.2,             // resting it on a log: how much of the kick and spread is left
      heat: { easy: 0.017, normal: 0.021, hard: 0.025 }, cool: 0.3, ready: 0.35 }, // heat from each shot (1 = too hot), how fast it cools, and how cool it must be to fire again
    mud: { speed: 0.55, slide: 2.4, steep: 0.3 }, // how fast you walk in mud, how fast you slide, and how steep it must be to slide
    uphill: 0.45,            // how much a steep climb slows you
    pin: { hit: 0.14, fade: 0.24, go: 0.35 }, // keeping heads down: what each hit near the slot adds, how fast it wears off, and how much the squad needs before they move
    help: 0.3,               // on a touch screen, a shot this close still counts, in metres
    jungle: { far: 38, thick: 0.85 }, // how far away you see the plants, and how many there are (lower both if it is slow)
  },
  hamburger1: {              // the Hamburger Hill mission Into the Trees
    hidden: { easy: 4, normal: 6, hard: 8 }, // men hiding in the bushes at the first log
    men: { easy: 8, normal: 12, hard: 16 }, atOnce: { easy: 4, normal: 5, hard: 6 }, speed: { easy: 2.8, normal: 3.3, hard: 3.8 }, // the rush down the trail: how many, how many at a time, how fast
    guards: { easy: 1, normal: 2, hard: 3 }, // riflemen beside the bunker
    sight: 42, cover: 0.35,  // how far they see through the trees, in metres; how much of their shooting still hits you behind a log (1 = all)
    bunker: { easy: 0.05, normal: 0.085, hard: 0.12 }, hurt: 8, // how often one shot from the bunker hits you in the open, and how much it hurts
    easier: 0.15,            // each time you are sent back, this share fewer of them (0 = always the same)
    gold: { easy: 200, normal: 210, hard: 230 }, silver: { easy: 330, normal: 340, hard: 360 }, // time for the medals, in seconds
  },
  hamburger2: {              // the Hamburger Hill mission The Storm
    hidden: { easy: 4, normal: 6, hard: 8 }, snipers: { easy: 2, normal: 3, hard: 4 }, // men waiting in the gully, and on the long way round
    guards: { easy: 1, normal: 2, hard: 3 }, top: { easy: 2, normal: 3, hard: 4 }, // riflemen beside the bunker on the ridge, and near the top
    sight: 52, cover: 0.3,   // how far they see, in metres; how much of their shooting still hits you behind a log (1 = all)
    bunker: { easy: 0.05, normal: 0.085, hard: 0.12 }, // how often one shot hits you in the open while you fight a bunker
    storm: { easy: 0.045, normal: 0.075, hard: 0.1 }, burst: 2.3, pause: { easy: 5, normal: 4.2, hard: 3.4 }, // the gun at the top while you climb and carry: how often a shot hits you, seconds it fires, seconds it is quiet
    pin: { easy: 4, normal: 5.5, hard: 7 }, // seconds of heads down at the top before the squad gets close
    carry: 0.72, rain: 1500, // how fast you walk with your friend (1 = as usual); how many raindrops (lower it if it is slow)
    easier: 0.15,            // each time you are sent back, this share fewer of them (0 = always the same)
    gold: { easy: 220, normal: 235, hard: 255 }, silver: { easy: 340, normal: 360, hard: 380 }, // time for the medals, in seconds
  },
  hamburger3: {              // the Hamburger Hill mission The Top
    guards: { easy: 1, normal: 2, hard: 3 }, pair: { easy: 1, normal: 2, hard: 4 }, // riflemen beside the first bunker, and between the next two
    men: { easy: 8, normal: 12, hard: 16 }, atOnce: { easy: 4, normal: 5, hard: 6 }, speed: { easy: 2.8, normal: 3.3, hard: 3.8 }, // the last rush over the top: how many, how many at a time, how fast
    sight: 60, cover: 0.3,   // how far they see, in metres; how much of their shooting still hits you behind a log or in a shell hole (1 = all)
    bunker: { easy: 0.045, normal: 0.075, hard: 0.105 }, // how often one shot from a bunker hits you in the open
    fade: 0.6, reach: 14,    // with two bunkers: how fast their fear wears off (1 = as usual); how close you must be to throw a grenade into the last one, in metres
    easier: 0.15,            // each time you are sent back, this share fewer of them (0 = always the same)
    gold: { easy: 220, normal: 230, hard: 250 }, silver: { easy: 330, normal: 345, hard: 365 }, // time for the medals, in seconds
  },
  hue: {                     // Hue: the city, the smoke, the charge and the Ontos
    rain: 1300,              // how many raindrops (lower it if it is slow)
    smoke: { carry: 4, puffs: 15, wide: 5.1, lasts: { easy: 26, normal: 21, hard: 17 } }, // smoke grenades you carry, how thick it looks (lower it if it is slow), how wide one spreads in metres, and how many seconds it lasts
    seen: { easy: 1.3, normal: 0.95, hard: 0.7 }, // seconds you can be in plain sight in the road before you are spotted
    fuse: 7,                 // seconds from lighting a charge to the bang
    ontos: { turn: 0.55, side: 0.62, reload: 6 }, // how fast its guns turn, how far to each side, and seconds to load six shells
    men: { hide: { easy: [2, 3.6], normal: [1.4, 2.8], hard: [0.9, 2] }, aim: { easy: [0.9, 1.6], normal: [0.6, 1.1], hard: [0.35, 0.8] }, hurt: 12, pals: 0.12 }, // enemy soldiers in the city: seconds they stay down, seconds they take to aim, how much a machine gun round hurts, how often your squad hits
    help: 0.1,               // on a touch screen, a shot this close to a practice board still counts, in metres
  },
  hue1: {                    // the Hue mission The Bridge
    speed: 8.5,              // how fast the convoy drives, metres a second
    street: { easy: 6, normal: 9, hard: 12 }, atOnce: { easy: 3, normal: 4, hard: 5 }, // men in the street when you jump off, and how many at a time
    house: { easy: 2, normal: 3, hard: 4 }, crew: { easy: 1, normal: 2, hard: 3 }, square: { easy: 3, normal: 5, hard: 7 }, // men in the house, on the machine gun, and in the square
    bridge: { easy: 2, normal: 3, hard: 4 }, rush: { easy: 6, normal: 9, hard: 12 }, // men on the bridge, and in the attack at the wreck
    gun: { easy: 0.05, normal: 0.085, hard: 0.12 }, rests: { easy: 4.6, normal: 3.6, hard: 2.8 }, // how often a machine gun round hits you in the open, and seconds the gun on the bridge is quiet
    easier: 0.15,            // each time you are sent back, this share fewer of them (0 = always the same)
    gold: { easy: 360, normal: 360, hard: 390 }, silver: { easy: 540, normal: 540, hard: 570 }, // time for the medals, in seconds
  },
  hue2: {                    // the Hue mission House by House
    men: { easy: 0.6, normal: 0.8, hard: 1 }, // how many of the men on your way are there (1 = all of them)
    yard: { easy: 3, normal: 5, hard: 7 }, hall: { easy: 2, normal: 4, hard: 6 }, atOnce: { easy: 3, normal: 4, hard: 5 }, // men in the headquarters yard, in the house, and how many at a time
    gun: { easy: 0.05, normal: 0.085, hard: 0.12 }, rests: { easy: 4.6, normal: 3.8, hard: 3 }, // how often a machine gun round hits you in the open, and seconds the gun in the street is quiet
    easier: 0.15,            // each time you are sent back, this share fewer of them (0 = always the same)
    gold: { easy: 360, normal: 360, hard: 390 }, silver: { easy: 540, normal: 540, hard: 570 }, // time for the medals, in seconds
  },
  hue3: {                    // the Hue mission The Tower
    lane: { easy: 6, normal: 8, hard: 10 }, climb: { easy: 4, normal: 6, hard: 8 }, // men in the gardens, and in the broken tower
    one: { easy: 6, normal: 10, hard: 13 }, two: { easy: 8, normal: 12, hard: 16 }, lost: { easy: 3, normal: 4, hard: 6 }, atOnce: { easy: 3, normal: 4, hard: 5 }, // men in the two night attacks, in the tower when you take it back, and how many come at a time
    gun: { easy: 0.05, normal: 0.085, hard: 0.12 }, rests: { easy: 4.6, normal: 3.8, hard: 3 }, // how often a machine gun round hits you in the open, and seconds the gun on the tower is quiet
    grenades: { easy: [14, 22], normal: [9, 16], hard: [6, 11] }, fuse: { easy: 2.6, normal: 2, hard: 1.6 }, // seconds between the grenades they throw, and seconds you have to get away once one lands
    flareWait: 13, flareLasts: 22, // seconds between two of your flares, and how long one burns
    easier: 0.15,            // each time you are sent back, this share fewer of them (0 = always the same)
    gold: { easy: 390, normal: 400, hard: 430 }, silver: { easy: 570, normal: 580, hard: 610 }, // time for the medals, in seconds
  },
  khesanh3: {                // the Khe Sanh mission The Gaggle
    clock: { easy: 190, normal: 150, hard: 120 }, near: 14, // seconds until the helicopters come, and how many metres easier than a normal hit marking a gun is
    pace: { easy: 3.2, normal: 2.5, hard: 2 }, // how far apart the shells are while you unload (higher = calmer; every gun you did not mark makes it worse)
    stay: { easy: 40, normal: 30, hard: 24 }, shipYaw: -2.45, // seconds the second helicopter waits; which way it stands
    men: { easy: [10, 14], normal: [14, 20], hard: [18, 26] }, atOnce: { easy: 5, normal: 7, hard: 8 }, speed: { easy: 2.3, normal: 2.8, hard: 3.2 }, // the two night attacks: how many men, how many at a time, how fast they climb
    wire: 45, breach: { easy: 12, normal: 17, hard: 22 }, // metres from the hilltop to the barbed wire; what the trench loses when one of them gets in
    easier: 0.14,             // each time you are sent back at night, this share fewer of them come (0 = always the same)
    flareGap: { easy: 16, normal: 22, hard: 27 }, // seconds between flares (each burns 20)
    mortar: { easy: 14, normal: 18, hard: 24 }, closest: 13, // seconds between your mortar calls, and how near it may land, in metres
    gold: { easy: 420, normal: 420, hard: 450 }, silver: { easy: 600, normal: 600, hard: 640 }, // time for the medals, in seconds
  },
  weapons: { // mag = shots before a reload, spare = shots you carry, every = seconds between shots, hurt = damage (a man has 100), kick = recoil
    m16: { name: 'M16', mag: 20, spare: 240, every: 0.085, hurt: 52, kick: 0.0075, spread: 0.016, reload: 2.1, auto: true },
    m60: { name: 'M60', mag: 100, spare: 200, every: 0.108, hurt: 70, kick: 0.0115, spread: 0.03, reload: 5, auto: true, slow: 0.8 },
    m79: { name: 'M79', mag: 1, spare: 17, every: 0.4, hurt: 190, kick: 0.05, spread: 0.004, reload: 2.2, speed: 70, blast: 7.5 },
    grenades: 4,
  },
  grass: { near: 10500, far: 13000, tall: 1.5, wind: 1 }, // number of clumps, how tall, how windy
  trees: 1,                  // how thick the forest is (1 = normal)
  men: { on: true, duck: true, falls: true },
  sun: { across: 52, up: 47, colour: '#ffe9c4', power: 1.02, shade: '#8ea6c4', shadePower: 0.62, haze: '#c3cbcb', zenith: '#4d7fb4', thick: 0.00023 },
  tunnel: { crawl: 1.35, stoop: 1.9, eye: 1.45, // speeds in low tunnels and in rooms, and how high your eyes are
    heard: 1.5, shotHeard: 26, // how far your crawling (at one step a second) and your shots are heard, in steps
    dark: 0.012, darkEyes: 0.05, // how much you see with the light off: at first, and once your eyes get used to it
    bullet: 24, deafen: 0.75, // how much one hit hurts, and how much your own shots deafen you (0 to 1)
    easy: { hurt: 0.7, aim: 0.6, sharp: 0.7, wait: 1.5 }, normal: { hurt: 1, aim: 0.9, sharp: 1, wait: 1 }, hard: { hurt: 1.25, aim: 1.15, sharp: 1.35, wait: 0.7 } }, // sharp: how quickly they notice you. wait: seconds before they shoot
  sounds: { hueys: 1, guns: 1, shells: 1, nature: 1, echo: 0.5, ringing: true }, // how loud each kind is (0 = off). ringing: your ears ring after a very close shell
  sound: 0.85,
};
