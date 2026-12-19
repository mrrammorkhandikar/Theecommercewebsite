import Button from "@/components/common/Button";

export default function EmptyState({ title, description, actionHref, actionLabel }) {
  return (
    <div className="surface-card px-6 py-12 text-center">
      <h2 className="text-2xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-muted">{description}</p>
      {actionHref ? (
        <div className="mt-6">
          <Button href={actionHref}>{actionLabel}</Button>
        </div>
      ) : null}
    </div>
  );
}
