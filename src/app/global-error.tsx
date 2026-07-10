"use client";

// Last-resort safety net. If any client error ever escapes (e.g. a browser with
// storage/JS APIs blocked), the guest sees a calm branded fallback with a retry
// and a direct WhatsApp line — never a bare white "Application error" screen.
// Fully self-contained inline styles: a global error may replace the stylesheet
// -bearing layout, so we rely on nothing external. Runs in production only.
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#faf6ee",
          color: "#1c2b2a",
          fontFamily:
            "'Karla', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 460 }}>
          <div
            style={{
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.34em",
              textTransform: "uppercase",
              color: "#0e5f5b",
            }}
          >
            Jennat El Mossafir · Essaouira
          </div>
          <h1
            style={{
              margin: "18px 0 10px",
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "2rem",
              fontWeight: 500,
              lineHeight: 1.15,
            }}
          >
            Something interrupted your visit
          </h1>
          <p style={{ margin: "0 0 6px", opacity: 0.88, lineHeight: 1.5 }}>
            Please reload the page. If it persists, message us directly, we&rsquo;re happy to help.
          </p>
          <p style={{ margin: "0 0 24px", opacity: 0.78, fontSize: "0.9rem", lineHeight: 1.5 }}>
            Un incident a interrompu votre visite. Rechargez la page ou contactez-nous directement.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                border: "none",
                borderRadius: 999,
                padding: "12px 22px",
                background: "#0e5f5b",
                color: "#faf6ee",
                fontSize: "0.9rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reload / Recharger
            </button>
            <a
              href="https://wa.me/33677244796"
              style={{
                borderRadius: 999,
                padding: "12px 22px",
                border: "1px solid rgba(28,43,42,0.3)",
                color: "#1c2b2a",
                fontSize: "0.9rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              WhatsApp +33 6 77 24 47 96
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
