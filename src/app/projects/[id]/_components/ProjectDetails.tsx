import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import type { Project } from '@/lib/types';

interface ProjectDetailsProps {
  project: Project;
}

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <article>
      <div className="relative h-64 md:h-80 w-full rounded-lg overflow-hidden mb-8 shadow-lg">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          className="object-cover"
          data-ai-hint={project.imageHint}
          priority
        />
      </div>

      <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
        {project.title}
      </h1>
      <p className="text-lg text-muted-foreground mt-1">by {project.company}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="default">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none mt-8">
        <p>{project.longDescription}</p>
      </div>
    </article>
  );
}
