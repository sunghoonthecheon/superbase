import { RichText } from '@payloadcms/richtext-lexical/react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublishedProject } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export const dynamic = 'force-dynamic';

async function getProject(slug: string) {
  const project = await getPublishedProject(slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug);
  return { title: project.title, description: project.summary };
}

export default async function Project({ params }: Props) {
  const project = await getProject((await params).slug);
  const cover = project.coverUrl || (typeof project.cover === 'object' && project.cover?.url);

  return <main className="mx-auto max-w-5xl px-6 py-12 md:px-12">
    <Link href="/" className="underline">전체 프로젝트</Link>
    <header className="py-16">
      <p className="mb-6 text-neutral-600">{project.discipline} · {project.year}</p>
      <h1 className="text-4xl font-medium tracking-tight md:text-6xl">{project.title}</h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-600">{project.summary}</p>
    </header>
    {cover && <div className="relative mb-16 aspect-[4/3]"><Image src={cover} alt={project.coverAlt || project.title} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-contain" /></div>}
    <article className="project-body max-w-3xl">{project.content && <RichText data={project.content} />}</article>
  </main>;
}
