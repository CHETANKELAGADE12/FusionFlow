'use client';
import type { Comment as CommentType } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { Button } from './ui/button';

interface CommentProps {
  comment: CommentType;
}

export function Comment({ comment }: CommentProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map((n) => n[0]).join('');
  };

  return (
    <div className="flex items-start gap-4">
      <Avatar className="h-10 w-10 border">
        <AvatarImage src={comment.author.avatar} alt={comment.author.name} data-ai-hint="person" />
        <AvatarFallback>{getInitials(comment.author.name)}</AvatarFallback>
      </Avatar>
      <div className="grid flex-1 gap-1.5">
        <div className="flex items-center justify-between">
          <div className="font-semibold">{comment.author.name}</div>
          <div className="text-xs text-muted-foreground">
            {formatDistanceToNow(comment.createdAt, { addSuffix: true })}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{comment.text}</p>
        <Button variant="link" size="sm" className="w-fit p-0 h-auto">Reply</Button>
        {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4 space-y-4 border-l-2 pl-4">
                {comment.replies.map(reply => <Comment key={reply.id} comment={reply} />)}
            </div>
        )}
      </div>
    </div>
  );
}
