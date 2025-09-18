import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

export type MountOptions = {
  ssr?: boolean;
  props?: Record<string, unknown>;
  useShadowDom?: boolean;
};

export default function mount(el: Element, opts: MountOptions = {}) {
  const { ssr = false, props = {}, useShadowDom = false } = opts;

  let host: Element = el;

  if (useShadowDom && (el as any).attachShadow) {
    const shadow = (el as any).attachShadow({ mode: 'open' });
    const wrapper = document.createElement('div');
    shadow.appendChild(wrapper);
    host = wrapper;
    const style = document.createElement('style');
    style.textContent =
      ':host{all:initial; display:block; font-family:system-ui,sans-serif}';
    shadow.appendChild(style);
  }

  if (ssr) {
    const root = hydrateRoot(host, <App {...(props as any)} />);
    return () => root.unmount();
  }

  const root = createRoot(host);
  root.render(<App {...(props as any)} />);
  return () => root.unmount();
}
