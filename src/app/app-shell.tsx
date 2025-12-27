
'use client';

import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
import Link from 'next/link';
import { GearGuardLogo } from '@/components/icons';
import { LayoutDashboard, Wrench, CalendarDays, Users } from 'lucide-react';
import { FirebaseClientProvider, useUser } from '@/firebase';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <FirebaseClientProvider>
      <ConditionalSidebar>
        {children}
      </ConditionalSidebar>
      <Toaster />
    </FirebaseClientProvider>
  );
}

function ConditionalSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const authRoutes = ['/login', '/signup'];
  const showSidebar = user && !authRoutes.includes(pathname);

  if (!isClient || (isUserLoading && !authRoutes.includes(pathname))) {
    // You might want to show a loading spinner here
    return <div>Loading...</div>;
  }

  if (!showSidebar) {
    return <>{children}</>;
  }

  return (
     <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <GearGuardLogo className="w-8 h-8 text-primary" />
            <span className="text-lg font-semibold text-foreground">GearGuard</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/equipment">
                  <Wrench />
                  <span>Equipment</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/teams">
                  <Users />
                  <span>Teams</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/calendar">
                  <CalendarDays />
                  <span>Calendar</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
