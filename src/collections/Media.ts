import type { CollectionConfig } from 'payload';
import { canUploadMedia } from '../lib/payload-access';
import { isMediaStorageConfigured } from '../lib/payload-env';

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: ({ req }) => canUploadMedia(req.user, isMediaStorageConfigured()),
    update: ({ req }) => canUploadMedia(req.user, isMediaStorageConfigured()),
    delete: ({ req }) => canUploadMedia(req.user, isMediaStorageConfigured()),
  },
  upload: {
    disableLocalStorage: true,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'],
  },
  fields: [{ name: 'alt', label: '대체 텍스트', type: 'text', required: true }],
};
