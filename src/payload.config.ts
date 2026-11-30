import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { getAppEnv, requireEnv } from './config/env'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Villages } from './collections/Villages'
import { Places } from './collections/Places'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const useS3Storage = getAppEnv() !== 'development'

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Villages, Places],
  editor: lexicalEditor(),
  secret: requireEnv('PAYLOAD_SECRET'),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: requireEnv('DATABASE_URL'),
    },
    push: getAppEnv() === 'development',
  }),
  localization: {
    locales: [
      {
        label: 'Srpski',
        code: 'sr',
      },
      {
        label: 'English',
        code: 'en',
      },
    ],
    defaultLocale: 'sr',
    fallback: true,
  },
  sharp,
  plugins: [
    s3Storage({
      enabled: useS3Storage,
      alwaysInsertFields: true,
      collections: {
        media: true,
      },
      bucket: useS3Storage ? requireEnv('S3_BUCKET') : '',
      config: {
        region: 'auto',
        forcePathStyle: true,
        ...(useS3Storage
          ? {
              endpoint: requireEnv('S3_ENDPOINT'),
              credentials: {
                accessKeyId: requireEnv('S3_ACCESS_KEY_ID'),
                secretAccessKey: requireEnv('S3_SECRET_ACCESS_KEY'),
              },
            }
          : {}),
      },
    }),
  ],
})
