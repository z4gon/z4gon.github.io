---
date: '2022-07-01T00:00:00.000Z'
thumbnail:
  imageUrl: /res/projects/starcat/space-stage-expanders-mines.jpg
  videoUrl: /res/projects/starcat/thumbnail.mp4
metaImageUrl: /res/projects/starcat/space-stage-expanders-mines.jpg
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
summary: Indie game prototype, solo developer. Published on iOS/Android and itch.io. Made everything from scratch except the music.
gitHubUrl: https://github.com/z4gon/starcat
externalLinks:
  'Noche Games': https://nochegames.com
---

::youtube[3EQ1cwSD_BY]

## Overview

::image[/res/projects/starcat/space-stage-expanders-mines.jpg]{size="medium" align="left" caption="Space stage: expanders, mines and projectiles"}

I was the solo developer on this. Design, art, code, and shipping to the App Store and Play Store.

_The Star Cat_ is a stylish 2D side-scroller built in Unity with C#. A cat shoots a gun, destroys enemies, and dodges obstacles. All gameplay code and behaviours are C#.

::clear

## Rendering

::image[/res/projects/starcat/corridor-stage-lasers.jpg]{size="medium" align="right" caption="Corridor stage with flyer enemies and lasers"}

- **Universal Render Pipeline (URP)** with the **2D Renderer** and 2D lighting.
- **Shader Graph** custom shader (`ChromaShader`) for chromatic effects, used by enemy chroma variants.
- **Cinemachine** for camera work, including shake.
- **TextMeshPro** for UI text.
- **VFX (animation-driven)**: explosions, flares, alarms, warnings, charging and turbine effects are Animator-driven clips plus controller scripts. No Particle System, no VFX Graph.
- **Art & animation**: 2D animations with Unity Animator / Mecanim state machines and blend trees for movement transitions. Sprites packed into atlases to shrink the app bundle.
- **UI**: Unity UI (uGUI) with TextMeshPro, plus custom animated components for menus, HUD, boss bar, pause and settings.
- **Audio**: Asset Store audio through AudioSources and mixers, with separate music and SFX managers.

::clear

## Gameplay & Content

::image[/res/projects/starcat/lab-stage-minions.jpg]{size="medium" align="left" caption="Lab stage with minion enemies"}

- **Boss fights**: Cyclops boss with multiple attack patterns, plus Cyclops Drone weapons.
- **Enemies**: LaserRoach and TriFly minions, each with aimed and horizontal attack variants.
- **Obstacles**: boxes, expanders, mines, oscillators, rotating blades and walls.
- **Difficulty**: Normal and Hard modes, set up in ScriptableObjects.
- **ScriptableObjects**: enemies, attacks, difficulty, game values and sound effects are all data-driven configs.
- **Endless level generation**: pre-built segments are pooled and spawned on demand. History is tracked so segments don't repeat. A passage crosses the screen and hides the swap to the next background.
- **Object pooling**: `ObjectsPool` reuses projectiles and dynamic objects to cut allocations.
- **Movement math**: Bezier curves, paths and easing functions for enemy and projectile motion.
- **PlayTest tooling**: in-scene debug flags for testing bosses, levels, minions and attacks.
- **Enemy attacks**: mechanics and attacks use the command pattern with coroutines for timed sequences.

::clear

::image[/res/projects/starcat/cyclops-beam.jpg]{size="large" caption="Cyclops boss: beam attack"}

::image[/res/projects/starcat/cyclops-drone.jpg]{size="medium" align="left" caption="Cyclops boss: drone attack"}

::image[/res/projects/starcat/cyclops-orb-spread.jpg]{size="medium" align="right" caption="Cyclops boss: orb spread"}

::clear

## Engineering

- **Architecture**: systems built for testability and reuse. Gameplay code sits in its own `Starcat.asmdef` assembly.
- **Automated tests**: EditMode unit tests (7 files) and PlayMode integration tests (~80 files), using fakes and shared fixtures.
- **IL2CPP scripting backend**, enforced for iOS and Android in CI. `link.xml` tells the linker to keep types/members in `Starcat`, TextMeshPro and Unity Ads that are only reached via reflection.
- **Error reporting**: Sentry Unity SDK (`io.sentry.unity`) for crashes and errors.
- **Asset pipeline**: AssetBundles built from a custom editor window and checked with AssetBundle Browser. Loaded async with `LoadAsync` so loading doesn't stall the game.
- **Ads**: Unity Ads SDK with interstitial and rewarded placements, configured in the Unity Ads dashboard.
- **GitHub Actions CI**: C# formatting (`dotnet-format`), IL2CPP enforced, no engine code stripping, no PlayTest flags left on, no Unity Test Mode.
- **Release automation**: post-build scripts upload the IPA to App Store Connect (`xcrun altool`) and the AAB to Google Play via the Google Play Developer API (JWT auth).
- **iOS post-build**: inject `NSUserTrackingUsageDescription` into `Info.plist` for ATT compliance, and turn off Swift standard library embedding on `UnityFramework` to pass App Store bundle validation.
- **Release process**: semver tags, build numbers bumped from an editor menu item, a dedicated `release` branch, and Unity Cloud Build.
- **Store testing & deployment**: TestFlight and Google Play internal testing tracks, then production via App Store Connect and Google Play Console.
- **WebGL build**: published on itch.io as the browser version.
