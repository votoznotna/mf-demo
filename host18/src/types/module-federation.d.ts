declare module 'remote18/mount' {
  export type MountOptions = {
    ssr?: boolean;
    props?: Record<string, unknown>;
    useShadowDom?: boolean;
  };
  const mount: (el: Element, opts?: MountOptions) => () => void;
  export default mount;
}

declare module 'remote19/mount' {
  export type MountOptions = {
    ssr?: boolean;
    props?: Record<string, unknown>;
    useShadowDom?: boolean;
  };
  const mount: (el: Element, opts?: MountOptions) => () => void;
  export default mount;
}
