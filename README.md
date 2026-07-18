# Orbit Defender

A lightweight arcade game built with **TypeScript + PixiJS 8**. 

This repository serves as a **technical demonstration** of game architecture and engine patterns. It showcases clean software design, component-based entity management, state machines, and proper resource loading techniques without relying on heavy out-of-the-box game engines like Unity or Phaser.

## 🎮 Play

- **Desktop**: Use `←/→` or `A/D` to move, `Space` to shoot.
- **Mobile**: Use on-screen touch buttons.

## 🚀 Getting Started

```bash
npm install
npm run dev      # Start dev server with hot reload
npm run test     # Run unit tests via vitest
npm run build    # Build for production into dist/
```

## 🏗️ Architecture & Core Patterns

The source code is strictly separated into core engine infrastructure (`src/core`) and game-specific logic (`src/entities`, `src/scenes`).

### 1. State Machine (Scene Management)
`SceneManager.ts` implements a flexible, non-coupled State pattern. 
- Scenes (`MenuScene`, `GameScene`, `GameOverScene`) conform to a strict `Scene` interface (`onEnter`, `onExit`, `update`).
- The generic `SceneManager` knows nothing about specific game scenes, ensuring the engine remains agnostic, easily scalable, and decoupled.

### 2. EventBus (Observer / Pub-Sub)
`EventBus.ts` powers a type-safe Pub-Sub implementation.
- Game components (like the `HUD` or particle spawners) listen to isolated events (`scoreChanged`, `asteroidDestroyed`).
- Game logic is never coupled to UI logic, perfectly splitting the responsibilities for potential integration with external layout teams or game designers.

### 3. Object Pool
Continuous allocation in JavaScript causes Garbage Collection (GC) pauses, destroying mobile frame rates.
- `ObjectPool.ts` generic manager pre-allocates bullet and asteroid entities, recycling them via `acquire()` and `release()` hooks to ensure maximum WebGL/WebGPU performance regardless of intensity.

### 4. Composition Over Inheritance (ECS Lite)
While full Entity-Component-Systems (ECS) are overkill for small arcades, this game implements a lightweight Composition model.
- `Entity.ts` serves as a generic `Container`.
- External behaviors (like `Health.ts`) are plugged in dynamically rather than heavily inherited, adhering to the Open/Closed Principle.

### 5. Configs & Asset Pipelines
- All gameplay tweaks are exported to an external `public/config/GameConfig.json`, making it trivial to link with external Level Editors.
- Loading is handled explicitly with PixiJS 8 `Assets.load` prior to scene initialization, matching AAA-style initialization loops.

## 🛠 Tech Stack
- **Language:** TypeScript 5+ (Strict Mode)
- **Renderer:** PixiJS 8 (WebGL / WebGPU)
- **Bundler:** Vite
- **Testing:** Vitest
