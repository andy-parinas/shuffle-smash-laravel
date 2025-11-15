import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import type { PaginatedGames } from '@/types';
import { BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { columns } from './tables/columns';
import DataTable from './tables/data-table';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Games',
        href: admin.games.index.url(),
    },
];

export default function GameList({
    results: games,
}: {
    results: PaginatedGames;
}) {
    console.log('Games', games);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <DataTable columns={columns} data={games.data} />
            </div>
        </AppLayout>
    );
}
