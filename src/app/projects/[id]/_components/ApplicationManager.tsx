'use client';

import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckCircle,
  FileClock,
  Send,
  XCircle,
  Loader2,
  Trophy,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { applyToProject, submitWork } from '@/lib/actions';
import type { Application, Project, User } from '@/lib/types';

interface ApplicationManagerProps {
  project: Project;
  initialApplication: Application | undefined;
  user: User;
}

const SubmissionSchema = z.object({
  submissionLink: z.string().url({ message: 'Please provide a valid URL.' }),
});

function ApplyCard({
  projectId,
  studentId,
}: {
  projectId: string;
  studentId: string;
}) {
  const [state, formAction] = useFormState(applyToProject.bind(null, projectId, studentId), null);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
    } else if (state?.success === false) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Apply for this Project</CardTitle>
        <CardDescription>
          Ready to take on the challenge? Submit your application now.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction}>
          <SubmitButton icon={<Send />} text="Apply Now" />
        </form>
      </CardContent>
    </Card>
  );
}

function StatusCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        {icon}
        <CardTitle className="font-headline mt-4">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

function SubmissionCard({
  projectId,
  applicationId,
}: {
  projectId: string;
  applicationId: string;
}) {
  const { toast } = useToast();
  const [state, formAction] = useFormState(submitWork.bind(null, projectId, applicationId), null);

  const form = useForm<z.infer<typeof SubmissionSchema>>({
    resolver: zodResolver(SubmissionSchema),
    defaultValues: {
      submissionLink: '',
    },
  });

  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
    } else if (state?.success === false && state.message) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: state.message,
        });
    }
  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-accent" />
            <div>
                <CardTitle className="font-headline">Congratulations!</CardTitle>
                <CardDescription>Your application was accepted.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Separator className="my-4" />
        <p className="font-semibold mb-4 text-center">Submit Your Work</p>
        <Form {...form}>
          <form action={formAction} className="space-y-4">
            <FormField
              control={form.control}
              name="submissionLink"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>GitHub Repository or Live URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://github.com/..." {...field} />
                  </FormControl>
                  <FormMessage>{state?.errors?.submissionLink}</FormMessage>
                </FormItem>
              )}
            />
            <SubmitButton icon={<Send />} text="Submit Work" />
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function CompletedCard({ submissionLink }: { submissionLink: string }) {
    return (
        <Card>
            <CardHeader className="items-center text-center">
                <CheckCircle className="w-12 h-12 text-green-500" />
                <CardTitle className="font-headline mt-4">Work Submitted</CardTitle>
                <CardDescription>You have successfully submitted your work for this project.</CardDescription>
            </CardHeader>
            <CardContent>
                <Separator className="my-4" />
                <div className="space-y-2 text-center">
                    <Label>Your Submission</Label>
                    <p className="text-sm text-blue-600 dark:text-blue-400 break-all">
                        <a href={submissionLink} target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">
                            {submissionLink}
                        </a>
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}

function SubmitButton({ icon, text }: { icon: React.ReactNode, text: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Processing...
        </>
      ) : (
        <>
          {icon}
          {text}
        </>
      )}
    </Button>
  );
}
// We have to import useFormStatus from 'react-dom' not 'react-hook-form'
import { useFormStatus } from 'react-dom';

export default function ApplicationManager({
  project,
  initialApplication,
  user,
}: ApplicationManagerProps) {
  if (user.role !== 'student') {
    return null;
  }

  if (!initialApplication) {
    return <ApplyCard projectId={project.id} studentId={user.id} />;
  }

  switch (initialApplication.status) {
    case 'pending':
      return (
        <StatusCard
          icon={<FileClock className="w-12 h-12 text-muted-foreground" />}
          title="Application Pending"
          description="Your application is under review. You will be notified of the outcome."
        />
      );
    case 'rejected':
      return (
        <StatusCard
          icon={<XCircle className="w-12 h-12 text-destructive" />}
          title="Application Not Successful"
          description="We appreciate your interest, but your application was not selected at this time."
        />
      );
    case 'accepted':
      return <SubmissionCard projectId={project.id} applicationId={initialApplication.id} />;
    case 'completed':
        return <CompletedCard submissionLink={initialApplication.submissionLink!} />;
    default:
      return <ApplyCard projectId={project.id} studentId={user.id} />;
  }
}
