import { getApplicationWithProject, getUserById } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Award,
  ExternalLink,
  MessageSquare,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

function MentorFeedback({
  feedback,
  rating,
}: {
  feedback?: string;
  rating?: number;
}) {
  if (!feedback) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Awaiting Feedback</CardTitle>
          <CardDescription>
            Your submission is being reviewed. Check back soon for mentor
            feedback and your project rating.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <CardTitle className="font-headline">Mentor Review</CardTitle>
            <CardDescription>
              Feedback on your project submission.
            </CardDescription>
          </div>
          <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/50 text-yellow-600 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800 rounded-full px-3 py-1 text-sm font-bold flex-shrink-0">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span>
              {rating} / 5
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="italic text-muted-foreground">"{feedback}"</p>
      </CardContent>
    </Card>
  );
}

export default async function ApplicationDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const application = await getApplicationWithProject(params.id);

  if (!application) {
    notFound();
  }

  const { project } = application;
  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4 md:px-6">
      <Breadcrumb className="mb-8 hidden md:flex">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/student/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Application Details</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <div className="grid gap-8">
        <Card>
          <CardHeader>
             <div className='flex flex-col md:flex-row gap-4'>
                <div className="relative h-32 w-full md:w-48 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={project.imageHint}
                    />
                </div>
                <div>
                    <CardTitle className="font-headline text-xl md:text-2xl">{project.title}</CardTitle>
                    <CardDescription>by {project.company}</CardDescription>
                     <div className="flex items-center gap-2 mt-2">
                        <Badge variant={application.status === 'completed' ? 'default' : 'outline'} className="capitalize">{application.status}</Badge>
                        <p className="text-sm text-muted-foreground">
                            Applied on {new Date(application.appliedAt).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            {application.submissionLink && (
              <div className="space-y-2">
                <h3 className="font-semibold">Your Submission</h3>
                <Link
                  href={application.submissionLink}
                  target="_blank"
                  className="flex items-center gap-2 text-blue-500 hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="truncate">{application.submissionLink}</span>
                </Link>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex-col sm:flex-row gap-2">
            {application.status === 'completed' && application.certificateURL && (
              <Button asChild>
                <Link href={`/certificate/${application.id}`}>
                  <Award className="mr-2" />
                  View Certificate
                </Link>
              </Button>
            )}
             <Button asChild variant="outline">
                <Link href={`/projects/${project.id}`}>
                    <MessageSquare className="mr-2" />
                    View Project
                </Link>
              </Button>
          </CardFooter>
        </Card>

        <MentorFeedback
          feedback={application.mentorFeedback}
          rating={application.mentorRating}
        />
      </div>
    </div>
  );
}
