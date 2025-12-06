import { Button } from '@/components/ui/button';
import admin from '@/routes/admin';
import { BreadcrumbItem, PaginatedPlayers } from '@/types';
import { Link, router } from '@inertiajs/react';
import AdminLayout from '../admin-layout';
import { columns } from './tables/columns';
import DataTable from './tables/data-table';
import Pagination from './tables/pagination';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Players',
        href: admin.games.index.url(),
    },
];

export default function PlayerList({
    results: players,
}: {
    results: PaginatedPlayers;
}) {
    const { data, meta } = players;
    console.log(players);

    const handlePageChange = (page: number) => {
        router.get(
            admin.players.index(),
            { page },
            { preserveState: true, preserveScroll: true },
        );
    };

    return (
        <AdminLayout breadcrumbs={breadcrumbs} title="Players">
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <h1 className="flex items-center gap-1 capitalize">
                    <span> Players </span>
                </h1>
                <DataTable columns={columns} data={data} />
                <div className="flex items-center justify-between">
                    <Button asChild variant="outline" size="sm">
                        <Link href={admin.players.create()}>Create Player</Link>
                    </Button>
                    <Pagination onPageChange={handlePageChange} meta={meta} />
                </div>
            </div>
        </AdminLayout>
    );
}
