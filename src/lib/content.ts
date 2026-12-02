import 'server-only';
import { isPayloadConfigured } from './payload-env';
import { getCMS } from './payload';

export const defaultSite = {
  name: 'Designer Portfolio',
  headline: '시각으로 생각하고, 디자인으로 이야기합니다.',
  description: '브랜딩, 편집, 그래픽 디자인 작업을 소개하는 공간입니다.',
  contactEmail: '',
};

export async function getSite() {
  if (!isPayloadConfigured()) return defaultSite;
  return (await getCMS()).findGlobal({ slug: 'site', overrideAccess: false });
}

export async function getPublishedProjects() {
  if (!isPayloadConfigured()) return [];
  const result = await (await getCMS()).find({
    collection: 'projects', overrideAccess: false, draft: false,
    sort: '-year', depth: 1, limit: 100,
  });
  return result.docs;
}

export async function getPublishedProject(slug: string) {
  if (!isPayloadConfigured()) return null;
  const result = await (await getCMS()).find({
    collection: 'projects', overrideAccess: false, draft: false,
    where: { slug: { equals: slug } }, depth: 1, limit: 1,
  });
  return result.docs[0] ?? null;
}
