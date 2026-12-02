import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { s3Storage } from '@payloadcms/storage-s3';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { Media } from './src/collections/Media';
import { Projects } from './src/collections/Projects';
import { Users } from './src/collections/Users';
import { Site } from './src/globals/Site';
import { isMediaStorageConfigured } from './src/lib/payload-env';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const serverURL = process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://127.0.0.1:3000';

export default buildConfig({
  admin: { user: Users.slug, importMap: { baseDir: dirname } },
  collections: [Users, Projects, Media],
  globals: [Site],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  serverURL,
  csrf: [serverURL],
  cors: [serverURL],
  graphQL: { disable: true },
  upload: { limits: { fileSize: 4 * 1024 * 1024 } },
  typescript: { outputFile: path.resolve(dirname, 'src/payload-types.ts') },
  db: postgresAdapter({
    pool: {
      connectionString: (process.env.PAYLOAD_MIGRATING === 'true' ? process.env.DATABASE_MIGRATION_URL : process.env.DATABASE_URL) || '',
      max: 2,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000,
      ssl: { rejectUnauthorized: true, ca: readFileSync(path.resolve(process.cwd(), 'certs/supabase-root.crt'), 'utf8') },
    },
    schemaName: 'payload',
    migrationDir: path.resolve(dirname, 'src/migrations'),
    push: false,
    disableCreateDatabase: true,
  }),
  plugins: [s3Storage({
    alwaysInsertFields: true,
    enabled: isMediaStorageConfigured(),
    bucket: 'portfolio-media',
    collections: {
      media: {
        disablePayloadAccessControl: true,
        generateFileURL: ({ filename }) => `https://xmftoqesrlzihifymjxg.supabase.co/storage/v1/object/public/portfolio-media/${encodeURIComponent(filename)}`,
      },
    },
    config: {
      endpoint: process.env.S3_ENDPOINT,
      region: 'ap-southeast-2',
      forcePathStyle: true,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
      },
    },
  })],
  sharp,
});
