// Diagnostic 2: the SAME minimal scene as Diag, but rendered through the
// @react-three/postprocessing EffectComposer exactly as Court.tsx mounts it
// (multisampling 4 + a ToneMappingEffect). If this comes out flat while Diag
// rendered, the composer chain is what blanks the canvas in headless GL.
import React from "react";
import { Composition, registerRoot, AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { EffectComposer } from "@react-three/postprocessing";
import { ToneMappingEffect, ToneMappingMode } from "postprocessing";

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#ff8800" }}>
      <ThreeCanvas width={1080} height={1920} camera={{ fov: 40, near: 0.1, far: 100, position: [0, 0, 8] }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 5, 4]} intensity={2} />
        <mesh rotation={[0.4, f * 0.02, 0]}>
          <boxGeometry args={[2.4, 2.4, 2.4]} />
          <meshStandardMaterial color="#d92626" />
        </mesh>
        <mesh position={[0, -2.2, 0]}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshStandardMaterial color="#1f9d4d" />
        </mesh>
        <EffectComposer multisampling={4}>
          <primitive object={new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL })} dispose={null} />
        </EffectComposer>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <Composition id="Diag2" component={Scene} durationInFrames={30} fps={30} width={1080} height={1920} />
);
registerRoot(Root);
