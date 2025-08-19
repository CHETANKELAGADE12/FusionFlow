'use client';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { Header } from '@/components/header';
import { LayoutDashboard, Lightbulb, ClipboardList } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/hooks/use-user';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useUser();
  const isManager = user.role === 'Manager' || user.role === 'Admin';

  const menuItems = [
    { href: '/', icon: LayoutDashboard, label: 'Dashboard', tooltip: 'Dashboard', active: pathname === '/' },
    { href: '/my-ideas', icon: Lightbulb, label: 'My Ideas', tooltip: 'My Ideas', active: pathname === '/my-ideas' },
    ...(isManager ? [{ href: '/awaiting-review', icon: ClipboardList, label: 'Awaiting Review', tooltip: 'Awaiting Review', active: pathname === '/awaiting-review' }] : [])
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar collapsible="icon">
          <SidebarContent>
            <SidebarHeader className="p-4 justify-center">
              <Lightbulb className="size-8 text-primary" />
            </SidebarHeader>
            <SidebarMenu>
              {menuItems.map(item => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={item.active} tooltip={item.tooltip}>
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="flex flex-1 flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto bg-background p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
