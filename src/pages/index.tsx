import React from "react";
import Layout from "@theme/Layout";

export default function Home(): React.ReactElement {
  return (
    <Layout title="FIFA World Cup 2026" description="Workclub Games — FIFA World Cup 2026">
      <main style={{ padding: "2rem 1.5rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>
          FIFA World Cup 2026
        </h1>
        <p style={{ color: "var(--fifa-grey)", fontSize: "0.9rem" }}>
          Workclub games tracker — coming soon.
        </p>
      </main>
    </Layout>
  );
}
