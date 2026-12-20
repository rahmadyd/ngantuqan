import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { ProjectCard } from "@/components/portfolio/project-card";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/feedback";
import { homeCopy } from "@/lib/queries/home";
import type { Project } from "@/types/models";

export async function SelectedWorks({ projects }: { projects: Project[] }) {
  const { text, links } = await homeCopy("works");

  return (
    <Section>
      <Container>
        <SectionHeading
          index="02"
          eyebrow={text.eyebrow}
          title={text.title}
          lede={text.lede}
          action={
            <Link
              href={links.button}
              className="group inline-flex min-h-11 items-center gap-2 font-label text-sm font-medium text-text transition-colors hover:text-text"
            >
              {text.button}
              <span
                aria-hidden="true"
                className="h-0.5 w-6 bg-text transition-[width] duration-150 ease-out group-hover:w-10"
              />
            </Link>
          }
        />

        {projects.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                priority={index < 2}
                className="lg:col-span-3"
              />
            ))}
          </div>
        ) : (
          <EmptyState
            className="mt-10"
            title={text.emptyTitle}
            description={text.emptyDescription}
            action={
              <ButtonLink href={links.button} variant="outline">
                {text.button}
              </ButtonLink>
            }
          />
        )}
      </Container>
    </Section>
  );
}
