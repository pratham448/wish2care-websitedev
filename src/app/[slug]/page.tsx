import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { entitySlugs, getEntityBySlug } from "@/lib/entities/data";
import { EntityPage } from "@/components/entity/entity-page";
import { SiteShell } from "@/components/layout/site-shell";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return entitySlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entity = getEntityBySlug(slug);
  if (!entity) return {};

  return {
    title: `${entity.name} | Wish2Care`,
    description: entity.summary,
  };
}

export default async function EntityRoutePage({ params }: PageProps) {
  const { slug } = await params;
  const entity = getEntityBySlug(slug);
  if (!entity) notFound();

  return (
    <SiteShell>
      <EntityPage entity={entity} />
    </SiteShell>
  );
}
