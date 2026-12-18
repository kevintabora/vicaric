"use client";
import { useState } from "react";
import f from "../content/form.json";
export default function Form({ email }) {
  const [status, set] = useState("");
  async function send(e) {
    e.preventDefault();
    if (status === "busy") return;
    let data = Object.fromEntries(new FormData(e.currentTarget));
    set("busy");
    try {
      let res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }),
        body = await res.json();
      set(
        res.ok && body.sent
          ? "sent"
          : body.test
            ? "Development check passed. No email sent."
            : body.error || f.error.split(" If")[0],
      );
    } catch {
      set(f.error.split(" If")[0]);
    }
  }
  return (
    <div aria-live="polite">
      {status === "sent" ? (
        <>
          <h2>{f.success}</h2>
          <p>{f.thanks}</p>
        </>
      ) : (
        <form onSubmit={send}>
          <h2>{f.title}</h2>
          <p>{f.intro}</p>
          {[
            ["name", "Full name", "name"],
            ["email", "Work email address", "email"],
            ["organization", "Organization", "organization"],
            ["title", "Job title", "organization-title"],
            ["phone", "Contact number", "tel"],
          ].map(([key, label, auto], i) => (
            <label key={key}>
              {label}
              {i > 1 ? " (optional)" : ""}
              <input
                name={key}
                type={i === 1 ? "email" : i === 4 ? "tel" : "text"}
                autoComplete={auto}
                required={i < 2}
                maxLength={200}
                pattern={
                  i === 1
                    ? "[^@\\s]+@[^@\\s]+[.][^@\\s]+"
                    : i === 0
                      ? ".*\\S.*"
                      : undefined
                }
              />
            </label>
          ))}
          <input hidden name="website" autoComplete="off" />
          <label>
            Area of interest
            <select name="area" required>
              <option value="">Select an area</option>
              {f.areas.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Message
            <textarea
              rows={6}
              name="message"
              placeholder={f.placeholder}
              required
              maxLength={4000}
            />
          </label>
          <p>{f.warning}</p>
          <label>
            <input type="checkbox" required name="consent" />{" "}
            {f.consent.split("Privacy Notice")[0]}
            <a href="/privacy" target="_blank">
              Privacy Notice
            </a>
            {f.consent.split("Privacy Notice")[1]}
          </label>
          <button className="btn" disabled={status === "busy"}>
            {status === "busy" ? f.loading : f.submit}
          </button>
          {status && status !== "busy" && (
            <p role="alert">
              {status} {email && <a href={"mailto:" + email}>{email}</a>}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
