"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { Apartment } from "./inventory";
import styles from "./floor-picker.module.css";

type Point = [number, number, number];
type Room = "Living + Kitchen" | "Bedroom";
const ROOMS: Room[] = ["Living + Kitchen", "Bedroom"];

function Box({
  at, size, color,
}: {
  at: Point;
  size: Point;
  color: string;
}) {
  return (
    <mesh position={at} scale={size}>
      <boxGeometry />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

function RoomShell() {
  return (
    <group>
      {/* Interior dimensions are eight metres by seven metres. */}
      <Box at={[0, -0.1, 0]} size={[8.2, 0.2, 7.2]} color="#b79169" />
      <Box at={[0, 3.3, 0]} size={[8.2, 0.2, 7.2]} color="#faf4e8" />
      <Box at={[0, 1.6, -3.55]} size={[8.2, 3.2, 0.1]} color="#dfceb7" />
      <Box at={[0, 1.6, 3.55]} size={[8.2, 3.2, 0.1]} color="#f0e4d1" />
      <Box at={[-4.05, 1.6, 0]} size={[0.1, 3.2, 7.2]} color="#dcc7ac" />
      <Box at={[4.05, 1.6, 0]} size={[0.1, 3.2, 7.2]} color="#eee0ca" />

      {/* Glazing and bronze mullions along the east wall. */}
      <Box at={[3.97, 1.75, 0]} size={[0.05, 2.1, 4.7]} color="#a8c9cd" />
      {[-2.35, -1.18, 0, 1.18, 2.35].map((z) => (
        <Box key={z} at={[3.91, 1.75, z]}
          size={[0.09, 2.2, 0.055]} color="#806345" />
      ))}
      <Box at={[3.88, 0.66, 0]} size={[0.23, 0.1, 4.85]} color="#d7c4a5" />

      {/* Door on the wall behind the visitor. */}
      <Box at={[-2.45, 1.08, 3.46]} size={[1.05, 2.16, 0.08]} color="#906d4f" />
      <Box at={[-2.08, 1.01, 3.39]} size={[0.17, 0.05, 0.07]} color="#b49965" />
    </group>
  );
}

function LivingKitchen() {
  return (
    <group>
      {/* Sofa, cushions, woven rug and low coffee table. */}
      <Box at={[-1.35, 0.035, -1.65]} size={[3.9, 0.05, 2.7]} color="#d5b78f" />
      <Box at={[-1.4, 0.42, -2.65]} size={[2.9, 0.65, 0.95]} color="#7d8b72" />
      <Box at={[-1.4, 0.88, -3.08]} size={[2.9, 0.8, 0.22]} color="#69785e" />
      {[-2.73, -0.07].map((x) => (
        <Box key={x} at={[x, 0.68, -2.64]} size={[0.24, 0.62, 1]} color="#69785e" />
      ))}
      {[-2.08, -0.77].map((x) => (
        <Box key={x} at={[x, 0.96, -2.89]} size={[0.55, 0.45, 0.16]} color="#dfc7a6" />
      ))}
      <Box at={[-1.4, 0.25, -1.23]} size={[0.72, 0.45, 0.42]} color="#74583e" />
      <Box at={[-1.4, 0.51, -1.23]} size={[1.55, 0.12, 0.76]} color="#eee1c8" />

      {/* Kitchen cabinets, stone counter, backsplash and hob. */}
      <Box at={[1.92, 0.48, -2.98]} size={[3.3, 0.96, 0.86]} color="#9f7955" />
      <Box at={[1.92, 1, -2.98]} size={[3.42, 0.09, 0.95]} color="#f1e6ce" />
      <Box at={[1.92, 1.39, -3.47]} size={[3.4, 0.72, 0.04]} color="#c9b99d" />
      <Box at={[1.92, 2.11, -3.24]} size={[3.3, 0.75, 0.46]} color="#ccba9e" />
      <Box at={[2.52, 1.06, -2.93]} size={[0.77, 0.025, 0.51]} color="#373a38" />
      {[0.65, 1.48, 2.31, 3.14].map((x) => (
        <Box key={x} at={[x, 0.79, -2.53]} size={[0.28, 0.035, 0.05]} color="#60503e" />
      ))}

      {/* Framed artwork on the opposite wall gives the visitor a landmark. */}
      <Box at={[1.1, 1.85, 3.45]} size={[1.75, 1.07, 0.07]} color="#755b44" />
      <Box at={[1.1, 1.85, 3.39]} size={[1.57, 0.89, 0.04]} color="#b77354" />
    </group>
  );
}

function Bedroom() {
  return (
    <group>
      <Box at={[0, 0.03, -1.53]} size={[3.65, 0.05, 3.55]} color="#cbb494" />
      <Box at={[0, 0.29, -1.82]} size={[2.15, 0.49, 2.65]} color="#876a50" />
      <Box at={[0, 0.62, -1.82]} size={[2.1, 0.28, 2.6]} color="#f1e7d5" />
      <Box at={[0, 0.85, -3.15]} size={[2.62, 1.45, 0.15]} color="#9b8468" />
      <Box at={[0, 0.79, -1.37]} size={[2.12, 0.1, 1.46]} color="#83938a" />

      {[-0.55, 0.55].map((x) => (
        <Box key={x} at={[x, 0.82, -2.69]} size={[0.83, 0.18, 0.43]} color="#fff5e5" />
      ))}

      {[-1.65, 1.65].map((x) => (
        <group key={x}>
          <Box at={[x, 0.34, -2.85]} size={[0.57, 0.62, 0.55]} color="#9a7958" />
          <Box at={[x, 0.86, -2.85]} size={[0.07, 0.44, 0.07]} color="#856c46" />
          <mesh position={[x, 1.13, -2.85]}>
            <cylinderGeometry args={[0.19, 0.27, 0.32, 20]} />
            <meshStandardMaterial color="#f4deb5" />
          </mesh>
        </group>
      ))}

      <Box at={[-3.62, 1.22, 0.7]} size={[0.72, 2.44, 2.8]} color="#907255" />
      {[-0.15, 0.72, 1.59].map((z) => (
        <Box key={z} at={[-3.23, 1.15, z]} size={[0.06, 0.29, 0.045]} color="#dbc39a" />
      ))}
      <Box at={[1.28, 0.53, 3.08]} size={[1.95, 1.06, 0.68]} color="#ad8962" />
      <Box at={[1.28, 1.88, 3.44]} size={[1.12, 1.05, 0.08]} color="#74604d" />
      <Box at={[1.28, 1.88, 3.38]} size={[0.98, 0.91, 0.04]} color="#becdcc" />
    </group>
  );
}

// The camera stays at eye height. Pointer movement changes its direction.
function LookControls({ room }: { room: Room }) {
  const { camera, gl, invalidate } = useThree();

  useEffect(() => {
    const viewer = gl.domElement.closest<HTMLDivElement>("[data-room-viewer]");
    if (!viewer) return;
    const controlsTarget = viewer;
    let yaw = 0;
    let pitch = -0.08;
    let pointer: number | null = null;
    let lastX = 0;
    let lastY = 0;

    function updateView() {
      const limit = Math.PI / 2 - 0.08;
      pitch = Math.max(-limit, Math.min(limit, pitch));
      camera.rotation.set(pitch, yaw, 0, "YXZ");
      invalidate();
    }

    function start(event: PointerEvent) {
      if (pointer !== null || event.button !== 0) return;
      pointer = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      controlsTarget.focus({ preventScroll: true });
      controlsTarget.setPointerCapture(pointer);
    }

    function move(event: PointerEvent) {
      if (event.pointerId !== pointer) return;
      yaw += (event.clientX - lastX) * 0.008;
      pitch += (event.clientY - lastY) * 0.006;
      lastX = event.clientX;
      lastY = event.clientY;
      updateView();
    }

    function end(event: PointerEvent) {
      if (event.pointerId === pointer) pointer = null;
    }

    function keydown(event: KeyboardEvent) {
      switch (event.key) {
        case "ArrowLeft": yaw += 0.13; break;
        case "ArrowRight": yaw -= 0.13; break;
        case "ArrowUp": pitch += 0.1; break;
        case "ArrowDown": pitch -= 0.1; break;
        default: return;
      }
      event.preventDefault();
      updateView();
    }

    updateView();

    controlsTarget.addEventListener("pointerdown", start);
    controlsTarget.addEventListener("pointermove", move);
    controlsTarget.addEventListener("pointerup", end);
    controlsTarget.addEventListener("pointercancel", end);
    controlsTarget.addEventListener("lostpointercapture", end);
    controlsTarget.addEventListener("keydown", keydown);

    return () => {
      controlsTarget.removeEventListener("pointerdown", start);
      controlsTarget.removeEventListener("pointermove", move);
      controlsTarget.removeEventListener("pointerup", end);
      controlsTarget.removeEventListener("pointercancel", end);
      controlsTarget.removeEventListener("lostpointercapture", end);
      controlsTarget.removeEventListener("keydown", keydown);
    };
  }, [camera, gl, invalidate, room]);

  return null;
}

export default function RoomTour({
  apartment, onBack,
}: {
  apartment: Apartment;
  onBack: () => void;
}) {
  const [room, setRoom] = useState<Room>("Living + Kitchen");

  return (
    <section aria-label={`Room tour for apartment ${apartment.id}`}>
      <h4 style={{ margin: "12px 0 6px" }}>360° room tour</h4>

      <div role="tablist" aria-label="Tour rooms"
        style={{ display: "flex", gap: 4, marginBottom: 8 }}>
        {ROOMS.map((name, index) => (
          <button
            key={name}
            id={`tour-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={room === name}
            aria-controls="tour-room"
            tabIndex={room === name ? 0 : -1}
            className={room === name ? styles.action : undefined}
            onClick={() => setRoom(name)}
            onKeyDown={(event) => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              let next = 1 - index;
              if (event.key === "Home") next = 0;
              if (event.key === "End") next = 1;
              setRoom(ROOMS[next]);
              document.getElementById(`tour-tab-${next}`)?.focus();
            }}
          >
            {name}
          </button>
        ))}
      </div>

      <div id="tour-room" role="tabpanel"
        aria-labelledby={`tour-tab-${ROOMS.indexOf(room)}`}>
        <div
          data-room-viewer
          tabIndex={0}
          role="group"
          aria-label={`${room} tour. Use arrow keys to look around.`}
          style={{
          touchAction: "none",
          cursor: "grab",
          height: "clamp(220px, 42svh, 390px)",
          overflow: "hidden",
          borderRadius: 6,
          background: "#e6d8c4",
        }}>
          <Canvas
            frameloop="demand"
            dpr={[1, 1.5]}
            camera={{ position: [0, 1.55, 1.15], fov: 72, near: 0.05, far: 30 }}
            fallback={<p>A WebGL-capable browser is needed for the room tour.</p>}
          >
            <ambientLight intensity={1.25} />
            <pointLight position={[2.7, 2.7, 0.6]} intensity={28} color="#fff0d5" />
            <pointLight position={[-2.4, 2.5, -1.4]} intensity={16} color="#fff9ed" />
            <RoomShell />
            {room === "Living + Kitchen" ? <LivingKitchen /> : <Bedroom />}
            <LookControls room={room} />
          </Canvas>
        </div>
      </div>

      <p style={{ margin: "8px 0", fontSize: "0.85rem" }}>
        Drag or swipe inside the room to look around. Keyboard users can
        focus the scene and use the arrow keys.
      </p>
      <button type="button" className={styles.action} onClick={onBack}>
        Back to apartment {apartment.id}
      </button>
    </section>
  );
}