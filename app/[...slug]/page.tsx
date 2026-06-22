import Link from "next/link";
import { ArrowLeft, Hammer } from "lucide-react";
import { NAV } from "@/lib/constants";

export default function ModulePlaceholder({
  params,
}: {
  params: { slug: string[] };
}) {
  const href = "/" + params.slug.join("/");
  const item = NAV.find((n) => n.href === href);
  const Icon = item?.icon ?? Hammer;
  const label =
    item?.label ??
    params.slug
      .join(" ")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="max-w-md rounded-2xl border border-white/[0.07] bg-panel p-8 text-center shadow-card">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-surface">
          <Icon className="h-7 w-7 text-accent" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-semibold text-ink">
          {label}
        </h1>
        <p className="mt-2 text-sm text-muted">
          This module is part of a later phase of the build. We&rsquo;re shipping
          the demo phase by phase — the Command Center is live now.
        </p>
        <Link
          href="/command-center"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-soft"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Command Center
        </Link>
      </div>
    </div>
  );
}
