import React from "react";
export default function App({ title = "Remote19" }: { title?: string }) {
  return (
    <div>
      <strong>{title}</strong>
      <div>Hello from React 19 (singleton)</div>
    </div>
  );
}
