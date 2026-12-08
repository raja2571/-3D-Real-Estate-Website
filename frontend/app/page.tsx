"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import styles from "./hero.module.css";
import BookingForm from "./BookingForm";

const TowerScene = dynamic(() => import("./TowerScene"), {
  ssr: false,
  loading: () => <p style={{ padding: 24 }}>Loading the tower…</p>,
});

const panels = {
  about: {
    title: "About Aurelia",
    text: "Aurelia Residences is a fictional 12-storey residential tower with four apartments per floor. Warm stone slabs shade the glazing, bronze balconies overlook the gardens, and two apartment layouts repeat through the building.",
  },
  contact: {
    title: "Contact the sales team",
    text: "Interested in a residence? Start with a general viewing enquiry. You can also choose a specific apartment when exploring the floor plans.",
  },
  booking: {
    title: "Book a viewing",
    text: "General viewing enquiry for Aurelia Residences. Online booking will open once the sales email service is connected.",
  },
};

type Panel = keyof typeof panels;

export default function Home() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<Panel>("about");
  const [bookingSession, setBookingSession] = useState(0);

  function openPanel(next: Panel) {
    if (next === "booking") setBookingSession((value) => value + 1);
    setPanel(next);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  return (
    <main className={styles.hero}>
      <TowerScene />

      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Aurelia Residences</h1>
          <p className={styles.tagline}>A quieter kind of city living.</p>
        </div>

        <nav className={styles.nav} aria-label="Project navigation">
          <button type="button" onClick={() => openPanel("about")}>
            About
          </button>
          <button type="button" onClick={() => openPanel("contact")}>
            Contact
          </button>
          <button
            type="button"
            className={styles.primary}
            onClick={() => openPanel("booking")}
          >
            Book a viewing
          </button>
        </nav>
      </header>

      <p className={styles.hint}>Drag to rotate · Scroll or pinch to zoom</p>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="panel-title"
        aria-describedby="panel-description"
      >
        <h2 id="panel-title">{panels[panel].title}</h2>
        {panel === "booking" ? (
          <div id="panel-description">
            <BookingForm key={bookingSession} />
          </div>
        ) : (
          <p id="panel-description">{panels[panel].text}</p>
        )}

        <div className={styles.actions}>
          {panel === "contact" && (
            <button
              type="button"
              className={styles.primary}
              onClick={() => openPanel("booking")}
            >
              Book a viewing
            </button>
          )}
          <button type="button" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </main>
  );
}