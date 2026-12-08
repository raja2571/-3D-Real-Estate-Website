"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { Apartment } from "./inventory";
import styles from "./booking-form.module.css";

type Status = "idle" | "sending" | "sent" | "error";

function todayInIndia() {
  return new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10);
}

export default function BookingForm({ apartment }: { apartment?: Apartment }) {
  const id = useId();
  const locked = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;

    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const payload = {
      name: value("name"),
      email: value("email"),
      phone: value("phone"),
      preferredDate: value("preferredDate"),
      message: value("message"),
      apartmentId: apartment?.id,
    };

    locked.current = true;
    setStatus("sending");
    setFeedback("Sending your viewing request…");

    try {
      const api = process.env.NEXT_PUBLIC_API_URL;
      if (!api) throw new Error("The booking service address is missing.");

      const response = await fetch(`${api.replace(/\/$/, "")}/book-viewing`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.ok !== true) {
        const fallback = response.status === 422
          ? "Please check your contact details and preferred date."
          : "Your request could not be confirmed. Please try again.";
        throw new Error(
          typeof result?.error === "string" ? result.error : fallback,
        );
      }

      setStatus("sent");
      setFeedback("Your viewing request has been sent to the sales team.");
    } catch (error) {
      locked.current = false;
      setStatus("error");
      setFeedback(
        error instanceof TypeError
          ? "We couldn’t reach the booking service. Please try again."
          : error instanceof Error
            ? error.message
            : "Your request could not be confirmed. Please try again.",
      );
    }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <p className={styles.context}>
        {apartment
          ? `Apartment ${apartment.id} · Level ${apartment.level} · ${apartment.name}`
          : "General viewing enquiry"}
      </p>

      <fieldset disabled={status === "sending" || status === "sent"}>
        <label htmlFor={`${id}-name`}>Name</label>
        <input id={`${id}-name`} name="name" autoComplete="name"
          required maxLength={100} />

        <label htmlFor={`${id}-email`}>Email</label>
        <input id={`${id}-email`} name="email" type="email"
          autoComplete="email" required maxLength={254} />

        <label htmlFor={`${id}-phone`}>Phone</label>
        <input id={`${id}-phone`} name="phone" type="tel"
          autoComplete="tel" required minLength={7} maxLength={30} />

        <label htmlFor={`${id}-date`}>Preferred viewing date</label>
        <input id={`${id}-date`} name="preferredDate" type="date"
          required min={todayInIndia()} />

        <label htmlFor={`${id}-message`}>Message (optional)</label>
        <textarea id={`${id}-message`} name="message" rows={3} maxLength={2000} />

        <button type="submit" className={styles.submit}>
          {status === "sending" ? "Sending…"
            : status === "sent" ? "Request sent" : "Send viewing request"}
        </button>
      </fieldset>

      <div role="status" aria-live="polite"
        className={status === "error" ? styles.error : styles.feedback}>
        {feedback}
      </div>
    </form>
  );
}