type Identity = { id: number | string } | null | undefined;

export function projectReadAccess(user: Identity) {
  return user ? true : { _status: { equals: 'published' as const } };
}

export function canBootstrapAdmin(environment: { nodeEnv?: string; allow?: string; vercel?: string }) {
  return environment.nodeEnv === 'development' && !environment.vercel && environment.allow === 'true';
}

export function canUploadMedia(user: Identity, storageConfigured: boolean) {
  return Boolean(user && storageConfigured);
}
