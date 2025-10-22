import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { getCurrentUser } from '@/lib/data';
import { LogOut, User as UserIcon, LayoutDashboard, BookCopy } from 'lucide-react';

export async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="bg-card border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Logo />
          <span className="font-headline text-xl font-bold">
            ProjectConnect
          </span>
        </Link>
        <div className="flex items-center gap-4">
          {user.role === 'student' && (
             <Button variant="ghost" asChild>
                <Link href="/student/dashboard">
                    <BookCopy className="mr-2" />
                    My Dashboard
                </Link>
             </Button>
          )}
          {user.role === 'mentor' && (
            <Button variant="outline" asChild>
              <Link href="/mentor/dashboard">
                <LayoutDashboard className="mr-2" />
                Mentor Dashboard
              </Link>
            </Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                  <AvatarFallback>
                    {user.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <UserIcon className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
               {user.role === 'student' && (
                <DropdownMenuItem asChild>
                  <Link href="/student/dashboard">
                    <BookCopy className="mr-2 h-4 w-4" />
                    <span>Student Dashboard</span>
                  </Link>
                </DropdownMenuItem>
              )}
              {user.role === 'mentor' && (
                <DropdownMenuItem asChild>
                  <Link href="/mentor/dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    <span>Mentor Dashboard</span>
                  </Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
