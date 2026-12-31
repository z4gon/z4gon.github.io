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

## Final Version

::image[/res/projects/tessellation-unity/4-hdrp-lit-tessellation.gif]

::image[/res/projects/tessellation-unity/5-hdrp-lit-tessellation.gif]

## Overview

- In Built-in RP using Surface Shader and the Hull/Domain/Geometry shader stages, using the #pragma directive for tessellation.
- Exploring limitations of the Metal graphics API for geometry shader stages, and the preferred Compute Shader way of doing tessellation.
- Implementing the baked in tessellation in the HDRP.

**Unity 2021.3.10f1**

## Implementation explained for HDRP

1. Configure the project for using HDRP, see [migration steps](https://docs.unity3d.com/Packages/com.unity.render-pipelines.high-definition@7.1/manual/Upgrading-To-HDRP.html) from Built-in RP here.
1. Create a Material and set it to use the `HDRP/LitTessellation` shader.

## Implementation explained for Built-in RP

### Tesselation Support in Metal

1. Metal does tessellation [in a completely different way than all other APIs](https://forum.unity.com/threads/tessellation-shader-on-metal-without-surface-shader.1116316/).Metal doesn't support Hull, Domain, or Geometry shader stages, only vertex and fragment shader stages. Instead Metal uses a compute shader to calculate the tessellation for the mesh, and then the mesh is rendered as if it's using a normal vertex fragment shader.
1. OpenGL Core [does have support for tessellation](https://docs.unity3d.com/Manual/SL-SurfaceShaderTessellation.html) and can be [enabled for the editor](https://docs.unity3d.com/Manual/OpenGLCoreDetails.html).
1. OpenGL Core can also be forced via [command line arguments](https://docs.unity3d.com/Manual/EditorCommandLineArguments.html).
1. Sadly OpenGL is [no longer supported](https://issuetracker.unity3d.com/issues/m1-switching-to-openglcore-doesnt-actually-change-the-active-graphics-api) on Apple Silicon chips.
1. If you are running on an apple silicon chip, tessellation won't work for you with the surface shader in this project.

### Setup the Mesh

1. Create a low poly mesh in blender.
1. Ensure the UV map is setup correctly.

::video[/res/projects/tessellation-unity/1-low-poly-mesh.mp4]

::image[/res/projects/tessellation-unity/2-uv-map.gif]

### Surface Shader

1. Create a Surface Shader with standard lighting model.
1. The Standard Surface Shader will take care of lighting, shadows, tiling and offset.

```c
CGPROGRAM
#pragma surface surf Standard nolightmap

sampler2D _MainTex;

struct Input
{
  float2 uv_MainTex;
};

half _Glossiness;
half _Metallic;
fixed4 _Color;
float _TessellationEdgeLength;
float _TessellationPhong;

void surf (Input IN, inout SurfaceOutputStandard o)
{
  // Albedo comes from a texture tinted by color
  fixed4 c = tex2D (_MainTex, IN.uv_MainTex) * _Color;
  o.Albedo = c.rgb;
  // Metallic and smoothness come from slider variables
  o.Metallic = _Metallic;
  o.Smoothness = _Glossiness;
  o.Alpha = c.a;
}
ENDCG
```

::image[/res/projects/tessellation-unity/3-surface-shader.gif]

### Tessellation

1. Add the `#pragma` directives and define a custom function for tessellation.

```c
#pragma surface surf Standard nolightmap tessellate: tessellateEdge tessphong: _TessellationPhong

#include "Tessellation.cginc"

float _TessellationEdgeLength;
float _TessellationPhong;

float4 tessellateEdge(
  appdata_full vertex0,
  appdata_full vertex1,
  appdata_full vertex2
)
{
  // can create custom tessellation code here,
  // or use Unity's built in functions
  return UnityEdgeLengthBasedTess(
        vertex0.vertex,
        vertex1.vertex,
        vertex2.vertex,
        _TessellationEdgeLength
  );
}
```

## References

- [Learn Unity Shaders from Scratch by Nik Lever](https://www.udemy.com/course/learn-unity-shaders-from-scratch)
- [Lit Tessellation Shader](https://docs.unity3d.com/Packages/com.unity.render-pipelines.high-definition@7.3/manual/Lit-Tessellation-Shader.html)
- [Adaptive GPU Tessellation with Compute Shaders by Jad Khoury and Jonathan Dupuy](https://onrendering.com/)
