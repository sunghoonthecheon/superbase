import type { CollectionConfig } from 'payload';
import { projectReadAccess } from '../lib/payload-access';

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'year', '_status'] },
  access: {
    read: ({ req }) => projectReadAccess(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
    readVersions: ({ req }) => Boolean(req.user),
  },
  versions: { drafts: true, maxPerDoc: 10 },
  fields: [
    { name: 'title', label: '프로젝트 이름', type: 'text', required: true },
    { name: 'slug', label: 'URL 이름', type: 'text', required: true, unique: true, index: true,
      validate: (value: unknown) => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) || '영문 소문자, 숫자, 하이픈을 사용하세요.' },
    { name: 'summary', label: '프로젝트 요약', type: 'textarea' },
    { name: 'year', label: '제작 연도', type: 'number', min: 1900, max: 2100 },
    { name: 'discipline', label: '분야', type: 'text' },
    { name: 'cover', label: '대표 이미지', type: 'upload', relationTo: 'media' },
    { name: 'coverUrl', label: 'Supabase 공개 이미지 URL', type: 'text',
      admin: { description: 'Storage Dashboard에서 업로드한 portfolio-media 이미지 URL을 입력할 수 있습니다.' },
      validate: (value: unknown) => !value || (typeof value === 'string' && value.startsWith('https://xmftoqesrlzihifymjxg.supabase.co/storage/v1/object/public/portfolio-media/')) || 'portfolio-media 버킷의 공개 URL을 입력하세요.' },
    { name: 'coverAlt', label: '대표 이미지 대체 텍스트', type: 'text' },
    { name: 'content', label: '프로젝트 상세', type: 'richText' },
  ],
};
