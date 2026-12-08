"use client";

import { useRef, useState } from "react";
import { APARTMENTS } from "./inventory";
import ApartmentPlan from "./ApartmentPlan";
import styles from "./floor-picker.module.css";

export default function FloorOverview({ level }: { level: number }) {
  const apartments = APARTMENTS.filter((apartment) => apartment.level === level);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const selected = apartments.find((apartment) => apartment.id === selectedId);

  function openPreview() {
    setShowPreview(true);
    requestAnimationFrame(() => backButton.current?.focus());
  }

  function returnToFloor() {
    setShowPreview(false);
    requestAnimationFrame(() => openButton.current?.focus());
  }

  if (showPreview && selected) {
    return (
      <section aria-label={`Apartment ${selected.id} plan`}>
        <h3>Apartment {selected.id} · {selected.name}</h3>
        <p>
          Level {level} · {selected.areaSqFt.toLocaleString("en-US")} sq ft
        </p>

        <ApartmentPlan apartment={selected} />

        <button
          ref={backButton}
          type="button"
          className={styles.action}
          onClick={returnToFloor}
        >
          Back to Level {level}
        </button>
      </section>
    );
  }

  return (
    <section aria-label={`Apartments on Level ${level}`}>
      <p style={{ marginTop: 8 }}>
        Hover, tap or use Tab to explore an apartment.
      </p>

      <svg
        viewBox="0 0 340 208"
        role="group"
        aria-label={`Select an apartment on Level ${level}`}
      >
        <rect x="2" y="2" width="336" height="204" fill="#ded4c3" />

        {apartments.map((apartment) => {
          const active = selectedId === apartment.id;

          return (
            <g
              key={apartment.id}
              role="button"
              tabIndex={0}
              aria-label={`Apartment ${apartment.id}, ${apartment.name}, ${apartment.availability}`}
              aria-pressed={active}
              style={{ cursor: "pointer" }}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setSelectedId(apartment.id);
              }}
              onFocus={() => setSelectedId(apartment.id)}
              onClick={() => setSelectedId(apartment.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedId(apartment.id);
                  requestAnimationFrame(() => openButton.current?.focus());
                }
              }}
            >
              <rect
                x={apartment.x}
                y={apartment.y}
                width="162"
                height="76"
                fill={active ? "#f2c47e" : "#f6eddb"}
                stroke={active ? "#754919" : "#655847"}
                strokeWidth={active ? 4 : 2}
              />
              <text
                x={apartment.x + 81}
                y={apartment.y + 33}
                textAnchor="middle"
                fill="#302d26"
                fontWeight="bold"
              >
                {apartment.id}
              </text>
              <text
                x={apartment.x + 81}
                y={apartment.y + 53}
                textAnchor="middle"
                fill="#514a41"
                fontSize="12"
              >
                {apartment.name}
              </text>
            </g>
          );
        })}

        <text x="75" y="109" textAnchor="middle" fill="#302d26">
          Corridor
        </text>
        <rect x="147" y="87" width="46" height="34" fill="#716655" />
        <text x="170" y="109" textAnchor="middle" fill="white">Lift</text>
      </svg>

      {selected && (
        <article
          aria-label={`Details for apartment ${selected.id}`}
          style={{
            padding: 14,
            marginBottom: 12,
            border: "1px solid #c8bba7",
            borderRadius: 6,
            background: "#fffaf1",
            lineHeight: 1.5,
          }}
        >
          <h3>Apartment {selected.id} · {selected.name}</h3>
          <p>
            Level {selected.level} · {selected.areaSqFt.toLocaleString("en-US")} sq ft
          </p>
          <p>
            Bedrooms {selected.bedrooms} · Bathrooms {selected.bathrooms}
            {" · "}Balconies {selected.balconies}
          </p>
          <p><strong>Availability:</strong> {selected.availability}</p>

          <button
            ref={openButton}
            type="button"
            className={styles.action}
            style={{ marginTop: 8 }}
            onClick={openPreview}
          >
            Open apartment plan
          </button>
        </article>
      )}
    </section>
  );
}