"use client";

import Button from "@/components/common/Button";
import { useCartActions } from "@/hooks/useCartActions";

export default function AddBundleButton({ bundle }) {
  const { addBundle } = useCartActions();
  return <Button onClick={() => addBundle(bundle)}>Add bundle to cart</Button>;
}
