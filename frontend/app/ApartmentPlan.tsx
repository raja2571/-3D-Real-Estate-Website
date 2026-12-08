"use client";

import { useState } from "react";
import type { Apartment } from "./inventory";
import styles from "./floor-picker.module.css";
import RoomTour from "./RoomTour";
import BookingForm from "./BookingForm";

// Each door cuts an opening in a wall. The curved line shows its swing.
function Door({
  x, y, angle = 0,
}: {
  x: number; y: number; angle?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M1 0 H21" stroke="#fff8e9" strokeWidth="6" />
      <path d="M0 0 V-22" stroke="#77593a" strokeWidth="2" />
      <path
        d="M0 -22 A22 22 0 0 1 22 0"
        fill="none"
        stroke="#ae916e"
        strokeWidth="1"
      />
    </g>
  );
}

function PlanWindow({
  x, y, width, angle = 0,
}: {
  x: number; y: number; width: number; angle?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 0 H${width}`} stroke="#edf8f7" strokeWidth="6" />
      <path d={`M0 -2 H${width} M0 2 H${width}`} stroke="#43818a" />
    </g>
  );
}

function Bed({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#ac977c" fill="#efe4d1">
      <rect width="42" height="47" rx="2" />
      <rect x="4" y="4" width="15" height="9" rx="2" fill="#fff9ec" />
      <rect x="23" y="4" width="15" height="9" rx="2" fill="#fff9ec" />
      <path d="M1 18 H41" />
    </g>
  );
}

function Bathroom({ x, y, number }: { x: number; y: number; number: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="85" height="60" fill="#e2ebe6" />
      <rect x="5" y="5" width="26" height="18" rx="4"
        fill="#fafdfb" stroke="#9daea4" />
      <ellipse cx="68" cy="14" rx="8" ry="6"
        fill="#fafdfb" stroke="#9daea4" />
      <text x="42" y="43" textAnchor="middle">Bath {number}</text>
    </g>
  );
}

function RoomName({ x, y, children }: {
  x: number; y: number; children: string;
}) {
  return <text x={x} y={y} textAnchor="middle">{children}</text>;
}

function TerracePlan() {
  return (
    <g>
      <rect x="20" y="20" width="360" height="230" fill="#fff8e9" />
      <rect x="20" y="250" width="270" height="42"
        fill="#dde5d4" stroke="#67775b" strokeWidth="2" />

      <Bathroom x={295} y={130} number={1} />
      <Bathroom x={295} y={190} number={2} />
      <Bed x={56} y={30} />
      <Bed x={191} y={30} />
      <rect x="305" y="27" width="66" height="15"
        fill="#dfceb2" stroke="#ac977c" />

      <g fill="none" stroke="#574b3e" strokeWidth="4">
        <rect x="20" y="20" width="360" height="230" />
        <path d="M148 20 V110 M282 20 V110 M20 110 H282" />
        <path d="M295 130 H380 M295 130 V250 M295 190 H380" />
      </g>

      <Door x={109} y={110} />
      <Door x={243} y={110} />
      <Door x={20} y={174} angle={90} />
      <Door x={295} y={155} angle={90} />
      <Door x={295} y={215} angle={90} />
      <Door x={112} y={250} />
      <PlanWindow x={46} y={20} width={57} />
      <PlanWindow x={181} y={20} width={58} />
      <PlanWindow x={183} y={250} width={72} />
      <PlanWindow x={380} y={53} width={38} angle={90} />

      <RoomName x={84} y={97}>Bedroom 1</RoomName>
      <RoomName x={216} y={97}>Bedroom 2</RoomName>
      <RoomName x={331} y={75}>Kitchen</RoomName>
      <RoomName x={157} y={166}>Living + dining</RoomName>
      <RoomName x={56} y={202}>Entry</RoomName>
      <RoomName x={155} y={276}>Terrace balcony</RoomName>
    </g>
  );
}

function GalleryPlan() {
  return (
    <g>
      <rect x="20" y="20" width="420" height="240" fill="#fff8e9" />
      <rect x="20" y="260" width="205" height="38"
        fill="#dde5d4" stroke="#67775b" strokeWidth="2" />
      <rect x="440" y="20" width="42" height="98"
        fill="#dde5d4" stroke="#67775b" strokeWidth="2" />

      <Bathroom x={270} y={200} number={1} />
      <Bathroom x={355} y={200} number={2} />
      <Bed x={49} y={32} />
      <Bed x={186} y={32} />
      <Bed x={330} y={32} />
      <rect x="329" y="151" width="99" height="15"
        fill="#dfceb2" stroke="#ac977c" />

      <g fill="none" stroke="#574b3e" strokeWidth="4">
        <rect x="20" y="20" width="420" height="240" />
        <path d="M154 20 V118 M294 20 V118 M20 118 H440" />
        <path d="M270 200 H440 M270 200 V260 M355 200 V260" />
      </g>

      <Door x={110} y={118} />
      <Door x={244} y={118} />
      <Door x={388} y={118} />
      <Door x={20} y={154} angle={90} />
      <Door x={324} y={200} angle={180} />
      <Door x={408} y={200} angle={180} />
      <Door x={136} y={260} />
      <Door x={440} y={74} angle={-90} />
      <PlanWindow x={45} y={20} width={57} />
      <PlanWindow x={185} y={20} width={62} />
      <PlanWindow x={326} y={20} width={64} />
      <PlanWindow x={40} y={260} width={62} />
      <PlanWindow x={440} y={144} width={38} angle={90} />

      <RoomName x={85} y={101}>Bedroom 1</RoomName>
      <RoomName x={221} y={101}>Bedroom 2</RoomName>
      <RoomName x={357} y={101}>Bedroom 3</RoomName>
      <RoomName x={57} y={185}>Entry</RoomName>
      <RoomName x={157} y={207}>Living + dining</RoomName>
      <RoomName x={378} y={185}>Kitchen</RoomName>
      <RoomName x={122} y={285}>Living balcony</RoomName>
      <text transform="translate(466 69) rotate(-90)" textAnchor="middle">
        Balcony 2
      </text>
    </g>
  );
}

export default function ApartmentPlan({ apartment }: { apartment: Apartment }) {
  const [action, setAction] = useState<"tour" | "booking" | null>(null);
  const isTerrace = apartment.layout === "terrace";

  if (action === "booking") {
    return (
      <section aria-label={`Booking for apartment ${apartment.id}`}>
        <h4>Book a viewing</h4>
        <BookingForm apartment={apartment} />
        <button type="button" onClick={() => setAction(null)}>
          Back to apartment {apartment.id}
        </button>
      </section>
    );
  }

  if (action === "tour") {
    return <RoomTour apartment={apartment} onBack={() => setAction(null)} />;
  }

  return (
    <section aria-label={`${apartment.name} apartment layout`}>
      <p style={{ marginTop: 8, lineHeight: 1.5 }}>
        {apartment.bedrooms} bedrooms · {apartment.bathrooms} bathrooms ·{" "}
        {apartment.balconies} {apartment.balconies === 1 ? "balcony" : "balconies"}
        {" · "}{apartment.availability}
      </p>

      <svg
        viewBox={isTerrace ? "0 0 400 312" : "0 0 502 318"}
        role="img"
        aria-label={`${apartment.name} plan for apartment ${apartment.id}`}
        fontFamily="Arial, sans-serif"
        fontSize="13"
        fill="#39352e"
      >
        <title>{apartment.name} apartment plan</title>
        <desc>
          {isTerrace
            ? "Two bedrooms share a living and dining area opening onto one terrace balcony. Two bathrooms sit along the right wall."
            : "Three bedrooms face a shared gallery. The living room and third bedroom each open onto a balcony. Two bathrooms sit beside the kitchen."}
        </desc>
        {isTerrace ? <TerracePlan /> : <GalleryPlan />}
      </svg>

      <p style={{ fontSize: "0.85rem", marginBottom: 12 }}>
        Blue double lines indicate windows. Curved lines show door swings.
        Plans are schematic.
      </p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        <button
          type="button"
          className={styles.action}
          onClick={() => setAction("tour")}
        >
          Take a 360° tour
        </button>
        <button
          type="button"
          className={styles.action}
          onClick={() => setAction("booking")}
        >
          Book a viewing
        </button>
      </div>

      
    </section>
  );
}