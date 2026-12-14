import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json({limit: '100kb'}));

app.post('/api/contact', (req, res) => {
  const body = req.body as Record<string, unknown> | undefined;
  const name = typeof body?.['name'] === 'string' ? body['name'].trim() : '';
  const email = typeof body?.['email'] === 'string' ? body['email'].trim() : '';
  const message = typeof body?.['message'] === 'string' ? body['message'].trim() : '';

  if (name.length < 2 || !email.includes('@') || message.length < 10) {
    res.status(400).json({ok: false, error: 'Datos de contacto incompletos.'});
    return;
  }

  const referenceCode = `AIK-${Math.floor(1000 + Math.random() * 9000)}`;
  res.status(200).json({ok: true, referenceCode});
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
