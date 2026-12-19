"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import EmptyState from "@/components/common/EmptyState";
import FormField, { inputClass } from "@/components/common/FormField";
import PageHeader from "@/components/common/PageHeader";
import AccountNav from "@/components/account/AccountNav";
import RequireDemoAuth from "@/components/account/RequireDemoAuth";
import { indianStates } from "@/data/india";
import { useAccountStore } from "@/store/accountStore";
import { isPinCode, required } from "@/utils/validation";

export default function AccountAddressesPage() {
  const addresses = useAccountStore((state) => state.addresses);
  const addAddress = useAccountStore((state) => state.addAddress);
  const removeAddress = useAccountStore((state) => state.removeAddress);
  const [form, setForm] = useState({ label: "Home", address: "", city: "", state: "", pin: "" });
  const [error, setError] = useState("");

  function onSubmit(event) {
    event.preventDefault();
    if (!required(form.address) || !required(form.city) || !form.state || !isPinCode(form.pin)) {
      setError("Enter a complete Indian address with a valid PIN code.");
      return;
    }
    addAddress(form);
    setForm({ label: "Home", address: "", city: "", state: "", pin: "" });
    setError("");
  }

  return (
    <RequireDemoAuth>
      <div className="container-page py-10">
        <PageHeader eyebrow="Account" title="Addresses" description="Addresses are stored locally for this demonstration." />
        <AccountNav />
        <form onSubmit={onSubmit} className="surface-card mb-8 max-w-xl space-y-4 p-5">
          <FormField label="Label" id="addr-label">
            <input id="addr-label" className={inputClass} value={form.label} onChange={(event) => setForm({ ...form, label: event.target.value })} />
          </FormField>
          <FormField label="Address" id="addr-line">
            <input id="addr-line" className={inputClass} value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
          </FormField>
          <FormField label="City" id="addr-city">
            <input id="addr-city" className={inputClass} value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
          </FormField>
          <FormField label="State" id="addr-state">
            <select id="addr-state" className={inputClass} value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })}>
              <option value="">Select state</option>
              {indianStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="PIN code" id="addr-pin">
            <input id="addr-pin" className={inputClass} value={form.pin} onChange={(event) => setForm({ ...form, pin: event.target.value })} />
          </FormField>
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          <Button type="submit">Save demo address</Button>
        </form>
        {!addresses.length ? (
          <EmptyState title="No saved addresses" description="Add a demonstration address using the form above." />
        ) : (
          <ul className="space-y-3">
            {addresses.map((address) => (
              <li key={address.id} className="surface-card flex items-start justify-between gap-4 p-4">
                <div>
                  <p className="font-semibold">{address.label}</p>
                  <p className="text-sm text-muted">
                    {address.address}, {address.city}, {address.state} {address.pin}
                  </p>
                </div>
                <button type="button" className="text-sm text-danger" onClick={() => removeAddress(address.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </RequireDemoAuth>
  );
}
