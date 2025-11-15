import AppLayout from '@/layouts/app-layout';
import type { PaginatedGames } from '@/types';
import { BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [];

export default function GameList({
    results: games,
}: {
    results: PaginatedGames;
}) {
    console.log('Games', games);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div>DashboardGameList</div>
        </AppLayout>
    );
}
