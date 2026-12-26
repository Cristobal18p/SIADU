import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { crearApiSimulada } from './api-simulada.js';

// Firmas de prueba; fuera de public/ para no publicarse con la aplicación
const CARPETA_FIRMAS = fileURLToPath(new URL('./firmas/', import.meta.url));

/** API simulada para el servidor de desarrollo de Vite; no entra en el build. */
export function viteDevMockPlugin() {
  return {
    name: 'vite-dev-mock-server',
    apply: 'serve', // Solo activo en 'npm run dev', ignorado completamente en 'npm run build'
    configureServer(server) {
      servirFirmas(server);
      server.middlewares.use(crearApiSimulada());
    },
  };
}

/** Demo estática (`--mode demo`): la API corre en el navegador y aquí solo se publican las firmas de prueba. */
export function viteDemoPlugin() {
  return {
    name: 'vite-demo-firmas',
    configureServer: servirFirmas,
    generateBundle() {
      for (const archivo of fs.readdirSync(CARPETA_FIRMAS)) {
        this.emitFile({ type: 'asset', fileName: `firmas/${archivo}`, source: fs.readFileSync(path.join(CARPETA_FIRMAS, archivo)) });
      }
    },
  };
}

/** GET /firmas/{archivo}.svg */
function servirFirmas(server) {
  server.middlewares.use((req, res, next) => {
    const { pathname } = new URL(req.url, 'http://localhost:5173');
    if (!pathname.startsWith('/firmas/') || req.method !== 'GET') return next();
    const archivo = path.join(CARPETA_FIRMAS, path.basename(pathname));
    if (!archivo.endsWith('.svg') || !fs.existsSync(archivo)) return next();
    res.setHeader('Content-Type', 'image/svg+xml');
    return res.end(fs.readFileSync(archivo));
  });
}
