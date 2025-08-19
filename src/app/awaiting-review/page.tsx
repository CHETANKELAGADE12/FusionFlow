import { MainLayout } from '@/components/main-layout';
import { IdeaCard } from '@/components/idea-card';
import { getIdeasForReview } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import Link from 'next/link';
import { format } from 'date-fns';

export default async function AwaitingReviewPage() {
  const ideasToReview = await getIdeasForReview();

  return (
    <MainLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Awaiting Review</h1>
        <Card>
          <CardHeader>
            <CardTitle>Ideas pending action</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Author</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Submitted</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ideasToReview.map(idea => (
                        <TableRow key={idea.id}>
                            <TableCell>
                                <Link href={`/ideas/${idea.id}`} className="font-medium hover:underline">{idea.title}</Link>
                            </TableCell>
                            <TableCell>{idea.author.name}</TableCell>
                            <TableCell>{idea.category}</TableCell>
                            <TableCell>{format(idea.createdAt, 'PP')}</TableCell>
                            <TableCell>
                                <StatusBadge status={idea.status} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

             {ideasToReview.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                    <p>No ideas are currently awaiting review.</p>
                </div>
             )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
