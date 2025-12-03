import { Button } from '@/components/ui/button';
import { columns } from '@/pages/admin/games/tables/columns';
import DataTable from '@/pages/admin/games/tables/data-table';
import Pagination from '@/pages/admin/games/tables/pagination';
import admin from '@/routes/admin';
import { PaginatedGames } from '@/types';
import { Link } from '@inertiajs/react';

interface Props {
    games: PaginatedGames;
    handlePageChange: (page: number) => void;
}

export default function GameData({ games, handlePageChange }: Props) {
    const { data, meta } = games;

    return (
        <div>
            <DataTable columns={columns} data={data} />
            <div className="flex items-center justify-between">
                <Button asChild variant="outline" size="sm">
                    <Link href={admin.games.create()}>Create New Game</Link>
                </Button>
                <Pagination onPageChange={handlePageChange} meta={meta} />
            </div>
        </div>
    );
}
