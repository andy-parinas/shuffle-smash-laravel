import DataTable from '@/pages/admin/games/tables/data-table';
import { columns } from '@/pages/admin/games/tables/columns';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import admin from '@/routes/admin';
import Pagination from '@/pages/admin/games/tables/pagination';
import { PaginatedGames } from '@/types';
import { useClubs } from '@/context/ClubsContextProvider';
import { useEffect } from 'react';


interface Props {
    games: PaginatedGames;
    handlePageChange: (page: number) => void;
}

export default function GameData({ games, handlePageChange }: Props)
{
    const { data, meta } = games;

    const {selectedClub} = useClubs();

    useEffect(() => {
        console.log('selectedClub in GameData:', selectedClub);

    }, [selectedClub]);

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
    )
}
