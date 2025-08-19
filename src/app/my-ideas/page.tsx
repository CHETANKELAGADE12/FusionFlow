
import { MainLayout } from '@/components/main-layout';
import { IdeaCard } from '@/components/idea-card';
import { getMyIdeas } from '@/app/actions';
import { Card } from '@/components/ui/card';
import { headers } from 'next/headers';
import { users } from '@/lib/data';
import { User } from '@/lib/types';

// This is a dummy way to get the current user. In a real app, this would be from a session.
function getCurrentUser(): User | undefined {
    const cookieHeader = headers().get('cookie');
    if (!cookieHeader) return users.find(u => u.role === 'Employee');

    const userIdCookie = cookieHeader.split(';').find(c => c.trim().startsWith('user-id='));

    if (userIdCookie) {
        const userId = userIdCookie.split('=')[1];
        return users.find(u => u.id === userId);
    }

    // Fallback for role-based cookie if user-id is not set
    if (cookieHeader.includes('user-role=Admin')) return users.find(u => u.role === 'Admin');
    if (cookieHeader.includes('user-role=Manager')) return users.find(u => u.role === 'Manager');
    
    return users.find(u => u.role === 'Employee');
}


export default async function MyIdeasPage() {
    const user = getCurrentUser();
    
    if (!user) {
        return (
            <MainLayout>
                <Card>
                    <div className="text-center py-12 text-muted-foreground">
                        <p>User not found. Please select a user.</p>
                    </div>
                </Card>
            </MainLayout>
        )
    }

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
