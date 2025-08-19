// This file is intentionally blank. It will be implemented in a future step.
'use client';

import { MainLayout } from '@/components/main-layout';
import { IdeaCard } from '@/components/idea-card';
import { useUser } from '@/hooks/use-user';
import { getMyIdeas } from '@/app/actions';
import { useEffect, useState } from 'react';
import type { Idea } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';

function MyIdeasContent() {
  const { user } = useUser();
  const [myIdeas, setMyIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setLoading(true);
      getMyIdeas(user.id).then((ideas) => {
        setMyIdeas(ideas);
        setLoading(false);
      });
    }
  }, [user]);

  if (loading) {
    return (
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {[...Array(3)].map((_, i) => (
                <CardSkeleton key={i} />
            ))}
        </div>
    );
  }

  return (
    <div className="space-y-8">
        <h1 className="text-3xl font-bold">My Ideas</h1>
        {myIdeas.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {myIdeas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
            ))}
            </div>
        ) : (
            <Card className="mt-6">
                <div className="text-center py-12 text-muted-foreground">
                    <p>You haven't submitted any ideas yet.</p>
                </div>
            </Card>
        )}
    </div>
  );
}

export default function MyIdeasPage() {
    return (
        <MainLayout>
            <MyIdeasContent />
        </MainLayout>
    );
}

const CardSkeleton = () => (
    <div className="p-4 border rounded-lg space-y-4">
        <div className="flex justify-between items-center">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-6 w-20" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="flex justify-between items-center pt-4">
            <div className="flex items-center gap-2">
                <Skeleton className="h-6 w-6 rounded-full" />
                <Skeleton className="h-4 w-24" />
            </div>
            <div className="flex gap-2">
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-8 w-16" />
            </div>
        </div>
    </div>
)
