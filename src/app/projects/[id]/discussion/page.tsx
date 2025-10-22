import { getDiscussionsForProject, getProjectById } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { formatDistanceToNow } from 'date-fns';

export default async function DiscussionPage({
  params,
}: {
  params: { id: string };
}) {
  const project = await getProjectById(params.id);
  if (!project) {
    notFound();
  }

  const discussions = await getDiscussionsForProject(params.id);

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4 md:px-6">
       <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
           <BreadcrumbItem>
            <BreadcrumbLink href={`/projects/${project.id}`}>{project.title}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Discussion</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <header className="mb-8">
        <h1 className="font-headline text-3xl font-bold">
          Discussion: {project.title}
        </h1>
        <p className="text-muted-foreground mt-1">
          Collaborate, ask questions, and share ideas about this project.
        </p>
      </header>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline">Start a New Discussion</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div>
              <Label htmlFor="threadTitle">Title</Label>
              <Input id="threadTitle" placeholder="e.g., Idea for a new feature" />
            </div>
            <div>
              <Label htmlFor="comment">Comment</Label>
              <Textarea
                id="comment"
                placeholder="Share your thoughts in detail..."
              />
            </div>
            <Button>Post Thread</Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-headline font-bold">Active Threads</h2>
        {discussions.map((discussion) => (
          <Card key={discussion.id}>
            <CardHeader>
              <CardTitle>{discussion.threadTitle}</CardTitle>
              <div className="flex items-center gap-3 text-sm text-muted-foreground pt-2">
                 <Avatar className="h-8 w-8">
                    <AvatarImage src={discussion.author?.avatarUrl} alt={discussion.author?.name} />
                    <AvatarFallback>{discussion.author?.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{discussion.author?.name}</span>
                <span>&middot;</span>
                <span>{formatDistanceToNow(new Date(discussion.createdAt), { addSuffix: true })}</span>
                 <span>&middot;</span>
                <Badge variant={discussion.status === 'Open' ? 'secondary' : 'outline'}>{discussion.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{discussion.initialComment}</p>
            </CardContent>
            <CardFooter>
                <Button variant="ghost">Reply</Button>
            </CardFooter>
          </Card>
        ))}
        {discussions.length === 0 && (
            <div className="text-center text-muted-foreground py-10">
                <p>No discussions yet. Be the first to start one!</p>
            </div>
        )}
      </div>
    </div>
  );
}
