import type { Metadata } from 'next';
import Link from 'next/link';

import { assetMedia } from '@/components/raisonne/landing/lib';
import { Container, PageHeader, Section } from '@/components/raisonne/shell/page';
import { MediaStill } from '@/components/raisonne/works/media-still';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getSiteData } from '@/fixtures';
import { pageMetadata } from '@/lib/seo/metadata';

const BEIT_KLETZEL_CARDS = [
  {
    title: 'Digital Registry',
    description: 'Comprehensive high-resolution digitalization for academia.',
  },
  {
    title: 'Structured Archive',
    description: 'Building a unified, museum-quality collection in Israel.',
  },
  {
    title: 'Global Search',
    description: 'Reclaiming lost canvases across the former USSR and Europe.',
  },
] as const;

const OLIM_CARDS = [
  {
    title: 'Precedent of Respect',
    description: 'Systematic institutional integration of immigrant artistic heritage.',
  },
  {
    title: 'Cultural Magnet',
    description: 'Attracting global creative talent and encouraging the new Aliyah.',
  },
  {
    title: 'Generational Bridge',
    description: 'Fostering dialogue between classics and contemporary masters.',
  },
] as const;

const FOUNDATION_PROJECTS = [
  {
    title: 'Catalogue Raisonné',
    description: 'Watch or join the work-in-progress over the digital publication of the catalogue raisonné.',
    href: '/physical-works',
  },
  {
    title: 'Exhibitions',
    description: 'Find information on upcoming and past exhibitions featuring Kletzel’s artworks.',
    href: '/exhibitions',
  },
  {
    title: 'Beit Kletzel',
    description: 'Cultural center in Jerusalem.',
    href: '#beit-kletzel',
  },
  {
    title: 'Publications',
    description: 'Discover our collection of peer-reviewed papers and monographs on Kletzel’s work.',
    href: '/about',
  },
] as const;

export function generateMetadata(): Metadata {
  return pageMetadata('projects', {
    title: 'Projects',
    description:
      'Beit Kletzel cultural center in Jerusalem, digital catalogue raisonné, archival research, and initiatives empowering immigrant artists.',
    path: '/projects',
  });
}

export default function ProjectsPage() {
  const data = getSiteData();
  const galleryWorks = data.physicalWorks.filter(work => work.featured && work.cover).slice(0, 6);

  return (
    <Container size="editorial" className="pb-12 md:pb-16">
      <PageHeader
        eyebrow="Launch · 2028"
        title="Beit Kletzel"
        description="A hybrid cultural center in Jerusalem."
        actions={
          <>
            <Button nativeButton={false} render={<Link href="/physical-works" />}>
              Explore the Collection
            </Button>
            <Button variant="outline" nativeButton={false} render={<Link href="/foundation" />}>
              About the Foundation
            </Button>
          </>
        }
      />

      <Section
        id="beit-kletzel"
        title="Beit Kletzel Cultural Center"
        description="Integration into the National Canon and securing a permanent place in global art history."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {BEIT_KLETZEL_CARDS.map(item => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="olim-artists"
        title="Empowering Olim Artists"
        description="Creating an incubation program and supporting contemporary immigrant artists."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {OLIM_CARDS.map(item => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="explore-projects" title="Explore Foundation’s Projects">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDATION_PROJECTS.map(project => (
            <Link
              key={project.title}
              href={project.href}
              className="group/project block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Card className="h-full transition-colors group-hover/project:ring-foreground/25">
                <CardHeader>
                  <CardTitle className="underline-offset-4 group-hover/project:underline">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {galleryWorks.length > 0 ? (
        <Section
          id="virtual-gallery"
          title="Virtual Gallery"
          description="Experience a curated selection of Veniamin Kletzel’s masterpieces online."
        >
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {galleryWorks.map(work => (
              <li key={work.slug} className="min-w-0">
                <Link
                  href={`/physical-works/${encodeURIComponent(work.slug)}`}
                  className="group/work flex flex-col gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <MediaStill
                    media={assetMedia(work.cover)}
                    alt=""
                    as="span"
                    fit="cover"
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    className="transition-opacity group-hover/work:opacity-90"
                  />
                  <span className="line-clamp-2 text-xs font-medium underline-offset-4 group-hover/work:underline">
                    {work.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section
        id="join"
        title="Join Our Mission"
        description="Support the preservation of Veniamin Kletzel’s artistic legacy and contribute to art scholarship."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button nativeButton={false} render={<Link href="/physical-works" />}>
            Explore the Collection
          </Button>
          <Button variant="outline" nativeButton={false} render={<Link href="/foundation" />}>
            Learn about the Foundation
          </Button>
        </div>
      </Section>
    </Container>
  );
}
