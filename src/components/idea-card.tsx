import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowUp, MessageSquare } from 'lucide-react';
import type { Idea } from '@/lib/types';
import { StatusBadge } from './status-badge';
import { formatDistanceToNow } from 'date-fns';

interface IdeaCardProps {
  idea: Idea;
}

export function IdeaCard({ idea }: IdeaCardProps) {
    const getInitials = (name: string) => {
        return name.split(' ').map((n) => n[0]).join('');
    }

  return (
    <Card className="flex flex-col transition-shadow duration-300 hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
            <Link href={`/ideas/${idea.id}`} className="hover:underline">
                <CardTitle className="text-xl font-bold">{idea.title}</CardTitle>
            </Link>
            <StatusBadge status={idea.status} />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="line-clamp-3 text-muted-foreground">{idea.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                    <AvatarImage src={idea.author.avatar} alt={idea.author.name} data-ai-hint="person" />
                    <AvatarFallback>{getInitials(idea.author.name)}</AvatarFallback>
                </Avatar>
                <span>{idea.author.name}</span>
            </div>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{formatDistanceToNow(idea.createdAt, { addSuffix: true })}</span>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
                <ArrowUp className="h-4 w-4" />
                <span>{idea.upvotes}</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
                <MessageSquare className="h-4 w-4" />
                <span>{idea.comments.length}</span>
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
