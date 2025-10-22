import {
  getProjectsByCompany,
  getApplicationsForProject,
  getCurrentUser,
  getUserById,
} from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { Application, Project } from '@/lib/types';

async function ApplicationItem({ application }: { application: Application }) {
  const student = await getUserById(application.studentId);
  const teamMembers = application.isGroupApplication && application.teamMembers
    ? await Promise.all(application.teamMembers.map(id => getUserById(id)))
    : [];

  return (
    <div className="p-4 border rounded-lg">
      <div className="flex items-start justify-between">
        <div>
            <div className="flex items-center gap-3">
                 <Avatar className="h-10 w-10">
                    <AvatarImage src={student?.avatarUrl} alt={student?.name} />
                    <AvatarFallback>{student?.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold">{student?.name} {application.isGroupApplication && `(+${teamMembers.length - 1})`}</p>
                    <p className="text-sm text-muted-foreground">{student?.email}</p>
                </div>
            </div>
            {application.isGroupApplication && (
                <div className="flex gap-2 mt-2">
                    {teamMembers.map(member => member && (
                        <Avatar key={member.id} className="h-8 w-8 border-2 border-white">
                           <AvatarImage src={member.avatarUrl} alt={member.name} />
                           <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    ))}
                </div>
            )}
        </div>
        <Badge variant={application.status === 'submitted' ? 'secondary' : 'default'}>{application.status}</Badge>
      </div>

      <div className="mt-4">
        <h4 className="font-semibold text-sm mb-2">Submission</h4>
        <div className="flex items-center gap-2">
          <Link href={application.githubRepo!} target="_blank" className="text-sm text-blue-500 hover:underline break-all">
            {application.githubRepo}
          </Link>
          <ExternalLink className="w-4 h-4" />
        </div>
      </div>
      
      <div className="mt-4 flex gap-2">
          <Button size="sm">Review & Approve</Button>
          <Button size="sm" variant="outline">Reject</Button>
      </div>
    </div>
  );
}

export default async function MentorDashboard() {
  const mentor = await getCurrentUser();

  if (mentor.role !== 'mentor') {
    return (
      <div className="container mx-auto py-8">
        <p>You are not authorized to view this page.</p>
      </div>
    );
  }

  // NOTE: In a real app, company would be dynamically determined
  const projects = await getProjectsByCompany('FinTech Innovations');

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <header className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Mentor Dashboard</h1>
        <p className="text-muted-foreground">
          Review and manage applications for your projects.
        </p>
      </header>
      <div className="space-y-8">
        {projects.map(async (project: Project) => {
          const applications = await getApplicationsForProject(project.id);
          const submittedApps = applications.filter(a => a.status === 'submitted');

          if (submittedApps.length === 0) {
            return null;
          }

          return (
            <Card key={project.id}>
              <CardHeader>
                <CardTitle className="font-headline">{project.title}</CardTitle>
                <CardDescription>
                  {submittedApps.length} new submission(s) to review.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>{`View Submissions (${submittedApps.length})`}</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 pt-4">
                        {submittedApps.map((app) => (
                          <ApplicationItem key={app.id} application={app} />
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          );
        })}
         {projects.filter(async p => (await getApplicationsForProject(p.id)).filter(a => a.status === 'submitted').length > 0).length === 0 && (
            <Card className="text-center py-12">
                <CardContent>
                    <h3 className="text-lg font-semibold">No submissions yet</h3>
                    <p className="text-muted-foreground mt-2">Check back later to review student submissions.</p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
