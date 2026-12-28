import type { Metadata } from 'next';
import Link from 'next/link';

import { Container, PageHeader, Section } from '@/components/raisonne/shell/page';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { pageMetadata } from '@/lib/seo/metadata';

const CONTEXT_LOSS_CARDS = [
  {
    title: 'Severed Transit',
    description: 'Loss of original cultural context across borders.',
  },
  {
    title: 'Integration Gap',
    description: 'Immigrant heritage remains outside the national canon.',
  },
  {
    title: 'The CREATORS Insight',
    description: 'Systemic archiving is vital for all Olim artists.',
  },
] as const;

const SOLUTION_POINTS = [
  'Applying proven community-building methodologies.',
  'Creating an incubation program and supporting contemporary immigrant artists.',
  'Attracting global creative intelligentsia to Israel.',
  'Institutional Bridge: Connecting new arrivals with the established Israeli canon.',
  'Fostering dialogue between classics and contemporary masters.',
] as const;

const ROADMAP_STEPS = [
  {
    year: '2026',
    title: 'Infrastructure',
    description: 'Foundation registration and Archival digitization.',
  },
  {
    year: '2027',
    title: 'Establishing Authority',
    description: 'Catalogue Raisonné publication and major retrospective.',
  },
  {
    year: '2028',
    title: 'Integration',
    description: 'House-Museum inauguration.',
  },
] as const;

export function generateMetadata(): Metadata {
  return pageMetadata('foundation', {
    title: 'Foundation',
    description:
      'The Kletzel Art Foundation is dedicated to safeguarding Veniamin Kletzel’s artistic legacy through research, archival digitization, and public engagement.',
    path: '/foundation',
  });
}

export default function FoundationPage() {
  return (
    <Container size="editorial" className="pb-12 md:pb-16">
      <PageHeader
        eyebrow="Our Mission"
        title="Preserving Artistic Legacies"
        description="The Kletzel Art Foundation is dedicated to safeguarding Veniamin Kletzel’s artistic contributions through rigorous research, public engagement, and a commitment to art history’s evolution."
        actions={
          <>
            <Button nativeButton={false} render={<Link href="/projects" />}>
              Explore Projects
            </Button>
            <Button variant="outline" nativeButton={false} render={<Link href="/about" />}>
              About the Artist
            </Button>
          </>
        }
      />

      <Section id="about-foundation" title="About Foundation">
        <p className="max-w-[72ch] text-base/7 text-pretty">
          The Kletzel Art Foundation is a registered Israeli non-profit organization dedicated to the preservation,
          academic research, and institutional integration of the artistic legacy of Veniamin Kletzel (1932–2021). Our
          core mandate is to safeguard Kletzel’s monumental archive from dispersion and ensure his oeuvre takes its
          rightful place within the global art-historical discourse.
        </p>
      </Section>

      <Section id="mission" title="Our Mission and Vision" description="Discover Our Foundation">
        <div className="flex max-w-[72ch] flex-col gap-4 text-base/7 text-pretty">
          <p>
            The Kletzel Art Foundation serves as a digital museum and resource hub, dedicated to the preservation and
            research of Veniamin Kletzel’s significant body of work.
          </p>
          <p>
            Our mission encompasses the celebration and documentation of Kletzel’s artistry, fostering academic
            scholarship, and cultivating public interest in his impactful contribution to 20th-century art.
          </p>
          <p>
            We are undertaking the ultra-high-resolution digitization of this collection to publish a comprehensive
            Catalogue Raisonné and an open-access Digital Museum, guided by an International Academic Advisory Board
            comprising scholars from museums, universities and institutions.
          </p>
        </div>
      </Section>

      <Section
        id="context-loss"
        title="The Threat of Context Loss"
        description="A vast layer of heritage from older-generation immigrant artists remains outside Israel’s academic and institutional discourse."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {CONTEXT_LOSS_CARDS.map(item => (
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
        id="solution"
        title="Systematic integration of immigrant artistic heritage"
        description="Our solution"
      >
        <ul className="flex max-w-[72ch] list-disc flex-col gap-2 pl-5 text-base/7 text-pretty">
          {SOLUTION_POINTS.map(point => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </Section>

      <Section
        id="roadmap"
        title="Our Roadmap"
        description="Our strategic roadmap culminates in the 2028 launch of the “Beit Kletzel” cultural center in Jerusalem. This hybrid institution will host a meticulously recreated memorial workshop, a permanent display of the collection’s masterpieces, and a dynamic curatorial gallery space."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {ROADMAP_STEPS.map(step => (
            <Card key={step.year}>
              <CardHeader className="gap-2">
                <Badge variant="outline" className="w-fit font-mono tabular-nums">
                  {step.year}
                </Badge>
                <CardTitle>{step.title}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="research" title="Academic & Curatorial Collaboration">
        <div className="flex max-w-[72ch] flex-col gap-4 text-base/7 text-pretty text-muted-foreground">
          <p>
            We are open to academic, curatorial, and scientific collaborations focused on the study of Jewish visual
            culture and the phenomenon of “artistic transit” among émigré (repatriant) artists of the 20th century.
          </p>
          <p>
            We invite universities, research centers, and PhD candidates to engage with Veniamin Kletzel’s
            comprehensive archive. Our foundation provides scholars with access to primary sources, including
            unpublished paintings, personal diaries, sketches, and historical correspondence.
          </p>
        </div>
      </Section>
    </Container>
  );
}
