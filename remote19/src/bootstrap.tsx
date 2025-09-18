import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

export type MountOptions = {
  ssr?: boolean;
  props?: Record<string, unknown>;
  useShadowDom?: boolean;
};

export default function mount(el: Element, opts: MountOptions = {}) {
  const { ssr = false, props = {} } = opts;
  if (ssr) {
    const root = hydrateRoot(el, <App {...(props as any)} />);
    return () => root.unmount();
  }
  const root = createRoot(el);
  root.render(<App {...(props as any)} />);
  return () => root.unmount();
}
