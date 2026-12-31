---
date: '2022-11-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/snowy-rock-triplanar-shader-unreal
thumbnail:
  imageUrl: /res/projects/snowy-rock-triplanar-shader-unreal/thumbnail.gif
  videoUrl: /res/projects/snowy-rock-triplanar-shader-unreal/thumbnail.mp4
metaImageUrl: /res/projects/snowy-rock-triplanar-shader-unreal/thumbnail.gif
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

::youtube[fqMgDGAgQY8]

## Overview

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

Implemented with Triplanar Projection and Normals Orientation in **Unreal Engine 5.1.0**

## Final Version

::image[/res/projects/snowy-rock-triplanar-shader-unreal/24-final-result.jpg]{caption="Final result"}

::video[/res/projects/snowy-rock-triplanar-shader-unreal/1-final-result.mp4]{caption="Final result in motion"}

## Implementation

### Model Meshes

- Model Meshes in Blender for the Rocks and the Ground.
- Ensure Normals are pointing to the right direction.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/1-model-meshes-blender.jpg]{caption="Rock meshes modeled in Blender"}

- Export as FBX and then import into Unreal Engine.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/2-import-fbx-unreal.jpg]{caption="Import FBX in Unreal from Blender export"}

### Setup Scene

- Set the terrain and the rocks.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/3-setup-scene.jpg]{caption="Rocks and terrain set in the scene"}

- **Directional Light** to simulate the Sun.
- **Exponential Height Fog** to replace the default black background.
- **Sky Atmosphere** to simulate the Sky Box.
- **Sky Light** for Ambient Lighting.
- **Post Processing Volume** to tweak the Auto Exposure.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/25-lighting-and-atmosphere.jpg]{caption="Lighting and atmosphere setup"}

### Import Textures

### Rock Material

#### Basic Rock

- Implement a basic material using each of the textures for the corresponding property in the shader.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/4-basic-rock-material.jpg]{caption="Basic rock material"}

#### Triplanar Projection Material

- Use the **World Position** vector to sample the texture 2D, using the plane coordinates as if they were UV coordinates.
- Using the Red and Green channels means using the X,Y plane, thus projecting from the Z direction (Up, Down).
- This projection doesn't depend on object scale, UV maps, or anything.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/5-world-position-projection.jpg]{caption="World Position plane projection"}
::image[/res/projects/snowy-rock-triplanar-shader-unreal/6-projection-z-axis.jpg]{caption="Triplanar projection from the Z axis"}

- Repeating the process for all the 3 dimensions gives us the 3 projections we need.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/7-three-axis-projections.jpg]{caption="Projections on all three axes"}

##### Normal Masking

- To blend together the 3 projections, we need to use the normals directions.
- Getting the absolute value of the Blue coordinate of the Normals, gives us a mask to blend in the Z projection.
- Using a power function we make the blending band smoother.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/8-normal-masking-z-projection.jpg]{caption="Normal orientation masking in the Z projection"}
::image[/res/projects/snowy-rock-triplanar-shader-unreal/9-normal-mask-power-function.jpg]{caption="Normal mask with power function"}

- Multiplying each mask to the corresponding projection, then blending them all together by adding the colors, gives us the triplanar projection.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/10-combined-triplanar-projection.jpg]{caption="Combined triplanar projection"}

##### TriplanarProjection Material Function

- Extracting a set of nodes into a sub graph means creating a **Material Function**.
- This function has inputs and outputs.
- We can then reuse this in other materials.
- In the main **Triplanar Surface** **Material**, we now use the **Triplanar Projection** **Material Function** for each of the texures.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/11-triplanar-projection-material-function.jpg]{caption="Triplanar Projection material function"}
::image[/res/projects/snowy-rock-triplanar-shader-unreal/12-triplanar-material.jpg]{caption="Triplanar material using the function"}

### Material Instances

- By making instances of a base material, we just change the parametrized textures and values.
- Make a material instance of the Triplanar Surface Material, to implement the Rock Material Instance.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/13-rock-material-instance.jpg]{caption="Rock material instance"}
::image[/res/projects/snowy-rock-triplanar-shader-unreal/14-rock-material-instance-applied.jpg]{caption="Rock material instance applied"}

### Snow Material

- Implement a new **Material** using the **TriplanarProjection** **Material Function**.
- Change the light model to **Subsurface**, for subsurface scattering.
- The **Subsurface **Color represents the subsurface scattering color.
- **Opacity** will dictate how much subsurface scattering will happen.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/15-snow-material-subsurface.jpg]{caption="Snow material with subsurface scattering"}
::image[/res/projects/snowy-rock-triplanar-shader-unreal/16-subsurface-scattering.jpg]{caption="Subsurface Scattering"}

### Snowy Rock Material

#### Snow and Rock Material Functions

- Implement two **Material Functions** that will output **MakeMaterialAttributes** for both the **Snow** and **Rock** **Materials**.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/17-snow-material-function.jpg]{caption="Snow material function"}
::image[/res/projects/snowy-rock-triplanar-shader-unreal/18-rock-material-function.jpg]{caption="Rock material function"}

#### Masking Roughness

- Use a texture to clamp values of 0,1 based on the threshold desired for the amount of snow.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/19-snow-mask-texture.jpg]{caption="Snow mask from texture threshold"}

- Mask again, this time using the Blue channel of the vertex normal, to just get the sides that are pointing up in world space.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/20-mask-vertex-normal-blue-channel.jpg]{caption="Masking with the Blue channel of the vertex normal"}

- Use a height map to make the transition more natural, following the shapes of the texture.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/21-snow-mask-height-lerp.jpg]{caption="Height lerp on the snow mask"}

- Multiply all these masks together to get the final mask used to blend the two **Material Properties**.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/22-combined-snow-mask.jpg]{caption="Final combined snow mask"}
::image[/res/projects/snowy-rock-triplanar-shader-unreal/23-snowy-rock-material-result.jpg]{caption="Snowy rock material result"}

- Final result.

::image[/res/projects/snowy-rock-triplanar-shader-unreal/24-final-result.jpg]{caption="Final result"}

## References

- [Unreal Engine Materials Course by Timothy Trankle](https://www.udemy.com/course/unlocking-the-unreal-engine-material-editor)
- [Rock Texure](https://3dtextures.me/2022/03/03/rock-044/)
- [Snow Texture](https://3dtextures.me/2018/02/27/snow-002/)
