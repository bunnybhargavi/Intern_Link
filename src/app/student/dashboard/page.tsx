import { getCurrentUser, getApplicationsByStudentId, getProjectById } from '@/lib/data';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Award, Star, CheckCircle, FileClock, XCircle, Send } from 'lucide-react';
import { format } from 'date-fns';

const statusIcons: { [key: string]: React.ReactNode } = {
  pending: <FileClock className="w-4 h-4 text-muted-foreground" />,
  accepted: <CheckCircle className="w-4 h-4 text-blue-500" />,
  submitted: <Send className="w-4 h-4 text-blue-500" />,
  completed: <Award className="w-4 h-4 text-green-500" />,
  rejected: <XCircle className="w-4 h-4 text-destructive" />,
};

export default async function StudentDashboard() {
  const student = await getCurrentUser();

  if (student.role !== 'student') {
    return (
      <div className="container mx-auto py-8">
        <p>You are not authorized to view this page.</p>
      </div>
    );
  }

  const applications = await getApplicationsByStudentId(student.id);
  const completedProjectsCount = applications.filter(
    (app) => app.status === 'completed'
  ).length;

  const applicationsWithProjects = await Promise.all(
    applications.map(async (app) => {
      const project = await getProjectById(app.projectId);
      return { ...app, project };
    })
  );

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <header className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Student Dashboard</h1>
        <p className="text-muted-foreground">
          Track your progress and manage your projects.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">Progress Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <Award className="w-10 h-10 text-accent" />
              <div>
                <p className="text-2xl font-bold">{completedProjectsCount}</p>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Next Milestone</p>
              <Progress value={(completedProjectsCount / 5) * 100} className="w-full" />
              <p className="mt-1 text-xs text-muted-foreground">Complete {5 - completedProjectsCount} more projects to earn a "Top Talent" badge.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline">My Skills</CardTitle>
                <CardDescription>Skills you've gained from projects.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {student.skills?.map(skill => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                    {(!student.skills || student.skills.length === 0) && (
                        <p className="text-sm text-muted-foreground">No skills listed yet. Complete projects to add skills!</p>
                    )}
                </div>
            </CardContent>
            <CardFooter>
                <Button asChild variant="outline">
                    <Link href="/profile">Manage Skills</Link>
                </Button>
            </CardFooter>
        </Card>
      </div>

      <div className="mt-12">
        <h2 className="font-headline text-2xl font-bold mb-4">My Projects</h2>
        <div className="space-y-4">
            {applicationsWithProjects.map(app => (
                <Card key={app.id}>
                  <Link href={`/applications/${app.id}`} className="block hover:bg-muted/50">
                    <CardContent className="p-4 grid grid-cols-2 md:grid-cols-4 items-center gap-4">
                        <div className="md:col-span-2">
                            <h3 className="font-semibold text-lg">{app.project?.title}</h3>
                            <p className="text-sm text-muted-foreground">{app.project?.company}</p>
                        </div>
                         <div className="flex items-center gap-2">
                            {statusIcons[app.status]}
                            <Badge variant={app.status === 'completed' ? 'default' : 'outline'} className="capitalize">{app.status}</Badge>
                        </div>
                        <div className="flex justify-end items-center gap-2 col-start-2 md:col-start-4">
                             {app.status === 'completed' && app.mentorRating && (
                                <div className="flex items-center gap-1 text-sm font-bold text-yellow-600">
                                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                    <span>{app.mentorRating} / 5</span>
                                </div>
                             )}
                              <Button asChild variant="ghost">
                                <Link href={`/applications/${app.id}`}>View Details</Link>
                             </Button>
                        </div>
                    </CardContent>
                  </Link>
                </Card>
            ))}
             {applications.length === 0 && (
                <Card className="text-center py-12">
                    <CardContent>
                        <h3 className="text-lg font-semibold">No projects yet</h3>
                        <p className="text-muted-foreground mt-2">Apply for a project to get started!</p>
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
}
