---
date: '2022-07-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/water-shader-unity
thumbnail:
  imageUrl: /res/projects/water-shader-unity/thumbnail.gif
  videoUrl: /res/projects/water-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/water-shader-unity/thumbnail.gif
carousel:
  youtubeIds:
    - ag5X-ObzOY8
    - 0AfmcD5DlXs
    - S920GVHesBM
title: Water Shader
subtitle: With Shader Graph in Unity URP
tags:
  - Shader Graph
  - URP
  - VFX
  - Unity
technologies:
  - UnityEngine
category: Shaders
type: project
author: z4gon
summary: Water shader with dynamic configurations, which can simulate several environmental effects.
---

## Overview

- Water shader with dynamic configurations, which can simulate several environmental effects.
- Water depth effect using Scene Depth node (Camera Depth Buffer) and Screen Position node (Fragment Position)
- Refractions using Screen Color node to render distorted objects behind the water, using Normals generated from height from a gradient noise.
- Foam generated using the Scene Depth node and a gradient noise.
- Waves achieved with geometry displacement, adding Normals multiplied by a gradient noise, effectively deforming the fragment geometry.

Made with Shader Graph in **Unity 2022.3.3f1**.

<br/>

## Final Versions

::video[/res/projects/water-shader-unity/cliff.mp4]{caption="Cliff waves", align="left", size="medium"}
::video[/res/projects/water-shader-unity/lake.mp4]{caption="Small lake", align="right", size="medium"}
::clear

<br/>

## References

- [Sub Graph example by Binary Lunar](https://www.youtube.com/watch?v=MHdDUqJHJxM)
- [Depth by Cyanilux](https://www.cyanilux.com/tutorials/depth/#scene-depth-node)
- [Shader example by Brackeys](https://www.youtube.com/watch?v=Vg0L9aCRWPE)

## Water depth color fade effect

### Progress

::video[/res/projects/water-shader-unity/water_depth.mp4]{caption="Water Depth = Scene Depth - Fragment Position", align="left", size="medium"}
::video[/res/projects/water-shader-unity/water_depth_colored.mp4]{caption="Lerping between the two colors", align="right", size="medium"}
::clear

::video[/res/projects/water-shader-unity/water_colors.mp4]{caption="Water colors", size="large"}

### Sub Graph for the depth fade effect

[Sub Graph example by Binary Lunar](https://www.youtube.com/watch?v=MHdDUqJHJxM)

Calculates the depth of the water using the Scene Depth node and the Screen Postion node. Then scales it down and clamps it to a 0..1 value to be able to use it for lerping colors later.

::image[/res/projects/water-shader-unity/depth_fade_sub_graph.png]{caption="Depth fade sub graph"}

### Understanding Fragment Depth vs Scene Depth (Depth Texture)

[Depth by Cyanilux](https://www.cyanilux.com/tutorials/depth/#scene-depth-node)

How objects that are occluded by the object with the shader are used by the shader.

::image[/res/projects/water-shader-unity/fragment_depth_vs_scene_depth.png]{caption="Fragment depth vs Scene depth"}

### Water color section (lerp)

[Shader example by Binary Lunar](https://www.youtube.com/watch?v=MHdDUqJHJxM)

Lerp between shallow water color and deep water color, using the Depth Fade sub graph.

::image[/res/projects/water-shader-unity/water_color_section.png]{caption="Water color section"}

## Refraction effect

### Progress

Scene Color generated with transformed Scene Position, used a Normals Map generated with a time looped gradient noise.

::video[/res/projects/water-shader-unity/water_refraction.mp4]{caption="Refraction depth effect"}

Apply refractions to the Scene Depth calculation.

::video[/res/projects/water-shader-unity/water_depth_refracted.mp4]{caption="Water depth refracted"}

### Sub Graph for UV Movement

[Sub Graph example by Binary Lunar](https://www.youtube.com/watch?v=MHdDUqJHJxM)

Tiles and offsets UV coordinates given a speed and a scale.

::image[/res/projects/water-shader-unity/uv_movement_sub_graph.png]{caption="UV Movement sub graph"}

### Refraction section (normal gradient with scene color)

[Shader example by Binary Lunar](https://www.youtube.com/watch?v=MHdDUqJHJxM)

Generate a normals map from a time looped gradient noise, then add it to the Screen Position to displace it. Use these UVs from screen position to get a displaced and deformed Scene Color from objects behind.

::image[/res/projects/water-shader-unity/water_refraction_section.png]{caption="Water Refraction section"}

## Foam effect

### Progress

Looped gradient noise, stepped by the depth fade calculation. Then lerped with the depth fade colors, and finally lerped with the refraction of the scene color.

::video[/res/projects/water-shader-unity/water_foam.mp4]{caption="Foam effect"}

### Foam section (stepped gradient noise)

[Shader example by Binary Lunar](https://www.youtube.com/watch?v=MHdDUqJHJxM)

Generate a Depth Fade 0..1 value, to then use as Step against a looped gradient noise. Use this result to multiply it with the foam color alpha channel.

Finally use this stepped alpha for the foam, and lerp the water depth colors with the foam color, using this stepped alpha.

::image[/res/projects/water-shader-unity/water_foam_section.png]{caption="Water Foam section"}

## Waves effect

### Progress

Normal vectors transformed with a gradient noise. Then added to the position vectors to displace the geometry.

::video[/res/projects/water-shader-unity/water_waves.mp4]{caption="Waves effect"}

### Waves section (displacing the geometry)

[Shader example by Brackeys](https://www.youtube.com/watch?v=Vg0L9aCRWPE)

Time loop a gradient noise to transform the normal vectors, then add these vectors to the position vector.

::image[/res/projects/water-shader-unity/water_waves_section.png]{caption="Water Waves section"}

## Complete Graph

All the sections working together.

::image[/res/projects/water-shader-unity/complete_graph.png]{caption="Complete Graph"}

## Scene objects setup

Integrating low poly assets from the asset store.

[Low-Poly Simple Nature Pack](https://assetstore.unity.com/packages/3d/environments/landscapes/low-poly-simple-nature-pack-162153)

::image[/res/projects/water-shader-unity/scene_objects.gif]{caption="Scene objects setup"}

## Implementation explained

1. **Project configuration**

   1. Use the Universal Render Pipeline.
   1. In the Scriptable Object asset for the Render Pipeline Enable:
      - Depth Texture
      - Opaque Texture

1. **Water depth effect**

   1. **Make a "Depth Fade" Sub Graph using:**

      1. **Scene Depth Node** with Eye sampling (Depth Texture)
      1. **Screen Position Node** with Raw mode (Fragment Position)

         > Take just the Aplha channel which contains the Fragment Postion.

      1. Substract these two to calculate **"Water Depth" = Scene Depth - Fragment Position**

      1. Divide by a scaling factor to dynamically adjust the fading color for the water depth via property.

      1. Finally clamp the value to (0,1) to use it as lerp between two colors (shallow and deep water)

   1. **Shader for the Water**

      1. Make the Shader's Surface Type transparent.

   1. **Depth color fade**

      1. Use the Depth Fade Sub Graph to lerp between two colors (shallow and deep water)

1. **Refraction effect**

   1. **Make a "UV Movement" Sub Graph using:**

      1. Time node to have a looping time value.
      1. A Speed input to make the time go faster or slower.
      1. Tiling and Offset node to transform the UVs.
      1. A Scale input to affect tiling.
      1. Output the Vector2 which will affect the UVs of the refraction later.

   1. **Water Refraction**
      1. Use the UV Movement Sub Graph to loop over time a gradient noise, using the Water Refraction Speed and Water Refraction Scale inputs.
      1. Generate a normals map from heights using this looping gradient noise.
      1. Multiply the normals by a Refraction Strenght input to be able to adjust dynamically.
      1. Add the normals to the Screen Position (Fragment Position)
      1. Use the transformed Screen Position as UVs to get the Screen Color from objects behind the water.
      1. Lerp this deformed Screen Color with the Depth Color from before, using the colors alpha.
      1. Set the alpha of the shader output to 1, because we are now manually lerping the blend with the scene color.
      1. **Refractions for Water Depth**
         - Connect the transformed UVs as source for the **Scene Depth** too, to make the water depth get refractions too.

1. **Foam effect**

   1. Use the **Depth Fade** Sub Graph using the Foam Amount input, to generate a cutoff of where the foam should stop. (Foam should only show where objects are closer to the mesh)
   1. Use the **UV Movement** Sub Graph to loop over time a gradient noise, using the Foam Speed and Foam Scale inputs.
   1. Use the Step node to cut off the gradient to the calculated cutoff using the depth fade.
   1. Use this cut gradient and multiply it by the alpha channel of the foam color, to make it have the correct transparency.
   1. Finally lerp the two-color depth fade colors with the foam color, using the alpha we just calculated for the cutoff gradient for the foam. This will make a transition between the water colors and the foam.
   1. Now make the final lerp be between the refracted scene color and the combined water color + foam, based on the alpha channel for transparency.

1. **Waves effect**

   1. Use the **UV Movement** Sub Graph to loop over time a gradient noise, using the Waves Speed and Waves Scale inputs.
   1. Multiply the Normal Vector by this gradient noise.
   1. Add these transformed Normal Vectors to the Position Vector to displace the fragment geometry
   1. Conditionally discard these values if "Use Waves" was set to false.
   1. Set the result position as the position in the output of the shader graph.

1. **Apply to object**
   1. Create a Material with the Shader and apply it to the Water plane.

---
