"use client";

export default function ThemeToggle() {
  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  // The label is switched purely with CSS, so it always matches the current theme.
  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark and light mode"
      className="rounded-full border border-border bg-card px-3 py-1.5 text-sm transition hover:scale-105"
    >
      <span className="hidden dark:inline">☀️ Light</span>
      <span className="dark:hidden">🌙 Dark</span>
    </button>
  );
}
