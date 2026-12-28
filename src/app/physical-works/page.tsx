import type { Metadata } from 'next';

import { physicalWorkEntries } from '@/components/raisonne/catalogue/entry';
import { CatalogueListPage } from '@/components/raisonne/catalogue/list-page';
import {
  ALL_VIEWS,
  parseState,
  type CatalogueConfig,
  type RawSearchParams,
} from '@/components/raisonne/catalogue/lib';
import { storedView } from '@/components/raisonne/catalogue/view-cookie';
import { getSiteData } from '@/fixtures';
import { pageMetadata } from '@/lib/seo/metadata';
import { slot } from '@/lib/theme';

/** Physical and phygital works: the ones that exist as objects. */

export function generateMetadata(): Metadata {
  const { artist } = getSiteData();
  return pageMetadata('physical-works', {
    title: 'Живопись',
    description: `Живописные работы — ${artist.name}.`,
    path: '/physical-works',
  });
}

export default async function PhysicalWorksPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  slot('physical-works');
  const params = await searchParams;
  const data = getSiteData();

  const config: CatalogueConfig = {
    basePath: '/physical-works',
    views: ALL_VIEWS,
    defaultView: 'grid',
    defaultSort: 'featured',
    searchPlaceholder: 'Поиск по работам',
    facets: ['medium', 'year'],
    noun: 'работа',
    nounPlural: 'работы',
    empty: {
      title: 'Работ пока нет',
      description: 'Работы появятся здесь после добавления в каталог.',
    },
  };

  const state = parseState(params, config, await storedView());

  return (
    <CatalogueListPage
      title="Живопись"
      description={`Работы — ${data.artist.name}: техника, размеры, сохранность и архивные сведения.`}
      state={state}
      config={config}
      entries={physicalWorkEntries(data)}
    />
  );
}
