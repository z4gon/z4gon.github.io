---
aliases:
  - ball-of-lava-shader-unity
date: '2022-10-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/cg-ball-of-lava-shader-unity
thumbnail:
  imageUrl: /res/projects/cg-ball-of-lava-shader-unity/thumbnail.gif
  videoUrl: /res/projects/cg-ball-of-lava-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/cg-ball-of-lava-shader-unity/thumbnail.gif
title: Ball of Lava Shader
subtitle: Written in Cg with ShaderLab, for the Built-in RP in Unity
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
summary: A ball of lava visual effect, using Perlin noise and vertices displacement.
---

::youtube[r5qDHvfYG9c]

## Overview

- Using the Perlin Noise algorithm to displace vertices in the mesh, during the Vertex Shader Stage.
- Using _Time to animate the Perlin Noise, also multiplying by _Displacement and _NoiseVelocity to control how much and how fast the noise is.
- Displacing the uv coordinates to simulate rotation, multiplying by _RotationVelocity to control the speed.
- Generating a Mesh and making sure the UV map wraps correctly, so the Perlin noise doesn't generate weird shapes in the mesh.
- Lerping between colors using steps.

Ball of Lava Shader implemented with the **Cg** shader programming language for the Built-In RP in **Unity 2021.3.10f1**

## Final Version

::video[/res/projects/cg-ball-of-lava-shader-unity/7-final-version.mp4]{caption="Final version"}

---

## Oscillating shape-shifting

1. Calculate a normalized ray vector from the center of the object, to the vertex.
1. Multiply by the desired shpere radius, to shape the intended sphere object.
1. Use `lerp` and a `sin` of `_Time` to oscillate between the cube and sphere shapes.

```c
v2f vert (appdata_base v)
{
      v2f output;

      // calculate position of vertices in a sphere of radius
      float3 normalizedRadialRay = normalize(v.vertex.xyz);
      float4 spherePos = float4(normalizedRadialRay * _Radius, v.vertex.w);

      // oscillate between the two positions
      float delta = (sin(_Time.w) + 1.0) / 2.0;
      float4 oscillatingPos = lerp(v.vertex * 50.0, spherePos, delta);

      output.vertex = UnityObjectToClipPos(oscillatingPos);
      // output.position = v.vertex;
      // output.uv = v.texcoord;

      return output;
}
```

::video[/res/projects/cg-ball-of-lava-shader-unity/1-oscillating.mp4]{caption="Oscillating shape-shifting"}

## Lighting

1. Use `UnityLightingCommon.cginc` for common lighting functions and values.
1. Calculate the `UnityObjectToWorldNormal` using the current normal of the vertex.
1. Make sure to `lerp` the current normal of the vertex between the one it has in the cube shape, and the one it has in the sphere shape.
1. Do the `dot` product between the vertex normal and the light direction in `_WorldSpaceLightPos0.xyz`.
1. This scalar value represents the influence of the light in the color of the pixel.
1. Calculate the diffuse color multiplying the `dot` scalar value by `_LightColor0`.

```c
#include "UnityLightingCommon.cginc"

v2f vert (appdata_base v)
{
      ...

      // calculate lighting
      float3 lightDirection = _WorldSpaceLightPos0.xyz;

      float3 lerpedNormal = lerp(v.normal, normalizedRadialRay, delta);
      half3 worldNormal = UnityObjectToWorldNormal(lerpedNormal);

      // dot product between normal and light vector, provide the basis for the lit shading
      half lightInfluence = max(0, dot(worldNormal, lightDirection)); // avoid negative values
      output.diff = lightInfluence * _LightColor0;

      ...
}
```

::video[/res/projects/cg-ball-of-lava-shader-unity/2-lighting.mp4]{caption="Lighting"}

## Ball of Lava

1. Generate a Mesh and make sure the UV map wraps correctly, so the Perlin noise doesn't generate weird shapes in the mesh.
1. Use the **Perlin Noise** algorithm to displace the vertices given the noise function.
1. Use `_Time` to animate the Perlin Noise, also multiply by `_Displacement` and `_NoiseVelocity` to control how much and how fast the noise is.
1. Displace the `uv` coordinates to simulate rotation, multiply by `_RotationVelocity` to control the speed.
1. Lerp between colors using steps.

```c
// move the uvs to simulate lava flow
float2 uvs = (v.texcoord + (_Time.x * _RotationVelocity)) % 1.0;

// use 8x8 grid, with a changing time to animate the lava
float perlinNoise = perlin(uvs, 12, 12, _Time.y * _NoiseVelocity); // from 0 to 1
float noise = ( perlinNoise - 0.5) * 2; // from -1.0 to 1.0
// amplify the noise given parameter
float displacement = noise * _Displacement;

// displace the vertex given the noise function value
float3 displacedPos = v.vertex * (1 + displacement);
float4 vertexPosition = float4(displacedPos * 80.0, v.vertex.w);
```

```c
fixed4 lerpColor(float displacement)
{
      fixed4 colors[4] = { _ColorA, _ColorB, _ColorC, _ColorD };
      float steps[4] = { _ColorStepA, _ColorStepB, _ColorStepC, _ColorStepD };

      if(displacement <= steps[0]) { return colors[0]; }
      if(displacement >= steps[3]) { return colors[3]; }

      for (int i = 0; i <= 2; i++) {
            if (steps[i] <= displacement && displacement <= steps[i+1]) {
            return lerp(
                  colors[i],
                  colors[i+1],
                  (displacement - steps[i])/(steps[i+1] - steps[i])
            );
            }
      }

      // this should never happen
      return fixed4(0,0,0,1);
}
```

::video[/res/projects/cg-ball-of-lava-shader-unity/3-uv-map.mp4]{caption="UV map"}
::video[/res/projects/cg-ball-of-lava-shader-unity/4-perlin-noise-displace.mp4]{caption="Perlin noise displacement"}
::video[/res/projects/cg-ball-of-lava-shader-unity/5-grayscale-height.mp4]{caption="Grayscale height"}
::video[/res/projects/cg-ball-of-lava-shader-unity/6-change-colors.mp4]{caption="Change colors"}
::video[/res/projects/cg-ball-of-lava-shader-unity/7-final-version.mp4]{caption="Final version"}

## References

- [Learn Unity Shaders from Scratch course by Nik Lever](https://www.udemy.com/course/learn-unity-shaders-from-scratch)
