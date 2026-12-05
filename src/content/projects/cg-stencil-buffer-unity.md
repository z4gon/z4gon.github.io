---
date: '2022-10-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/cg-stencil-buffer-unity
thumbnail:
  imageUrl: /res/projects/cg-stencil-buffer-unity/thumbnail.gif
  videoUrl: /res/projects/cg-stencil-buffer-unity/thumbnail.mp4
metaImageUrl: /res/projects/cg-stencil-buffer-unity/thumbnail.gif
title: X-Ray Stencil Buffer
subtitle: X-Ray shader using the stencil buffer in Unity 2021.3.10f1 Built-in RP written in the Cg programming language
tags:
  - Cg
  - Built-in RP
  - Unity
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Implement a dynamic window (x-Ray) effect using stencil buffer.
---

<figure>
  <video src="/res/projects/cg-stencil-buffer-unity/1.mp4" controls muted playsInline></video>
  <figcaption>X-Ray effect using the Stencil Buffer</figcaption>
</figure>

## Details

- Using the Stencil Buffer to write a reference value for later check in other shaders.
- Culling Front and Back for controlling which faces of the cube should render.
- Disabling ZWrite in the quad that acts as the xray window.
- Setting Queue=Geometry-1 in the shader to ensure it renders in front of all other objects.
