import { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`container-px mx-auto max-w-7xl py-20 lg:py-28 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-matcha px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground">
      <span className="h-2 w-2 rounded-full bg-foreground" />
      {children}
    </div>
  );
}
