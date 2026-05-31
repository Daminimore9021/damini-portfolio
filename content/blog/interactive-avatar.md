---
title: "Building an Interactive Avatar with React & Three.js"
date: "2026-03-05"
excerpt: "Learn how to integrate a 3D animated avatar in your React application for a more engaging user experience."
tags: ["React", "Three.js", "Frontend"]
coverImage: "/images/blog/interactive_avatar_3d.png"
---

Welcome to my first blog post! In this article, I will show you how to build a dynamic and interactive 3D avatar for your portfolio using React and Three.js.

### Why 3D Avatars?

Static images are great, but having a digital representation of yourself that moves and interacts with the user adds a completely new dimension to your site. It instantly captures attention and showcases your technical proficiency.

### Getting Started

To get started, you'll need `@react-three/fiber` and `@react-three/drei`.

```bash
npm install @react-three/fiber @react-three/drei three
```

### Rendering the Model

First, we need to load and render the GLTF model.

```jsx
import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls } from '@react-three/drei';

function Avatar() {
  const { scene } = useGLTF('/models/avatar.gltf');
  return <primitive object={scene} />;
}

export default function App() {
  return (
    <Canvas>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} />
      <Avatar />
      <OrbitControls />
    </Canvas>
  );
}
```

Stay tuned for part 2, where we'll add animations and mouse tracking!
