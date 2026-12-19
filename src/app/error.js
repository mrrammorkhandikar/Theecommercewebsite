"use client";

import Button from "@/components/common/Button";

export default function Error({ reset }) {
  return (
    <div className="container-page py-16 text-center">
      <h1 className="text-4xl">Something went wrong</h1>
      <p className="mt-4 text-muted">The page could not be loaded. You can try again.</p>
      <div className="mt-6">
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  );
}
