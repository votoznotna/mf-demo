import React from "react";
import { Remotes } from "./Remotes";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 16 }}>
      <h1>Host (React 19)</h1>
      <p>Below are two remotes: one isolated on React 18, one sharing React 19.</p>
      <Remotes />
    </div>
  );
}
