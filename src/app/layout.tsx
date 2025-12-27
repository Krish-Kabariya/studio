
import type { Metadata } from 'next';
import { Open_Sans } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
import Link from 'next/link';
import { GearGuardLogo } from '@/components/icons';
import { LayoutDashboard, Wrench, CalendarDays, Users } from 'lucide-react';

const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'GearGuard',
  description: 'Equipment Maintenance and Tracking',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${openSans.variable} dark`}>
      <body className="font-body antialiased">
        <ConditionalSidebar>
          {children}
        </ConditionalSidebar>
        <Toaster />
      </body>
    </html>
  );
}

function ConditionalSidebar({ children }: { children: React.ReactNode }) {
  // This is a placeholder for logic that will determine if the sidebar should be shown.
  // For now, we will assume we are not on a login/signup page.
  // A more robust solution would check the current pathname.
  const showSidebar = true; 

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
