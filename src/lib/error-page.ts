export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>390 — Something didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.6 system-ui, -apple-system, sans-serif; background: #0A0A0A; color: #FFFFFF; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; border: 1px solid #333333; background: #141414; padding: 2rem; }
      .eyebrow { font-family: ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #FF5E00; margin-bottom: 0.75rem; }
      h1 { font-size: 1.35rem; margin: 0 0 0.5rem; font-weight: 500; }
      p { color: #9C9C98; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }
      a, button { padding: 0.625rem 1.125rem; border-radius: 2px; font: inherit; font-weight: 500; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #FFFFFF; color: #0A0A0A; }
      .secondary { background: transparent; color: #FFFFFF; border-color: #555555; }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="eyebrow">390 · Error</div>
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or return to the homepage.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
