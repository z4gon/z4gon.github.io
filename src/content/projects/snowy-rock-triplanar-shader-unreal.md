---
date: '2022-11-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/snowy-rock-triplanar-shader-unreal
thumbnail:
  imageUrl: /res/projects/snowy-rock-triplanar-shader-unreal/thumbnail.gif
  videoUrl: /res/projects/snowy-rock-triplanar-shader-unreal/thumbnail.mp4
metaImageUrl: /res/projects/snowy-rock-triplanar-shader-unreal/thumbnail.gif
priority: -2
carousel:
  videosUrls:
    - /res/projects/snowy-rock-triplanar-shader-unreal/1.mp4
  imagesUrls:
    - /res/projects/snowy-rock-triplanar-shader-unreal/24.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/23.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/22.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/18.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/17.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/16.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/15.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/14.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/13.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/12.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/11.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/9.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/25.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/3.jpg
    - /res/projects/snowy-rock-triplanar-shader-unreal/1.jpg
title: Snowy Rock Shader
subtitle: Implemented with Triplanar Projection and Normals Orientation in Unreal Engine
tags:
  - Shader
  - Material
  - Unreal Engine
technologies:
  - UnrealEngine
category: Shaders
type: project
author: z4gon
summary: Triplanar shader to simulate snow accumulating only on the surfaces with normals facing up.
---

## Details

- Modeling a Canyon and Rocks in Blender.
- Importing FBX Static Meshes in Unreal Engine.
- Setting up the Scene in Unreal Engine.
- Directional Light, Exponential Height Fog, Sky Atmosphere and Sky Light.
- Post Processing Volume to tweak down the Auto Exposure limits.
- Implementing a basic material using Base Color, Roughness, Normal, Displacement and Ambient Occlusion.
- Triplanar Projection using two channels at a time from the current Vertex Normal.
- Blending Triplanar Projections by masking with the Absolute Magnitude of the corresponding Normal Coordinate.
- Material Function to extract the Sub Graph for the Triplanar Projection, to reuse in the rest of the textures of the Material.
- Material Instances to have different instances of Rocks, using the same base Material.
- Subsurface Scattering Material for the Snow.
- Using the Make Material Attributes Node to output whole Material attributes from the Material Functions for Rock and Snow.
- Masking the Snow using a Texture and Normal Orientation, to just render snow on the top of the meshes.
- Height Lerp to make the mask more natural.
- Blend Material Attributes to blend whole material attributes given the current mask value between Rock and Snow.

::youtube[fqMgDGAgQY8]
