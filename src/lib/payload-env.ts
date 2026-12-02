export function isPayloadConfigured() {
  return Boolean(process.env.DATABASE_URL && process.env.PAYLOAD_SECRET && process.env.PAYLOAD_SECRET.length >= 32);
}

export function isMediaStorageConfigured() {
  return Boolean(process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY && process.env.S3_ENDPOINT);
}
