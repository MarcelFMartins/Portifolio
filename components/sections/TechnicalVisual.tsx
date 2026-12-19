
const steps: { n: string; label: string; call: string; done: boolean }[] = [
  { n: "01", label: "PLAN", call: "ai.spec(problem)", done: true },
  { n: "02", label: "BUILD", call: "fullstack.ship()", done: true },
  { n: "03", label: "VALIDATE", call: "tests · review", done: true },
  { n: "04", label: "DEPLOY", call: "vps · dokploy · mcp", done: false },
];

/** Corner registration marks around a technical panel. */
function Corners() {
  const c = "absolute h-2.5 w-2.5 border-silver";
  return (
    <span aria-hidden="true">
      <span className={`${c} -left-1.5 -top-1.5 border-l border-t`} />
      <span className={`${c} -right-1.5 -top-1.5 border-r border-t`} />
      <span className={`${c} -bottom-1.5 -left-1.5 border-b border-l`} />
      <span className={`${c} -bottom-1.5 -right-1.5 border-b border-r`} />
    </span>
  );
}

/**
 * Hero side composition: a small "system pipeline" readout. Purely decorative (aria-hidden),
 * built from text and hairlines — no images, no canvas.
 */
export default function TechnicalVisual({ status }: { status: string }) {
  return (
    <div aria-hidden="true" className="relative w-full max-w-[380px] select-none font-mono text-[0.6875rem] leading-none text-fg-2">
      <div className="intro-fade mb-3 flex items-center justify-between px-1 text-muted" style={{ "--i": 3 } as React.CSSProperties}>
        <span>[ AI · CORE ]</span>
        <span>26°13′S 51°05′W</span>
      </div>

      <div className="intro relative rounded-[14px] border border-line bg-surface/80 p-5" style={{ "--i": 3 } as React.CSSProperties}>
        <Corners />
        <div className="flex items-center justify-between pb-4">
          <span className="tracking-[0.12em] text-fg">SYS / PIPELINE</span>
          <span className="text-muted">v26.12</span>
        </div>
        <div className="rule intro-line" style={{ "--i": 4 } as React.CSSProperties} />

        <ol className="py-3">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="intro grid grid-cols-[22px_70px_1fr_12px] items-center gap-2 py-[7px]"
              style={{ "--i": 5 + i } as React.CSSProperties}
            >
              <span className="text-muted">{s.n}</span>
              <span className="tracking-[0.1em] text-fg">{s.label}</span>
              <span className="truncate">
                <span className="text-muted">▸ </span>
                {s.call}
              </span>
              {s.done ? (
                <span className="justify-self-end text-fg">✓</span>
              ) : (
                <span className="live-dot justify-self-end" />
              )}
            </li>
          ))}
        </ol>

        <div className="rule" />

        <pre className="intro mt-4 overflow-hidden whitespace-pre text-[0.6875rem] leading-[1.7]" style={{ "--i": 9 } as React.CSSProperties}>
          <span className="text-muted">{"// solution.ts"}</span>
          {"\n"}
          <span className="text-fg">const</span>
          {" solution = "}
          <span className="text-fg">await</span>
          {" ai\n  .understand(problem)\n  .design().build().validate()"}
          <span className="caret ml-0.5 inline-block h-3 w-[6px] translate-y-[2px] bg-fg" />
        </pre>
      </div>

      <div className="intro-fade mt-3 flex items-center justify-between gap-4 whitespace-nowrap px-1" style={{ "--i": 10 } as React.CSSProperties}>
        <span className="flex items-center gap-2">
          <span className="live-dot" />
          <span className="uppercase tracking-[0.12em]">status: {status}</span>
        </span>
        <span className="text-silver">full stack · ai</span>
      </div>
    </div>
  );
}

/** Compact one-line version for small screens. */
export function TechnicalStrip() {
  return (
    <div aria-hidden="true" className="intro relative select-none rounded-[12px] border border-line bg-surface/70 px-4 py-3 font-mono text-[0.625rem] tracking-[0.1em] text-fg-2" style={{ "--i": 6 } as React.CSSProperties}>
      <div className="flex items-center justify-between gap-3">
        {steps.map((s, i) => (
          <span key={s.n} className="flex items-center gap-2">
            <span className={i === steps.length - 1 ? "text-fg" : ""}>{s.label}</span>
            {i < steps.length - 1 && <span className="h-px w-3 bg-line-strong xs:w-5" />}
          </span>
        ))}
      </div>
    </div>
  );
}
