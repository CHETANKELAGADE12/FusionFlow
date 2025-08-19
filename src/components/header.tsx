'use client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lightbulb, Plus, Search } from 'lucide-react';
import { UserNav } from './user-nav';
import { NotificationsPopover } from './notifications-popover';
import { NewIdeaDialog } from './new-idea-dialog';
import { SidebarTrigger } from './ui/sidebar';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <Lightbulb className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold">FusionFlow</h1>
      </div>
      <div className="relative ml-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search ideas..."
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
        />
      </div>
      <NewIdeaDialog>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Idea</span>
        </Button>
      </NewIdeaDialog>
      <NotificationsPopover />
      <UserNav />
    </header>
  );
}
