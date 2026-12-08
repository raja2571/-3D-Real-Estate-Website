"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { BoxGeometry } from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import styles from "./floor-picker.module.css";

import FloorOverview from "./FloorOverview";
import { FLOOR_LEVELS as LEVELS } from "./inventory";
const STOREY_HEIGHT = 1.5;
const box = new BoxGeometry(1, 1, 1);

type Triple = [number, number, number];

function Block({
  at,
  size,
  color,
  metalness = 0,
  glow = false,
}: {
  at: Triple;
  size: Triple;
  color: string;
  metalness?: number;
  glow?: boolean;
}) {
  return (
    <mesh position={at} scale={size}>
      <primitive object={box} attach="geometry" />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={0.52}
        emissive={glow ? "#ff8500" : "#000000"}
        emissiveIntensity={glow ? 0.65 : 0}
      />
    </mesh>
  );
}

function Storey({ level, selected }: { level: number; selected: boolean }) {
  const bronze = "#936647";

  return (
    <group
      name={`Level ${level}`}
      position={[0, (level - 1) * STOREY_HEIGHT, 0]}
    >
      <Block
        at={[0, 0.12, 0]}
        size={[8, 0.24, 5.8]}
        color={selected ? "#ffc04a" : "#deceb6"}
        glow={selected}
      />
      <Block
        at={[0, 0.87, 0]}
        size={[6.9, 1.26, 4.65]}
        color={selected ? "#e99c26" : "#557477"}
        glow={selected}
      />

      {[-1, 1].map((side) => (
        <group key={side}>
          <Block
            at={[0, 0.77, side * 2.78]}
            size={[7.8, 0.09, 0.09]}
            color={bronze}
            metalness={0.45}
          />
          {[-3.8, -1.9, 0, 1.9, 3.8].map((x) => (
            <Block
              key={x}
              at={[x, 0.49, side * 2.78]}
              size={[0.07, 0.56, 0.07]}
              color={bronze}
            />
          ))}
          {[-2.7, -1.35, 0, 1.35, 2.7].map((x) => (
            <Block
              key={x}
              at={[x, 0.87, side * 2.34]}
              size={[0.10, 1.26, 0.10]}
              color="#d2bfa5"
            />
          ))}
        </group>
      ))}
    </group>
  );
}

function Tree({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Block at={[0, 0.65, 0]} size={[0.22, 1.3, 0.22]} color="#76583f" />
      <mesh position={[0, 1.75, 0]} scale={[0.85, 1.15, 0.85]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#657955" roughness={1} />
      </mesh>
    </group>
  );
}

function CameraControls() {
  const { camera, gl, invalidate } = useThree();

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.target.set(0, 8.5, 0);
    controls.enablePan = false;
    controls.minDistance = 15;
    controls.maxDistance = 55;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;

    function handleChange() {
      invalidate();
    }

    controls.addEventListener("change", handleChange);
    controls.update();
    invalidate();

    return () => {
      controls.removeEventListener("change", handleChange);
      controls.dispose();
    };
  }, [camera, gl, invalidate]);

  return null;
}

export default function TowerScene() {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const planRef = useRef<HTMLDialogElement>(null);

  return (
    <div className={styles.scene}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [20, 15, 26], fov: 45 }}
        style={{ touchAction: "none" }}
        fallback={<p>Your browser needs WebGL to display the 3D tower.</p>}
      >
        <color attach="background" args={["#eae5da"]} />
        <hemisphereLight args={["#fff7e9", "#a2977c", 2]} />
        <directionalLight position={[10, 22, 8]} intensity={2.4} />

        <Block at={[0, -0.43, 0]} size={[200, 0.4, 200]} color="#e2ddcf" />
        <Block at={[0, -0.12, 0]} size={[17, 0.24, 13]} color="#a6ad88" />
        <Block at={[0, 0.02, 4.5]} size={[2.3, 0.04, 4]} color="#d8c8ac" />

        {LEVELS.map((level) => (
          <Storey
            key={level}
            level={level}
            selected={level === selectedLevel}
          />
        ))}

        <Block
          at={[0, LEVELS.length * STOREY_HEIGHT + 0.1, 0]}
          size={[8.1, 0.2, 5.9]}
          color="#e5d5bf"
        />

        <Tree x={-6} z={4} />
        <Tree x={6} z={3.8} />
        <Tree x={-6.5} z={-3.5} />
        <Tree x={5.8} z={-4.2} />
        <CameraControls />
      </Canvas>

      <section className={styles.picker} aria-label="Floor selection">
        <label htmlFor="tower-level">Choose a level</label>
        <div className={styles.controls}>
          <select
            id="tower-level"
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(Number(event.target.value))}
          >
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                Level {level}
              </option>
            ))}
          </select>
          <button
            className={styles.action}
            type="button"
            onClick={() => planRef.current?.showModal()}
          >
            View floor plan
          </button>
        </div>
      </section>

      <dialog
        ref={planRef}
        className={styles.plan}
        aria-labelledby="floor-plan-heading"
      >
        <h2 id="floor-plan-heading">Level {selectedLevel} floor plan</h2>
        <FloorOverview key={selectedLevel} level={selectedLevel} />
        <button
          className={styles.action}
          type="button"
          onClick={() => planRef.current?.close()}
        >
          Back to tower
        </button>
      </dialog>
    </div>
  );
}