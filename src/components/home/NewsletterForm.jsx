"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import { isEmail } from "@/utils/validation";
import { submitDemoEnquiry } from "@/services/demoService";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    if (!isEmail(email)) {
      setMessage("Enter a valid email address.");
      return;
    }
    const result = await submitDemoEnquiry("NEWS", { email });
    setMessage(`Demo subscription saved. Reference ${result.referenceId}. No email was sent.`);
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        className="min-h-11 flex-1 rounded-[var(--radius-sm)] border border-border bg-surface px-3"
      />
      <Button type="submit">Preview subscribe</Button>
      {message ? <p className="text-sm text-muted sm:basis-full">{message}</p> : null}
    </form>
  );
}
