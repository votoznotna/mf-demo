import React from 'react';
import { Remotes } from './Remotes';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16 }}>
      <h1>Host (React 18)</h1>
      <p>
        Below are two remotes: one sharing React 18, one isolated on React 19.
      </p>
      <Remotes />
    </div>
  );
}
