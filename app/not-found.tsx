import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-base-deep px-6">
      <div className="w-full max-w-sm rounded-panel border border-hairline bg-panel p-7">
        <p className="font-mono text-[11px] text-ink-faint">Error 404</p>
        <h1 className="mt-2 text-[20px] font-medium leading-tight text-ink-primary">
          This page does not exist
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary">
          The address may be mistyped, or the page has moved. Everything else is
          one click away.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-9 items-center rounded-control border border-hairline px-3 text-[13px] text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary"
        >
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
