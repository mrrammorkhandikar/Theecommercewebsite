"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/common/Button";
import DemoBanner from "@/components/common/DemoBanner";
import EmptyState from "@/components/common/EmptyState";
import FormField, { inputClass } from "@/components/common/FormField";
import PageHeader from "@/components/common/PageHeader";
import CartSummary from "@/components/cart/CartSummary";
import { commerce } from "@/config/commerce";
import { indianStates } from "@/data/india";
import { submitDemoOrder } from "@/services/demoService";
import { useHydratedStores } from "@/hooks/useHydratedStores";
import { useAccountStore } from "@/store/accountStore";
import { useCartStore } from "@/store/cartStore";
import { summariseCart } from "@/utils/pricing";
import { isEmail, isIndianPhone, isPinCode, required } from "@/utils/validation";

export default function CheckoutPage() {
  const router = useRouter();
  const hydrated = useHydratedStores();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useAccountStore((state) => state.addOrder);
  const setSubscriptions = useAccountStore((state) => state.setSubscriptions);
  const existingSubscriptions = useAccountStore((state) => state.subscriptions);
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("demo-upi");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });
  const summary = useMemo(() => summariseCart(items, shippingMethod), [items, shippingMethod]);

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!required(form.name)) nextErrors.name = "Enter the recipient name.";
    if (!isEmail(form.email)) nextErrors.email = "Enter a valid email.";
    if (!isIndianPhone(form.phone)) nextErrors.phone = "Enter a 10-digit Indian mobile number.";
    if (!required(form.address)) nextErrors.address = "Enter the delivery address.";
    if (!required(form.city)) nextErrors.city = "Enter the city.";
    if (!form.state) nextErrors.state = "Select a state.";
    if (!isPinCode(form.pin)) nextErrors.pin = "Enter a valid PIN code.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const order = await submitDemoOrder({
      items,
      summary,
      shippingMethod,
      paymentMethod,
      address: form,
    });

    addOrder({
      id: order.orderId,
      placedAt: order.placedAt,
      items,
      summary,
      address: form,
      simulated: true,
    });

    const subscriptionItems = items.filter((item) => item.purchaseType === "subscription");
    if (subscriptionItems.length) {
      setSubscriptions([
        ...subscriptionItems.map((item) => ({
          id: `${order.orderId}-${item.id}`,
          name: item.name,
          status: "active",
          amount: item.unitPrice * item.quantity,
          frequency: commerce.subscriptionIntervalLabel,
        })),
        ...existingSubscriptions,
      ]);
    }

    clearCart();
    sessionStorage.setItem("bristle-last-order", JSON.stringify(order));
    router.push(`/order-confirmation?order=${order.orderId}`);
  }

  if (!hydrated) {
    return (
      <div className="container-page py-10">
        <p className="text-muted">Loading checkout…</p>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="container-page py-10">
        <EmptyState title="Nothing to checkout" description="Add items to your cart before starting the simulated checkout." actionHref="/shop" actionLabel="Shop products" />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Checkout" title="Simulated checkout" description={commerce.demoNotice} />
      <DemoBanner>Do not enter real card numbers, UPI PINs, or other payment credentials. This form only records a demo payment method.</DemoBanner>
      <form onSubmit={onSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <section className="surface-card space-y-4 p-5">
            <h2 className="text-2xl">Contact information</h2>
            <FormField label="Full name" id="name" error={errors.name}>
              <input id="name" className={inputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </FormField>
            <FormField label="Email" id="email" error={errors.email}>
              <input id="email" className={inputClass} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </FormField>
            <FormField label="Phone" id="phone" error={errors.phone}>
              <input id="phone" className={inputClass} value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
            </FormField>
          </section>
          <section className="surface-card space-y-4 p-5">
            <h2 className="text-2xl">Indian delivery address</h2>
            <FormField label="Address" id="address" error={errors.address}>
              <input id="address" className={inputClass} value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
            </FormField>
            <FormField label="City" id="city" error={errors.city}>
              <input id="city" className={inputClass} value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
            </FormField>
            <FormField label="State" id="state" error={errors.state}>
              <select id="state" className={inputClass} value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })}>
                <option value="">Select state</option>
                {indianStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="PIN code" id="pin" error={errors.pin}>
              <input id="pin" className={inputClass} value={form.pin} onChange={(event) => setForm({ ...form, pin: event.target.value })} />
            </FormField>
          </section>
          <section className="surface-card space-y-3 p-5">
            <h2 className="text-2xl">Shipping method</h2>
            <label className="flex items-center gap-2">
              <input type="radio" checked={shippingMethod === "standard"} onChange={() => setShippingMethod("standard")} />
              Standard delivery
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" checked={shippingMethod === "express"} onChange={() => setShippingMethod("express")} />
              Express delivery
            </label>
          </section>
          <section className="surface-card space-y-3 p-5">
            <h2 className="text-2xl">Demo payment method</h2>
            <label className="flex items-center gap-2">
              <input type="radio" checked={paymentMethod === "demo-upi"} onChange={() => setPaymentMethod("demo-upi")} />
              Demo UPI
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" checked={paymentMethod === "demo-card"} onChange={() => setPaymentMethod("demo-card")} />
              Demo card
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" checked={paymentMethod === "demo-cod"} onChange={() => setPaymentMethod("demo-cod")} />
              Demo cash on delivery
            </label>
          </section>
          <Button type="submit">Place simulated order</Button>
        </div>
        <CartSummary summary={summary} />
      </form>
    </div>
  );
}
