---
date: '2022-11-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/black-hole-vfx-unity
thumbnail:
  imageUrl: /res/projects/black-hole-vfx-unity/thumbnail.gif
  videoUrl: /res/projects/black-hole-vfx-unity/thumbnail.mp4
metaImageUrl: /res/projects/black-hole-vfx-unity/thumbnail.gif
title: Black Hole VFX
subtitle: Implemented with Shader Graph, Shuriken Particle System and VFX Graph for the URP in Unity
tags:
  - Shader Graph
  - VFX Graph
  - URP
  - VFX
  - Particle System
technologies:
  - UnityEngine
category: Visual Effects
type: project
author: z4gon
summary: A blackhole visual effect implemented with VFX Graph in Unity.
---

::youtube[-5LGCh8JF5g]

## Overview

- Grabbing the pixels from the Color Buffer from the Opaque Texture using the Scene Color node.
- Noise texture to distort the Screen Position and then use it to sample the Scene Color texture, generating an effect similar to a Heat distortion.
- Twirl distortion and 2D rotation to make the Noise texture have a rotation twirl shape.
- Implementing a basic Fresnel Shader to draw the core of the Black Hole.
- Using HDR color and intensity to generate Glow effects, using the Bloom post processing effect.
- Creating a twirl texture to add color to the twirl distortion effect.
- Shuriken Particle System to spawn some additive twirl textures on the accretion disc.
- VFX Graph to render small particles that rotate and collapse into the center of the black hole.

Implemented with Shader Graph, Shuriken Particle System and VFX Graph for the URP in **Unity 2021.3.10f1**

<br/>

## Final Versions

::video[/res/projects/black-hole-vfx-unity/black-hole-fixed-camera.mp4]{caption="Black hole rotating, fixed camera" align="left" size="medium"}
::video[/res/projects/black-hole-vfx-unity/black-hole-orbiting-camera.mp4]{caption="Black hole rotating, orbiting camera" align="right" size="medium"}
::clear

::image[/res/projects/black-hole-vfx-unity/black-hole-finished.jpg]{size="large" caption="Finished black hole"}

<br/>

## Implementation

### Twirl Distortion

- Make sure the **Camera** is using an **Opaque Color Texture**, it can also need to be configured in the **Scriptable Render Pipeline Asset**.
- This makes the **Camera** to write the current **Color Buffer** into a texture that can later be accessed by the Shaders.

::image[/res/projects/black-hole-vfx-unity/camera-opaque-texture.jpg]{caption="Camera Opaque Texture set to Use Pipeline Settings" align="left" size="medium"}
::image[/res/projects/black-hole-vfx-unity/urp-asset-opaque-texture.jpg]{caption="URP Asset with Opaque Texture enabled" align="right" size="medium"}
::clear

- Use the **Screen Color** to access the **Color Buffer** of the **Camera**, similar to what **Grab Pass** would do in a custom shader using **Shader Lab**.
- Use the **Screen Position** to sample this texture and obtain the corresponding color pixel in it.
- If left unchanged, this results in a perfectly transparent object, if we distort these coordinates, we generate the distortion effect.
- Use a **Noise** Node to generate a texture that can be added to the Screen Position coordinates to distort them.
- **Remap** the value 0,1 to 0,100 to parametrize the scale of the Noise Texture.
- **Remap** the value 0,1 to 15,1 to parametrize the power of the Noise Texture.
- **Multiply** the Noise texture by a **Mask Texture**, to restrain the distortion to a circular shape (or any other desired shape).
- **Add** this **Noise** to the **Screen Position**, to displace and distort the **Screen Color**.

::image[/res/projects/black-hole-vfx-unity/noise-distortion-graph.jpg]{caption="Noise distortion graph with Mask, Power and Scene Color nodes"}
::image[/res/projects/black-hole-vfx-unity/noise-distortion-scene.jpg]{caption="Noise distortion applied to the scene"}

- Use a **Twirl** Node to distort the UV coordinates used to generate the Noise Texture.

::image[/res/projects/black-hole-vfx-unity/twirl-node-graph.jpg]{caption="Twirl node distorting the noise UVs"}

- Use a **Rotation** Node to rotate the Twirl transformation of the UVs.
- Use the **Time** multiplied by a **Velocity** parameter to animate the Twirl distortion over time.

::image[/res/projects/black-hole-vfx-unity/twirl-rotation-graph.jpg]{caption="Rotation node animated with Time and Velocity"}

### Fresnel Sphere

- Create a simple **Fresnel** effect and parametrize the **power**.
- Parametrize the **color** in **HDR** mode, so we can set intensity and generate a **Glow** effect with the **Bloom** post processing.

::image[/res/projects/black-hole-vfx-unity/fresnel-graph.jpg]{caption="Fresnel effect graph with HDR Fresnel color"}
::image[/res/projects/black-hole-vfx-unity/fresnel-core-scene.jpg]{caption="Fresnel core sphere in the scene"}

### Twirl Texture

- Draw two lines with glow effect, and use the **twirl filter** in **Affinity** **Photo** to distort them.

::image[/res/projects/black-hole-vfx-unity/twirl-texture.jpg]{caption="Twirl texture created in Affinity Photo"}

### Twirl Particle System

- Add a **Shuriken** **Particle System** object.
- Create a **Material** for the Particles using the **Universal Render Pipeline/Particles/Unlit** Shader.
- Set some **Emission** color with **HDR** intensity, so that the Post Processing generates **Glow** out of it with the **Bloom** effect.
- Set the **Particle System** to burst individual particles using the twirl texture.
- Make the particles **fade in** with **Color over Lifetime**.
- Make the particles **rotate** with **Rotation over Lifetime**.
- Make the particles spawn with random rotation and size, between two given numbers.

::image[/res/projects/black-hole-vfx-unity/twirl-particle-system.jpg]{caption="Twirl particle system setup"}

### Rotating Particles VFX Graph

- Install the **Visual Effects Graph** package.

::image[/res/projects/black-hole-vfx-unity/vfx-graph-package.jpg]{caption="Visual Effect Graph package installed"}

- Increase the total **capacity** and **spawn rate** of the VFX.
- Set an **initial size** randomly between two values.

::image[/res/projects/black-hole-vfx-unity/vfx-spawn-rate-and-capacity.jpg]{caption="Spawn rate and particle capacity" align="left" size="medium"}
::image[/res/projects/black-hole-vfx-unity/vfx-initial-lifetime-and-size.jpg]{caption="Initial lifetime and size ranges" align="right" size="medium"}
::clear

- Configure the **ouput particle quad** renderer to use the **default particle texture**.
- Make the **blend** mode **additive**.
- Set the **color over life** to **fade in** and **out**.

::image[/res/projects/black-hole-vfx-unity/vfx-output-particle-quad.jpg]{caption="Output Particle Quad with additive blend and color over life"}

- Set the **size over life** for particles in the update particle section.

::image[/res/projects/black-hole-vfx-unity/vfx-size-over-life.jpg]{caption="Size over life in the Update Particle context"}

- Initialize the **position** of the particles in a sphere shape.

::image[/res/projects/black-hole-vfx-unity/vfx-sphere-position.jpg]{caption="Particles initialized in a sphere shape"}

- Make the particles **conform to a sphere**, to simulate the attraction of the black hole gravity.

::image[/res/projects/black-hole-vfx-unity/vfx-conform-to-sphere.jpg]{caption="Conform to Sphere in the Update Particle context"}

- Make the particles initialize in a **disc shape**, by setting the position again, using the current position for X and Z axises, but setting Y to a random range.

::image[/res/projects/black-hole-vfx-unity/vfx-disc-position.jpg]{caption="Particle position set to a disc shape"}

- **Rotate** the particles along the Y axis during update.

::image[/res/projects/black-hole-vfx-unity/vfx-rotate-y-axis.jpg]{caption="Rotate 3D along the Y axis"}

- Set the **intensity** of the **HDR** color of the particles, to generate **Glow** through the **Bloom** post processing effect.

::image[/res/projects/black-hole-vfx-unity/vfx-hdr-color.jpg]{caption="HDR color intensity for the particles"}

## References

- [Black Hole VFX tutorial by Gabriel Aguiar](https://www.youtube.com/watch?v=FlE8e1JwVzs)
- [Space Texture](https://unsplash.com/photos/-hI5dX2ObAs)
- [CubeMap Generator](https://j-zeitler.github.io/cubemap-toastmap-generator/)
