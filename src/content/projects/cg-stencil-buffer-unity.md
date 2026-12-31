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

## Final Version

::video[/res/projects/cg-stencil-buffer-unity/1.mp4]{caption="X-Ray effect using the Stencil Buffer"}

## Overview

- Using the Stencil Buffer to write a reference value for later check in other shaders.
- Culling Front and Back for controlling which faces of the cube should render.
- Disabling ZWrite in the quad that acts as the xray window.
- Setting Queue=Geometry-1 in the shader to ensure it renders in front of all other objects.

X-Ray shader using the stencil buffer in **Unity 2021.3.10f1** Built-in RP written in the Cg programming language.

## Implementation Explained

### X-Ray Window

1. Force the shader to render in front of all the rest of the Geometry by setting `"Queue"="Geometry-1"`.
1. Make the shader not write to the `Frame Buffer` by adding `ColorMask 0`.
1. Prevent the shader from writing to the Z Buffer by setting `ZWrite Off`.
1. Make the shader `Always` write a value `1` to the `Stencil Buffer` by `replacing` whatever value was in the stencil buffer`

```c
Tags { "Queue"="Geometry-1" }
LOD 100

ColorMask 0
ZWrite Off

Stencil {
  Ref     1
  Comp    Always
  Pass    Replace
}
```

::image[/res/projects/cg-stencil-buffer-unity/1.png]

### See Through Cube

1. Make a `Cull Back` `Pass` that checks the stencil buffer value, if it's `NotEqual` to 1, then render.
1. Make another `Cull Back` `Pass` for the inner parts of the quad, which will always be rendered.

```c
Pass
{
  Stencil
  {
    Ref   1
    Comp  NotEqual
  }

  Cull Back

  CGPROGRAM
  ENDCG
}

Pass
{
  Cull Front

  CGPROGRAM
  ENDCG
}
```

::video[/res/projects/cg-stencil-buffer-unity/1.mp4]

## References

- [Learn Unity shaders from scratch by Nik Lever](https://www.udemy.com/course/learn-unity-shaders-from-scratch)
