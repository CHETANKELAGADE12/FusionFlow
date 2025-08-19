'use client';
import type { Idea } from '@/lib/types';
import { useUser } from '@/hooks/use-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowUp, Paperclip, Send } from 'lucide-react';
import { StatusBadge } from './status-badge';
import { Comment } from './comment';
import { format } from 'date-fns';

interface IdeaContentProps {
  idea: Idea;
}

export function IdeaContent({ idea }: IdeaContentProps) {
  const { user } = useUser();
  const isManager = user.role === 'Manager' || user.role === 'Admin';
  const isAdmin = user.role === 'Admin';

  const getInitials = (name: string) => {
    return name.split(' ').map((n) => n[0]).join('');
  };

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <StatusBadge status={idea.status} className="mb-2 w-fit" />
            <CardTitle className="text-3xl font-bold">{idea.title}</CardTitle>
            <CardDescription className="flex items-center gap-4 text-base">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={idea.author.avatar} alt={idea.author.name} data-ai-hint="person" />
                  <AvatarFallback>{getInitials(idea.author.name)}</AvatarFallback>
                </Avatar>
                <span>{idea.author.name}</span>
              </div>
              <span>•</span>
              <span>{format(idea.createdAt, 'PPP')}</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap leading-relaxed">{idea.description}</p>
            {idea.attachments && idea.attachments.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold mb-2">Attachments</h3>
                <div className="flex flex-col gap-2">
                  {idea.attachments.map((file, index) => (
                    <Button key={index} variant="outline" asChild className="w-fit">
                      <a href={file.url} download>
                        <Paperclip className="mr-2 h-4 w-4" />
                        {file.name}
                      </a>
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="gap-2 text-lg">
              <ArrowUp className="h-5 w-5" />
              <span>Upvote ({idea.upvotes})</span>
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Comments ({idea.comments.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {idea.comments.map((comment) => (
              <Comment key={comment.id} comment={comment} />
            ))}
          </CardContent>
          <CardFooter className="flex flex-col items-start gap-4">
            <Separator />
            <div className="flex w-full items-start gap-4">
                <Avatar className="h-10 w-10 border">
                    <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person" />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                    <Textarea placeholder="Add your comment..." className="min-h-24" />
                    <Button>
                        <Send className="mr-2 h-4 w-4" /> Post Comment
                    </Button>
                </div>
            </div>
          </CardFooter>
        </Card>
      </div>

      <div className="md:col-span-1 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Idea Status</CardTitle>
          </CardHeader>
          <CardContent>
            <StatusBadge status={idea.status} className="w-full justify-center text-lg py-2" />
          </CardContent>
        </Card>

        {isManager && (
            <Card>
                <CardHeader>
                    <CardTitle>Managerial Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <Textarea placeholder="Add review remarks..." />
                    <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline">Send Back</Button>
                        <Button>
                            {isAdmin ? 'Approve' : 'Recommend Approval'}
                        </Button>
                    </div>
                    {isAdmin && <Button variant="destructive" className="w-full">Reject</Button>}
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
