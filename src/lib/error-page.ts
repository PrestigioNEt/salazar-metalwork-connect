export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>No se pudo cargar la página | Aluminios Salazar</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #17191c; color: #f7f8f9; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 34rem; width: 100%; padding: 2rem 0; border-top: 1px solid #45484c; }
      .eyebrow { color: #e87532; font-size: .75rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; }
      h1 { font-size: 2rem; line-height: 1.1; margin: 1.25rem 0 1rem; }
      p { color: #b2b5b9; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }
      a, button { padding: 0.85rem 1.15rem; border-radius: 0.125rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #e87532; color: #17191c; }
      .secondary { background: transparent; color: #f7f8f9; border-color: #45484c; }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="eyebrow">Aluminios Salazar</span>
      <h1>No se pudo cargar la página.</h1>
      <p>Ha ocurrido un error inesperado. Puedes intentarlo de nuevo o volver al inicio.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Reintentar</button>
        <a class="secondary" href="/">Volver al inicio</a>
      </div>
    </main>
  </body>
</html>`;
}
