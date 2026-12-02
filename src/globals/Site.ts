import type { GlobalConfig } from 'payload';

export const Site: GlobalConfig = {
  slug: 'site',
  label: '사이트 소개',
  access: { read: () => true, update: ({ req }) => Boolean(req.user) },
  fields: [
    { name: 'name', label: '디자이너 이름', type: 'text', required: true, defaultValue: 'Designer Portfolio' },
    { name: 'headline', label: '소개 제목', type: 'text', required: true, defaultValue: '시각으로 생각하고, 디자인으로 이야기합니다.' },
    { name: 'description', label: '소개', type: 'textarea', defaultValue: '브랜딩, 편집, 그래픽 디자인 작업을 소개하는 공간입니다.' },
    { name: 'contactEmail', label: '연락 이메일', type: 'email' },
  ],
};
