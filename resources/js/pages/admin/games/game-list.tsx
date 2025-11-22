import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import type { PaginatedGames } from '@/types';
import { BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { columns } from './tables/columns';
import DataTable from './tables/data-table';
import Pagination from './tables/pagination';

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
    const { data, meta } = games;

    const handlePageChange = (page: number) => {
        router.get(
            admin.games.index(),
            { page },
            { preserveState: true, preserveScroll: true },
        );
    };

    // const pageProps = usePage();
    //
    // console.log('Page Props', pageProps);
    //
    // console.log('Games', data, meta);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <DataTable columns={columns} data={data} />
                <div className="flex items-center justify-between">
                    <Button asChild variant="outline" size="sm">
                        <Link href={admin.games.create()}>Create New Game</Link>
                    </Button>
                    <Pagination onPageChange={handlePageChange} meta={meta} />
                </div>
            </div>
        </AppLayout>
    );
}
