---
date: '2022-11-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/ui-stars-fireworks-vfx-unity
thumbnail:
  imageUrl: /res/projects/ui-stars-fireworks-vfx-unity/thumbnail.gif
  videoUrl: /res/projects/ui-stars-fireworks-vfx-unity/thumbnail.mp4
metaImageUrl: /res/projects/ui-stars-fireworks-vfx-unity/thumbnail.gif
title: Stars and Fireworks UI VFX
subtitle: Implemented with Shuriken Particle System in Unity
tags:
  - VFX
  - UI
  - Built-in RP
  - Particle System
technologies:
  - UnityEngine
category: Visual Effects
type: project
author: z4gon
summary: A 'Congratulations' VFX showing fireworks and stars in the Unity UI.
---

::youtube[lmJEb4jdH2Q]

## Overview

- Designing the concept in Affinity Photo, to use the sprites and as reference in Unity.
- Using the UI Particle package by Mob-Sakai, to be able to render Particle Systems in the UI using BakeMesh/BakeTrailMesh.
- Shader for additive Rainbow effect on the Light Rays.
- Additive Glow Effect.
- UI Particle System for Stars coming out from behind the sign, using an Additve Shader.
- UI Particle System for the Fireworks.
- Using Trails to render the trails of the fireworks rockets and debris.
- Sub Emitters to render explosion and debris coming out of the explosion.
- Color Over Time, Size Over Time, Force Over Time.
- Emission Shapes and Emission Bursts.

Implemented with Shuriken Particle System in **Unity 2021.3.10f1**

## Implementation

### Design UI Elements

- Design the UI elements in Affinity
  - Main Sign for the "Level Up" message
  - Glow effect around the Sign
  - Rays of Light behind teh Sign
  - Stars for the particle emitter
  - Circles for the fireworks emitters

::image[/res/projects/ui-stars-fireworks-vfx-unity/2-design-ui-elements-in-affinity.jpg]{caption="Design UI elements in Affinity"}

### Install the UI Particle Package for Particle Systems in the GUI

- Install the package using the github url from this repo https://github.com/mob-sakai/ParticleEffectForUGUI
- This will allow to render particles from the particle system in the UI Canvas, using a CanvasRenderer.

::image[/res/projects/ui-stars-fireworks-vfx-unity/1-install-ui-particle-package.jpg]{caption="Installing the UI Particle package"}

### Rainbow Light Rays and Outer Glow

#### Rainbow Lights

- Add an Image to the Canvas.
- Create a Shader for it and a Material.
- Set the Shader to use:
  - `Queue=Transparent` and `RenderType=Transparent`, because we want to blend the alpha
  - `ZWrite Off` because it's a transparent object, we don't want it to write to the z buffer.
  - `ZTest [unity_GUIZTestMode]` because this is a custom shader for a UI element.
  - `Cull Off` because we don't want to cull any geometry.
  - `Lighting Off`, we don't need any lighting calculation.
  - `_MainTex ("Sprite Texture", 2D) = "white" {}` to accept the main texture the sprite will use to render.
  - `_RainbowTexture("Rainbow Texture", 2D) = "white" {}` to accept a rainbow texture that will get multiplied on top.
  - Animate the uv coordinates of the rainbow texture using `_Time`.
  - `Blend One One` to make it additive.
    - This means we need to manually multiply the `rgb` channels by the alpha channel of the original sprite.
    - Since the result of the fragment shader will just get added to the frame buffer value. We can't just pass in the raw `rgb` values, otherwise it will just get simply added to whatever was in the frame buffer and break the transparent effect.

```c
Shader "Unlit/Rainbow"
{
  Properties
  {
    _MainTex ("Sprite Texture", 2D) = "white" {}
    _RainbowTexture("Rainbow Texture", 2D) = "white" {}
  }
  SubShader
  {
    Tags {
      "Queue"="Transparent"
      "RenderType"="Transparent"
    }

    Cull Off
    ZWrite Off
    ZTest [unity_GUIZTestMode]
    Lighting Off

    Blend One One
```

```c
fixed4 frag (v2f IN) : SV_Target
{
  // animate uvs for rainbow
  float2 rainbowUV = frac(IN.uv_Rainbow + (_Time.y / 2));

  // sample the texture
  fixed4 spriteColor = tex2D(_MainTex, IN.uv);
  fixed4 rainbowColor = tex2D(_RainbowTexture, rainbowUV);

  fixed4 multipliedColor = spriteColor * rainbowColor; // multiply
  multipliedColor *= spriteColor.a; // so that the blending one one works ok

  return multipliedColor;
}
```

#### Outer Glow

- Create a Material for it using the `UIAdditive` shader included in the `UI Particle` package.
- Assign it to the image renderer.

::image[/res/projects/ui-stars-fireworks-vfx-unity/3-outer-glow.jpg]{caption="Outer glow material"}

### Stars Particle System

- Create a `UIParticle` gameobject with a nested Shuriken `Particle System` to be able to render particles with the Canvas Renderer.
- Add the `Particle System` to the `UIParticle` object renderer's list, so it creates the `UIParticleRenderers` for it.
- Set `Start Lifetime`, `Start Speed`, `Duration`, `Start Size` and `Rate Over Time`.
- Set `Color over Lifetime` and `Size over Lifetime`.

::image[/res/projects/ui-stars-fireworks-vfx-unity/7-stars-particle-system.jpg]{size="medium" align="left" caption="Stars particle system"}
::image[/res/projects/ui-stars-fireworks-vfx-unity/5-particle-system-main-settings.jpg]{size="medium" align="left" caption="Set Start Lifetime, Start Speed, Duration, Start Size and Rate Over Time"}
::image[/res/projects/ui-stars-fireworks-vfx-unity/6-color-and-size-over-lifetime.jpg]{size="medium" caption="Color over Lifetime and Size over Lifetime"}

::clear
::image[/res/projects/ui-stars-fireworks-vfx-unity/4-stars-particle-system-settings.jpg]{caption="Stars particle system settings"}

### Animation for Light Rays and Sign

- Add an Animator Controller and an Idle animation to the Prefab.
- Rotate the Light Rays.
- Implement a heartbeat animation for the Sign.

::video[/res/projects/ui-stars-fireworks-vfx-unity/8-animation-for-light-rays-and-sign.mp4]{caption="Animation for light rays and sign"}

### Fireworks Particle System

- Create a `UIParticle` gameobject with a nested Shuriken `Particle System` to be able to render particles with the Canvas Renderer.
- Add the `Particle System` to the `UIParticle` object renderer's list, so it creates the `UIParticleRenderers` for it.
- Use the main particle system to burst 3 particles that will act as the main firework particle.
- Use trails for the particles.
- Use sub emitters to display an explosion and to burst more particles out of the explosion, with trails too.
- Be sure to have a single `UIParticle` parent object that will manage all child particle systems rendering.

::image[/res/projects/ui-stars-fireworks-vfx-unity/10-fireworks-particle-system.jpg]{size="medium" align="left" caption="Fireworks particle system"}
::image[/res/projects/ui-stars-fireworks-vfx-unity/11-fireworks-trails.jpg]{size="medium" align="left" caption="Fireworks trails"}

::clear

::image[/res/projects/ui-stars-fireworks-vfx-unity/9-fireworks-sub-emitters.jpg]{caption="Fireworks sub emitters"}

## References

- [Fireworks and Stars | Unity Tutorial by Jettelly](https://www.youtube.com/watch?v=mCM2BwZbuwY)
- [ParticleEffectForUGUI by Mob-Sakai](https://github.com/mob-sakai/ParticleEffectForUGUI)
- [Fireworks VFX by Aqsa Nadeem](https://www.youtube.com/watch?v=1o4PMeao9kA)
- [ShaderLab Blend](https://docs.unity3d.com/Manual/SL-Blend.html)
- [Background Image](https://unsplash.com/photos/qBrF1yu5Wys)
- [ZTest for GUI Shaders](https://support.unity.com/hc/en-us/articles/115000531226-What-is-the-value-of-shader-ZTest-mode-unity-GUIZTestMode-)
