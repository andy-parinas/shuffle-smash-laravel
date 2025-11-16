import { Game } from '@/types';
import { ColumnDef } from '@tanstack/react-table';

export const columns: ColumnDef<Game>[] = [
    {
        accessorKey: 'id',
        header: 'Id',
    },
    {
        accessorKey: 'location.name',
        header: 'Location',
    },
    {
        accessorKey: 'schedule',
        header: 'Schedule',
    },
    {
        accessorKey: 'status',
        header: 'Status',
    },
    {
        accessorKey: 'available_slots',
        header: 'Available Slots',
    },
];
