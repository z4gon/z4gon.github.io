---
date: '2022-10-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/tessellation-unity
thumbnail:
  imageUrl: /res/projects/tessellation-unity/thumbnail.gif
  videoUrl: /res/projects/tessellation-unity/thumbnail.mp4
metaImageUrl: /res/projects/tessellation-unity/thumbnail.gif
title: Tessellation
subtitle: Tessellation in Unity, both with Cg for Surface Shaders and HDRP with Compute Shader
tags:
  - Built-in RP
  - HDRP
  - Tessellation
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: 'In Built-in RP using Surface Shader and the Hull/Domain/Geometry shader stages, using the #pragma directive for tessellation.'
---

<figure>
  <video src="/res/projects/tessellation-unity/1.mp4" controls muted playsInline></video>
  <figcaption>Tessellation in Unity</figcaption>
</figure>

## Details

- In Built-in RP using Surface Shader and the Hull/Domain/Geometry shader stages, using the #pragma directive for tessellation.
- Exploring limitations of the Metal graphics API for geometry shader stages, and the preferred Compute Shader way of doing tessellation.
- Implementing the baked in tessellation in the HDRP.
