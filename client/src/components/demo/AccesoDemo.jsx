import { FlaskConical } from 'lucide-react';

/** Cuentas ficticias de `mock-server/roles.mock.js`. */
const CUENTAS = [
  { rol: 'Solicitante', detalle: 'Elena, estudiante', identificador: '9-000-0005', password: 'Prueba2026*', estamento: 'estudiante' },
  { rol: 'Aprobador', detalle: 'Leo, director de escuela', identificador: '1-234-567', password: 'admin', estamento: 'profesor' },
  { rol: 'Administrador', detalle: 'Mila, también aprueba', identificador: '1-987-654', password: 'admin', estamento: 'administrativo' },
];

/**
 * Aviso y accesos directos del login en la demo pública.
 *
 * @param {Object} props
 * @param {boolean} props.disabled
 * @param {(cuenta: { identificador: string, password: string, estamento: string }) => void} props.onEntrar
 */
export default function AccesoDemo({ disabled, onEntrar }) {
  return (
    <section aria-label="Acceso a la demo" className="mb-5 sm:mb-6 p-3 sm:p-4 bg-amber-50 border border-amber-200 rounded-xl">
      <p className="text-xs text-amber-900 leading-relaxed flex gap-2">
        <FlaskConical size={16} strokeWidth={2.25} className="shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Demo con datos ficticios.</strong> No es el portal oficial: no escribas tus
          credenciales reales. Los cambios se pierden al recargar la página.
        </span>
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {CUENTAS.map(({ rol, detalle, ...cuenta }) => (
          <button
            key={rol}
            type="button"
            disabled={disabled}
            onClick={() => onEntrar(cuenta)}
            className="min-h-11 px-1.5 py-2 rounded-lg bg-white border border-amber-200 hover:border-brand text-center transition cursor-pointer disabled:opacity-75"
          >
            <span className="block text-xs font-semibold text-brand">{rol}</span>
            <span className="block text-[11px] text-slate-600 leading-tight mt-0.5">{detalle}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
