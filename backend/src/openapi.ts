import { DocumentBuilder } from '@nestjs/swagger'

/**
 * Global route prefix and the routes it excludes. Shared by `main.ts` and
 * `scripts/export-openapi.ts` so the exported OpenAPI paths match the served ones.
 */
export const GLOBAL_PREFIX = 'api/v1'
export const GLOBAL_PREFIX_EXCLUDE = ['health', 'readiness']

// NOTE: the documented operation paths already carry the global `api/v1`
// prefix, so we do NOT also declare a `/api/v1` server — doing both makes
// Swagger "Try it out" double the prefix (`/api/v1/api/v1/...`). Default
// server = the current origin.

/** OpenAPI metadata of the full internal API (JWT), served at `/docs`. */
export function internalApiDocumentConfig() {
  return new DocumentBuilder()
    .setTitle('Digital Thread API')
    .setDescription('Digital Thread platform — REST API')
    .setVersion('1.0.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, 'jwt')
    .build()
}

/**
 * OpenAPI metadata of the external API — only the API-key-authenticated
 * `/api/v1/ext` surface, secured by the `X-API-Key` header — served at
 * `/docs/ext` and published on the project website.
 */
export function externalApiDocumentConfig() {
  return new DocumentBuilder()
    .setTitle('Digital Thread — External API')
    .setDescription(
      'API-key-authenticated REST API for OPERATOR/OWNER systems to drive their iterations. ' +
        'Authenticate every request with the `X-API-Key` header (generate the key in your Profile). ' +
        'All endpoints are scoped to your partner permissions.',
    )
    .setVersion('1.0.0')
    .addApiKey({ type: 'apiKey', in: 'header', name: 'X-API-Key' }, 'apiKey')
    .build()
}
