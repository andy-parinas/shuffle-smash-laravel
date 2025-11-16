import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import { BreadcrumbItem, Game } from '@/types';
import { Head } from '@inertiajs/react';

interface Props {
    game: Game;
}

export default function GameShow({ game }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Games',
            href: admin.games.index.url(),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
        </AppLayout>
    );
}
