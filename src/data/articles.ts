import type { Article } from './types';

export const articles: Article[] = [
  {
    id: 'unity-ecs-intro',
    title: 'Unity ECS 入门指南',
    description: '深入了解 Unity 实体组件系统(ECS)的核心概念和最佳实践。',
    content: `# Unity ECS 入门指南

## 什么是 ECS

实体组件系统（Entity Component System）是一种游戏开发架构模式，将游戏对象分解为实体、组件和系统三个核心概念。

### 实体 (Entity)
实体是一个唯一标识符，代表游戏世界中的一个对象，但它本身不包含任何数据或行为。

### 组件 (Component)
组件是纯数据容器，只包含属性，不包含方法。例如：位置、速度、生命值等。

### 系统 (System)
系统包含行为逻辑，处理具有特定组件的实体。例如：移动系统、渲染系统、碰撞检测系统。

## 为什么使用 ECS

ECS 架构相比传统的面向对象方法有以下优势：

1. **性能优化**：数据局部性更好，缓存命中率更高
2. **代码组织**：职责分离清晰，易于维护和扩展
3. **并行处理**：天然支持多线程并行处理
4. **灵活性**：可以动态组合组件，实现高度灵活的对象定义

## 实战示例

\`\`\`csharp
// 定义组件
public struct Position : IComponentData
{
    public float3 Value;
}

public struct Velocity : IComponentData
{
    public float3 Value;
}

// 定义系统
public partial class MovementSystem : SystemBase
{
    protected override void OnUpdate()
    {
        float deltaTime = Time.DeltaTime;
        
        Entities
            .ForEach((ref Position pos, in Velocity vel) =>
            {
                pos.Value += vel.Value * deltaTime;
            })
            .ScheduleParallel();
    }
}
\`\`\`

## 最佳实践

- 保持组件数据简单，避免嵌套对象
- 使用 Burst 编译器优化性能关键代码
- 合理划分系统，避免过度细分
- 使用 Job System 充分利用多核 CPU`,
    category: 'Unity',
    tags: ['ECS', '性能优化', '架构'],
    date: '2026-07-15',
    readTime: 8,
  },
  {
    id: 'scriptable-objects',
    title: 'ScriptableObjects 深度解析',
    description: '掌握 Unity ScriptableObjects 的使用技巧和设计模式。',
    content: `# ScriptableObjects 深度解析

## 概述

ScriptableObject 是 Unity 中一种特殊的类，可以序列化并作为资源文件存储在项目中。它是实现数据驱动设计的重要工具。

## 使用场景

### 1. 配置数据
存储游戏配置、角色属性、关卡数据等。

\`\`\`csharp
[CreateAssetMenu(fileName = "NewCharacterData", menuName = "Game/Character Data")]
public class CharacterData : ScriptableObject
{
    public string characterName;
    public int maxHealth;
    public float moveSpeed;
    public Sprite characterSprite;
}
\`\`\`

### 2. 事件系统
实现类型安全的事件机制。

\`\`\`csharp
[CreateAssetMenu(fileName = "NewGameEvent", menuName = "Game/Event")]
public class GameEvent : ScriptableObject
{
    private List<GameEventListener> listeners = new List<GameEventListener>();
    
    public void Raise()
    {
        for (int i = listeners.Count - 1; i >= 0; i--)
        {
            listeners[i].OnEventRaised();
        }
    }
    
    public void RegisterListener(GameEventListener listener)
    {
        if (!listeners.Contains(listener))
            listeners.Add(listener);
    }
    
    public void UnregisterListener(GameEventListener listener)
    {
        if (listeners.Contains(listener))
            listeners.Remove(listener);
    }
}
\`\`\`

### 3. 共享状态
在多个对象之间共享数据，避免重复引用。

## 优势

- 减少内存占用，多个对象共享同一个 ScriptableObject
- 便于编辑和调试，数据可以在 Inspector 中直接修改
- 支持版本控制，可以轻松管理数据变更
- 实现数据和逻辑分离`,
    category: 'Unity',
    tags: ['ScriptableObjects', '数据驱动', '设计模式'],
    date: '2026-07-10',
    readTime: 6,
  },
  {
    id: 'shader-basics',
    title: 'Unity Shader 基础入门',
    description: '从基础概念到实战案例，全面掌握 Unity Shader 开发。',
    content: `# Unity Shader 基础入门

## Shader 概述

Shader 是一种运行在 GPU 上的程序，负责计算像素颜色和光照效果。

## Shader 类型

### 表面着色器 (Surface Shader)
适合大多数情况，Unity 会自动处理光照计算。

### 顶点/片段着色器 (Vertex/Fragment Shader)
提供完全控制，适合高级效果。

### 固定管线着色器 (Fixed Function Shader)
旧版着色器，已不推荐使用。

## 基础示例

\`\`\`shaderlab
Shader "Custom/SimpleColor"
{
    Properties
    {
        _Color ("Color", Color) = (1,1,1,1)
    }
    
    SubShader
    {
        Tags { "RenderType"="Opaque" }
        
        CGPROGRAM
        #pragma surface surf Standard fullforwardshadows
        
        sampler2D _MainTex;
        
        struct Input
        {
            float2 uv_MainTex;
        };
        
        float4 _Color;
        
        void surf (Input IN, inout SurfaceOutputStandard o)
        {
            o.Albedo = _Color.rgb;
            o.Metallic = 0;
            o.Smoothness = 0.5;
        }
        ENDCG
    }
    FallBack "Diffuse"
}
\`\`\`

## 常用技巧

- 使用 \`#pragma multi_compile\` 实现变体
- 利用 \`UNITY_INSTANCING_BUFFER_START\` 支持 GPU Instancing
- 使用 Shader Graph 可视化编辑`,
    category: 'Shader',
    tags: ['Shader', '渲染', 'GPU'],
    date: '2026-07-05',
    readTime: 10,
  },
  {
    id: 'performance-tips',
    title: 'Unity 性能优化技巧',
    description: '实用的性能优化方法，让你的游戏运行更流畅。',
    content: `# Unity 性能优化技巧

## 性能分析

首先需要使用 Profiler 定位性能瓶颈：

- CPU 性能：脚本执行、物理计算
- GPU 性能：渲染批次、顶点数、纹理大小
- 内存：资源占用、对象池管理

## CPU 优化

### 对象池
复用对象，避免频繁创建和销毁。

\`\`\`csharp
public class ObjectPool<T> where T : MonoBehaviour
{
    private Queue<T> pool = new Queue<T>();
    
    public T Get()
    {
        if (pool.Count > 0)
        {
            T obj = pool.Dequeue();
            obj.gameObject.SetActive(true);
            return obj;
        }
        return null;
    }
    
    public void Return(T obj)
    {
        obj.gameObject.SetActive(false);
        pool.Enqueue(obj);
    }
}
\`\`\`

### 避免频繁调用 GetComponent
缓存组件引用：

\`\`\`csharp
private Rigidbody rb;

void Awake()
{
    rb = GetComponent<Rigidbody>();
}

void Update()
{
    rb.velocity = Vector3.forward * speed;
}
\`\`\`

## GPU 优化

- 使用 LOD 减少远处物体的细节
- 合并静态物体，减少 Draw Call
- 使用压缩纹理格式
- 合理使用遮挡剔除

## 内存优化

- 及时释放不再使用的资源
- 使用 Addressables 管理资源加载
- 避免内存泄漏`,
    category: '性能优化',
    tags: ['性能', '优化', 'Profiler'],
    date: '2026-06-28',
    readTime: 7,
  },
  {
    id: 'networking-basics',
    title: 'Unity 网络开发基础',
    description: '学习 Unity 多人游戏开发的核心概念和实践方法。',
    content: `# Unity 网络开发基础

## 网络架构

### 客户端-服务器模式
最常见的多人游戏架构：

- 服务器：权威方，处理游戏逻辑
- 客户端：发送输入，接收状态同步

### Peer-to-Peer 模式
无中心服务器，玩家直接通信。

## Unity Netcode for GameObjects

Unity 官方推荐的网络库。

### 设置服务器

\`\`\`csharp
using Unity.Netcode;

public class NetworkManagerSetup : MonoBehaviour
{
    public NetworkManager networkManager;
    
    public void StartServer()
    {
        networkManager.StartServer();
    }
    
    public void StartClient()
    {
        networkManager.StartClient();
    }
    
    public void StartHost()
    {
        networkManager.StartHost();
    }
}
\`\`\`

### 网络变量

\`\`\`csharp
public class PlayerData : NetworkBehaviour
{
    [SyncVar]
    public int health;
    
    [ServerRpc]
    public void TakeDamageServerRpc(int damage)
    {
        health -= damage;
        if (health <= 0)
        {
            // 处理死亡逻辑
        }
    }
}
\`\`\`

## 最佳实践

- 服务器权威验证，防止作弊
- 合理使用插值和预测减少延迟感
- 带宽优化，只同步必要的数据`,
    category: '网络',
    tags: ['网络', '多人游戏', 'Netcode'],
    date: '2026-06-20',
    readTime: 9,
  },
];
