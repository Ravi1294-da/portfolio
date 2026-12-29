// Simple left-to-right process flow drawn with inline SVG + HTML/CSS.
// Contains no data: only step labels. Stacks vertically on small screens.

export type IconName = "database" | "document" | "gear" | "code" | "chart" | "check" | "envelope" | "user" | "window";

export type FlowStep = { label: string; sub?: string; icon: IconName };

const ACCENT = "#FFC627";

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: ACCENT,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
          <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        </svg>
      );
    case "document":
      return (
        <svg {...common}>
          <path d="M6 2h8l5 5v15H6z" />
          <path d="M14 2v5h5" />
          <path d="M9 13h7M9 17h7" />
        </svg>
      );
    case "gear":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <circle cx="12" cy="12" r="6.5" />
          <path d="M12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22M4.9 4.9l2.5 2.5M16.6 16.6l2.5 2.5M4.9 19.1l2.5-2.5M16.6 7.4l2.5-2.5" />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M5 20v-6M11 20V6M17 20v-10" />
          <path d="M3 21h18" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8 12.5l3 3 5-6" />
        </svg>
      );
    case "envelope":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
      );
    case "window":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
        </svg>
      );
  }
}

function Arrow() {
  // Points right on large screens; rotated to point down when the flow is stacked.
  return (
    <span className="flex items-center justify-center shrink-0 py-0.5 lg:px-0.5 lg:py-0" aria-hidden="true">
      <svg
        className="w-5 h-5 rotate-90 lg:rotate-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#a1a1aa"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export function FlowDiagram({ title, steps }: { title: string; steps: FlowStep[] }) {
  const ariaLabel = `Process diagram for ${title}. Steps in order: ${steps
    .map((s) => (s.sub ? `${s.label} (${s.sub})` : s.label))
    .join(", then ")}.`;

  return (
    <figure className="m-0">
      <div
        role="img"
        aria-label={ariaLabel}
        className="flex flex-col lg:flex-row lg:items-stretch gap-1 rounded-xl border border-zinc-800 bg-black/30 p-4"
      >
        {steps.map((step, i) => (
          <div key={step.label} className="flex flex-col lg:flex-row lg:flex-1 lg:min-w-0 items-stretch gap-1">
            <div className="flex-1 min-w-0 flex flex-row lg:flex-col items-center gap-3 lg:gap-2 rounded-lg border border-zinc-700 bg-zinc-900/80 px-3 py-3 text-left lg:text-center">
              <span className="shrink-0">
                <Icon name={step.icon} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-snug text-zinc-100">{step.label}</span>
                {step.sub && <span className="block text-xs leading-snug text-zinc-400 mt-0.5">{step.sub}</span>}
              </span>
            </div>
            {i < steps.length - 1 && <Arrow />}
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-xs font-mono tracking-widest uppercase text-zinc-400">How it works</figcaption>
    </figure>
  );
}
