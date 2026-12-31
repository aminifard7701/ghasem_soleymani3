import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// نسخه‌ی خام صفحه پیش از رندر؛ برای «دانلود نسخه‌ی آفلاین»
const ORIGINAL = "<!doctype html>\n" + document.documentElement.outerHTML;

createRoot(document.getElementById("root")!).render(<App original={ORIGINAL} />);
