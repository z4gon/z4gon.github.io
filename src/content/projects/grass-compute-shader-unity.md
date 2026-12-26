---
date: '2022-10-01T00:00:00.000Z'
gitHubUrl: https://github.com/z4gon/gamedev/tree/main/grass-compute-shader-unity
thumbnail:
  imageUrl: /res/projects/grass-compute-shader-unity/thumbnail.gif
  videoUrl: /res/projects/grass-compute-shader-unity/thumbnail.mp4
metaImageUrl: /res/projects/grass-compute-shader-unity/thumbnail.gif
carousel:
  videosUrls:
    - /res/projects/grass-compute-shader-unity/grass-color-picker.mp4
    - /res/projects/grass-compute-shader-unity/dense-grass-age.mp4
    - /res/projects/grass-compute-shader-unity/final-wind-patterns.mp4
    - /res/projects/grass-compute-shader-unity/grass-shadows-age.mp4
    - /res/projects/grass-compute-shader-unity/grass-age-patches.mp4
    - /res/projects/grass-compute-shader-unity/grass-age.mp4
    - /res/projects/grass-compute-shader-unity/wind-tuning.mp4
    - /res/projects/grass-compute-shader-unity/wind-parameters.mp4
    - /res/projects/grass-compute-shader-unity/larger-grass-patch.mp4
    - /res/projects/grass-compute-shader-unity/grass-blade-displacement.mp4
    - /res/projects/grass-compute-shader-unity/grass-blade-curve.mp4
    - /res/projects/grass-compute-shader-unity/grass-blade-mesh.mp4
    - /res/projects/grass-compute-shader-unity/grass-placement.mp4
    - /res/projects/grass-compute-shader-unity/terrain-modeling.mp4
  imagesUrls:
    - /res/projects/grass-compute-shader-unity/blade.jpg
title: Grass Compute Shader
subtitle: Procedural Grass System with Compute Shaders in Unity
tags:
  - Compute Shader
  - HLSL
  - Built-in RP
  - Cg
  - Unity
technologies:
  - UnityEngine
category: Compute Shaders
type: project
author: z4gon
summary: A procedural/compute shader based mesh for grass simulation, using GPU instancing.
---

::youtube[dsd_pxnuODE]

## Overview

- Building a procedural mesh for the Grass Blades, setting vertices, normals and indices.
- Placing randomly generated grass blades given an extent and a density.
- Raycasting over the terrain to place grass following the uneven surface.
- Sharing a compute buffer with the grass blades data between the compute shader and the material.
- Using GPU Instancing to render all the grass blades.
- Parametrizing the wind direction, wind velocity and wind force.
- Parametrizing colors for young and old grass.
- Using DrawMeshInstancedIndirect to draw procedurally all the meshes using GPU Instancing.
- Perlin noise to calculate the amount of displacement each grass blade needs to have to simulate wind.
- Using Translation and Rotation Matrices to position the vertices of the mesh in World Space and Clip Space.
- Displacing the vertices of the grass blade proportionally to the UV Y coordinate, to make the base stay still.
- Configuring the grass blades to cast shadows and receive shadows.

Written in HLSL for **Unity 2021.3.10f1**

## Final Version

::video[/res/projects/grass-compute-shader-unity/thumbnail.mp4]{caption="Final procedural grass field"}

## Implementation

### C# Code

#### Procedural Mesh

- Create a **Mesh** procedurally, to render the grass blades.

::image[/res/projects/grass-compute-shader-unity/blade.jpg]

```cs
public static Mesh GetGrassBladeMesh()
{
    var mesh = new Mesh();

    // define the vertices
    mesh.vertices = new Vector3[] {
        ...
    };

    // define the normals
    Vector3[] normalsArray = new Vector3[mesh.vertices.Length];
    System.Array.Fill(normalsArray, new Vector3(0, 0, -1));
    mesh.normals = normalsArray;

    mesh.uv = new Vector2[] {
        ...
    };

    mesh.SetIndices(
        // counter clock wise so the normals make sense
        indices: new int[]{
            ...
        },
        topology: MeshTopology.Triangles,
        submesh: 0
    );

    return mesh;
}
```

#### Initialize Grass Blades Array

- Given the **Bounds** and the **Density**, create randomly located grass blades.
- Using **Raycast**, position the grass on top of the terrain.

```cs
for (var i = 0; i < grassBlades.Length; i++)
{
    var grassBlade = grassBlades[i];

    var localPos = new Vector3(
        x: Random.Range(-bounds.extents.x, bounds.extents.x),
        y: 0,
        z: Random.Range(-bounds.extents.z, bounds.extents.z)
    );

    RaycastHit hit;
    var didHit = Physics.Raycast(
        origin: transform.TransformPoint(localPos) + (transform.up * 20),
        direction: -transform.up,
        hitInfo: out hit
    );

    if (didHit)
    {
        localPos.y = hit.point.y;
    }

    grassBlade.position = transform.TransformPoint(localPos);

    grassBlade.rotationY = Random.Range((float)-System.Math.PI, (float)System.Math.PI);

    grassBlades[i] = grassBlade;
}
```

#### Initialize Compute Buffers

- Set the buffer to both the **Compute Shader** and the **Material**, so the **Vertex/Fragment Shader** can access the data using the `SV_InstanceID` from the **GPU Instancing**.

```cs
private void InitializeGrassBladesBuffer()
{
    var grassBladeMemorySize = (3 + 1 + 1 + 1) * sizeof(float);

    _grassBladesBuffer = new ComputeBuffer(
        count: _grassBlades.Length,
        stride: _grassBlades.Length * grassBladeMemorySize
    );

    _grassBladesBuffer.SetData(_grassBlades);

    _kernelIndex = ComputeShader.FindKernel("SimulateGrass");

    // this will let compute shader access the buffers
    ComputeShader.SetBuffer(_kernelIndex, "GrassBladesBuffer", _grassBladesBuffer);

    // this will let the surface shader access the buffer
    Material.SetBuffer("GrassBladesBuffer", _grassBladesBuffer);
}
```

#### Initialize IndirectArguments ComputeBuffer

- The buffer with the arguments for **DrawMeshInstancedIndirect** will indicate how many meshes instances we need to draw.

```cs
// for Graphics.DrawMeshInstancedIndirect
// this will be used by the vertex/fragment shader
// to get the instance_id and vertex_id
var args = new int[_argsCount] {
    (int)_mesh.GetIndexCount(submesh: 0),       // indices of the mesh
    _grassBladesCount,                          // number of objects to render
    0,0,0                                       // unused args
};
```

#### Dispatch Compute Shader

- The **Compute Shader** needs several variable set before it can compute the wind and age colors for the grasses.
- The thread groups count will be the amount of individual grasses we need to render.

```cs
ComputeShader.SetFloat("Time", Time.time);
ComputeShader.SetInt("AgeNoiseColumns", AgeNoiseColumns);
ComputeShader.SetInt("AgeNoiseRows", AgeNoiseRows);
ComputeShader.SetInt("WindNoiseColumns", WindNoiseColumns);
ComputeShader.SetInt("WindNoiseRows", WindNoiseRows);
ComputeShader.SetFloat("WindVelocity", WindVelocity);

ComputeShader.Dispatch(_kernelIndex, (int)_threadGroupsCountX, 1, 1);

Material.SetVector("WindDirection", WindDirection);
Material.SetFloat("WindForce", WindForce);
Material.SetColor("YoungGrassColor", YoungGrassColor);
Material.SetColor("OldGrassColor", OldGrassColor);
```

#### Draw Mesh Instanced Indirect

- This will be in charge of drawing all the grasses.

```cs
Graphics.DrawMeshInstancedIndirect(
    mesh: _mesh,
    submeshIndex: 0,
    material: Material,
    bounds: _bounds,
    bufferWithArgs: _argsBuffer
);
```

### Compute Shader

- A simple program that computes the wind and color noises using the **Perlin Noise** algorithm.
- The position of the grass relative to the parent terrain will determine the quadrant and coordinates used to calculate the noise.
- The **Time** is used to animate the wind noise.

```c
RWStructuredBuffer<GrassBlade> GrassBladesBuffer;
float Time;
int AgeNoiseColumns;
int AgeNoiseRows;
float WindVelocity;
int WindNoiseColumns;
int WindNoiseRows;
float3 GrassOrigin;
float3 GrassSize;

[numthreads(1,1,1)]
void SimulateGrass (uint3 id : SV_DispatchThreadID)
{
    GrassBlade grassBlade = GrassBladesBuffer[id.x];

    float3 grassLocalPosition = grassBlade.position - GrassOrigin;
    float2 uv = float2(
        (grassLocalPosition.x + (GrassSize.x / 2)) / GrassSize.x,
        (grassLocalPosition.z + (GrassSize.z / 2)) / GrassSize.z
    );

    grassBlade.ageNoise = (perlin(uv, AgeNoiseColumns, AgeNoiseRows, 1) + 1) / 2;
    grassBlade.windNoise = perlin(uv, WindNoiseColumns, WindNoiseRows, Time * WindVelocity);

    GrassBladesBuffer[id.x] = grassBlade;
}
```

### Vertex Fragment Shader

#### Position Vertices in Clip Space

- First get a **Translation Matrix** to move the vertices in **world space**, to the desired position.
- Then get a **Rotation Matrix** to apply the random rotaion along the Y axis, to give a more natural look.
- Multiply these matrices together to create a **Transformation Matrix**.
- Use **unity_ObjectToWorld** to obtain the world space position of the vertex, then transform it using the transformation matrix.

```c
float4 positionVertexInWorld(GrassBlade grassBlade, float4 positionOS) {
    // generate a translation matrix to move the vertex
    float4x4 translationMatrix = getTranslation_Matrix(grassBlade.position);
    float4x4 rotationMatrix = getRotationY_Matrix(grassBlade.rotationY);
    float4x4 transformationMatrix = mul(translationMatrix, rotationMatrix);

    // translate the object pos to world pos
    float4 worldPosition = mul(unity_ObjectToWorld, positionOS);
    // then use the matrix to translate and rotate it
    worldPosition = mul(transformationMatrix, worldPosition);

    return worldPosition;
}
```

#### Apply Wind

- Move the vertices along the **wind direction** vector.
- Multiply by the **wind noise** that was computed by the compute shader.
- Multiply by the **wind force**, to have control over the animation.
- Lerp between the displaced vertex and the original vertex, using the Y UV coordinate, so that the base of the grass is stationary, and the top moves.

```c
float4 applyWind(GrassBlade grassBlade, float2 uv, float4 worldPosition, float3 windDirection, float windForce) {
    float3 displaced = worldPosition.xyz + (normalize(windDirection) * windForce * grassBlade.windNoise);
    float4 displacedByWind = float4(displaced, 1);

    // base of the grass needs to be static on the floor
    return lerp(worldPosition, displacedByWind, uv.y);
}
```

#### Shadows

```c
Pass
{
    Tags {"LightMode"="ForwardBase"}

    Cull Off

    CGPROGRAM
    #pragma vertex vert
    #pragma fragment frag
    #pragma multi_compile_instancing
    #pragma multi_compile_fwdbase

    struct Varyings
    {
        ...
        SHADOW_COORDS(1) // put shadows data into TEXCOORD1
    };

    Varyings vert (Attributes IN, uint vertex_id: SV_VERTEXID, uint instance_id: SV_INSTANCEID)
    {
        ...
        TRANSFER_SHADOW(OUT)
        ...
    }

    half4 frag (Varyings IN) : SV_Target
    {
        fixed shadow = SHADOW_ATTENUATION(IN);
        ...
    }
    ENDCG
}

Pass
{
    Tags {"LightMode"="ShadowCaster"}

    Cull Off

    CGPROGRAM
    #pragma vertex vert
    #pragma fragment frag
    #pragma multi_compile_instancing
    #pragma multi_compile_shadowcaster

    ...

    ENDCG
}
```

## Progress

::video[/res/projects/grass-compute-shader-unity/terrain-modeling.mp4]{caption="Modeling the terrain mesh in Blender"}

::video[/res/projects/grass-compute-shader-unity/grass-placement.mp4]{caption="Scattering grass blade positions across the terrain"}

::video[/res/projects/grass-compute-shader-unity/grass-blade-mesh.mp4]{caption="Procedural grass blade mesh"}

::video[/res/projects/grass-compute-shader-unity/grass-blade-curve.mp4]{caption="Curving grass blades and previewing Perlin noise areas"}

::video[/res/projects/grass-compute-shader-unity/grass-blade-displacement.mp4]{caption="Displacing grass blade vertices using Perlin noise"}

::video[/res/projects/grass-compute-shader-unity/larger-grass-patch.mp4]{caption="Larger patch of grass with more blades"}

::video[/res/projects/grass-compute-shader-unity/wind-parameters.mp4]{caption="Previewing Perlin noise with different parameters for different wind behavior"}

::video[/res/projects/grass-compute-shader-unity/wind-tuning.mp4]{caption="Adjusting wind force, velocity and noise"}

::video[/res/projects/grass-compute-shader-unity/grass-age.mp4]{caption="Grass age noise differentiating young and old grass colors"}

::video[/res/projects/grass-compute-shader-unity/grass-age-patches.mp4]{caption="Grass age patches across the terrain"}

::video[/res/projects/grass-compute-shader-unity/dense-grass-age.mp4]{caption="Dense grass with age color variation"}

::video[/res/projects/grass-compute-shader-unity/grass-color-picker.mp4]{caption="Adjusting the grass colors in the Inspector"}

::video[/res/projects/grass-compute-shader-unity/grass-shadows-age.mp4]{caption="Grass shadows with age colors"}

::video[/res/projects/grass-compute-shader-unity/final-wind-patterns.mp4]{caption="Final version, experiment with wind patterns"}

## References

- [Compute Shaders course by Nik Lever](https://www.udemy.com/course/compute-shaders)
- [Low-Poly Simple Nature Pack](https://assetstore.unity.com/packages/3d/environments/landscapes/low-poly-simple-nature-pack-162153)
- [Spatial Transformation Matrices](https://www.brainvoyager.com/bv/doc/UsersGuide/CoordsAndTransforms/SpatialTransformationMatrices.html)
- [Matrix multiplication](https://en.wikipedia.org/wiki/Matrix_multiplication)
- [Shadow Caster and Receive Shadow Shaders](https://docs.unity3d.com/Manual/SL-VertexFragmentShaderExamples.html)
