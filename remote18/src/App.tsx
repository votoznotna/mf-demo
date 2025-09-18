import React from "react";
export default function App({ title = "Remote18" }: { title?: string }) {
  return (
    <div>
      <strong>{title}</strong>
      <div>Hi from React 18 (isolated)</div>
    </div>
  );
}
