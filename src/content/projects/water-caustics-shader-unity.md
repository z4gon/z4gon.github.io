---
date: '2023-01-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/water-caustics-shader-unity
thumbnail:
  imageUrl: /res/projects/water-caustics-shader-unity/thumbnail.gif
  videoUrl: /res/projects/water-caustics-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/water-caustics-shader-unity/thumbnail.gif
title: Water Caustics Shader
subtitle: With HLSL and Shader Graph in Unity URP
tags:
  - Shader Graph
  - HLSL
  - URP
  - Unity
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Water Caustics Shader with dynamic configurations.
---

::youtube[ofLYUlhoxAI]

## Overview

- Water Caustics Shader with dynamic configurations.
- Using HLSL to get the Main Light data, including direction, color and distance/shadow attenuations.
- Triplanar Projection + UVs Rotation + Animated UVs Offset implemented in HLSL.
- Tiling, Offset, Speed and Rotation of the Caustics Texture, using a Custom Function Node in Shader Graph.
- Distortion of the Caustics Texture using a Simple Noise Node, and some dynamic configurations.
- Oclussion of the Caustics using the Distance/Shadow Attenuation from the Main Light, also using a basic Lambert Shading.
- Using Global/Ambient Illumination to incorporate the Scene Ambient Lighting into the mix.
- Masking the Caustics and adding it onto the Albedo Main Texture for the surfaces.

Water Caustics Shader implemented with Shader Graph in **Unity 2021.3.10f1**

## Final Version

::image[/res/projects/water-caustics-shader-unity/final-result.jpg]{caption="Water caustics on the pool scene"}

::video[/res/projects/water-caustics-shader-unity/final-result.mp4]{caption="Water caustics in motion"}

## Scene Setup

- Built a basic pool and put some primitive objects inside.
- Used the stlylized skybox to make the scene look more polished.

::image[/res/projects/water-caustics-shader-unity/scene-setup.jpg]{caption="Scene setup"}

## HLSL

### Main Light

- Based on the example for implementing [custom lighting in Shader Graph](https://blog.unity.com/technology/custom-lighting-in-shader-graph-expanding-your-graphs-in-2019), we define the custom HLSL function to get the main light.
- `SHADERGRAPH_PREVIEW` will be true while developing the shader in the Shader Graph node editor.

```c
void MainLight_half(
    in float3 WorldPos,
    out half3 Direction,
    out half3 Color,
    out half DistanceAtten,
    out half ShadowAtten
)
{
    #if SHADERGRAPH_PREVIEW
        Direction = half3(0.5, 0.5, 0);
        Color = 1;
        DistanceAtten = 1;
        ShadowAtten = 1;
    #else
        #if SHADOWS_SCREEN
            half4 clipPos = TransformWorldToHClip(WorldPos);
            half4 shadowCoord = ComputeScreenPos(clipPos);
        #else
            half4 shadowCoord = TransformWorldToShadowCoord(WorldPos);
        #endif

        Light mainLight = GetMainLight(shadowCoord);
        Direction = mainLight.direction;
        Color = mainLight.color;
        DistanceAtten = mainLight.distanceAttenuation;
        ShadowAtten = mainLight.shadowAttenuation;
    #endif
}
```

### UV Rotation

- Simply a copy paste of the HLSL code from the documentation for the [Shader Graph Node to do UV roation](https://docs.unity3d.com/Packages/com.unity.shadergraph@12.1/manual/Rotate-Node.html).

```c
float2 Unity_Rotate_Degrees_float(float2 UV, float2 Center, float Rotation)
{
    Rotation = Rotation * (3.1415926f/180.0f);
    UV -= Center;

    float s = sin(Rotation);
    float c = cos(Rotation);

    float2x2 rMatrix = float2x2(c, -s, s, c);

    rMatrix *= 0.5;
    rMatrix += 0.5;
    rMatrix = rMatrix * 2 - 1;

    UV.xy = mul(UV.xy, rMatrix);
    UV += Center;

    return UV;
}
```

### Triplanar Projection

- Based on the HLSL code from the [Shader Graph Node to do Triplanar Projection](https://docs.unity3d.com/Packages/com.unity.shadergraph@12.1/manual/Triplanar-Node.html).
- The modifications for this include passing in a **Speed** and **Rotation** for the UVs.
- The **offset** will be calculated with **Time** and **Speed**.
- The **rotation** will be used with the previously defined HLSL function.
- This returns a **projection** based on the **world position** of the **vertices**, using each **plane** as an **UV mapping**.
  - This means the **projection** will always be the same, no matter the shape or position of the object.
  - There will be a **blending** done using the Normals orientation and a blend parameter.

```c
void TriplanarProjection_float(
    in Texture2D Texture,
    in SamplerState Sampler,
    in float3 Position,         // world space
    in float3 Normal,           // world space
    in float Tile,
    in float Blend,

    // UV manipulation
    in float Speed,
    in float Rotation,

    out float4 Out
)
{
    float3 Node_UV = Position * Tile;

    // animate UVs
    float Offset_UV = _Time.y * Speed;

    float3 Node_Blend = pow(abs(Normal), Blend);
    Node_Blend /= dot(Node_Blend, 1.0);

    float4 Node_X = SAMPLE_TEXTURE2D(Texture, Sampler, Unity_Rotate_Degrees_float(Node_UV.zy, 0, Rotation) + Offset_UV);
    float4 Node_Y = SAMPLE_TEXTURE2D(Texture, Sampler, Unity_Rotate_Degrees_float(Node_UV.xz, 0, Rotation) + Offset_UV);
    float4 Node_Z = SAMPLE_TEXTURE2D(Texture, Sampler, Unity_Rotate_Degrees_float(Node_UV.xy, 0, Rotation) + Offset_UV);

    Out = Node_X * Node_Blend.x + Node_Y * Node_Blend.y + Node_Z * Node_Blend.z;
}
```

## Shader Graph

### Caustics Tiling and Speed

- Define a **Custom Function** **Node** using the **Triplanar Projection** we defined in **HLSL**.
- Set a **Caustics Texture**, a **Tiling** and a **Speed** for the **Offset** of the **UVs**.

::image[/res/projects/water-caustics-shader-unity/caustics-tiling.jpg]{caption="Caustics tiling and speed"}

### Caustics Texture Rotation

- Make one of the Caustic Textures **rotated** by the amount determined by **Caustic Texture Rotation**.

::image[/res/projects/water-caustics-shader-unity/texture-rotation.jpg]{caption="Caustics texture rotation"}

### Caustics Distortion

- Use the **Caustics Distortion Speed** multiplied by **Time**, to offset a **Vector2** composed by the **RG** channels of the **World Position** of the vertices.
- Divide by **Caustics Distortion Factor**, to further modify the distortion.

- Use **Caustics Distortion Scale** to control the scale of the noise.

::image[/res/projects/water-caustics-shader-unity/caustics-distortion.jpg]{caption="Caustics distortion"}

::video[/res/projects/water-caustics-shader-unity/caustics-distortion.mp4]{caption="Caustics distortion"}

::video[/res/projects/water-caustics-shader-unity/distortion-parameters.mp4]{caption="Changing the caustics distortion parameters"}

### Caustics Distorted Triplanar

- Use the **distorted** **World Position** of the vertices as input to **sample** the **Triplanar Projection**.

::image[/res/projects/water-caustics-shader-unity/distorted-triplanar.jpg]{caption="Caustics distorted triplanar"}

### Caustics End Result

- The end result simulates the caustics of the water surface, but a much lower computational cost.

::image[/res/projects/water-caustics-shader-unity/caustics-over-black.jpg]{caption="Caustics end result"}

::video[/res/projects/water-caustics-shader-unity/caustics-over-black.mp4]{caption="Caustics over a black material color"}

### Additive Caustics

- **Add** the **caustics color** to a **primary Texture**, to **overlay** on top of whatever color the object has.

::image[/res/projects/water-caustics-shader-unity/additive-caustics.jpg]{caption="Additive caustics"}

::video[/res/projects/water-caustics-shader-unity/additive-caustics.mp4]{caption="Additive caustics"}

::video[/res/projects/water-caustics-shader-unity/caustics-color.mp4]{caption="Changing the caustics color"}

### Oclussion

- Use a **Custom Function Node** to execute the **MainLight** **HLSL** function we wrote earlier.
- Get the **Direction**, **Color**, **Distance Attenuation** and **Shadow Attenuation** for the main light.
- Calculate a simple **Lambert shading** using the **dot** product of the **light direction** and the **Normal Vector**.
- Multiply the **Distance** and **Shadow Attenuations** by the **Color** of the light.
- Multiply everything together to calculate a **colorized oclussion mask** for the **caustics**.

::image[/res/projects/water-caustics-shader-unity/occlusion-graph.jpg]{caption="Oclussion graph"}

#### Oclussion Screenshots

- Using different angles of light.

::video[/res/projects/water-caustics-shader-unity/caustics-brightness.mp4]{caption="Changing the caustics brightness parameter"}

::video[/res/projects/water-caustics-shader-unity/moving-light.mp4]{caption="Moving the light source moves the shadows, and caustics only show on non-shadow areas"}

::video[/res/projects/water-caustics-shader-unity/moving-object.mp4]{caption="Moving an object inside the water changes where caustics show"}

::image[/res/projects/water-caustics-shader-unity/occlusion-1.jpg]{caption="Oclussion screenshot"}
::image[/res/projects/water-caustics-shader-unity/occlusion-2.jpg]{caption="Oclussion screenshot"}
::image[/res/projects/water-caustics-shader-unity/occlusion-3.jpg]{caption="Oclussion screenshot"}

### Global Illumination

- Use the **Baked GI Node** to access the **Ambient/Global Illumination** from the Scene.
- Multiply it by the **Albedo** color coming from the **Main Texture**.

::image[/res/projects/water-caustics-shader-unity/global-illumination.jpg]{caption="Global illumination"}

::video[/res/projects/water-caustics-shader-unity/global-illumination.mp4]{caption="Global illumination"}

### Complete Graph

- Multiply the **Oclussion** by the **Caustics** to mask it out.
- Multiply the **Ocluded Caustics** by the **Albedo + Global Illumination**.

::image[/res/projects/water-caustics-shader-unity/complete-graph.jpg]{caption="Complete graph"}

## References

- [Jettelly Caustics Tutorial 1](https://www.youtube.com/watch?v=uxJZghsWQ-s)
- [Jettelly Caustics Tutorial 2](https://www.youtube.com/watch?v=f_o51cXyQXU)
- [Caustics Texture](https://graphicdesign.stackexchange.com/questions/4725/how-can-i-create-a-large-size-water-caustics-texture-for-animation)
- [Stylized Skybox](https://assetstore.unity.com/packages/2d/textures-materials/sky/free-stylized-skybox-212257)
- [Custom Lighting in Shader Graph](https://blog.unity.com/technology/custom-lighting-in-shader-graph-expanding-your-graphs-in-2019)
- [Triplanar ShaderGraph Node HLSL code](https://docs.unity3d.com/Packages/com.unity.shadergraph@12.1/manual/Triplanar-Node.html)
- [UV Rotation ShaderGraph Node HLSL code](https://docs.unity3d.com/Packages/com.unity.shadergraph@12.1/manual/Rotate-Node.html)
