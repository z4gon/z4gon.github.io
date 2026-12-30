---
date: '2022-11-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/3d-animated-character-unity
thumbnail:
  imageUrl: /res/projects/3d-animated-character-unity/thumbnail.gif
  videoUrl: /res/projects/3d-animated-character-unity/thumbnail.mp4
metaImageUrl: /res/projects/3d-animated-character-unity/thumbnail.gif
title: Modeling/Skinning a 3D Mesh
subtitle: Modeled and Animated in Blender, implemented in Unity
tags:
  - Blender
  - 3D Modeling
  - Animation
  - Unity
technologies:
  - UnityEngine
category: Game Dev
type: project
author: z4gon
summary: Implementation of a rigged 3D character in engine, from scratch.
---

::youtube[Salca9mhmU8]

## Overview

- Designing the concept in Affinity Photo, to use as reference when modeling.
- 3D Modeling the character in Blender.
- Creating a high poly version and a low poly version of the model.
- Ensuring the low poly version is optimized and works well when rigged and animated.
- UV Mapping the low poly version.
- Baking the Normals of the high poly version in a Normal Map, to use in the low poly version.
- Texturing the model using the Paint tool in Blender.
- Rigging the model with an Armature of Bones for Animation.
- Inverse Kinematics for the extremities.
- Weight painting and vertex groups checking.
- Implementing animations for Idle, Walking, Running and Fighting.
- Importing the animations in Unity.
- Adding animation events for when punches land.
- Integrating assets from the Asset Store for setting up the demo scene.
- Integrating the Third Person Character Controller Asset from the asset store.
- Working with the new Input System, extending it, using Unity Messages.
- Extending the Animator Controller to add the new states for the fight animations.
- Adding camera shake to the Cinemachine Camera.

Modelled, Textured and Animated in Blender, later setup in **Unity 2021.3.10f1**

## Final Version

::image[/res/projects/3d-animated-character-unity/34-final-result.jpg]{caption="Final result"}

::video[/res/projects/3d-animated-character-unity/samus.mp4]{caption="Final result in motion"}

## Implementation

### 3D Modelling

- Design the character in a design software like Affinity.

::image[/res/projects/3d-animated-character-unity/1-concept-art-design.jpg]{caption="Designing the character in Affinity Photo"}

- Model a low poly version.

::image[/res/projects/3d-animated-character-unity/2-low-poly-blockout.jpg]{caption="Low poly blockout with the concept art as reference"}

::image[/res/projects/3d-animated-character-unity/3-low-poly-model.jpg]{caption="Low poly model"}

- Subdivide and add more details, to generate a high resolution version.

::image[/res/projects/3d-animated-character-unity/4-high-poly-subdivision.jpg]{caption="High poly subdivision"}

- UV Map the high resolution version using Seams.

::image[/res/projects/3d-animated-character-unity/5-uv-mapping-seams.jpg]{caption="UV mapping with seams"}

- Decimate to get a low poly again, with aligned UVs.

::image[/res/projects/3d-animated-character-unity/6-decimated-low-poly-uvs.jpg]{caption="Decimated low poly with aligned UVs"}

- Use Subdivision Catmul-Clark to get an Ultra HD to bake normals.

::image[/res/projects/3d-animated-character-unity/7-ultra-hd-subdivision.jpg]{caption="Ultra HD subdivision for normal baking"}

### Normal Mapping

- Set Smooth Shading to both the low poly and high poly models.
- Modify the models as needed to minimize meshes being too close together (like shoulders).

::image[/res/projects/3d-animated-character-unity/8-smooth-shading-setup.jpg]{caption="Smooth shading setup"}

- Be sure both models are superposed, bake the normals making sure the extrusion is set to minimum, and the max ray distance is 0.

::image[/res/projects/3d-animated-character-unity/9-normal-map-bake.jpg]{caption="Baking the normal map"}

### Texturing

- Texture the low poly model while using the normal map.

::image[/res/projects/3d-animated-character-unity/10-texturing-with-normal-map.jpg]{caption="Texturing the low poly model with the normal map"}

### Importing model into Unity

- Import in Unity as FBX, without calculating smoothness for normals, just import the normals interpolation from the fbx.

::image[/res/projects/3d-animated-character-unity/11-unity-fbx-import.jpg]{caption="Importing the FBX into Unity"}

- Setup a scene with a skybox and tweak the lighting to emulate the looks from Blender.

::image[/res/projects/3d-animated-character-unity/12-unity-scene-lighting.jpg]{caption="Unity scene with skybox and lighting"}

- Setup an emissive texture for the glowing parts of the suit.

::image[/res/projects/3d-animated-character-unity/13-emissive-texture.jpg]{caption="Emissive texture for the glowing parts"}

### Rigging

- Create an Armature, starting from the base of the spine.
- Use Subdivision to split a bone in two connected bones.
- Use extrusion to grow a branch bone.
- Parent bones with offset to make them nested but not connected.
- Name bones `Leg.L` to be able to use `Symmetrize` to obtain a mirrored `Leg.R` across the X axis.
- Turn on `X Axis Mirror` to be able to work with both sides of the bones at the same time.

::image[/res/projects/3d-animated-character-unity/14-armature-bones.jpg]{caption="Armature bones with X Axis Mirror"}

::image[/res/projects/3d-animated-character-unity/15-finger-bones.jpg]{caption="Finger bones"}

- Use the Weight Paint tool to define the influence of the bones on the vertices.

::image[/res/projects/3d-animated-character-unity/16-weight-paint.jpg]{caption="Weight painting"}

- Ensure all vertex groups are correctly delimited, to avoid unwanted weird movements.
- Make all vertices belong to at least one vertex group, otherwise they will ignore the armature movement.

::image[/res/projects/3d-animated-character-unity/17-vertex-groups.jpg]{caption="Vertex groups"}

- Separate the shoulders bones for better control of the animation.

::image[/res/projects/3d-animated-character-unity/18-shoulder-bones.jpg]{caption="Separate shoulder bones"}

### Inverse Kinematics

- Add anchor bones to setup the Inverse Kinematics for the feet and hands.
- Add the bone constraint for inverse kinematics, pointing to these bones.
- Use IK for simplifying the complex movements in the animations.

::image[/res/projects/3d-animated-character-unity/20-inverse-kinematics.jpg]{caption="Inverse kinematics setup"}

### Animation

- Place keyframes for the bones in the armature.
- Use the record function to record new movements for the bones.
- The graph editor allows to control the easing of the animation.

::image[/res/projects/3d-animated-character-unity/19-animation-keyframes.jpg]{caption="Keyframes in the graph editor"}

#### Idle Animation

- A slow animation showing the character while idle, it includes a weigh shift between the legs, and the head looking towards the distance.

::image[/res/projects/3d-animated-character-unity/21-idle-animation.jpg]{caption="Idle animation"}

#### Walking Animation

- A full walking cycle, with torso movement included.

::image[/res/projects/3d-animated-character-unity/24-walking-animation.jpg]{caption="Walking animation"}

#### Running Animation

- A full running cycle, with torso movement included.

::image[/res/projects/3d-animated-character-unity/25-running-animation.jpg]{caption="Running animation"}

#### Fight Combo Animation

- A full martial arts combo with fist punches, uppercut, and leg movements.

::image[/res/projects/3d-animated-character-unity/26-fight-combo-animation.jpg]{caption="Fight combo animation"}

#### Level Up Animation

- Levitation animation for level ups.

::image[/res/projects/3d-animated-character-unity/35-level-up-animation.jpg]{caption="Level up animation"}

#### Fighting Stance Animation

- Used to transition after finishing an attack, to avoid going to the idle animation directly.
- After finishing an attack, if a certain amount of time passes without performing any other attack, the character will transition to the idle animation.
- Walking and running also trigger this fighting stance state.

::image[/res/projects/3d-animated-character-unity/27-fighting-stance-animation.jpg]{caption="Fighting stance animation"}

### Importing Animations into Unity

- Select the armature and its children objects in Blender, and export as fbx.
- In Unity, go to the Animations Tab and cut out the animations needed.
- Setup an animatior controller to apply the animation.

::image[/res/projects/3d-animated-character-unity/23-unity-animation-clips.jpg]{caption="Cutting out the animation clips in Unity"}

::image[/res/projects/3d-animated-character-unity/28-animator-controller.jpg]{caption="Animator controller"}

- Setup animation events.

::image[/res/projects/3d-animated-character-unity/29-animation-events.jpg]{caption="Animation events"}

### 3rd Person Character Controller

- Use the Third Person Character controller asset.

::image[/res/projects/3d-animated-character-unity/30-third-person-controller.jpg]{caption="Third Person Character Controller"}

#### Input System

- Expand the input asset to allow melee attacks.

::image[/res/projects/3d-animated-character-unity/31-input-system.jpg]{caption="Input System with melee attacks"}

#### Animator Controller

- Expand the animator controller to include the melee attacks and chained attacks.
- Use a blend tree for the idle, walk and run animations.

::image[/res/projects/3d-animated-character-unity/32-animator-controller-attacks.jpg]{caption="Animator controller with melee attacks"}

::image[/res/projects/3d-animated-character-unity/33-blend-tree.jpg]{caption="Blend tree for idle, walk and run"}

## References

- [How To Make A 3D Character For Your Game](https://www.youtube.com/watch?v=ogz-3r0EHKM)
- [Baking a Normal Map](https://www.youtube.com/watch?v=tndUB5b4STI)
- [Baking Normals Low/High Poly](https://www.reddit.com/r/learnblender/comments/gbgvla/does_having_the_high_poly_object_being_completely/)
- [Blender/Unity Smooth Shading Compatibility](https://www.reddit.com/r/Unity3D/comments/47lska/just_found_out_that_blenders_smooth_shading_will/)
- [3D Scifi Kit Starter Kit](https://assetstore.unity.com/packages/3d/environments/3d-scifi-kit-starter-kit-92152)
- [Ambient Occlusion in Blender](https://docs.blender.org/manual/en/2.79/render/blender_render/world/ambient_occlusion.html)
- [Adding Vertices to Vertex Groups](https://blender.stackexchange.com/questions/183463/how-do-i-fix-vertices-that-arent-following-the-armature)
- [Inverse Kinematics - Blender 2.80 Fundamentals](https://www.youtube.com/watch?v=S-2v_CKmVE8)
- [Third Person Character Controller](https://assetstore.unity.com/packages/essentials/starter-assets-third-person-character-controller-196526)
- [Unity Input System](https://forum.unity.com/threads/new-input-system-triggers-action-on-press-and-release.1161764/)
