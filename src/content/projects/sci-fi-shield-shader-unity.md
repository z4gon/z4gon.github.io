---
date: '2022-11-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/sci-fi-shield-shader-unity
thumbnail:
  imageUrl: /res/projects/sci-fi-shield-shader-unity/thumbnail.gif
  videoUrl: /res/projects/sci-fi-shield-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/sci-fi-shield-shader-unity/thumbnail.gif
title: Sci-Fi Shield Shader
subtitle: Polyhedral sci-fi shield Shader implemented with HLSL/ShaderGraph and VFX Graph for the URP in Unity
tags:
  - HLSL
  - Shader Graph
  - URP
  - VFX
  - VFX Graph
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Spaceship shield VFX effect implemented with HLSL / Shader Graph.
---

::youtube[yD-qgkpHubs]

## Overview

- Modeling the 3D Mesh in Blender and UV Mapping overlapped faces.
- Creating Textures in Affinity Photo.
- Integrating the Spaceship Asset from the Assets Store into the Project.
- Implementing the same Shader with pure HLSL and also with Shader Graph.
- Displacing vertices along the normal in Object Space.
- Animating the displacement with the sinusoidal function of _Time.
- Using Perlin Noise to pseudo randomize the different displacements of the faces.
- Implementing the Fresnel effect by doing the dot product between the view direction and the normal, in world space.
- Using the VFACE Semantics to determine if the face is facing the camera.
- Defining a color for the inner faces of the shield, and a color for the Fresnel effect.
- Parametrizing the two colors of the shield, and also the Fresnel power.
- Parametrizing the displacement amount, and the animation speed for the displacement.
- Implementing the same Shader using Shader Graph, with support for VFX Graph.
- Custom Function Node to implement the custom Perlin Noise.
- Simple Animations for the scene objects.
- VFX Graph object to animate the fade in and fade out of the shield.

Polyhedral sci-fi shield Shader implemented with HLSL/ShaderGraph and VFX Graph for the URP in **Unity 2021.3.10f1**

## Final Version

::image[/res/projects/sci-fi-shield-shader-unity/21-final-version.jpg]{caption="Final shield effect in Unity"}

::video[/res/projects/sci-fi-shield-shader-unity/1-final.mp4]{caption="Final version preview"}

::video[/res/projects/sci-fi-shield-shader-unity/2-colors.mp4]{caption="Shield color variations"}

## Implementation

### 3D Mesh

#### Polyhedral Sphere

- Create an **Icosphere** in **Blender** with at least 3 levels of subdivision.
- Apply a **Subdivision Modifier**.
- Select similar vertices and dissolve them.
- Make the surface only have hexagons and pentagons, like a soccer ball.

::image[/res/projects/sci-fi-shield-shader-unity/1-blender-icosphere-subdivision-modifier.jpg]{caption="Icosphere subdivision modifier in Blender"}
::image[/res/projects/sci-fi-shield-shader-unity/2-blender-select-similar-vertices.jpg]{caption="Selecting similar vertices in Blender"}
::image[/res/projects/sci-fi-shield-shader-unity/3-blender-hexagon-pentagon-sphere.jpg]{caption="Polyhedral sphere with hexagons and pentagons"}

#### UV Mapping

- Delete the default UV mapping and create a new one from scratch.
- This will allow to group the faces with little distortion, and maximize overlapping.
- Generate the UV map with both hexagon and pentagon shapes in.

::image[/res/projects/sci-fi-shield-shader-unity/4-blender-uv-map-hexagon-pentagon.jpg]{caption="Hexagon and pentagon UV mapping in Blender"}

#### Import into Unity

::image[/res/projects/sci-fi-shield-shader-unity/5-unity-icosphere-import.jpg]{caption="Icosphere imported into Unity"}

### Texture

- Export the UV Mapping from blender.
- Use the UV Mapping as a reference for creating the Texture for the outlines of the shield.
- Import the texture in Unity and setup an unlit material for the shield.

::image[/res/projects/sci-fi-shield-shader-unity/6-affinity-photo-outline-texture.jpg]{caption="Shield outline texture in Affinity Photo"}
::image[/res/projects/sci-fi-shield-shader-unity/7-unity-shield-material-texture.jpg]{caption="Shield material preview in Unity"}

### Integrate Spaceship from Asset Store

- Download the package from the asset store.
- Import the assets into the project.
- Delete any assets that are not needed.
- Setup a scene with the assets.

::image[/res/projects/sci-fi-shield-shader-unity/8-unity-spaceship-assets.jpg]{caption="Spaceship assets imported from the Asset Store"}
::image[/res/projects/sci-fi-shield-shader-unity/9-unity-spaceship-scene.jpg]{caption="Spaceship scene setup in Unity"}

### Shader

#### Pure HLSL

##### Shader Lab

- Set the **RenderType** and **Queue** to **Transparent**.
- Mark the Shader to target the **UniversalRenderPipeline**.

```c
Tags {
  "RenderType" = "Transparent"
  "Queue" = "Transparent"
  "RenderPipeline" = "UniversalRenderPipeline"
}
```

- Set **Cull Off** to render both sides.
- Disable **ZWrite**.
- Implement an **Alpha Blend**.

```c
Cull Off
ZWrite Off
Blend SrcAlpha OneMinusSrcAlpha
```

- Parametrize the **MainTexture**, a **Color** for the inner faces, and the parameters for the **Fresnel** effect in the front.
- Parametrize the amount and speed of the **displacement** animation.
- Use **HDR** mode for the colors.

```c
_MainTex ("Texture", 2D) = "white" {}
[HDR] _ColorBack ("Color Back", Color) = (1,1,1,1)

_FresnelPower ("Fresnel Power", Float) = 1
[HDR] _FresnelColor ("Fresnel Color", Color) = (1,1,1,1)

_DisplacementAmount ("Displacement Amount", Float) = 1.0
_AnimationSpeed ("Animation Speed", Float) = 1.0
```

##### Vertex Shader

- Displace the vertices in the **Vertex Shader Stage**.

```c
// displace faces along the normals
float displacementAmount =  ((sin(_Time.y * _AnimationSpeed) + 1) / 2) * _DisplacementAmount;
float3 displacedPostitionOS =  IN.positionOS.xyz + (IN.normal.xyz * displacementAmount);
OUT.positionHCS = TransformObjectToHClip(displacedPostitionOS);
```

- Calculate the **world normal** and the **view dir**, for later computing the **Fresnel** in the **Fragment Shader**.

```c
float3 positionW = TransformObjectToWorld(IN.positionOS.xyz);
OUT.viewDir = normalize(_WorldSpaceCameraPos.xyz - positionW.xyz);

OUT.worldNormal = TransformObjectToWorldNormal(IN.normal.xyz, true);
```

##### Fragment Shader

- Calculate the **Fresnel** effect.

```c
// fresnelDot is zero when normal is 90 deg angle from view dir
float fresnelDot = dot(IN.worldNormal, IN.viewDir);

fresnelDot = saturate(fresnelDot); // clamp to 0,1
float fresnelPow = pow(1.0f - fresnelDot, _FresnelPower);
```

- Return the corresponding color using the **VFACE** semantics to detect if the face is facing the camera or not.

```c
// VFACE input positive for frontbaces,
// negative for backfaces. Output one
// of the two colors depending on that.
half4 frag(Varyings IN, half facing : VFACE) : SV_Target
{
  ...
  return facing > 0 ? color * fresnelPow * _FresnelColor : color * _ColorBack;
}
```

::image[/res/projects/sci-fi-shield-shader-unity/10-hlsl-shader.jpg]{caption="Shield shader written in HLSL"}

##### Perlin Noise

- Calculate a **Perlin Noise** value using the **normal.xy** coordinates.
- This way, all vertices of the same face will compute the same **Perlin Noise** value, because the faces are planar and all normals are the same for the same face.
- Multiplying this **Perlin Noise** by the displacement amount, will make individual faces move separately from the rest.
- Generating an effect of disarray.

```c
// generate perlin noise for the given UVs in the second UV map
float noise;
PerlinNoise_half(
  IN.normal.xy,
  5,
  5,
  noise,
  _Time.y * _AnimationSpeed
);

// displace faces along the normals
float displacementAmount =  noise * _DisplacementAmount;
displacementAmount = clamp(displacementAmount, -_DisplacementAmount, _DisplacementAmount);

float3 displacedPostitionOS =  IN.positionOS.xyz + (IN.normal.xyz * displacementAmount);
```

::image[/res/projects/sci-fi-shield-shader-unity/11-hlsl-perlin-noise-displacement.jpg]{caption="Perlin noise face displacement in HLSL"}

#### Shader Graph

##### Fresnel Front Color and Back Color

- Implement the **Back Color** and the **Front Fresnel Color**.
- Use a **Branch** Node and a **Is Front Face** Node to decide which to use.

::image[/res/projects/sci-fi-shield-shader-unity/12-shadergraph-front-back-color.jpg]{caption="Front and back color branch in Shader Graph"}

##### Perlin Noise Custom Function Node

- Use a **Custom Function** Node to use the PerlinNoise HLSL Function.

::image[/res/projects/sci-fi-shield-shader-unity/13-shadergraph-perlin-noise-custom-function.jpg]{caption="Perlin noise custom function node in Shader Graph"}

- Use the **X and Y coordinates of the normal in object space** to calculate the perlin noise.
- **Multiply** the perlin noise value by the **DisplacementAmount**, and then **clamp** it.

::image[/res/projects/sci-fi-shield-shader-unity/14-shadergraph-perlin-displacement.jpg]{caption="Perlin noise displacement calculation in Shader Graph"}

##### Vertex Displacement

- **Displace** the **vertices** along the **normals** using this calculated displacement.

::image[/res/projects/sci-fi-shield-shader-unity/15-shadergraph-vertex-displacement-1.jpg]{caption="Vertex displacement node setup in Shader Graph"}
::image[/res/projects/sci-fi-shield-shader-unity/16-shadergraph-vertex-displacement-2.jpg]{caption="Vertex displacement output in Shader Graph"}

### Animations

- Add basic animations to the mines and the spaceships.

::image[/res/projects/sci-fi-shield-shader-unity/17-unity-object-animations-1.jpg]{caption="Mine and spaceship animations in Unity"}
::image[/res/projects/sci-fi-shield-shader-unity/18-unity-object-animations-2.jpg]{caption="Mine and spaceship animation setup in Unity"}

### VFX Graph

- Install the **Visual Effect Graph** package.

::image[/res/projects/sci-fi-shield-shader-unity/19-unity-vfx-graph-package.jpg]{caption="Visual Effect Graph package in Unity"}

- Enable **"Support for VFX Graph"** in the **Shader Graph**.
- Make the VFX Graph just spawn one single particle.
- Use the **Output Particle Unlit Mesh** Node.
- Set **Size over Lifetime** to create an animation effect.
- Set **Color over Lifetime** by using **Age over Lifetime** and **Sample Gradient**, and passing these values to the Material Color for the Shield.

::image[/res/projects/sci-fi-shield-shader-unity/20-vfx-graph-shield-fade.jpg]{caption="Shield fade in and fade out in VFX Graph"}

## References

- [Sci-Fi Shield VFX tutorial by Gabriel Aguiar](https://www.youtube.com/watch?v=IZAzckJaSO8)
- [Star Sparrow Modular Spaceship](https://assetstore.unity.com/packages/3d/vehicles/space/star-sparrow-modular-spaceship-73167)
- [VFACE Shader Semantics](https://forum.unity.com/threads/is-it-possible-to-determine-which-vertices-are-part-of-a-backface.538187/)
