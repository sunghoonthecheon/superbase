import Image from 'next/image';
import Link from 'next/link';
import { getPublishedProjects, getSite } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [site, projects] = await Promise.all([
    getSite(),
    getPublishedProjects(),
  ]);

  return (
    <main id="main" className="mx-auto max-w-7xl px-6 py-8 md:px-12">
      <header className="flex flex-wrap justify-between gap-4 border-b border-neutral-300 pb-6">
        <span className="font-semibold">{site.name}</span>
        <a href="#work" className="underline">프로젝트</a>
      </header>
      <section className="max-w-4xl py-24 md:py-36">
        <p className="mb-6 text-sm uppercase tracking-widest">Graphic Design Portfolio</p>
        <h1 className="text-4xl leading-tight font-medium tracking-tight md:text-7xl">{site.headline}</h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-600">{site.description}</p>
      </section>
      <section id="work" aria-labelledby="work-title" className="border-t border-neutral-300 py-8">
        <h2 id="work-title" className="mb-8 text-xl font-medium">프로젝트</h2>
        {projects.length === 0 ? (
          <p className="py-12 text-neutral-600">포트폴리오를 준비하고 있습니다.</p>
        ) : (
          <div className="grid gap-12 md:grid-cols-2">
            {projects.map((entry) => {
              const cover = entry.coverUrl || (typeof entry.cover === 'object' && entry.cover?.url);
              return <Link href={`/projects/${entry.slug}`} key={entry.id} className="group block">
                {cover && <div className="relative mb-5 aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image src={cover} alt={entry.coverAlt || entry.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform group-hover:scale-[1.02]" />
                </div>}
                <div className="flex justify-between gap-4"><h3 className="text-xl font-medium">{entry.title}</h3><span>{entry.year}</span></div>
                <p className="mt-2 text-neutral-600">{entry.discipline}</p>
                <p className="mt-3 leading-relaxed">{entry.summary}</p>
              </Link>;
            })}
          </div>
        )}
      </section>
      <footer className="mt-20 flex flex-wrap justify-between gap-4 border-t border-neutral-300 py-8 text-sm">
        <span>© {new Date().getFullYear()} {site.name}</span>
        {site.contactEmail && <a href={`mailto:${site.contactEmail}`} className="underline">{site.contactEmail}</a>}
      </footer>
    </main>
  );
}
