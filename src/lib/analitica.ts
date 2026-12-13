/**
 * Qué analítica está activa en este build. Solo en producción y solo si la
 * variable trae un ID con forma válida: así un valor raro nunca termina pegado
 * dentro de un <script>.
 */
import type { Lang } from '../content/ui';

const limpiar = (v: string | undefined, patron: RegExp): string | null => {
  const t = (v ?? '').trim();
  return patron.test(t) ? t : null;
};

const PROD = import.meta.env.PROD;

export const CLARITY_ID = PROD ? limpiar(import.meta.env.PUBLIC_CLARITY_ID, /^[a-z0-9]{6,20}$/i) : null;
export const GA4_ID = PROD ? limpiar(import.meta.env.PUBLIC_GA4_ID, /^G-[A-Z0-9]{4,20}$/) : null;

/** Línea del pie: nombra solo las herramientas que de verdad están cargando. */
export function avisoAnalitica(lang: Lang): string | null {
  const nombres = [CLARITY_ID && 'Microsoft Clarity', GA4_ID && 'Google Analytics'].filter(Boolean) as string[];
  if (nombres.length === 0) return null;
  const lista = nombres.join(lang === 'es' ? ' y ' : ' and ');
  return lang === 'es'
    ? `Este sitio usa ${lista} para entender cómo se navega.`
    : `This site uses ${lista} to understand how it’s used.`;
}
