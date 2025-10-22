import { getApplicationById, getProjectById, getUserById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Download, Share2 } from 'lucide-react';
import Link from 'next/link';

export default async function CertificatePage({ params }: { params: { id: string } }) {
  const application = await getApplicationById(params.id);

  if (!application || application.status !== 'completed' || !application.certificateURL) {
    notFound();
  }

  const student = await getUserById(application.studentId);
  const project = await getProjectById(application.projectId);

  if (!student || !project) {
    notFound();
  }

  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    // In a real app, this would be the public URL to this certificate page
    `https://project-connect.app/certificate/${application.id}` 
  )}`;

  return (
    <div className="container mx-auto max-w-3xl py-12 px-4 md:px-6">
      <Card className="overflow-hidden shadow-2xl">
        <CardHeader className="bg-muted p-6 md:p-8 text-center">
          <Award className="mx-auto w-12 h-12 md:w-16 md:h-16 text-accent mb-4" />
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-primary">Certificate of Completion</h1>
          <p className="text-muted-foreground">This certifies that</p>
        </CardHeader>
        <CardContent className="p-6 md:p-8 text-center">
          <p className="font-headline text-3xl md:text-4xl font-bold mb-2">{student.name}</p>
          <p className="text-md md:text-lg text-muted-foreground mb-6">
            has successfully completed the project
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-primary mb-2">"{project.title}"</h2>
          <p className="text-sm md:text-md text-muted-foreground mb-8">by {project.company}</p>

          <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground border-t pt-4 gap-4">
            <div>
              <p className="font-semibold">Date Issued</p>
              <p>{new Date(application.updatedAt).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="font-semibold">Rating</p>
              <p>{application.mentorRating} / 5 Stars</p>
            </div>
             <div>
              <p className="font-semibold">Certificate ID</p>
              <p className="font-mono text-xs truncate">{application.id}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild>
              <Link href={application.certificateURL} target="_blank">
                <Download className="mr-2" />
                Download PDF
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={linkedInShareUrl} target="_blank">
                <Share2 className="mr-2" />
                Share to LinkedIn
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
