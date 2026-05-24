// Dev-mode axe-core integration.
// Logs WCAG 2 A/AA violations to the console as the user navigates the app.
// Statically gated by `import.meta.env.DEV` so the import vanishes in prod.

export async function startDevAxe(): Promise<void> {
  if (!import.meta.env.DEV) return;
  const [{ default: React }, { default: ReactDOM }, { default: axe }] = await Promise.all([
    import('react'),
    import('react-dom'),
    import('@axe-core/react'),
  ]);
  await axe(React, ReactDOM, 1000);
  // eslint-disable-next-line no-console
  console.info('[axe] Running checks — violations will print here.');
}
