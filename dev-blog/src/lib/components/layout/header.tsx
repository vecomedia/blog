"use client";

export type ArticleFilter = "all" | "external" | "internal";

interface HeaderProps {
  totalCount: number;
  externalCount: number;
  internalCount: number;
  activeFilter: ArticleFilter;
  onFilterChange: (filter: ArticleFilter) => void;
}

const filterButtonBase =
  "relative px-5 py-4 font-mono text-[12px] uppercase tracking-[0.25em] transition-colors";

export function Header({
  totalCount,
  externalCount,
  internalCount,
  activeFilter,
  onFilterChange,
}: HeaderProps) {
  const filters: { key: ArticleFilter; label: string; count: number }[] = [
    { key: "all", label: "All", count: totalCount },
    { key: "external", label: "External", count: externalCount },
    { key: "internal", label: "Local", count: internalCount },
  ];

  return (
    <header className="bg-primary pt-14 text-primary-foreground">
      <div className="flex flex-col justify-between gap-8 px-7 py-14 lg:flex-row lg:items-end lg:px-12 lg:py-20">
        <div>
          <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.3em] text-accent">
            Field Notes
          </p>
          <h1 className="font-display text-[clamp(3rem,7vw,6rem)] font-bold uppercase leading-[0.9] tracking-tight text-accent-foreground">
            Articles &
            <br />
            <span className="rainbow-accent text-accent">Notes</span>
          </h1>
        </div>
        <p className="max-w-xs pb-1 text-sm leading-relaxed text-primary-foreground/40 font-mono lg:text-right">
          Practical articles and external sources on frontend architecture,
          TypeScript, API integration, and development workflows.
        </p>
      </div>

      <div className="flex items-center gap-0 border-t border-white/10 px-7 lg:px-12">
        {filters.map(({ key, label, count }) => {
          const isActive = activeFilter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onFilterChange(key)}
              aria-pressed={isActive}
              className={`${filterButtonBase} ${
                isActive
                  ? "text-accent after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-accent"
                  : "text-primary-foreground/40 hover:text-primary-foreground/70"
              }`}
            >
              {label}
              <span
                className={`ml-2 ${
                  isActive ? "text-accent/70" : "text-primary-foreground/25"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
}