/**
 * Public demo (English, no login): https://…/motorsport-as/?demo. The owner's own course stays in Spanish behind the login.
 * Everything that differs reads DEMO / LANG / tr() from here.
 */
export const DEMO = typeof window !== "undefined" && (new URLSearchParams(window.location.search).has("demo") || window.location.hash === "#demo");
export const LANG: "es" | "en" = DEMO ? "en" : "es";
/** The Spanish text, or the English one in the demo */
export const tr = (es: string, en: string) => (LANG === "en" ? en : es);
/** Number with the right decimal mark */
export const num = (v: number | string) => (LANG === "en" ? String(v) : String(v).replace(".", ","));
export const DEMO_URL = `${typeof window !== "undefined" ? window.location.origin : ""}${import.meta.env.BASE_URL}?demo`;
