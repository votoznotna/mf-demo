import React, { useEffect, useRef, useState } from 'react';

export function Remotes() {
  const c1 = useRef<HTMLDivElement | null>(null);
  const c2 = useRef<HTMLDivElement | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    let unmount18: null | (() => void) = null;
    let unmount19: null | (() => void) = null;

    (async () => {
      // Wait for module federation to initialize
      let retries = 0;
      const maxRetries = 10;

      while (retries < maxRetries) {
        try {
          // Try dynamic import with explicit remote URL
          const { default: mount18 } = await import('remote18/mount');
          if (c1.current)
            unmount18 = mount18(c1.current, { props: { title: 'Remote18' } });
          break;
        } catch (e) {
          retries++;
          if (retries >= maxRetries) {
            setErrors((prev) => [
              ...prev,
              `Failed to load remote18 after ${maxRetries} retries: ${String(
                e
              )}`,
            ]);
            break;
          }
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      }

      retries = 0;
      while (retries < maxRetries) {
        try {
          // Try dynamic import with explicit remote URL
          const { default: mount19 } = await import('remote19/mount');
          if (c2.current)
            unmount19 = mount19(c2.current, {
              props: { title: 'Remote19' },
              useShadowDom: true,
            });
          break;
        } catch (e) {
          retries++;
          if (retries >= maxRetries) {
            setErrors((prev) => [
              ...prev,
              `Failed to load remote19 after ${maxRetries} retries: ${String(
                e
              )}`,
            ]);
            break;
          }
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      }
    })();

    return () => {
      unmount18?.();
      unmount19?.();
    };
  }, []);

  return (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr 1fr' }}>
      <section>
        <h2>Singleton Remote (React 18)</h2>
        <div
          ref={c1}
          style={{
            border: '1px solid #ccc',
            borderRadius: 8,
            padding: 12,
            minHeight: 120,
          }}
        />
      </section>
      <section>
        <h2>Isolated Remote (React 19)</h2>
        <div
          ref={c2}
          style={{
            border: '1px solid #ccc',
            borderRadius: 8,
            padding: 12,
            minHeight: 120,
          }}
        />
      </section>
      {errors.length > 0 && (
        <pre style={{ gridColumn: '1 / -1', color: 'crimson' }}>
          {errors.join('\n')}
        </pre>
      )}
    </div>
  );
}
