/**
 * Writes the OpenAPI document of the external API (`/api/v1/ext`, `X-API-Key`)
 * to a JSON file, for the API reference of the project website (`site/`).
 *
 * The Nest application is created in preview mode: modules and controllers are
 * scanned for their metadata, but no provider is instantiated, so no database,
 * storage or broker connection is opened and no port is bound.
 *
 * Usage (from backend/):
 *   npm run openapi:export                       # writes ../site/public/openapi/ext-api.json
 *   npm run openapi:export -- path/to/out.json   # custom output path
 */
import { mkdirSync, writeFileSync } from 'fs'
import { dirname, resolve } from 'path'
import { NestFactory } from '@nestjs/core'
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify'
import { SwaggerModule } from '@nestjs/swagger'
import { AppModule } from '../src/app.module'
import { ExtApiModule } from '../src/ext-api/ext-api.module'
import { GLOBAL_PREFIX, GLOBAL_PREFIX_EXCLUDE, externalApiDocumentConfig } from '../src/openapi'

const DEFAULT_OUT = resolve(__dirname, '../../site/public/openapi/ext-api.json')

async function main() {
  const out = process.argv[2] ? resolve(process.cwd(), process.argv[2]) : DEFAULT_OUT

  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter(), {
    preview: true,
    logger: ['error', 'warn'],
  })
  app.setGlobalPrefix(GLOBAL_PREFIX, { exclude: GLOBAL_PREFIX_EXCLUDE })

  const document = SwaggerModule.createDocument(app, externalApiDocumentConfig(), {
    include: [ExtApiModule],
  })

  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, JSON.stringify(document, null, 2) + '\n', 'utf8')
  console.log(`OpenAPI (external API): ${Object.keys(document.paths).length} paths -> ${out}`)
  await app.close()
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
