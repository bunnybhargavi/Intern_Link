import { notFound } from 'next/navigation';
import { getProjectById, getApplicationForProject, getCurrentUser } from '@/lib/data';
import ProjectDetails from './_components/ProjectDetails';
import ApplicationManager from './_components/ApplicationManager';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import type { Metadata } from 'next';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProjectById(params.id);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | ProjectConnect`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProjectById(params.id);

  if (!project) {
    notFound();
  }

  const user = await getCurrentUser();
  // In a real app, application data might change due to server actions.
  // We fetch it here to ensure the most up-to-date state is passed to client components.
  const application = await getApplicationForProject(params.id, user.id);

  return (
    <div className="container mx-auto max-w-6xl py-8 px-4 md:px-6">
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{project.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <ProjectDetails project={project} />
        </div>
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <ApplicationManager
              project={project}
              initialApplication={application}
              user={user}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
