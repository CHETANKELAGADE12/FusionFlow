
import { MainLayout } from '@/components/main-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { IdeaCard } from '@/components/idea-card';
import { ideas } from '@/lib/data';
import { TrendingUp, CheckCircle, Lightbulb } from 'lucide-react';
import { getIdeasForReview, getMyIdeas } from './actions';

export default async function Home() {
  const stats = [
    { title: 'Total Ideas', value: ideas.length, icon: Lightbulb },
    { title: 'Approved Ideas', value: ideas.filter(i => i.status === 'Approved').length, icon: CheckCircle },
    { title: 'Trending Category', value: 'Innovation', icon: TrendingUp },
  ];

  const allIdeas = ideas;
  const popularIdeas = [...ideas].sort((a,b) => b.upvotes - a.upvotes);
  const recentIdeas = [...ideas].sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime());

  return (
    <MainLayout>
      <div className="space-y-8">
        <section>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All Ideas</TabsTrigger>
              <TabsTrigger value="popular">Popular</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-6">
              <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                {allIdeas.map((idea) => (
                  <IdeaCard key={idea.id} idea={idea} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="popular" className="mt-6">
                 <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                {popularIdeas.map((idea) => (
                  <IdeaCard key={idea.id} idea={idea} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="recent" className="mt-6">
                 <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                {recentIdeas.map((idea) => (
                  <IdeaCard key={idea.id} idea={idea} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </MainLayout>
  );
}
