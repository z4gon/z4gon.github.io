---
date: '2022-07-01T00:00:00.000Z'
thumbnail:
  imageUrl: /res/projects/starcat/thumbnail.gif
  videoUrl: /res/projects/starcat/thumbnail.mp4
metaImageUrl: /res/projects/starcat/thumbnail.gif
carousel:
  videosUrls:
    - /res/projects/starcat/1.mp4
  imagesUrls:
    - /res/projects/starcat/screen-1.jpg
    - /res/projects/starcat/screen-2.jpg
    - /res/projects/starcat/screen-3.jpg
    - /res/projects/starcat/screen-4.jpg
    - /res/projects/starcat/screen-5.jpg
    - /res/projects/starcat/screen-6.jpg
title: The Star Cat
subtitle: Published Mobile Game for iOS & Android
tags:
  - iOS
  - Android
  - C#
  - Unity
  - Mobile Game
  - URP
  - Shader Graph
  - VFX
  - Animation
  - UI
  - Lighting
storeUrls:
  itch.io: https://nochegames.itch.io/star-cat
technologies:
  - UnityEngine
category: Game Dev
type: project
author: z4gon
summary: Indie game prototype, solo developer. Published on iOS/Android and itch.io, created everything from screatch except the music.
gitHubUrl: https://github.com/z4gon/starcat
externalLinks:
  'Noche Games': https://nochegames.com
---

## Overview

I was the solo indie developer on the project, handling everything from conception, art and programming through to deployment on the App Store and Play Store.

_The Star Cat_ is a stylish 2D side-scroller built in the Unity3D engine with C#: a cat character shoots a weapon, destroys enemies and avoids obstacles. Gameplay programming and behaviours are written in C#.

## Rendering

- **Universal Render Pipeline (URP)** with the **2D Renderer** and 2D lighting settings.
- **Shader Graph** custom shader (`ChromaShader`) for chromatic effects, used by enemy chroma variants.
- **Cinemachine** for camera behaviour, including camera shake.
- **TextMeshPro** for UI text.
- **VFX (animation-driven)**: explosions, flares, alarms, warnings, charging and turbine effects built from Animator-driven clips and controller scripts, no Particle System or VFX Graph.
- **Art & animation**: 2D animations using Unity Animator / Mecanim state machines and blend trees for movement transitions; sprites packed into atlases to reduce app bundle size.
- **UI**: Unity UI (uGUI) with TextMeshPro, plus custom animated UI components for menus, HUD, boss bar, pause and settings views.
- **Audio**: Asset Store audio assets played through AudioSources and audio mixers, with dedicated music and SFX managers.

## Gameplay & Content

- **Boss fights**: Cyclops boss with multiple attack patterns and Cyclops Probe weapons.
- **Enemies**: LaserRoach and TriFly minions, each with aimed and horizontal attack variants.
- **Obstacles**: boxes, expanders, mines, oscillators, rotating blades and walls.
- **Difficulty system**: Normal and Hard modes configured through ScriptableObjects.
- **ScriptableObjects**: enemies, attacks, difficulty, game values and sound effects are data-driven configs.
- **Endless level generation**: pre-built level segments are pooled and spawned on demand to keep the run going, tracking history to avoid repeating segments; a passage crosses the screen and hides the swap to the next background.
- **Object pooling**: `ObjectsPool` reuses projectiles and dynamic game objects to cut allocations.
- **Movement math**: Bezier curves, paths and easing functions for enemy and projectile motion.
- **PlayTest tooling**: in-scene debug flags for testing bosses, levels, minions and attacks.
- **Enemy attacks**: game mechanics and enemy attacks use the command pattern with coroutines for timed sequences.

## Engineering

- **Architecture**: systems designed for testability and reusability; gameplay code lives in a dedicated `Starcat.asmdef` assembly.
- **Automated tests**: EditMode unit tests (7 files) and PlayMode integration tests (~80 files) using fake implementations and shared fixtures.
- **IL2CPP scripting backend**, enforced for iOS and Android in CI; `link.xml` tells the managed linker to preserve types/members in `Starcat`, TextMeshPro and Unity Ads that are only reached via reflection.
- **Error reporting**: Sentry Unity SDK (`io.sentry.unity`) for crash and error tracking.
- **Asset pipeline**: AssetBundles built from a custom editor window and inspected with AssetBundle Browser, loaded asynchronously with `LoadAsync` so loading doesn't stall or freeze the game.
- **Ads**: Unity Ads SDK integration with interstitial and rewarded placements, plus Unity Ads dashboard configuration.
- **GitHub Actions CI**: C# formatting (`dotnet-format`), IL2CPP enforcement, no engine code stripping, no PlayTest flags left enabled and no Unity Test Mode.
- **Release automation**: post-build scripts upload the IPA to App Store Connect (`xcrun altool`) and the AAB to Google Play via the Google Play Developer API (JWT auth).
- **iOS post-build steps**: inject `NSUserTrackingUsageDescription` into `Info.plist` for ATT compliance and disable Swift standard library embedding on `UnityFramework` to pass App Store bundle validation.
- **Release process**: semantic version tags, incrementing build numbers via an editor menu item, a dedicated `release` branch and Unity Cloud Build.
- **Store testing & deployment**: TestFlight on the App Store and internal testing tracks on Google Play, then production release through App Store Connect and the Google Play Console.
- **WebGL build**: published on itch.io as the browser-playable version.

::youtube[3EQ1cwSD_BY]
