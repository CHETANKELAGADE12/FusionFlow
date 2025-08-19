'use client';
import { Bell } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { notifications } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

export function NotificationsPopover() {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
             <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 justify-center rounded-full p-0">{unreadCount}</Badge>
          )}
          <span className="sr-only">Toggle notifications</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0 md:w-96">
        <Card>
            <CardHeader className="p-4">
                <CardTitle>Notifications</CardTitle>
                <CardDescription>You have {unreadCount} unread messages.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <ScrollArea className="h-72">
                    <div className="flex flex-col gap-2 p-4 pt-0">
                        {notifications.map((notification) => (
                            <div key={notification.id} className="flex items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50">
                                <div className="flex h-2 w-2 translate-y-1 rounded-full bg-sky-500" />
                                <div className="grid gap-1">
                                    <p className="text-sm font-medium">{notification.text}</p>
                                    <p className="text-sm text-muted-foreground">{formatDistanceToNow(notification.createdAt, { addSuffix: true })}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}
