"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import FormField, { inputClass } from "@/components/common/FormField";
import { submitDemoEnquiry } from "@/services/demoService";
import { isEmail, required } from "@/utils/validation";

export default function DemoContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!required(form.name)) nextErrors.name = "Enter your name.";
    if (!isEmail(form.email)) nextErrors.email = "Enter a valid email.";
    if (!required(form.message)) nextErrors.message = "Enter a message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const response = await submitDemoEnquiry("CONTACT", form);
    setResult(`Demo message recorded. Reference ${response.referenceId}. No email was sent.`);
  }

  return (
    <form onSubmit={onSubmit} className="surface-card space-y-4 p-5">
      <FormField label="Name" id="contact-name" error={errors.name}>
        <input id="contact-name" className={inputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
      </FormField>
      <FormField label="Email" id="contact-email" error={errors.email}>
        <input id="contact-email" className={inputClass} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
      </FormField>
      <FormField label="Message" id="contact-message" error={errors.message}>
        <textarea id="contact-message" className={`${inputClass} min-h-32`} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
      </FormField>
      <Button type="submit">Send demo message</Button>
      {result ? <p className="text-sm text-muted">{result}</p> : null}
    </form>
  );
}
