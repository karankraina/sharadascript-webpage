export function PageHeader({ title, native, children }: { title: string; native?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 space-y-3">
      <h1 className="flex flex-wrap items-baseline gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
        {native && <span className="sharada text-3xl font-normal text-accent sm:text-4xl">{native}</span>}
      </h1>
      {children && <div className="max-w-3xl text-lg text-muted">{children}</div>}
    </div>
  );
}
