---
date: '2022-07-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/water-shader-unity
thumbnail:
  imageUrl: /res/projects/water-shader-unity/thumbnail.gif
  videoUrl: /res/projects/water-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/water-shader-unity/thumbnail.gif
priority: -2
carousel:
  imagesUrls: []
  videosUrls:
    - /res/projects/water-shader-unity/cliff.mp4
    - /res/projects/water-shader-unity/lake.mp4
    - /res/projects/water-shader-unity/water_waves.mp4
    - /res/projects/water-shader-unity/water_depth_colored.mp4
    - /res/projects/water-shader-unity/water_depth_refracted.mp4
    - /res/projects/water-shader-unity/water_refraction.mp4
    - /res/projects/water-shader-unity/water_foam.mp4
    - /res/projects/water-shader-unity/water_depth.mp4
    - /res/projects/water-shader-unity/water_colors.mp4
title: Water Shader
subtitle: With Shader Graph in Unity URP
tags:
  - Shader Graph
  - URP
  - VFX
  - Unity
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Water shader with dynamic configurations, which can simulate several environmental effects.
---

## Details

- Water shader with dynamic configurations, which can simulate several environmental effects.
- Water depth effect using Scene Depth node (Camera Depth Buffer) and Screen Position node (Fragment Position)
- Refractions using Screen Color node to render distorted objects behind the water, using Normals generated from height from a gradient noise.
- Foam generated using the Scene Depth node and a gradient noise.
- Waves achieved with geometry displacement, adding Normals multiplied by a gradient noise, effectively deforming the fragment geometry.

::youtube[ag5X-ObzOY8]

::youtube[0AfmcD5DlXs]

::youtube[S920GVHesBM]
