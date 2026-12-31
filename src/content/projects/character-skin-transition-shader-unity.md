---
date: '2022-11-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/character-skin-transition-shader-unity
thumbnail:
  imageUrl: /res/projects/character-skin-transition-shader-unity/thumbnail.gif
  videoUrl: /res/projects/character-skin-transition-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/character-skin-transition-shader-unity/thumbnail.gif
title: Character Skin Transition Shader
subtitle: Implemented with HLSL and ShaderGraph for the URP in Unity
tags:
  - Shader Graph
  - ShaderLab
  - URP
  - Vertex Shader
  - Fragment Shader
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Transition between two looks on a 3D character using a scanner visual effect.
---

::youtube[zwd65lGYHDs]

## Overview

- Creating alternative textures in Affinity Photo.
- Using Shader Graph to setup a Lit Shader Graph, to benefit from the Lighting Model to use Metallic, Smoothness and Emission.
- Create a reusable Sub Graph in Shader Graph, to transition the Main Texture and the Emission Texture.
- Custom Function node using an HLSL function to transition between two textures, given a threshold position and width.
- Use HDR to be able to define intensity for the threshold band.
- Post Processing Bloom effect to pick up the threshold band and generate a Glow effect.
- Manual Fresnel effect in a custom Unlit Shader using Cg.
- Fresnel achieved by doing the dot multiplication between the World Normal of the Fragment and the View Dir in World Space.
- C# Script to pass the position of the Scanner object to the Material holding the Shader, so it can move the threshold up and down.

Made with HLSL and ShaderGraph for the URP in **Unity 2021.3.10f1**

## Final Version

::image[/res/projects/character-skin-transition-shader-unity/11-final-version.jpg]{caption="Final version"}

::video[/res/projects/character-skin-transition-shader-unity/12-final-version-in-motion.mp4]{caption="Final version in motion"}

## Implementation

### Creating Alternative Textures

- Using Affinity Photo, create alternative versions of the Albedo and Emission textures for the character.

::image[/res/projects/character-skin-transition-shader-unity/1-alternative-textures-affinity.jpg]{caption="Alternative textures in Affinity Photo"}
::image[/res/projects/character-skin-transition-shader-unity/2-alternative-suits-unity.jpg]{caption="Models with the textures in Unity"}

### Shader Graph

- Implement a **Lit Shader Graph** to render the surface of the character suit.
- Connect the **Albedo**, **Emission** and **Normal Map**.
- Implement a custom function that transitions between the two textures that define the different suits.

::image[/res/projects/character-skin-transition-shader-unity/3-skin-transition-unity.jpg]{caption="Applied Lit Shader Graph"}
::image[/res/projects/character-skin-transition-shader-unity/4-shader-graph.jpg]{caption="Lit Shader Graph"}

#### HLSL Custom Function

- Write a custom HLSL function that will transition between two given textures.
- It takes in both texels of both textures.
- Decides which texel to use based on a threshold position in world space.
- Comparing it against the fragment position in world spaces.
- This creates a vertical transition effect.
- The threshold also takes a parametrized color.

```hlsl
void TransitionTextures_half(
    in half4 primaryTextureColor,
    in half4 secondaryTextureColor,
    in float3 fragmentWorldPosition,
    in float thresholdWorldPositionY,
    in float thresholdWidth,
    in half4 thresholdColor,
    out half4 outputColor
)
{
    if(fragmentWorldPosition.y > thresholdWorldPositionY + thresholdWidth)
    {
        outputColor = secondaryTextureColor;
    } else if (
        thresholdWorldPositionY - thresholdWidth <= fragmentWorldPosition.y &&
        thresholdWorldPositionY + thresholdWidth >= fragmentWorldPosition.y)
    {
        outputColor = thresholdColor;
    } else
    {
        outputColor = primaryTextureColor;
    }
}
```

::image[/res/projects/character-skin-transition-shader-unity/5-hlsl-custom-function.jpg]{caption="HLSL custom function"}

#### Sub Graph

- Use the **Custom HLSL Function** in a **Custom Function Node** in a Sub Graph.
- This sub graph will be reused for **Albedo** and **Emission**.
- Because we also need to transition the Emission to match the main texture change.

::image[/res/projects/character-skin-transition-shader-unity/6-sub-graph.jpg]{caption="Sub Graph"}

#### HDR

- Enable HDR in the URP Asset.
- Set the precision of the Color property to HDR.
- This enables a larger range of color intensity.
- The Bloom Post Processing effect will pick this up and create a Glow effect.

::image[/res/projects/character-skin-transition-shader-unity/7-hdr-color-intensity.jpg]{caption="HDR Bloom"}

::image[/res/projects/character-skin-transition-shader-unity/8-hdr-urp-asset.jpg]{size="medium" caption="HDR Settings"}

#### Fresnel

- Implement a simple unlit shader for a fresnel effect.
- Use HDR Color in Shader Lab.
- Use a simple transparency setup, by setting the RenderType and Queue to Transparent.
- Also setting ZWrite Off and the Blend command.
- Calculate the **viewDir** by getting the vector from the camera to the vertex in world space.
- Implement the Fresnel by doing the dot product between the normal in world space and the view dir.

```c
_FresnelPower ("Fresnel Power", Float) = 1
[HDR] _FresnelColor ("Fresnel Color", Color) = (1,1,1,1)
```

```c
Tags { "RenderType"="Transparent" "Queue"="Transparent" }
ZWrite Off
Blend SrcAlpha OneMinusSrcAlpha
LOD 100
```

```c
v2f vert (appdata v)
{
    v2f o;
    o.vertex = UnityObjectToClipPos(v.vertex);

    float4 worldPos = mul(unity_ObjectToWorld, v.vertex);
    o.viewDir = float4(_WorldSpaceCameraPos - worldPos.xyz, 0);

    o.worldNormal = UnityObjectToWorldNormal(v.normal);
    return o;
}

fixed4 frag (v2f i) : SV_Target
{
    // fresnelDot is zero when normal is 90 deg angle from view dir
    float fresnelDot = dot(i.worldNormal, normalize(i.viewDir));

    fresnelDot = saturate(fresnelDot); // clamp to 0,1
    float fresnelPow = pow(1.0f - fresnelDot, _FresnelPower );

    return fresnelPow * _FresnelColor;
}
```

::image[/res/projects/character-skin-transition-shader-unity/9-fresnel.jpg]{caption="Fresnel"}

### C# Script

- On Update, pass the world position of the Scanner to the Shader.

```cs
[RequireComponent(typeof(SkinnedMeshRenderer))]
public class ThresholdPositionSetter : MonoBehaviour
{
    public Transform ThresholdObject;
    private Material _material;

    // Start is called before the first frame update
    void Start()
    {
        _material = GetComponent<SkinnedMeshRenderer>().material;
    }

    // Update is called once per frame
    void Update()
    {
        _material.SetFloat("_ThresholdPositionY", ThresholdObject.transform.position.y);
    }
}
```

::image[/res/projects/character-skin-transition-shader-unity/10-c-sharp-script.jpg]{caption="C# script passing Y position"}

## References

- [Halloween Shader tutorial by Jettelly](https://www.youtube.com/watch?v=ZhIODmbX0OE)
- [HDR in Unity](https://docs.unity3d.com/Manual/HDR.html)
- [UnityObjectToWorldNormal in UnityCG](https://github.com/TwoTailsGames/Unity-Built-in-Shaders/blob/master/CGIncludes/UnityCG.cginc#L177)
