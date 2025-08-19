import { getIdeaById } from '@/app/actions';
import { MainLayout } from '@/components/main-layout';
import { IdeaContent } from '@/components/idea-content';
import { notFound } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

export default async function IdeaPage({ params }: { params: { id: string } }) {
  const idea = await getIdeaById(params.id);

  if (!idea) {
    notFound();
  }

  return (
    <MainLayout>
      <IdeaContent idea={idea} />
    </MainLayout>
  );
}

export function Loading() {
  return (
    <MainLayout>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-1/4 mb-2" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/2 mt-2" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </CardContent>
            <CardFooter>
              <Skeleton className="h-10 w-32" />
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-1/3" />
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="grid flex-1 gap-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="grid flex-1 gap-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-12 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}

// Dummy components for loading skeleton
const Card = ({children, className}: {children: React.ReactNode, className?: string}) => <div className={className}>{children}</div>
const CardHeader = ({children}: {children: React.ReactNode}) => <div className="p-6 space-y-2">{children}</div>
const CardContent = ({children}: {children: React.ReactNode}) => <div className="p-6 pt-0">{children}</div>
const CardFooter = ({children}: {children: React.ReactNode}) => <div className="p-6 pt-0">{children}</div>
