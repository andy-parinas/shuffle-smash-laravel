import AppLayout from '@/layouts/app-layout';
import GameHeader from '@/pages/admin/games/components/game-header';
import GameForm from '@/pages/admin/games/forms/game-form';
import admin from '@/routes/admin';
import { BreadcrumbItem, GameFormData } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Games',
        href: admin.games.index.url(),
    },
    {
        title: 'Create',
        href: '',
    },
];

export default function GameCreate() {
    const form = useForm<GameFormData>({
        schedule: '',
        allocated_slots: 4,
        num_of_courts: 4,
        description: '',
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Game" />
            <div className="mx-auto flex h-full w-3/4 flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <GameHeader title="Create New Game" />
                <GameForm form={form} />
            </div>
        </AppLayout>
    );
}
