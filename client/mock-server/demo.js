/** Demo sin servidor: axios responde con la API simulada dentro del navegador. Solo entra en `npm run build:demo`. */
import { AxiosError } from 'axios';
import { documentoHtml } from '@siadu/documento';
import http from '../src/api/http.js';
import documentsApi from '../src/api/documents.api.js';
import requestsApi from '../src/api/requests.api.js';
import { crearApiSimulada } from './api-simulada.js';

// Una espera corta para que se vean los estados de carga
const LATENCIA_MS = 150;

/** Ejecuta el middleware con un `req` y un `res` mínimos y devuelve la respuesta HTTP. */
const ejecutar = (api, { url, method, headers, body }) =>
  new Promise((resolve) => {
    const req = {
      url,
      method,
      headers,
      on(evento, fn) {
        if (evento === 'data' && body) fn(body);
        if (evento === 'end') fn();
      },
    };
    const res = {
      statusCode: 200,
      headers: {},
      setHeader(nombre, valor) {
        this.headers[nombre.toLowerCase()] = valor;
      },
      end(contenido = '') {
        resolve({ status: this.statusCode, headers: this.headers, texto: contenido });
      },
    };
    const noSimulada = () => {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: { codigo: 'NO_ENCONTRADO', mensaje: 'La demo no incluye esta operación.' } }));
    };
    api(req, res, noSimulada);
  });

const crearAdaptador = (api) => async (config) => {
  await new Promise((listo) => setTimeout(listo, LATENCIA_MS));
  const { status, headers, texto } = await ejecutar(api, {
    url: http.getUri(config),
    method: config.method.toUpperCase(),
    headers: Object.fromEntries(Object.entries(config.headers.toJSON()).map(([k, v]) => [k.toLowerCase(), v])),
    body: config.data,
  });
  const response = {
    status,
    statusText: '',
    headers,
    config,
    request: null,
    data: texto && headers['content-type']?.includes('json') ? JSON.parse(texto) : texto,
  };
  if (config.validateStatus(status)) return response;
  throw new AxiosError(`HTTP ${status}`, AxiosError.ERR_BAD_REQUEST, config, null, response);
};

/**
 * Sin Chromium en un servidor, el PDF sale del diálogo de impresión del navegador, con el mismo motor del documento.
 * El título del documento es el nombre que propone «Guardar como PDF».
 */
const imprimirDocumento = async (idSolicitud, codigoDocumento = 'documento') => {
  const solicitud = await requestsApi.getRequestById(idSolicitud);
  document.getElementById('demo-impresion')?.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'demo-impresion';
  iframe.setAttribute('aria-hidden', 'true');
  // Fuera de la vista, pero con tamaño: la paginación necesita medir las hojas
  iframe.style.cssText = 'position:fixed;left:-10000px;top:0;width:816px;height:1056px;border:0';
  iframe.srcdoc = documentoHtml({
    diseno: solicitud.disenoFormJson,
    variables: solicitud.variableFormJson?.variables,
    datos: solicitud.datosJson,
    sistema: solicitud.variablesSistema,
    pasos: solicitud.pasosDocumento,
    estado: 'APROBADO',
    titulo: codigoDocumento,
  });

  await new Promise((resolve) => {
    iframe.onload = () => {
      const ventana = iframe.contentWindow;
      if (ventana.document.querySelector('.doc-paginas')?.dataset.paginado === 'listo') resolve();
      else ventana.addEventListener('doc-paginado', resolve, { once: true });
    };
    document.body.appendChild(iframe);
  });

  // El navegador propone como nombre del archivo el título de la página principal
  const titulo = document.title;
  document.title = codigoDocumento;
  iframe.contentWindow.focus();
  iframe.contentWindow.print();
  document.title = titulo;
};

/** Conecta la aplicación a la API simulada. */
export function iniciarDemo() {
  http.defaults.adapter = crearAdaptador(crearApiSimulada());
  documentsApi.downloadPdf = imprimirDocumento;
}
