"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/common/Button";
import DemoBanner from "@/components/common/DemoBanner";
import FormField, { inputClass } from "@/components/common/FormField";
import PageHeader from "@/components/common/PageHeader";
import { simulateLogin } from "@/services/demoService";
import { useAuthStore } from "@/store/authStore";
import { isEmail, required } from "@/utils/validation";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState("demo@bristle.example");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    if (!isEmail(email) || !required(password)) {
      setError("Enter a demo email and any password. Passwords are not stored.");
      return;
    }
    const result = await simulateLogin({ email });
    login(result.user);
    setPassword("");
    router.push("/account");
  }

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Account" title="Demo login" description="Authentication is simulated. Use any password. It is not saved." />
      <DemoBanner>Demo access only. No real account is created.</DemoBanner>
      <form onSubmit={onSubmit} className="surface-card mt-6 max-w-md space-y-4 p-5">
        <FormField label="Email" id="login-email">
          <input id="login-email" className={inputClass} value={email} onChange={(event) => setEmail(event.target.value)} />
        </FormField>
        <FormField label="Password" id="login-password">
          <input id="login-password" type="password" className={inputClass} value={password} onChange={(event) => setPassword(event.target.value)} />
        </FormField>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit">Continue</Button>
        <p className="text-sm">
          Need a demo profile? <Link href="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}
