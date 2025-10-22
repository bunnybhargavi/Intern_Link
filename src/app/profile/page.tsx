import { getCurrentUser } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Pencil } from 'lucide-react';

export default async function ProfilePage() {
  const user = await getCurrentUser();

  return (
    <div className="container mx-auto max-w-3xl py-8 px-4 md:px-6">
       <header className="mb-8">
        <h1 className="font-headline text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">
          View and manage your public profile and skills.
        </p>
      </header>

      <div className="grid gap-8">
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <Avatar className="h-20 w-20 border-2 border-primary">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback className="text-2xl">
                        {user.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="font-headline text-2xl">{user.name}</CardTitle>
                        <CardDescription>{user.email}</CardDescription>
                         <Badge className="mt-2 capitalize">{user.role}</Badge>
                    </div>
                </div>
            </CardHeader>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Manage Skills</CardTitle>
                <CardDescription>
                    Add or remove skills to showcase your expertise. This helps mentors find you.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                    {user.skills?.map(skill => (
                        <Badge key={skill} variant="secondary" className="text-base py-1 px-3">
                            {skill}
                        </Badge>
                    ))}
                     {(!user.skills || user.skills.length === 0) && (
                        <p className="text-sm text-muted-foreground">You haven't added any skills yet.</p>
                    )}
                </div>

                <Separator className="my-6" />

                <form className="space-y-4">
                    <div>
                        <Label htmlFor="skillInput">Add a new skill</Label>
                        <div className="flex gap-2 mt-1">
                            <Input id="skillInput" placeholder="e.g., Next.js" />
                            <Button type="submit" disabled>Add Skill</Button>
                        </div>
                         <p className="text-xs text-muted-foreground mt-2">
                           Skill management is coming soon.
                         </p>
                    </div>
                </form>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
