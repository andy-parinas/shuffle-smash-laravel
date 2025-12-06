import { Button } from '@/components/ui/button';
import admin from '@/routes/admin';
import { PaginatedPlayers } from '@/types';
import { Link } from '@inertiajs/react';
import { columns } from './columns';
import DataTable from './data-table';
import Pagination from './pagination';

interface Props {
    players: PaginatedPlayers;
    handlePageChange: (page: number) => void;
}

export default function PlayerData({ players, handlePageChange }: Props) {
    const { data, meta } = players;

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
