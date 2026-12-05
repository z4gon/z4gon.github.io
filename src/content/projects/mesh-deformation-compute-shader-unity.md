---
date: '2022-10-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/mesh-deformation-compute-shader-unity
thumbnail:
  imageUrl: /res/projects/mesh-deformation-compute-shader-unity/thumbnail.gif
  videoUrl: /res/projects/mesh-deformation-compute-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/mesh-deformation-compute-shader-unity/thumbnail.gif
title: Mesh deformation Compute Shader
subtitle: Written in HLSL, for the Built-in RP in Unity
tags:
  - Compute Shader
  - HLSL
  - Built-in RP
  - Unity
technologies:
  - UnityEngine
category: Compute Shaders
type: project
author: z4gon
summary: Mesh deformation achieved with a compute shader.
---

<figure>
  <video src="/res/projects/mesh-deformation-compute-shader-unity/1.mp4" controls muted playsInline></video>
  <figcaption>Mesh deformed with the Compute Shader</figcaption>
</figure>

## Details

- Extracting vertices and normals information from a Mesh.
- Using Compute Buffers to store the vertices position and normal information.
- Setting the Compute Buffer to Compute Shader and the Material.
- ComputeBufferType.IndirectArguments for the arguments compute buffer.
- Dispatching the Compute Shader with thread groups count equal to the total vertices count.
- Using Graphics.DrawMeshInstancedIndirect to draw the mesh using GPU instancing.
- Lerping the position and normal of vertices in a compute shader with [numthreads(1,1,1)].
- Accessing the GPU instancing data using uint vertex_id: SV_VERTEXID, uint instance_id: SV_INSTANCEID.
