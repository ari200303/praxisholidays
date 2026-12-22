"use client";

import { useState } from "react";

export default function ContactForm() {
  const [notice, setNotice] = useState("");

  function prepareEmail(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Holiday enquiry from ${formData.get("name")}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.get("name")}`,
        `Email: ${formData.get("email")}`,
        `Destination: ${formData.get("destination") || "Open to ideas"}`,
        `When: ${formData.get("dates") || "Flexible"}`,
        `Travellers: ${formData.get("travellers") || "Not specified"}`,
        "",
        formData.get("message"),
      ].join("\n"),
    );

    window.location.href = `mailto:hello@praxisholidays.com?subject=${subject}&body=${body}`;
    setNotice(
      "Your email app should open with your enquiry ready to send. If it doesn’t, email hello@praxisholidays.com.",
    );
  }

  return (
    <form className="contact-form" onSubmit={prepareEmail}>
      <div className="contact-form-heading">
        <span>01 — 02 MINUTES</span>
        <h2>A few details to get us started.</h2>
      </div>
      <div className="form-grid">
        <label>
          Your name <span></span>
          <input autoComplete="name" name="name" placeholder="How should we address you?" required />
        </label>
        <label>
          Email address <span></span>
          <input autoComplete="email" name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          Where would you like to go?
          <select name="destination" defaultValue="">
            <option value="">I&apos;m open to ideas</option>
            <option>South Africa</option>
            <option>Bhutan</option>
            <option>Peru</option>
            <option>Sri Lanka</option>
            <option>Dubai</option>
            <option>Turkey</option>
            <option>Thailand</option>
            <option>Somewhere else</option>
          </select>
        </label>
        <label>
          When are you thinking?
          <input name="dates" placeholder="A month or season works" />
        </label>
        <label>
          How many travellers?
          <select name="travellers" defaultValue="">
            <option value="">Choose one</option>
            <option>Just me</option>
            <option>2 travellers</option>
            <option>3-5 travellers</option>
            <option>10 or more</option>
          </select>
        </label>
        <label className="form-message">
          What would make this trip special?
          <textarea name="message" rows="4" placeholder="A little about what you have in mind..." />
        </label>
      </div>
      <button className="button button-dark" type="submit">Send an enquiry <span aria-hidden="true">↗</span></button>
      <p className="form-privacy">Your details are only used to respond to this enquiry.</p>
      <p className="form-notice" aria-live="polite">{notice}</p>
    </form>
  );
}
