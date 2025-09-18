import('./bootstrap').then((module) => {
  const mount = module.default;
  const container = document.getElementById('root');
  if (container) {
    mount(container, { props: { title: 'Remote19 (standalone)' } });
  }
});
