import { memo, useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import coverUrl from "./assets/cover.jpg";
import { PAGES, type Page } from "./book/pages";
import { d, fa } from "./book/ui";

const K = "mard-e-meydan:";
const load = <V,>(key: string, def: V): V => {
  try { const s = localStorage.getItem(K + key); return s ? (JSON.parse(s) as V) : def; } catch { return def; }
};
const save = (key: string, v: unknown) => {
  try { localStorage.setItem(K + key, JSON.stringify(v)); return true; } catch { return false; }
};

const THEMES = [
  { id: "light", name: "روشن", c: ["#fbf7ee", "#0f6b68"] },
  { id: "dark", name: "تاریک", c: ["#151b24", "#e0b35a"] },
  { id: "sepia", name: "کاغذ کهنه", c: ["#efe0c2", "#8a3d1e"] },
  { id: "navy", name: "سرمه‌ای", c: ["#0f1c3a", "#5fd0d6"] },
  { id: "forest", name: "زیتونی", c: ["#eef2e6", "#4d6b2f"] },
];

declare global { interface Window { __COVER__?: string } }

const TOC = PAGES.map((p, i) => ({ ...p, i })).filter((p) => p.level !== undefined);
/** گروه‌بندی فهرست: هر فصل/بخش سطح صفر همراه زیرعنوان‌هایش */
const GROUPS = TOC.reduce<(typeof TOC)[]>((g, e) => {
  if (e.level === 0 || !g.length) g.push([e]);
  else g[g.length - 1].push(e);
  return g;
}, []);

function TocList({ range, go }: { range: [number, number]; go: (i: number) => void }) {
  return (
    <ul className="toc">
      {GROUPS.slice(...range).flat().map((e, k) => (
        <li key={e.i} className={"l" + e.level + " rv"} style={d(k * 0.4)}>
          <button onClick={() => go(e.i)}>
            <span>{e.title}</span><i /><b>{fa(e.i + 1)}</b>
          </button>
        </li>
      ))}
    </ul>
  );
}

const Sheet = memo(function Sheet({ p, i, cover, go }: { p: Page; i: number; cover: string; go: (i: number) => void }) {
  if (p.kind === "cover")
    return (
      <section className="page cover" id={"p" + i} data-i={i}>
        <img src={cover} alt="تصویر جلد" />
        <div className="shine" />
      </section>
    );
  return (
    <section className={`page ${p.kind ? "k-" + p.kind : ""}`} id={"p" + i} data-i={i}>
      <div className="content">
        {p.kind === "toc" ? (
          <>
            <header className="toc-head rv" style={d(0)}><h2>{p.title}</h2><div className="rule" /></header>
            <TocList range={p.tocRange!} go={go} />
          </>
        ) : p.body}
      </div>
      <footer className="pfoot">
        <span>مردِ میدان</span>
        <span className="pnum">{fa(i + 1)}</span>
        <span>{p.kind === "opener" ? "" : p.title}</span>
      </footer>
    </section>
  );
});

type Panel = "" | "toc" | "search" | "marks" | "settings";

export default function App({ original }: { original: string }) {
  const [theme, setTheme] = useState<string>(() => load("theme", window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  const [scale, setScale] = useState<number>(() => load("scale", 1));
  const [motion, setMotion] = useState<boolean>(() => load("motion", !window.matchMedia("(prefers-reduced-motion: reduce)").matches));
  const [marks, setMarks] = useState<number[]>(() => load("marks", []));
  const [cover, setCover] = useState<string>(() => load("cover", window.__COVER__ ?? coverUrl));
  const [cur, setCur] = useState(0);
  const [panel, setPanel] = useState<Panel>("");
  const [toast, setToast] = useState<number | null>(null);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const ready = useRef(false);
  const bar = useRef<HTMLDivElement>(null);

  const go = useCallback((i: number) => {
    setPanel("");
    document.getElementById("p" + i)?.scrollIntoView({ behavior: document.documentElement.classList.contains("motion") ? "smooth" : "auto", block: "start" });
  }, []);

  useEffect(() => { document.documentElement.dataset.theme = theme; save("theme", theme); }, [theme]);
  useEffect(() => { document.documentElement.style.setProperty("--scale", String(scale)); save("scale", scale); }, [scale]);
  useEffect(() => { document.documentElement.classList.toggle("motion", motion); save("motion", motion); }, [motion]);
  useEffect(() => { save("marks", marks); }, [marks]);

  // ظاهرشدن تدریجی صفحه‌ها
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll(".page").forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  // بازگشت به آخرین صفحه و ذخیره‌ی پیوسته‌ی موقعیت
  useEffect(() => {
    history.scrollRestoration = "manual";
    const pages = Array.from(document.querySelectorAll<HTMLElement>(".page"));
    const last = load<{ i: number; off: number }>("pos", { i: 0, off: 0 });
    const current = () => {
      const line = window.innerHeight * 0.4;
      let i = 0;
      for (let k = 0; k < pages.length; k++) { if (pages[k].getBoundingClientRect().top <= line) i = k; else break; }
      return i;
    };
    let t = 0;
    const persist = () => {
      if (!ready.current) return;
      const i = current();
      const r = pages[i].getBoundingClientRect();
      save("pos", { i, off: Math.max(0, Math.min(0.98, -r.top / r.height)) });
    };
    const onScroll = () => {
      setCur(current());
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      clearTimeout(t);
      t = window.setTimeout(persist, 200);
    };
    const restore = () => {
      const el = pages[last.i];
      if (el && (last.i > 0 || last.off > 0.05)) {
        const r = el.getBoundingClientRect();
        window.scrollTo(0, window.scrollY + r.top + (last.off > 0.02 ? last.off * r.height : -70));
        if (last.i > 0) setToast(last.i);
      }
      ready.current = true;
      onScroll();
    };
    const timer = window.setTimeout(() => { document.fonts.ready.then(() => requestAnimationFrame(restore)); }, 60);
    const onHide = () => persist();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", onHide);
    window.addEventListener("beforeunload", onHide);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      clearTimeout(timer); clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", onHide);
      window.removeEventListener("beforeunload", onHide);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  useEffect(() => {
    if (toast === null) return;
    const t = window.setTimeout(() => setToast(null), 7000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel("");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const printBook = () => {
    setPanel("");
    document.querySelectorAll(".page").forEach((p) => p.classList.add("in"));
    setTimeout(() => window.print(), 100);
  };

  const downloadHtml = () => {
    const doc = new DOMParser().parseFromString(original, "text/html");
    if (cover !== coverUrl) {
      const s = doc.createElement("script");
      s.textContent = "window.__COVER__=" + JSON.stringify(cover);
      doc.body.appendChild(s);
    }
    const url = URL.createObjectURL(new Blob(["<!doctype html>\n" + doc.documentElement.outerHTML], { type: "text/html;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "mard-e-meydan-book.html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const pickCover = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    const src = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = img.width * k; c.height = img.height * k;
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      const data = c.toDataURL("image/jpeg", 0.86);
      setCover(data);
      setMsg(save("cover", data) ? "تصویر جلد عوض شد." : "تصویر عوض شد، اما حافظه‌ی مرورگر برای نگه‌داشتنش کافی نیست.");
      URL.revokeObjectURL(src);
    };
    img.onerror = () => setMsg("این فایل تصویر قابل خواندن نیست.");
    img.src = src;
  };

  const resetCover = () => {
    try { localStorage.removeItem(K + "cover"); } catch { /* ignore */ }
    setCover(window.__COVER__ ?? coverUrl);
    setMsg("");
  };

  const results = (() => {
    const term = q.trim();
    if (panel !== "search" || term.length < 2) return [];
    const norm = (s: string) => s.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ");
    const n = norm(term);
    return PAGES.flatMap((p, i) => {
      if (p.kind === "toc" || p.kind === "cover") return [];
      const text = norm(document.querySelector(`#p${i} .content`)?.textContent ?? "");
      const at = text.indexOf(n);
      return at < 0 ? [] : [{ i, title: p.title, snip: "…" + text.slice(Math.max(0, at - 30), at + 50) + "…" }];
    });
  })();

  const marked = marks.includes(cur);
  const toggle = (p: Panel) => setPanel(panel === p ? "" : p);
  const minutesLeft = Math.max(0, Math.round((PAGES.length - 1 - cur) * 1.1));

  return (
    <>
      <nav className="toolbar no-print">
        <div className="progress"><div ref={bar} /></div>
        <button onClick={() => toggle("toc")} title="فهرست">☰<span>فهرست</span></button>
        <button onClick={() => toggle("search")} title="جست‌وجو">⌕<span>جست‌وجو</span></button>
        <button onClick={() => setMarks(marked ? marks.filter((m) => m !== cur) : [...marks, cur].sort((a, b) => a - b))} className={marked ? "on" : ""} title="نشان‌گذاری این صفحه">{marked ? "★" : "☆"}<span>نشان</span></button>
        <button onClick={() => toggle("marks")} title="نشان‌شده‌ها">❏<span>نشان‌ها</span></button>
        <div className="where">صفحه {fa(cur + 1)} از {fa(PAGES.length)}<small>{minutesLeft ? `حدود ${fa(minutesLeft)} دقیقه مانده` : "پایان کتاب"}</small></div>
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="روشن / تاریک">{theme === "dark" ? "☀" : "☾"}<span>{theme === "dark" ? "روشن" : "تاریک"}</span></button>
        <button onClick={() => toggle("settings")} title="تنظیمات">⚙<span>تنظیمات</span></button>
        <button onClick={printBook} className="pdf" title="ذخیره PDF">⤓<span>ذخیره PDF</span></button>
      </nav>

      {panel && <div className="scrim no-print" onClick={() => setPanel("")} />}
      <aside className={"drawer no-print " + (panel ? "open" : "")}>
        <button className="close" onClick={() => setPanel("")} aria-label="بستن">✕</button>
        {panel === "toc" && (<><h3>فهرست کتاب</h3><TocList range={[0, GROUPS.length]} go={go} /></>)}
        {panel === "search" && (
          <>
            <h3>جست‌وجو در کتاب</h3>
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="مثلاً: وصیت‌نامه" />
            {q.trim().length >= 2 && !results.length && <p>چیزی پیدا نشد.</p>}
            {results.map((r) => <button key={r.i} className="result" onClick={() => go(r.i)}><b>{r.title} — ص {fa(r.i + 1)}</b><small>{r.snip}</small></button>)}
          </>
        )}
        {panel === "marks" && (
          <>
            <h3>صفحه‌های نشان‌شده</h3>
            {!marks.length && <p>با دکمه‌ی «نشان ☆» صفحه‌ی دلخواهت را ذخیره کن.</p>}
            {marks.map((m) => <button key={m} className="result" onClick={() => go(m)}><b>★ {PAGES[m]?.title}</b><small>صفحه {fa(m + 1)}</small></button>)}
          </>
        )}
        {panel === "settings" && (
          <>
            <h3>تنظیمات مطالعه</h3>
            <h4>رنگ و حال‌وهوا</h4>
            <div className="themes">
              {THEMES.map((t) => (
                <button key={t.id} className={theme === t.id ? "on" : ""} onClick={() => setTheme(t.id)}>
                  <i style={{ background: `linear-gradient(135deg, ${t.c[0]} 50%, ${t.c[1]} 50%)` }} />{t.name}
                </button>
              ))}
            </div>
            <h4>اندازه‌ی متن</h4>
            <div className="row">
              <button onClick={() => setScale((s) => Math.max(0.9, +(s - 0.05).toFixed(2)))}>الف −</button>
              <b>{fa(Math.round(scale * 100))}٪</b>
              <button onClick={() => setScale((s) => Math.min(1.35, +(s + 0.05).toFixed(2)))}>الف +</button>
            </div>
            <h4>موشن گرافی</h4>
            <div className="row"><button onClick={() => setMotion(!motion)}>{motion ? "روشن است — خاموش کن" : "خاموش است — روشن کن"}</button></div>
            <h4>تصویر جلد</h4>
            <label className="file">انتخاب تصویر دلخواه<input type="file" accept="image/*" onChange={pickCover} /></label>
            <div className="row"><button onClick={resetCover}>بازگشت به جلد اصلی</button></div>
            {msg && <p>{msg}</p>}
            <h4>مطالعه‌ی آفلاین</h4>
            <div className="row"><button onClick={downloadHtml}>⤓ دانلود کتاب (یک فایل HTML)</button></div>
            <div className="row"><button onClick={() => go(0)}>رفتن به جلد</button></div>
          </>
        )}
      </aside>

      {toast !== null && (
        <div className="toast no-print">
          <span>ادامه از صفحه {fa(toast + 1)}</span>
          <button onClick={() => { setToast(null); go(0); }}>از اول</button>
          <button onClick={() => setToast(null)} aria-label="بستن">✕</button>
        </div>
      )}

      <main className="book">
        {PAGES.map((p, i) => <Sheet key={i} p={p} i={i} cover={cover} go={go} />)}
      </main>
    </>
  );
}
