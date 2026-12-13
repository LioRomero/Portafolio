/// <reference types="astro/client" />

/**
 * Variables públicas que llegan en el build de GitHub Actions (variables del
 * repo en Settings → Secrets and variables → Actions → Variables). Todas son
 * opcionales: sin ellas el sitio compila igual, sin analítica ni verificación.
 */
interface ImportMetaEnv {
  /** ID del proyecto de Microsoft Clarity. */
  readonly PUBLIC_CLARITY_ID?: string;
  /** ID de medición de Google Analytics 4 (G-XXXXXXX). */
  readonly PUBLIC_GA4_ID?: string;
  /** Código de la etiqueta de verificación de Google Search Console. */
  readonly PUBLIC_GSC_VERIFICATION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
