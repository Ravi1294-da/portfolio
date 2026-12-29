// Illustrative mock-ups only. All numbers are made up. No real student data is shown.
export type SampleKind = "dashboard" | "app" | "email";

const Y = "#FFC627";

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="m-0">
      <div className="rounded-xl border border-zinc-700 bg-zinc-950 overflow-hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-zinc-800 bg-zinc-900">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="ml-3 text-[10px] font-mono text-zinc-400 truncate">{title}</span>
        </div>
        <div className="p-4">{children}</div>
      </div>
      <figcaption className="mt-2 text-[11px] font-mono text-zinc-400">
        * These are not real numbers. Sample, illustrative data only.
      </figcaption>
    </figure>
  );
}

function Dashboard() {
  const bars = [38, 52, 47, 64, 58, 72, 80];
  return (
    <Frame title="Admissions Dashboard (sample)">
      <div className="grid grid-cols-3 gap-2 mb-3">
        {["Applications", "Admits", "Enrolled"].map((k, i) => (
          <div key={k} className="rounded-lg border border-zinc-800 bg-zinc-900 p-2">
            <div className="text-[10px] text-zinc-400">{k}</div>
            <div className="text-lg font-bold" style={{ color: Y }}>{["12,345", "8,120", "5,430"][i]}</div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 300 110" className="w-full" role="img" aria-label="Sample bar chart with made-up values">
        {bars.map((h, i) => (
          <rect key={i} x={12 + i * 40} y={100 - h} width="26" height={h} rx="3" fill={Y} opacity={0.35 + i * 0.09} />
        ))}
        <line x1="6" y1="100" x2="294" y2="100" stroke="#3f3f46" />
      </svg>
      <div className="flex gap-2 mt-2">
        {["All schools", "Term", "Level"].map((f) => (
          <span key={f} className="text-[10px] font-mono px-2 py-0.5 rounded border border-zinc-700 text-zinc-400">{f} ▾</span>
        ))}
      </div>
    </Frame>
  );
}

function App() {
  return (
    <Frame title="Staff Tool (sample)">
      <div className="space-y-2">
        {["Input file", "Template", "Access code"].map((f) => (
          <div key={f}>
            <div className="text-[10px] text-zinc-400 mb-1">{f}</div>
            <div className="h-6 rounded border border-zinc-700 bg-zinc-900" />
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-xs font-bold px-3 py-1 rounded" style={{ background: Y, color: "#121212" }}>Run</span>
          <span className="text-[11px] text-zinc-400">Validated: 450 of 450 rows OK (sample)</span>
        </div>
        <div className="h-2 rounded bg-zinc-800 overflow-hidden"><div className="h-full w-full" style={{ background: Y }} /></div>
      </div>
    </Frame>
  );
}

function Email() {
  return (
    <Frame title="Inbox (sample)">
      <div className="space-y-2 text-[11px]">
        <div className="text-zinc-400">From: Reports &lt;reports@example.edu&gt;</div>
        <div className="text-white font-semibold">Weekly Dashboard Report</div>
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-3 flex items-center gap-3">
          <span className="text-xs font-bold px-2 py-1 rounded bg-red-500/80 text-white">PDF</span>
          <div>
            <div className="text-zinc-200">Dashboard_Report.pdf</div>
            <div className="text-zinc-400">Sent automatically on schedule</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function SampleScreen({ kind }: { kind: SampleKind }) {
  return kind === "dashboard" ? <Dashboard /> : kind === "app" ? <App /> : <Email />;
}
