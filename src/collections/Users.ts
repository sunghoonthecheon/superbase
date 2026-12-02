import { APIError, type CollectionConfig } from 'payload';
import { canBootstrapAdmin } from '../lib/payload-access';

const bootstrapAllowed = () => canBootstrapAdmin({
  nodeEnv: process.env.NODE_ENV,
  vercel: process.env.VERCEL,
  allow: process.env.PAYLOAD_ALLOW_FIRST_USER,
});

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email' },
  auth: { tokenExpiration: 7200, maxLoginAttempts: 5, lockTime: 600000 },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeOperation: [({ operation, req }) => {
      if (operation === 'create' && !req.user && !bootstrapAllowed()) {
        throw new APIError('Initial administrator setup is available only on the local development server.', 403);
      }
    }],
  },
  fields: [{ name: 'name', type: 'text' }],
};
