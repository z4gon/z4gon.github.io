---
date: '2022-10-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/cg-transparency-shaders-unity
thumbnail:
  imageUrl: /res/projects/cg-transparency-shaders-unity/thumbnail.gif
  videoUrl: /res/projects/cg-transparency-shaders-unity/thumbnail.mp4
metaImageUrl: /res/projects/cg-transparency-shaders-unity/thumbnail.gif
title: Transparent Shaders
subtitle: Transparency shaders written in Cg for the Built-in RP in Unity
tags:
  - Cg
  - Built-in RP
  - ShaderLab
  - Unity
  - Surface Shader
  - Vertex Shader
  - Fragment Shader
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Standard Surface Shader using alpha:blend to control the transparency.
---

## Final Version

::video[/res/projects/cg-transparency-shaders-unity/11-skybox-reflection-final.mp4]

## Overview

- Standard Surface Shader using alpha:blend to control the transparency.
- Setting RenderType and Queue to Transparent, and disabling ZWrite.
- Writing a second Pass for the Surface Shader with alphatest and addshadow, to create shadows that match the transparency.
- Writing refractions and reflections from scratch in an Unlit shader.
- Using GrabPass to get a texture with the current pixels in the Frame Buffer.
- Using ComputeGrabScreenPos, tex2Dproj and UNITY_PROJ_COORD to get the pixel from the GrabPass texture.
- Distorting the GrabPass pixel with the Normal Map, to generate refraction.
- Using the SkyBox/CubeMap texture to create environmental reflections.
- Using WorldSpaceViewDir to obtain the direction of the camera to the pixel.
- Using the built in Cg function reflect(), to get the reflection vector along the normal vector in world space (From UnityObjectToWorldNormal).
- Finally getting the reflection color by sampling the cube texture with texCUBE and the reflection vector.

Written in Cg for the Built-in RP in **Unity 2021.3.10f1**

## Shaders

- [Using Standard Surface Shader](#using-standard-surface-shader)
- [Using Unlit Shader](#using-unlit-shader)

## Using Standard Surface Shader

### Create a texture with alpha channel

::video[/res/projects/cg-transparency-shaders-unity/01-create-alpha-texture.mp4]

### Write the first Pass of the Standard Surface Channel

1. Create a standard surface shader and connect the main texture to the albedo.
1. Set the `RenderType` and `Queue` tags to `Transparent` to ensure it renders in front of the geometry of the scene.
1. Disable the `ZWrite` for good practice.
1. Add `alpha:fade` to the pragma directive, to be able to control the alpha of the pixels

```c
Tags { "RenderType"="Transparent" }
Tags { "Queue"="Transparent" }
LOD 100

// good practice
ZWrite Off

CGPROGRAM
#pragma surface surf Lambert alpha:fade
```

```c
void surf (Input IN, inout SurfaceOutput o)
{
  fixed4 color = tex2D(_MainTex, IN.uv_MainTex);
  o.Albedo = color.rgb;
  o.Alpha = color.a;
}
ENDCG
```

::video[/res/projects/cg-transparency-shaders-unity/02-first-pass-transparent.mp4]
::video[/res/projects/cg-transparency-shaders-unity/03-first-pass-alpha-fade.mp4]

### Write a second Pass for the Shadows

1. Define a second `CGPROGRAM` in the surface shader, to generate a second pass.
1. Add `ColorMask 0` to make sure this shader doesn't write to the `Frame Buffer`.
1. Add `alphatest:_AlphaTest addshadow` to the pragma directive, so it clips out pixels that don't pass the alpha threshold and it casts `shadows`.

```c
ColorMask 0

CGPROGRAM
#pragma surface surf Lambert alpha:fade alphatest:_AlphaTest addshadow
...
ENDCG
```

::video[/res/projects/cg-transparency-shaders-unity/04-second-pass-shadows.mp4]
::video[/res/projects/cg-transparency-shaders-unity/05-second-pass-shadows-alphatest.mp4]

## Using Unlit Shader

### Create a mesh

::video[/res/projects/cg-transparency-shaders-unity/06-create-mesh.mp4]

### Normal Map and GrabPass

1. Create an unlit shader with a main texture, a normal map and a sky box property.
1. Define a `_RefractionStrength` value to be able to parametrize the refraction effect.

1. Set the `RenderType` and `Queue` tags to `Transparent` to ensure it renders in front of the geometry of the scene.

1. Use `GrabPass` to get a texture with the current pixels in the Frame Buffer that are behind the object.
1. Use `ComputeGrabScreenPos` to calculate the uvs to use in the grab pass texture.
1. Use [tex2Dproj](https://developer.download.nvidia.com/cg/tex2Dproj.html) and `UNITY_PROJ_COORD` with the previously calculated uvs, to get the pixel from the grab pass texture.
1. Use the normal map to distort the grab pass texture.

```c
_MainTex ("Texture", 2D) = "white" {}
_NormalMap ("Normal Map", 2D) = "bump" {}
_SkyBox ("Sky Box", CUBE) = "cube" {}
_RefractionStrength ("Refraction Strength", Range(0,2)) = 0.2
```

```c
Tags { "RenderType"="Transparent" }
Tags { "Queue"="Transparent" }
LOD 100

GrabPass {
  "_GrabTexture"
}
```

```c
struct v2f
{
  float4 uv_Grab : TEXCOORD2;
};

v2f vert (appdata v)
{
  float4 vertexClipPos = UnityObjectToClipPos(v.vertex);
  o.uv_Grab = ComputeGrabScreenPos(vertexClipPos);
}

fixed4 frag (v2f i) : SV_Target
{
  fixed4 normal = tex2D(_NormalMap, i.uv_Normal);
  half4 refraction = normal.rgba;

  i.uv_Grab += refraction * _RefractionStrength;

  fixed4 grabColor = tex2Dproj(_GrabTexture, UNITY_PROJ_COORD(i.uv_Grab));

  return color * grabColor;
}
```

::video[/res/projects/cg-transparency-shaders-unity/07-grabpass-refraction.mp4]
::video[/res/projects/cg-transparency-shaders-unity/08-grabpass-normal-map-distortion.mp4]

### Sky Box reflection

1. Add the `normal` to the `appdata` struct, to be able to use the normal of the vertex later on.
1. Use `WorldSpaceViewDir()` to get the vector from the camera to the vertex.
1. Use `UnityObjectToWorldNormal()` to calculate the normal in world space.
1. Use [reflect](https://developer.download.nvidia.com/cg/reflect.html) to calculate the reflection of the view direction along the normal.
1. Use this reflection vector to sample the cube texture of the sky box using [texCUBE](https://developer.download.nvidia.com/cg/texCUBE.html)
1. Lerp and combine the color, grab pass texture and reflection from the skybox.

```c
// simple sky box reflection calculation
float3 viewDir = WorldSpaceViewDir(v.vertex);
float3 worldNormal = UnityObjectToWorldNormal(v.normal);
o.reflect = reflect(-viewDir, worldNormal);
```

```c
// get the sky box pixel
fixed4 reflectionColor = texCUBE(_SkyBox, i.reflect);

color = color * grabColor + (reflectionColor * _ReflectionStrength);

return lerp(grabColor, color * grabColor, _TransparencyStrength);
```

::video[/res/projects/cg-transparency-shaders-unity/11-skybox-reflection-final.mp4]
::video[/res/projects/cg-transparency-shaders-unity/10-skybox-reflection.mp4]

### References

- [Unity Shaders course by Nik Lever](https://www.udemy.com/course/learn-unity-shaders-from-scratch)
