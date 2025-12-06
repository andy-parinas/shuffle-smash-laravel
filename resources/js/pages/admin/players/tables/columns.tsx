import { Player } from '@/types';
import { ColumnDef } from '@tanstack/react-table';

export const columns: ColumnDef<Player>[] = [
    {
        accessorKey: 'name',
        header: 'name',
    },
    {
        accessorKey: 'email',
        header: 'Email',
    },
    {
        accessorKey: 'phone',
        header: 'Phone',
    },
];
