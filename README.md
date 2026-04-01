# React Native Android Apps Collection

A portfolio of six React Native mobile applications built exclusively for the Android platform. Each project showcases different aspects of mobile development — from educational tools and productivity apps to physics-based games and arcade experiences.

---

## Animal World

[<img src="appicons/animal.png" width="100" alt="Animal World Icon"/>](animal/)

An educational app about the animal kingdom. Features a searchable encyclopedia of 70+ animal species organized by biomes (Savanna, Ocean, Arctic, Forest, Jungle, Desert), an arena mode where users compare real-world animal stats in head-to-head battles, a multi-mode quiz (emoji, description, true/false), and a favorites collection system.

| | |
|---|---|
| **Source** | [animal/](animal/) |
| **Demo** | [Watch Demo](demos/animal.mp4) |

---

## Aviator — Sky Runner

[<img src="appicons/aviator.png" width="100" alt="Aviator Icon"/>](aviator/)

An arcade-style endless runner with an aviation theme. Players control a plane navigating through lanes, dodging obstacles and collecting bonus coins. Includes an Aircraft Atlas — a database of fighter jets, commercial planes, and historic aircraft — plus an aviation knowledge quiz and an achievements/stats dashboard.

| | |
|---|---|
| **Source** | [aviator/](aviator/) |
| **Demo** | [Watch Demo](demos/aviator.mp4) |

---

## BounceForge

[<img src="appicons/ballgame.png" width="100" alt="BounceForge Icon"/>](ballgame/)

A physics-based puzzle game powered by Matter.js. Players launch colored balls from the top of the screen to hit targets through an arena filled with ramps, funnels, and walls. Features a multi-level campaign with a star rating system, a free-form sandbox mode with adjustable gravity and restitution, and timed challenge levels.

| | |
|---|---|
| **Source** | [ballgame/](ballgame/) |
| **Demo** | [Watch Demo](demos/ballgame.mp4) |

---

## SciLearn

[<img src="appicons/teacher.png" width="100" alt="SciLearn Icon"/>](teacher/)

An educational platform for learning Mathematics, Physics, and Chemistry. Provides structured lessons organized by chapters and topics, a searchable formula reference library, and three quiz modes (Quick Play, By Subject, Lightning Round with a 10-second timer). Includes a leveling system, achievements, streak tracking, and per-subject progress analytics.

| | |
|---|---|
| **Source** | [teacher/](teacher/) |
| **Demo** | [Watch Demo](demos/teacher.mp4) |

---

## Focus Forest

[<img src="appicons/timemanagment.png" width="100" alt="Focus Forest Icon"/>](timemanagment/)

A productivity app that gamifies focus sessions by growing virtual trees. Users select a task and duration, then watch a tree grow in real-time as they stay focused. Completed sessions plant trees in a personal forest; abandoned sessions kill them. Features 10 unlockable tree types, a coin/XP economy, daily streaks, weekly analytics with heatmaps, and 27+ achievements.

| | |
|---|---|
| **Source** | [timemanagment/](timemanagment/) |
| **Demo** | [Watch Demo](demos/timeManagment.mp4) |

---

## Utilit

[<img src="appicons/utilit.png" width="100" alt="Utilit Icon"/>](utilit/)

A multi-tool utility app combining a file manager, document scanner (camera capture to PDF), format converter (documents, audio, images), and an audio player with speed controls. Supports browsing, importing, and managing files in both list and grid views.

| | |
|---|---|
| **Source** | [utilit/](utilit/) |
| **Demo** | [Watch Demo](demos/utilit.mp4) |

---

## Tech Stack

| Technology | Usage |
|---|---|
| React Native | Framework (Android only) |
| TypeScript | Language |
| React Navigation | Bottom tabs + stack navigation |
| Zustand / React Context | State management |
| Matter.js | Physics engine (BounceForge) |
| AsyncStorage | Local persistence |

## Project Structure

```
.
├── animal/          # Animal World
├── aviator/         # Aviator — Sky Runner
├── ballgame/        # BounceForge
├── teacher/         # SciLearn
├── timemanagment/   # Focus Forest
├── utilit/          # Utilit
├── demos/           # Video demos (.mp4)
├── appicons/        # App icons
└── README.md
```

## Building

Each app is a standalone React Native project. To build any of them:

```bash
cd <app-folder>
npm install
npx react-native run-android
```

> Requires Android SDK and a connected device or emulator.
