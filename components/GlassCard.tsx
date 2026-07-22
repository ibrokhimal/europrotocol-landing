import type { ReactNode } from "react";

export function GlassCard({
  children,
  className = "",
  hoverable = false,
}: {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}) {
  const hoverClasses = hoverable
    ? "transition-transform duration-300 hover:scale-[1.02] hover:border-blue-300/40 hover:shadow-blue-400/20"
    : "";

  return (
    <div
      data-testid="glass-card"
      className={`rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-blue-900/5 p-4 sm:p-6 ${hoverClasses} ${className}`}
    >
      {children}
    </div>
  );
}
