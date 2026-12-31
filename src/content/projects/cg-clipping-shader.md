---
date: '2022-10-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/cg-clipping-shader
thumbnail:
  imageUrl: /res/projects/cg-clipping-shader/thumbnail.gif
  videoUrl: /res/projects/cg-clipping-shader/thumbnail.mp4
metaImageUrl: /res/projects/cg-clipping-shader/thumbnail.gif
title: Clipping Pixels
subtitle: Clipping pixels in a Built-in RP shader in Unity, using the Cg programming language
tags:
  - Cg
  - Built-in RP
  - ShaderLab
  - Unity
  - Vertex Shader
  - Fragment Shader
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Clipping pixels on gemoetry using Perlin Noise.
---

## Final Version

::video[/res/projects/cg-clipping-shader/thumbnail.mp4]

::video[/res/projects/cg-clipping-shader/2-final-version.mp4]

## Overview

- Clipping using Perlin Noise.
- Clipping using cosine function of the Object position of vertices.
- Shadow casting and culling manipulation.
- Implement a basic Lambert lighting model for better graphic appreciation of the clipping effect.

# Clipping pixels in a Shader

With the Cg programming language for the Built-in RP for **Unity 2021.3.10f1**

## Implementation explained

1. **Perlin Noise**

   1. Calculate the perlin noise value given the UV coordinate.
   1. Add a parametrized value to control the clipping.
   1. Clip the pixels that get a value below zero.
   1. Also clip the shadow caster Pass.
   1. Use `Cull Off` to also render inner sides.

   ```c
   Pass
   {
     Cull Off // will render inside too

     CGPROGRAM

     fixed4 _Color;
     float _Multiplier;

     fixed4 frag (v2f IN) : SV_Target
     {
       float perlinNoise = perlin(IN.uv, 4, 4, _Time.z);

       clip(perlinNoise + _Multiplier);

       return _Color * perlinNoise;
     }
     ENDCG
   }
   ```

   ::video[/res/projects/cg-clipping-shader/3a-perlin-noise.mp4]

1. **Cosine**

   1. Same approach as with the perlin noise, but using the `cos()` function.

   ```c
   fixed4 frag (v2f IN) : SV_Target
   {
     float cosY = cos(IN.position.y * _Threshold + _Time.z);

     clip(cosY);

     return fixed4(_Color * IN.diffuse, 1);
   }
   ```

   ::video[/res/projects/cg-clipping-shader/3b-cosine-clipping.mp4]

1. **Shadow Casting**

   1. Add shadow casting capabilities to the shaders, so the clipping is better appreciated.

   ```c
   Pass
   {
     Tags {"LightMode"="ShadowCaster"}

     CGPROGRAM

     struct v2f {
       V2F_SHADOW_CASTER;
     };

     v2f vert(appdata_base v)
     {
       TRANSFER_SHADOW_CASTER_NORMALOFFSET(OUT)
     }

     float4 frag(v2f IN) : SV_Target
     {
       SHADOW_CASTER_FRAGMENT(i)
     }
     ENDCG
   }
   ```

### References

- [Unity Shaders course by Nik Lever](https://www.udemy.com/course/learn-unity-shaders-from-scratch)
