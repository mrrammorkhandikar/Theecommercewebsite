function createReference(prefix) {
  const stamp = Date.now().toString().slice(-8);
  return `${prefix}-${stamp}`;
}

export async function submitDemoOrder(payload) {
  return {
    ok: true,
    simulated: true,
    orderId: createReference("DEMO-ORD"),
    placedAt: new Date().toISOString(),
    payload,
  };
}

export async function submitDemoEnquiry(type, payload) {
  return {
    ok: true,
    simulated: true,
    referenceId: createReference(type),
    submittedAt: new Date().toISOString(),
    payload,
  };
}

export async function simulateLogin({ email, name }) {
  return {
    ok: true,
    simulated: true,
    user: {
      email,
      name: name || email.split("@")[0],
    },
  };
}
