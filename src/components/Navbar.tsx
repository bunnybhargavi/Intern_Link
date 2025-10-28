
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import {
  LogOut,
  User as UserIcon,
  LayoutDashboard,
  BookCopy,
  Menu,
  X,
  Home,
  Search,
} from 'lucide-react';
import type { User } from '@/lib/types';
import { cn } from '@/lib/utils';
// Note: In a real app, this would use a real auth hook.
// We'll simulate it for now. This will be replaced by a proper hook later.
import { useAuth } from '@/hooks/use-auth-sim';
import { Input } from './ui/input';
import { Skeleton } from './ui/skeleton';

function NavLinks({ user, onLinkClick }: { user?: User | null, onLinkClick?: () => void }) {
  const pathname = usePathname();

  const baseLinks = [
    { href: '/', label: 'Home', icon: <Home /> },
  ];

  const userLinks = user ? [
    ...(user.role === 'student' ? [{ href: '/student/dashboard', label: 'Dashboard', icon: <BookCopy /> }] : []),
    ...(user.role === 'mentor' ? [{ href: '/mentor/dashboard', label: 'Dashboard', icon: <LayoutDashboard /> }] : []),
    { href: '/profile', label: 'Profile', icon: <UserIcon /> },
  ] : [];
  
  const links = [...baseLinks, ...userLinks];

  return (
    <>
      {links.map(({ href, label, icon }) => (
        <Button key={href} variant="ghost" asChild className={cn('justify-start', pathname === href && 'bg-accent')} onClick={onLinkClick}>
          <Link href={href} className="flex items-center gap-2">
            {icon}
            {label}
          </Link>
        </Button>
      ))}
    </>
  );
}


function UserMenu({ user }: { user: User }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10 border">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>
              {user.name.split(' ').map((n) => n[0]).join('')}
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
  );
}


export function Navbar() {
  const { user, loading } = useAuth();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className="bg-card border-b sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Logo />
          <span className="font-headline text-xl font-bold hidden sm:inline-block">
            InternLink
          </span>
        </Link>
        
        {isClient && (
          <>
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-2">
                <NavLinks user={user} />
            </nav>

            <div className="flex items-center gap-2">
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search..." className="pl-9 w-40 md:w-64" />
                </div>

                {loading ? (
                    <Skeleton className="h-10 w-10 rounded-full" />
                ) : user ? (
                    <UserMenu user={user} />
                ) : (
                    <Button asChild>
                        <Link href="/api/auth/login">Login</Link>
                    </Button>
                )}

                {/* Mobile Nav Trigger */}
                <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden">
                      <Menu />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full max-w-sm p-0">
                    <SheetHeader className="p-4 flex flex-row justify-between items-center border-b">
                       <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
                            <Logo />
                            <span className="font-headline text-xl font-bold">
                                InternLink
                            </span>
                        </Link>
                        <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                            <X />
                            <span className="sr-only">Close menu</span>
                        </Button>
                    </SheetHeader>
                    <div className="flex h-full flex-col">
                      <div className='p-4'>
                        <div className="relative mb-6">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search..." className="pl-9 w-full" />
                        </div>
                        <nav className="flex flex-col gap-4">
                          <NavLinks user={user} onLinkClick={() => setMobileMenuOpen(false)} />
                        </nav>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
