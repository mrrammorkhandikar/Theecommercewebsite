"use client";

import { useMemo, useState } from "react";
import Button from "@/components/common/Button";
import FormField, { inputClass } from "@/components/common/FormField";
import { indianStates } from "@/data/india";
import { businessTypes } from "@/data/wholesale";
import { submitDemoEnquiry } from "@/services/demoService";
import { isEmail, isGstinFormat, isIndianPhone, isPinCode, required } from "@/utils/validation";

const emptyBusiness = {
  companyName: "",
  contactPerson: "",
  email: "",
  phone: "",
  gstin: "",
  businessType: "",
  address: "",
  city: "",
  state: "",
  pin: "",
  requirements: "",
  recurring: false,
};

function validateBusiness(form) {
  const errors = {};
  if (!required(form.companyName)) errors.companyName = "Enter the company name.";
  if (!required(form.contactPerson)) errors.contactPerson = "Enter a contact person.";
  if (!isEmail(form.email)) errors.email = "Enter a business email.";
  if (!isIndianPhone(form.phone)) errors.phone = "Enter a 10-digit Indian mobile number.";
  if (!form.businessType) errors.businessType = "Select a business type.";
  if (!required(form.address)) errors.address = "Enter the business address.";
  if (!required(form.city)) errors.city = "Enter the city.";
  if (!form.state) errors.state = "Select a state.";
  if (!isPinCode(form.pin)) errors.pin = "Enter a valid 6-digit PIN code.";
  if (!isGstinFormat(form.gstin)) errors.gstin = "Enter a GSTIN in the expected format, or leave it blank.";
  return errors;
}

export function BusinessRegisterForm() {
  const [form, setForm] = useState(emptyBusiness);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validateBusiness(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const response = await submitDemoEnquiry("BIZ", form);
    setResult(`Demo registration received. Reference ${response.referenceId}. No GSTIN or business record was verified.`);
  }

  return (
    <BusinessForm
      form={form}
      setForm={setForm}
      errors={errors}
      result={result}
      onSubmit={onSubmit}
      submitLabel="Submit demo registration"
    />
  );
}

export function QuoteRequestForm({ products, initialProduct = "", initialQty = "" }) {
  const [form, setForm] = useState({
    ...emptyBusiness,
    productSlug: initialProduct,
    quantity: initialQty || "",
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState("");
  const selected = useMemo(() => products.find((product) => product.slug === form.productSlug), [products, form.productSlug]);

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validateBusiness(form);
    if (!form.productSlug) nextErrors.productSlug = "Select a product.";
    if (!form.quantity || Number(form.quantity) < (selected?.minOrderQuantity || 1)) {
      nextErrors.quantity = `Enter a quantity of at least ${selected?.minOrderQuantity || 1}.`;
    }
    if (!required(form.requirements)) nextErrors.requirements = "Describe the product requirements.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const response = await submitDemoEnquiry("RFQ", form);
    setResult(`Demo quotation request received. Reference ${response.referenceId}. No commercial quote was issued.`);
  }

  return (
    <form onSubmit={onSubmit} className="surface-card space-y-4 p-5">
      <BusinessFields form={form} setForm={setForm} errors={errors} />
      <FormField label="Product" id="quote-product" error={errors.productSlug}>
        <select id="quote-product" className={inputClass} value={form.productSlug} onChange={(event) => setForm({ ...form, productSlug: event.target.value })}>
          <option value="">Select a product</option>
          {products.map((product) => (
            <option key={product.id} value={product.slug}>
              {product.name}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="Quantity" id="quote-qty" error={errors.quantity}>
        <input id="quote-qty" type="number" className={inputClass} value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} />
      </FormField>
      <FormField label="Product requirements" id="quote-req" error={errors.requirements}>
        <textarea id="quote-req" className={`${inputClass} min-h-28`} value={form.requirements} onChange={(event) => setForm({ ...form, requirements: event.target.value })} />
      </FormField>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.recurring} onChange={(event) => setForm({ ...form, recurring: event.target.checked })} />
        This is a recurring business supply enquiry
      </label>
      <Button type="submit">Submit demo quotation request</Button>
      {result ? <p className="text-sm text-muted">{result}</p> : null}
    </form>
  );
}

function BusinessForm({ form, setForm, errors, result, onSubmit, submitLabel }) {
  return (
    <form onSubmit={onSubmit} className="surface-card space-y-4 p-5">
      <BusinessFields form={form} setForm={setForm} errors={errors} />
      <FormField label="Product requirements" id="biz-req" error={errors.requirements}>
        <textarea id="biz-req" className={`${inputClass} min-h-28`} value={form.requirements} onChange={(event) => setForm({ ...form, requirements: event.target.value })} />
      </FormField>
      <Button type="submit">{submitLabel}</Button>
      {result ? <p className="text-sm text-muted">{result}</p> : null}
    </form>
  );
}

function BusinessFields({ form, setForm, errors }) {
  return (
    <>
      <FormField label="Company name" id="company" error={errors.companyName}>
        <input id="company" className={inputClass} value={form.companyName} onChange={(event) => setForm({ ...form, companyName: event.target.value })} />
      </FormField>
      <FormField label="Contact person" id="person" error={errors.contactPerson}>
        <input id="person" className={inputClass} value={form.contactPerson} onChange={(event) => setForm({ ...form, contactPerson: event.target.value })} />
      </FormField>
      <FormField label="Business email" id="biz-email" error={errors.email}>
        <input id="biz-email" className={inputClass} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
      </FormField>
      <FormField label="Phone number" id="biz-phone" error={errors.phone}>
        <input id="biz-phone" className={inputClass} value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
      </FormField>
      <FormField label="GSTIN (optional, format check only)" id="gstin" error={errors.gstin}>
        <input id="gstin" className={inputClass} value={form.gstin} onChange={(event) => setForm({ ...form, gstin: event.target.value.toUpperCase() })} />
      </FormField>
      <FormField label="Business type" id="biz-type" error={errors.businessType}>
        <select id="biz-type" className={inputClass} value={form.businessType} onChange={(event) => setForm({ ...form, businessType: event.target.value })}>
          <option value="">Select type</option>
          {businessTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.label}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="Business address" id="biz-address" error={errors.address}>
        <input id="biz-address" className={inputClass} value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
      </FormField>
      <FormField label="City" id="biz-city" error={errors.city}>
        <input id="biz-city" className={inputClass} value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
      </FormField>
      <FormField label="State" id="biz-state" error={errors.state}>
        <select id="biz-state" className={inputClass} value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })}>
          <option value="">Select state</option>
          {indianStates.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="PIN code" id="biz-pin" error={errors.pin}>
        <input id="biz-pin" className={inputClass} value={form.pin} onChange={(event) => setForm({ ...form, pin: event.target.value })} />
      </FormField>
    </>
  );
}
