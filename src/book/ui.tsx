import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export const fa = (v: string | number) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** ترتیب ورود عناصر در انیمیشن */
export const d = (i: number) => ({ "--i": i }) as CSSProperties;

/* ---------------- آیکون‌های متحرک ---------------- */
const P: Record<string, ReactNode> = {
  mountain: <><path pathLength={1} d="M4 40 18 16l8 13 5-8 13 19z" /><circle pathLength={1} cx="35" cy="11" r="4" className="a-pulse" /></>,
  book: <><path pathLength={1} d="M24 12C19 8 12 8 6 10v28c6-2 13-2 18 2 5-4 12-4 18-2V10c-6-2-13-2-18 2z" /><path pathLength={1} d="M24 12v28" /></>,
  shield: <><path pathLength={1} d="M24 5 40 11v12c0 10-7 17-16 20C15 40 8 33 8 23V11z" /><path pathLength={1} d="m17 23 5 5 10-11" className="a-pulse" /></>,
  flag: <><path pathLength={1} d="M11 43V6" /><path pathLength={1} d="M11 8c9-5 17 6 28 1v18c-11 5-19-6-28-1" className="a-wave" /></>,
  globe: <><circle pathLength={1} cx="24" cy="24" r="18" /><path pathLength={1} d="M6 24h36M24 6c-11 11-11 25 0 36M24 6c11 11 11 25 0 36" /></>,
  target: <><circle pathLength={1} cx="24" cy="24" r="17" /><circle pathLength={1} cx="24" cy="24" r="9" className="a-pulse" /><path pathLength={1} d="M24 2v10M24 36v10M2 24h10M36 24h10" /></>,
  letter: <><path pathLength={1} d="M6 12h36v25H6z" /><path pathLength={1} d="m6 13 18 14 18-14" className="a-float" /></>,
  mic: <><path pathLength={1} d="M18 12a6 6 0 0 1 12 0v12a6 6 0 0 1-12 0z" /><path pathLength={1} d="M11 23c0 18 26 18 26 0M24 37v7M16 44h16" /></>,
  heart: <path pathLength={1} d="M24 41S6 31 6 18c0-10 13-13 18-4 5-9 18-6 18 4 0 13-18 23-18 23z" className="a-beat" />,
  star: <path pathLength={1} d="m24 5 5.6 12 13 1.6-9.6 9 2.6 13L24 34l-11.6 6.600 2.600-13-9.600-9 13-1.600z" className="a-spin" />,
  people: <><circle pathLength={1} cx="17" cy="16" r="7" /><circle pathLength={1} cx="34" cy="19" r="5" /><path pathLength={1} d="M4 40c1-18 25-18 26 0M31 30c8-2 13 3 13 10" /></>,
  bolt: <path pathLength={1} d="M27 4 10 27h12l-3 17 19-25H25z" className="a-pulse" />,
  clock: <><circle pathLength={1} cx="24" cy="24" r="18" /><path pathLength={1} d="M24 13v11l8 5" className="a-spin" /></>,
  feather: <><path pathLength={1} d="M10 40C12 20 24 8 42 6c-1 19-11 30-28 30" className="a-float" /><path pathLength={1} d="M6 44 30 18" /></>,
  bulb: <><path pathLength={1} d="M17 32c-12-9-7-27 7-27s19 18 7 27v5H17zM19 43h10" /><path pathLength={1} d="M20 20l4 5 4-5M24 25v10" className="a-pulse" /></>,
  compass: <><circle pathLength={1} cx="24" cy="24" r="19" /><path pathLength={1} d="m31 15-5 12-10 6 5-12z" className="a-spin" /></>,
  key: <><circle pathLength={1} cx="33" cy="15" r="9" /><path pathLength={1} d="M26 21 7 40v4h8v-5h5v-5l12-7" /></>,
  scale: <><path pathLength={1} d="M24 7v35M13 42h22M8 13h32" /><path pathLength={1} d="m12 13-7 14c2 6 12 6 14 0zM36 13l-7 14c2 6 12 6 14 0z" className="a-float" /></>,
  rocket: <><path pathLength={1} d="M19 30c2-14 9-22 23-24-1 13-9 21-24 23M19 30l-7-4 7-8h8M19 30l4 7 8-7v-8" className="a-float" /><path pathLength={1} d="M6 42l8-8" /></>,
  home: <><path pathLength={1} d="M6 22 24 7l18 15M11 19v23h26V19" /><path pathLength={1} d="M20 42V29h8v13" /></>,
};

export function Icon({ n, size = 38 }: { n: keyof typeof P | string; size?: number }) {
  return (
    <svg className="ic" width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {P[n]}
    </svg>
  );
}

/* ---------------- نقش هندسی ---------------- */
export function Rosette({ className = "" }: { className?: string }) {
  return (
    <svg className={"rosette " + className} viewBox="0 0 200 200" fill="none" stroke="currentColor" aria-hidden>
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 45} 100 100)`}>
          <rect x="62" y="62" width="76" height="76" strokeWidth=".7" />
          <path d="M100 6 112 38 100 58 88 38z" strokeWidth=".9" />
          <circle cx="100" cy="24" r="2.5" />
        </g>
      ))}
      <circle cx="100" cy="100" r="54" strokeWidth=".6" />
      <circle cx="100" cy="100" r="96" strokeWidth=".6" strokeDasharray="2 5" />
    </svg>
  );
}

/* ---------------- اجزای متن ---------------- */
export function Head({ icon, kicker, title }: { icon: string; kicker: string; title: string }) {
  return (
    <header className="phead rv" style={d(0)}>
      <span className="badge"><Icon n={icon} size={34} /></span>
      <div>
        <div className="kicker">{kicker}</div>
        <h2>{title}</h2>
      </div>
    </header>
  );
}

export const Lead = ({ children, i = 1 }: { children: ReactNode; i?: number }) => <p className="lead rv" style={d(i)}>{children}</p>;
export const T = ({ children, i = 2 }: { children: ReactNode; i?: number }) => <p className="rv" style={d(i)}>{children}</p>;
export const H = ({ children, i = 3 }: { children: ReactNode; i?: number }) => <h3 className="rv" style={d(i)}>{children}</h3>;

export function Slang({ children, i = 5 }: { children: ReactNode; i?: number }) {
  return (
    <aside className="slang rv" style={d(i)}>
      <span className="slang-tag">به زبان خودمونی</span>
      <p>{children}</p>
    </aside>
  );
}

export function Keys({ items, i = 6, title = "نکات کلیدی" }: { items: ReactNode[]; i?: number; title?: string }) {
  return (
    <section className="keys rv" style={d(i)}>
      <h4><Icon n="key" size={24} /> {title}</h4>
      <ul>{items.map((t, k) => <li key={k}>{t}</li>)}</ul>
    </section>
  );
}

export function Quote({ children, by, i = 4 }: { children: ReactNode; by?: string; i?: number }) {
  return (
    <blockquote className="quote rv" style={d(i)}>
      <p>{children}</p>
      {by && <cite>— {by}</cite>}
    </blockquote>
  );
}

export function Table({ head, rows, i = 3 }: { head: string[]; rows: ReactNode[][]; i?: number }) {
  return (
    <div className="tbl rv" style={d(i)}>
      <table>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function Flow({ steps, i = 3 }: { steps: { t: string; s?: string; kind?: "start" | "ask" | "end" }[]; i?: number }) {
  return (
    <div className="flow">
      {steps.map((st, k) => (
        <div key={k} className="flow-item rv" style={d(i + k)}>
          <div className={"node " + (st.kind ?? "")}>
            <b>{st.t}</b>
            {st.s && <small>{st.s}</small>}
          </div>
          {k < steps.length - 1 && <span className="arrow" />}
        </div>
      ))}
    </div>
  );
}

export function Timeline({ items, i = 2 }: { items: [string, string, string?][]; i?: number }) {
  return (
    <ol className="timeline">
      {items.map(([y, t, s], k) => (
        <li key={k} className="rv" style={d(i + k)}>
          <span className="yr">{y}</span>
          <div><b>{t}</b>{s && <small>{s}</small>}</div>
        </li>
      ))}
    </ol>
  );
}

export function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || !document.documentElement.classList.contains("motion")) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    const done = () => { cancelAnimationFrame(raf); setV(to); };
    window.addEventListener("beforeprint", done);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("beforeprint", done); };
  }, [to]);
  return <span ref={ref}>{fa(v)}{suffix}</span>;
}

export function Stats({ items, i = 2 }: { items: { n: number; suf?: string; label: string; icon: string }[]; i?: number }) {
  return (
    <div className="stats">
      {items.map((s, k) => (
        <div key={k} className="stat rv" style={d(i + k)}>
          <Icon n={s.icon} size={32} />
          <strong><Count to={s.n} suffix={s.suf} /></strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Bars({ title, data, max, unit = "", i = 3, note }: { title: string; data: [string, number][]; max?: number; unit?: string; i?: number; note?: string }) {
  const m = max ?? Math.max(...data.map((x) => x[1]));
  return (
    <figure className="chart rv" style={d(i)}>
      <figcaption>{title}</figcaption>
      {data.map(([l, v], k) => (
        <div className="bar" key={k}>
          <span className="bl">{l}</span>
          <span className="bt"><i style={{ width: `${(v / m) * 100}%`, ...d(k) }} /></span>
          <span className="bv">{fa(v)} {unit}</span>
        </div>
      ))}
      {note && <div className="note">{note}</div>}
    </figure>
  );
}

export function Donut({ title, data, center, i = 3 }: { title: string; data: [string, number][]; center: string; i?: number }) {
  const total = data.reduce((a, b) => a + b[1], 0);
  let acc = 0;
  return (
    <figure className="chart rv" style={d(i)}>
      <figcaption>{title}</figcaption>
      <div className="donut">
        <svg viewBox="0 0 42 42" width="170" height="170">
          {data.map(([, v], k) => {
            const p = (v / total) * 100;
            const off = 25 - acc;
            acc += p;
            return <circle key={k} className={`seg s${k}`} cx="21" cy="21" r="15.915" fill="none" strokeWidth="6" strokeDasharray={`${p - 0.8} ${100 - p + 0.8}`} strokeDashoffset={off} style={d(k)} />;
          })}
          <text x="21" y="22.5" textAnchor="middle" className="dc">{center}</text>
        </svg>
        <ul>{data.map(([l, v], k) => <li key={k}><i className={`dot s${k}`} />{l} <b>{fa(v)} سال</b></li>)}</ul>
      </div>
    </figure>
  );
}

export function Cards({ items, cols = 2, i = 3 }: { items: { icon: string; t: string; s: ReactNode }[]; cols?: number; i?: number }) {
  return (
    <div className={"cards c" + cols}>
      {items.map((c, k) => (
        <div key={k} className="card rv" style={d(i + k)}>
          <Icon n={c.icon} size={32} />
          <b>{c.t}</b>
          <span>{c.s}</span>
        </div>
      ))}
    </div>
  );
}

export function Opener({ num, title, sub, icon, points }: { num: string; title: string; sub: string; icon: string; points: string[] }) {
  return (
    <div className="opener">
      <Rosette className="r1" />
      <Rosette className="r2" />
      <div className="op-num rv" style={d(0)}>فصل {num}</div>
      <div className="op-icon rv" style={d(1)}><Icon n={icon} size={84} /></div>
      <h2 className="rv" style={d(2)}>{title}</h2>
      <div className="rule rv" style={d(3)} />
      <p className="rv" style={d(4)}>{sub}</p>
      <ul>{points.map((p, k) => <li key={k} className="rv" style={d(5 + k)}>{p}</li>)}</ul>
    </div>
  );
}
