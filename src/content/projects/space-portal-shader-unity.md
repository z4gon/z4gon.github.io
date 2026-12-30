---
date: '2022-11-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/space-portal-shader-unity
thumbnail:
  imageUrl: /res/projects/space-portal-shader-unity/thumbnail.gif
  videoUrl: /res/projects/space-portal-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/space-portal-shader-unity/thumbnail.gif
title: Space Portal Shader
subtitle: Written in HLSL using Stencil Buffer, in the Built-in RP for Unity
tags:
  - HLSL
  - Built-in RP
  - ShaderLab
  - Vertex Shader
  - Fragment Shader
  - VFX
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Space portal VFX created with Stencil Buffer.
---

::youtube[5jiT4pw0tpE]

## Overview

- Modeling the Meshes and UV Mapping in Blender.
- Creating the Textures in Affinity, for Masking and doing the Tunnel and Glow VFX.
- Using ZWrite Off to make the shaders not write to the Depth Buffer.
- Using the Blend command from Shader Lab to implement traditional transparency and additive transparency.
- Portal entrance implemented by writing a custom value to the Stencil Buffer to use as a Mask.
- Masking the Tunnel, Hemisphere and Particles using the Stencil Test, checking if the Stencil Buffer has the required value written on.
- Tunnel implemented animating the texture across the UV.y coordinates using _Time.
- Particle System with custom Shader to also do the Stencil Test to Mask the particles inside the portal.
- Defining the Vertex Color property so Color Over Time works in the Particle System.
- Parametrizing Color, Intensity and Velocity in all the parts of the VFX, for full customization.

Using **Stencil Buffer**, **AlphaToMask** and **Shuriken** Particle System in **Unity 2021.3.10f1**

## Final Version

::image[/res/projects/space-portal-shader-unity/9-final-version.jpg]{caption="Final version"}

::video[/res/projects/space-portal-shader-unity/10-final.mp4]{caption="Final version in motion"}

## Implementation

### Modeling in Blender

- Model a Hemisphere and a Tunnel.
- Make sure the UVs are mapped in a cylindrical mapping for the tube, so the vortex effect can be animated across the UV.y coordinates.

::image[/res/projects/space-portal-shader-unity/1-hemisphere-uv-map-blender.jpg]{caption="Hemisphere mesh and UV map in Blender"}
::image[/res/projects/space-portal-shader-unity/2-tunnel-uv-map-blender.jpg]{caption="Tunnel UVs mapped cylindrically in Blender"}

### Creating Textures in Affinity

- Circle for masking the entrance to the portal.
- Gradient to make the glow inside the portal entrance.
- Stripes slightly inclined, matching in the sides, to make a helicoidal Tunnel.

::image[/res/projects/space-portal-shader-unity/3-portal-textures-affinity.jpg]{caption="Portal mask, glow and tunnel textures in Affinity"}

### Portal Mask Shader

- Use `RenderType` `Transparent` and `Queue` `Transparent`, to be able to use the transparency in the alpha channel.
- Use `ZWrite Off` to make this truly transparent, and not write to the depth buffer, affecting other shaders.
- Use `Blend SrcAlpha OneMinusSrcAlpha` for traditional transparency.
- Make all the pixels in the shader write a custom value to the **Stencil Buffer**.
- `discard` pixels that with alpha close to zero, to prevent transparent pixels from writing to the stencil buffer.
- The **Stencil Buffer** is preferable over doing a `ZTest` approach, so other objects can get rendered in front of the portal correctly.

```c
Tags { "RenderType"="Transparent" "Queue"="Transparent" }

ZWrite Off

Blend SrcAlpha OneMinusSrcAlpha

Stencil
{
    Ref 2
    Comp Always
    Pass Replace
}
```

```c
fixed4 frag (Varyings IN) : SV_Target
{
    // sample the texture
    fixed4 col = tex2D(_MainTex, IN.uv);

    if (col.a < 0.1) discard;

    return fixed4(0, 0, 0, col.a);
}
```

::image[/res/projects/space-portal-shader-unity/4-portal-mask-shader.jpg]{caption="Portal mask shader"}

### Tunnel Shader

- Parametrize the Color, Intensity, Fade Start, Fade Thickness and Velocity.

```c
_MainTex ("Texture", 2D) = "white" {}
_Color ("Color", Color) = (0,0,0,1)
_Velocity ("Velocity", Float) = 1
_Intensity ("Intensity", Float) = 1
_FadePosition ("Fade Position", Range(0.0, 1.0)) = 0.5
_FadeThickness ("Fade Thickness", Range(0.0, 1.0)) = 0.2
```

- Use `RenderType` `Transparent` to be able to use the transparency in the alpha channel.
- Use `Queue` `Transparent+2` to make it render in front of the mask by two levels.
- `Cull Front` to only render the inner faces of the tunnel.
- Use `ZWrite Off` to make this truly transparent, and not write to the depth buffer, affecting other shaders.
- Use `Blend SrcAlpha One` for additive transparency.
- Do a `Stencil Test` against the **Stencil Buffer**, check if the value is equals to 2, which is the value set by the shader that does the mask.

```c
Tags { "RenderType"="Transparent" "Queue"="Transparent+2" }

Cull Front

ZWrite Off

Blend SrcAlpha One

Stencil
{
    Ref 2
    Comp Equal
}
```

- Animate the tunnel across the **UV.y** coordinate.
- Use **\_Time** to displace the UV coordinates.
- **smoothstep()** to determine the fade out of the tunnel.
- Use the parametrized **Velocity**, **Color** and **Intensity**.

```c
fixed4 frag (Varyings IN) : SV_Target
{
    // offset across y coordinate in uvs to animate the helicoidal tunnel
    float2 uv = float2(IN.uv.x, IN.uv.y + (_Time.y * _Velocity));

    // sample the texture
    fixed4 col = tex2D(_MainTex, uv);
    col = col * _Color * _Intensity;

    // fade out towards the higher UV.y values
    float alpha = col.a * smoothstep(_FadePosition, _FadePosition + _FadeThickness, IN.uv.y);

    return fixed4(col.rgb, alpha);
}
```

::image[/res/projects/space-portal-shader-unity/5-tunnel-shader.jpg]{caption="Tunnel shader"}

### Hemisphere Shader

- Use `RenderType` `Opaque`.
- Use `Queue` `Transparent+1` to make it render in between the mask and the tunnel.
- `Cull Front` to only render the inner faces of the hemisphere.
- Do a `Stencil Test` against the **Stencil Buffer**, check if the value is equals to 2, which is the value set by the shader that does the mask.

```c
Tags { "RenderType"="Opaque" "Queue"="Transparent+1" }

Cull Front

Stencil
{
    Ref 2
    Comp Equal
}
```

- Use the parametrized **Velocity** and **Color**.

```c
fixed4 frag (Varyings IN) : SV_Target
{
    // sample the texture
    fixed4 col = tex2D(_MainTex, IN.uv + (_Time.y * _Velocity));
    return col * _Color;
}
```

::image[/res/projects/space-portal-shader-unity/6-hemisphere-shader.jpg]{caption="Hemisphere shader"}

### Glow Shader

- Use `RenderType` `Transparent` to be able to use the transparency in the alpha channel.
- Use `Queue` `Transparent+3` to render it on top of everything.
- Use `ZWrite Off` to make this truly transparent, and not write to the depth buffer, affecting other shaders.
- Use `Blend SrcAlpha One` for additive transparency.

```c
Tags { "RenderType"="Transparent" "Queue"="Transparent+3" }

ZWrite Off

Blend SrcAlpha One
```

::image[/res/projects/space-portal-shader-unity/7-glow-shader.jpg]{caption="Glow shader"}

### Particle System

- Add a particle system that spawns particles inside the tunnel.
- Adjust velocity, force over time, color over time.

#### Particles Shader

- Use `RenderType` `Transparent` to be able to use the transparency in the alpha channel.
- Use `Queue` `Transparent+3` to render it on top of everything.
- Use `ZWrite Off` to make this truly transparent, and not write to the depth buffer, affecting other shaders.
- Use `Blend SrcAlpha One` for additive transparency.
- Do a `Stencil Test` against the **Stencil Buffer**, check if the value is equals to 2, which is the value set by the shader that does the mask.

```c
Tags { "RenderType"="Opaque" "Queue"="Transparent+1" }

Cull Front

Stencil
{
    Ref 2
    Comp Equal
}
```

##### Color Over Time

- The Particle System needs a defined property in the vertex for the color.
- That way the `Color Over Time` value gets passed down to the vertex and fragment shaders.
- It then can be multiplied by our frag calculated color.

```c
struct Attributes
{
    ...
    fixed4 color        : COLOR;
};

struct Varyings
{
    ...
    fixed4 color        : COLOR;
};


Varyings vert (Attributes IN)
{
    ...
    OUT.color = IN.color;
    ...
}

fixed4 frag (Varyings IN) : SV_Target
{
    ...
    // sample the texture
    fixed4 texel = tex2D(_MainTex, IN.uv);
    return texel * IN.color * _Color * _Intensity;
}
```

::image[/res/projects/space-portal-shader-unity/8-particle-system-color-over-time.jpg]{caption="Particle system with color over time"}

## References

- [Space Portal Shader tutorial by Jettelly](https://www.youtube.com/watch?v=toQIuCtk2pI)
- [Space Texture](https://unsplash.com/photos/qtRF_RxCAo0)
- [AlphaTest before writing to the Stencil Buffer](https://answers.unity.com/questions/759345/is-it-possible-to-alphatest-prior-to-writing-to-th.html)
