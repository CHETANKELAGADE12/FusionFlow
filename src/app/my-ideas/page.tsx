
import { MainLayout } from '@/components/main-layout';
import { IdeaCard } from '@/components/idea-card';
import { getMyIdeas } from '@/app/actions';
import { Card } from '@/components/ui/card';
import { headers } from 'next/headers';
import { users } from '@/lib/data';

// This is a dummy way to get the current user. In a real app, this would be from a session.
function getCurrentUser() {
    const cookie = headers().get('cookie');
    // A simple way to get a user, would be replaced by real auth
    if (cookie?.includes('user-role=Admin')) return users.find(u => u.role === 'Admin');
    if (cookie?.includes('user-role=Manager')) return users.find(u => u.role === 'Manager');
    return users.find(u => u.role === 'Employee');
}


export default async function MyIdeasPage() {
    // In a real app, you'd get the user from the session.
    // For now, we'll simulate it based on a simple cookie or default.
    const user = getCurrentUser() || users[0];
    const myIdeas = await getMyIdeas(user.id);

    return (
        <MainLayout>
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
        </MainLayout>
    );
}
