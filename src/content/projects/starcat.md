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

## Details

- I was the solo indie developer on the project. Managed everything from conception, art & programming until deployment in AppStore and PlayStore.
- A stylish 2D Side-Scroller with a cat character that shoots a weapon. The player has to destroy enemies and avoid obstacles.
- The game is developed in Unity3D engine.
- Gameplay programming and behaviors for Unity with C#.
- Designing architecture for testability and reusability of systems.
- Dependency injection using Zenject.
- Game mechanics, enemy attacks with the command pattern and coroutines.
- 2D Animations using Unity Animator / Mecanim.
- UI elements and animations.
- Optimization of sprite assets for reduced app bundle size, sprite atlases.
- Integrating audio assets from the Asset Store, working with AudioSources and Mixers.
- Unity Ads, integrating the SDK and managing the Unity Ads dashboard configs.
- CI/CD with Unity Cloud Build and integrating with the APIs of PlayStore/AppStore for automated deploy of builds.
- Unit Tests for EditMode/PlayMode.
- TestFlight in the AppStore and internal testing tracks in the PlayStore.
- Production deploy of apps in the PlayStore Console and the AppStore Connect.
- AssetBundles and LoadAsync for memory usage optimization.
- ScriptableObjects.

## Rendering

- **Universal Render Pipeline (URP)** with the **2D Renderer** and 2D lighting settings.
- **Shader Graph** custom shader (`ChromaShader`) for chromatic effects, used by enemy chroma variants.
- **Cinemachine** for camera behaviour, including camera shake.
- **TextMeshPro** for UI text.
- **VFX (animation-driven)**: explosions, flares, alarms, warnings, charging and turbine effects built from Animator-driven clips and controller scripts, no Particle System or VFX Graph.
- **Art & animation**: sprite atlases, Mecanim state machines and blend trees for movement transitions.
- **AssetBundle Browser** package for inspecting and building asset bundles used with `AssetBundleLoader`.

## Gameplay & Content

- **Boss fights**: Cyclops boss with multiple attack patterns and Cyclops Probe weapons.
- **Enemies**: LaserRoach and TriFly minions, each with aimed and horizontal attack variants.
- **Obstacles**: boxes, expanders, mines, oscillators, rotating blades and walls.
- **Difficulty system**: Normal and Hard modes configured through ScriptableObjects.
- **Endless level generation**: pre-built level segments are pooled and spawned on demand to keep the run going, tracking history to avoid repeating segments; a passage crosses the screen and hides the swap to the next background.
- **Object pooling**: `ObjectsPool` reuses projectiles and dynamic game objects to cut allocations.
- **Movement math**: Bezier curves, paths and easing functions for enemy and projectile motion.
- **PlayTest tooling**: in-scene debug flags for testing bosses, levels, minions and attacks.

## Engineering

- **Automated tests**: EditMode unit tests plus PlayMode integration tests using fake implementations and shared fixtures.
- **IL2CPP scripting backend**, enforced for iOS and Android in CI; code lives in `Starcat.asmdef`, and `link.xml` tells the managed linker to preserve types/members in `Starcat`, TextMeshPro and Unity Ads that are only reached via reflection.
- **Error reporting**: Sentry Unity SDK (`io.sentry.unity`) for crash and error tracking.
- **GitHub Actions CI**: C# formatting (`dotnet-format`), IL2CPP enforcement, no engine code stripping, no PlayTest flags left enabled and no Unity Test Mode.
- **Release automation**: post-build scripts upload the IPA to App Store Connect (`xcrun altool`) and the AAB to Google Play via the Google Play Developer API (JWT auth).
- **iOS post-build steps**: inject `NSUserTrackingUsageDescription` into `Info.plist` for ATT compliance and disable Swift standard library embedding on `UnityFramework` to pass App Store bundle validation.
- **Release process**: semantic version tags, incrementing build numbers via an editor menu item, a dedicated `release` branch and Unity Cloud Build.
- **WebGL build**: published on itch.io as the browser-playable version.

::youtube[3EQ1cwSD_BY]
