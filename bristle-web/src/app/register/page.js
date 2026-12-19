"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/common/Button";
import DemoBanner from "@/components/common/DemoBanner";
import FormField, { inputClass } from "@/components/common/FormField";
import PageHeader from "@/components/common/PageHeader";
import { simulateLogin } from "@/services/demoService";
import { useAuthStore } from "@/store/authStore";
import { isEmail, required } from "@/utils/validation";

export default function RegisterPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    if (!required(form.name) || !isEmail(form.email) || !required(form.password)) {
      setError("Enter a name, email, and any password. Passwords are not stored.");
      return;
    }
    const result = await simulateLogin({ email: form.email, name: form.name });
    login(result.user);
    setForm({ ...form, password: "" });
    router.push("/account");
  }

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Account" title="Demo registration" description="This creates a local demo session only." />
      <DemoBanner>Passwords are discarded after submit and are never written to local storage.</DemoBanner>
      <form onSubmit={onSubmit} className="surface-card mt-6 max-w-md space-y-4 p-5">
        <FormField label="Name" id="reg-name">
          <input id="reg-name" className={inputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </FormField>
        <FormField label="Email" id="reg-email">
          <input id="reg-email" className={inputClass} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        </FormField>
        <FormField label="Password" id="reg-password">
          <input id="reg-password" type="password" className={inputClass} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        </FormField>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit">Create demo session</Button>
      </form>
    </div>
  );
}
