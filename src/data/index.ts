export interface Game {
  id: string
  slug: string
  title: string
  subtitle: string
  year: string
  course: string
  role: string
  engine: string
  language: string
  tags: string[]
  build: string
  commit: string
  duration: string
  teamSize: number
  stills: number
  fps: number
  blurb: string
  pillars: string[]
  swatch: string
  image?: string          // path relative to public/ e.g. "games/When.gif"
  playUrl?: string        // itch.io / roblox link
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Award {
  y: string
  t: string
  g: string
  body: string
  url?: string
}

export interface DevlogEntry {
  d: string
  t: string
  body: string
}

export const GAMES: Game[] = [
  {
    id: 'G01', slug: 'spaceship', title: 'SPACESHIP',
    subtitle: 'solo 2D space shooter', year: '2019',
    course: 'Self-directed · First 2D Game',
    role: 'solo',
    engine: 'Unity', language: 'C#',
    tags: ['shooter', '2D', 'solo', 'arcade'],
    build: '1.0.0', commit: 'solo-01', duration: 'self-paced', teamSize: 1,
    stills: 1, fps: 60,
    blurb: 'First 2D game ever. Destroy enemy ships and survive as long as possible — 4 difficulty levels, built with Object Pooling for performance.',
    pillars: ['First 2D ever', 'Object Pooling system', '4 difficulty levels'],
    swatch: '#3DB7E6',
    image: 'games/Space.gif',
    playUrl: 'https://natchaphondev.itch.io/spaceship',
  },
  {
    id: 'G02', slug: 'time2race', title: 'TIME2RACE',
    subtitle: 'solo 3D racing game', year: '2020',
    course: 'Self-directed · First 3D Game',
    role: 'solo / Main Programmer · Game Director',
    engine: 'Unity', language: 'C#',
    tags: ['racing', '3D', 'solo', 'arcade'],
    build: '1.0.0', commit: 'solo-02', duration: 'self-paced', teamSize: 1,
    stills: 1, fps: 60,
    blurb: 'First 3D game. Race a car and complete the number of laps in the least time possible. Clean, focused, one clear objective.',
    pillars: ['First 3D ever', 'Lap-time pressure', 'Minimal scope'],
    swatch: '#F2EC2A',
    image: 'games/Time2race.gif',
    playUrl: 'https://natchaphondev.itch.io/time2race',
  },
  {
    id: 'G03', slug: 'zombie-hunter', title: 'ZOMBIE HUNTER',
    subtitle: 'top-down shooter with FSM AI', year: '2020',
    course: 'Game Studio · AI Systems',
    role: 'Main Programmer · Game Director',
    engine: 'Unity', language: 'C#',
    tags: ['shooter', 'top-down', 'AI', 'survival'],
    build: '1.0.0', commit: 'fsm-ai', duration: 'semester', teamSize: 1,
    stills: 1, fps: 60,
    blurb: 'Top-down shooter using Finite-State Machine to control enemy AI and friendly AI states. Survive the zombie hordes as long as you can.',
    pillars: ['FSM enemy AI', 'Friendly AI squad', 'Endless survival'],
    swatch: '#8AAE6F',
    image: 'games/ZombieHunter.gif',
    playUrl: 'https://natchaphondev.itch.io/zombie-hunter',
  },
  {
    id: 'G04', slug: 'a-taxi', title: 'A TAXI',
    subtitle: 'taxi driving simulation', year: '2020',
    course: 'Game Studio · AI Pathfinding',
    role: 'Main Programmer · Game Director',
    engine: 'Unity', language: 'C#',
    tags: ['simulation', 'pathfinding', 'driving', 'casual'],
    build: '1.0.0', commit: 'pathfind', duration: 'semester', teamSize: 1,
    stills: 1, fps: 60,
    blurb: 'Taxi driving sim. Pick up passengers from A to B, earn money by delivering as many as possible within the time limit. Pathfinding-driven NPC traffic.',
    pillars: ['Pathfinding system', 'Time-pressure economy', 'Passenger demand loop'],
    swatch: '#FFEC2A',
    image: 'games/Taxi.gif',
    playUrl: 'https://natchaphondev.itch.io/a-taxi',
  },
  {
    id: 'G05', slug: 'mridok', title: 'มฤดก (MRIDOK)',
    subtitle: 'Thai art history educational game · IFIT GAME JAM 2022',
    year: '2022',
    course: 'IFIT GAME JAM 2022 · "Back to the Future" theme',
    role: 'Main Programmer · Game Director',
    engine: 'Unity', language: 'C#',
    tags: ['educational', 'platformer', '2.5D', 'jam', 'cultural'],
    build: '1.0.0', commit: 'ifit-22', duration: 'game jam', teamSize: 1,
    stills: 1, fps: 60,
    blurb: 'Educational game about Thai art history. Starts as a 2D platformer; after completing a level it morphs into a 2.5D experience. Built with Quibli for stylized rendering.',
    pillars: ['2D → 2.5D evolution', 'Thai cultural heritage', 'Educational design'],
    swatch: '#C9A87A',
    image: 'games/Mridok.gif',
    playUrl: 'https://natchaphondev.itch.io/ifitjam2022',
  },
  {
    id: 'G06', slug: 'aibo', title: 'AiBō「あいぼう」',
    subtitle: '2-player cooperative · Global Game Jam 2022 · 🏆 1st place',
    year: '2022',
    course: 'Global Game Jam 2022 · DPU Site · 48 hours',
    role: 'Main Programmer · Rigger',
    engine: 'Unity', language: 'C#',
    tags: ['co-op', '2-player', 'jam', 'award-winner', '48hr'],
    build: '1.0.0', commit: 'ggj22-dpu', duration: '48 hours', teamSize: 4,
    stills: 1, fps: 60,
    blurb: "Two contrasting things that are compatible. A 2-player co-op game built in 48 hours at GGJ 2022. Won 1st place at the Bangkok (DPU) site.",
    pillars: ['Duality as mechanic', '48-hr scope discipline', 'Cooperative tension'],
    swatch: '#FF6FB1',
    image: 'games/AIBO.gif',
    playUrl: 'https://tatiya.itch.io/aibo',
  },
  {
    id: 'G07', slug: 'kaid', title: 'KAI DEFEND (KAID)',
    subtitle: 'mobile RTS tower defense + roguelite draws', year: '2021',
    course: 'Game Studio · Mobile + Backend',
    role: 'Manager · Main Programmer · Game Designer',
    engine: 'Unity + Firebase', language: 'C#',
    tags: ['tower-defense', 'RTS', 'mobile', 'roguelite', 'leaderboard'],
    build: '1.2.0', commit: 'firebase-lb', duration: '16 weeks', teamSize: 4,
    stills: 1, fps: 60,
    blurb: 'Mobile RTS Tower Defense. Survive endless waves by drawing turret cards with RNG. Firebase-backed global leaderboard. Managed team of 4 while leading programming.',
    pillars: ['RNG card draws', 'Endless wave economy', 'Firebase leaderboard'],
    swatch: '#FF4A1C',
    image: 'games/KAID.gif',
    playUrl: 'https://natchaphondev.itch.io/kaid',
  },
  {
    id: 'G08', slug: 'stack-up', title: 'STACK UP',
    subtitle: 'VR mini-game with hand tracking · Oculus', year: '2022',
    course: 'Game Studio · VR / XR',
    role: 'Main Programmer · Game Director',
    engine: 'Unity + Oculus SDK', language: 'C#',
    tags: ['VR', 'hand-tracking', 'Oculus', 'leaderboard', 'mini-game'],
    build: '1.0.0', commit: 'oculus-ht', duration: '12 weeks', teamSize: 3,
    stills: 1, fps: 72,
    blurb: 'VR mini-game series built on Oculus Hand Tracking — no controllers. Clear each task as fast as possible. Loot Locker leaderboard. First VR project.',
    pillars: ['Controller-free hand tracking', 'Speed-run leaderboard', 'First VR ever'],
    swatch: '#7AB8E6',
    image: 'games/StackUp.gif',
    playUrl: 'https://natchaphondev.itch.io/stack-up',
  },
  {
    id: 'G09', slug: 'twoarmies', title: 'TWOARMIES',
    subtitle: 'RTS multiplayer (Steam) · up to 4 players', year: '2022',
    course: 'Game Studio · Network & Multiplayer',
    role: 'Main Programmer · Game Director',
    engine: 'Unity + Mirror + Steamworks', language: 'C#',
    tags: ['RTS', 'multiplayer', 'Steam', 'strategy', 'PvP'],
    build: '1.0.0', commit: 'steam-p2p', duration: '14 weeks', teamSize: 4,
    stills: 1, fps: 60,
    blurb: 'RTS multiplayer via Steam. Be a commander, destroy the opponent\'s base. PvP up to 4 players via Steamworks P2P networking. Loot Locker leaderboard.',
    pillars: ['Steam P2P networking', 'Commander RTS loop', 'Persistent leaderboard'],
    swatch: '#6B5B3E',
    image: 'games/Twoarmies.gif',
    playUrl: 'https://natchaphondev.itch.io/twoarmies',
  },
  {
    id: 'G10', slug: 'when', title: 'WHEN',
    subtitle: 'time-control puzzle game · 🏆 DEPA accelerator · 🏆 GTS 2022',
    year: '2022',
    course: 'Game Studio Capstone · Depa Game Accelerator Batch 2',
    role: 'Main Programmer · Rigger',
    engine: 'Unity', language: 'C#',
    tags: ['puzzle', 'time-manipulation', 'award-winner', 'Nintendo'],
    build: '1.5.0', commit: 'depa-b2', duration: '20 weeks', teamSize: 4,
    stills: 1, fps: 60,
    blurb: 'Control time to solve puzzles and acquire items for time travel. Won Depa Game Accelerator Batch 2 — Nintendo Switch developer kit + e-shop publish rights. Finalist in 4 categories at GAME TALENT SHOWCASE 2022.',
    pillars: ['Time as puzzle tool', 'Nintendo Switch ported', 'Depa-accelerated'],
    swatch: '#3DB7E6',
    image: 'games/When.gif',
    playUrl: 'https://tatiya.itch.io/when',
  },
  {
    id: 'G11', slug: 'coding-for-metaverse', title: 'CODING FOR METAVERSE',
    subtitle: 'Roblox learning platform · Depa × FutureSkill internship',
    year: '2022',
    course: 'Internship · Depa + FutureSkill',
    role: 'Developer · Programmer',
    engine: 'Roblox Studio', language: 'Lua',
    tags: ['Roblox', 'educational', 'metaverse', 'internship', 'children'],
    build: '0.0.1', commit: 'depa-intern', duration: 'internship', teamSize: 6,
    stills: 1, fps: 60,
    blurb: 'Internship project with Depa & FutureSkill. A Roblox-based learning platform teaching children the principles of game development so they can continue into the industry.',
    pillars: ['Roblox as classroom', 'Game-dev literacy for kids', 'Depa partnership'],
    swatch: '#FF4A1C',
    image: 'games/Roblox.gif',
    playUrl: 'https://www.roblox.com/games/9562719523/Coding-for-Metaverse-v0-0-1',
  },
]

export interface SkillGroup {
  group: string
  items: string[]
}

export const SKILLS: SkillGroup[] = [
  { group: 'engines',   items: ['Unity', 'Roblox Studio'] },
  { group: 'languages', items: ['C#', 'Lua', 'Java', 'SQL'] },
  { group: 'tools',     items: ['Firebase', 'Colyseus', 'Mirror Networking', 'Steamworks.Net', 'Oculus SDK', 'Loot Locker', 'Maya', 'Quibli'] },
  { group: 'systems',   items: ['FSM AI', 'NavMesh / Pathfinding', 'Object Pooling', 'Hand Tracking (VR)', 'Leaderboard / Backend'] },
  { group: 'skills',    items: ['Game Design', 'Project Management', 'Multiplayer / Netcode', 'Level Design', 'Team Leadership'] },
]

export interface Award {
  y: string
  t: string
  g: string
  body: string
  url?: string
}

export const AWARDS: Award[] = [
  {
    y: '2022',
    t: 'Depa Game Accelerator Program Batch 2',
    g: 'WHEN',
    body: 'Received Nintendo Switch developer kit and the right to publish on the Nintendo e-Shop.',
    url: 'https://www.facebook.com/depagameacc/photos/a.103702738411731/313680840747252',
  },
  {
    y: '2022',
    t: 'GAME TALENT SHOWCASE 2022 — Rising Star Award',
    g: 'WHEN',
    body: "Won the Rising Star Award competing against professional studios at Thailand's largest student game showcase.",
    url: 'https://www.facebook.com/groups/thaigamepad/permalink/5673271666022007',
  },
  {
    y: '2022',
    t: 'GAME TALENT SHOWCASE 2022 — Finalist × 4',
    g: 'WHEN',
    body: "Finalist in four separate award categories at Game Talent Showcase 2022.",
    url: 'https://www.facebook.com/groups/thaigamepad/permalink/5673271666022007',
  },
  {
    y: '2022',
    t: '1st Place — Global Game Jam (DPU Site)',
    g: 'AiBō「あいぼう」',
    body: 'Best game at the Bangkok Dhurakij Pundit University site out of all jam entries.',
    url: 'https://globalgamejam.org/2022/jam-sites/ant-x-dhurakij-pundit-university',
  },
  {
    y: '2022',
    t: 'IFIT GAME JAM 2022 — Selected Entry',
    g: 'มฤดก (MRIDOK)',
    body: 'Entry selected for the faculty game jam at Bangkok University.',
    url: 'https://itch.io/jam/fit-game-jam',
  },
]

export interface DevlogEntry {
  d: string
  t: string
  body: string
}

export const DEVLOG: DevlogEntry[] = [
  {
    d: '2024.06', t: 'Metal Valley — core systems delivered',
    body: 'Shipped combat, entity spawning, navigation, and resource gathering for Metal Valley at Extend Games, delivered on schedule through close front-end / back-end collaboration.',
  },
  {
    d: '2023.08', t: 'Morning Moon Valley — multiplayer with Colyseus',
    body: 'Built the multiplayer layer using Colyseus: shared maps, player shops, and in-game chat. Drove a measurable lift in cosmetic and NFT sales.',
  },
  {
    d: '2023.02', t: 'Extend Games — joined as Intermediate Unity Dev',
    body: 'Took over Morning Moon Valley alongside one backend dev after the original team shipped to a new project. Completed all roadmap features and bug fixes ahead of schedule over 10 months.',
  },
  {
    d: '2022.12', t: 'WHEN — Depa Game Accelerator wrap-up',
    body: 'Submitted final build for Nintendo Switch certification. Worked on controller remapping and performance optimisation for handheld mode.',
  },
  {
    d: '2022.08', t: 'Twoarmies — shipped on Steam',
    body: 'Released multiplayer RTS via Steamworks P2P. Debugged latency issues in Mirror across regions. Loot Locker leaderboard live.',
  },
  {
    d: '2022.06', t: 'STACK UP — first VR project completed',
    body: 'Shipped VR hand-tracking mini-game for Oculus. No controllers — first time building entirely around hand skeletal data.',
  },
  {
    d: '2022.01', t: 'AiBō — 1st place at Global Game Jam (DPU)',
    body: '48-hour build with the team. Learnt rigging pipeline on the fly. Won site first place — best 48 hours of my degree.',
  },
  {
    d: '2021.09', t: 'KAID — Firebase backend integration',
    body: 'Integrated Firebase Realtime Database for global leaderboard in mobile tower-defense. First time managing both game and infrastructure.',
  },
]
