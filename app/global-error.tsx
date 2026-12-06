"use client";

// Last resort when even the root layout fails (for example the database is down).
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", textAlign: "center", padding: "4rem 1rem" }}>
        <h1>FurEver is having trouble</h1>
        <p>We could not reach our data right now. Please try again in a moment.</p>
        <button type="button" onClick={reset} style={{ padding: "0.6rem 1.2rem", cursor: "pointer" }}>Try again</button>
      </body>
    </html>
  );
}
