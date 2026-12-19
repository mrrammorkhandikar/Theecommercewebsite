import Button from "@/components/common/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container-page py-16 text-center">
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-4 text-muted">The page you requested is not part of this demonstration storefront.</p>
      <div className="mt-6">
        <Button href="/">Return home</Button>
      </div>
    </div>
  );
}
