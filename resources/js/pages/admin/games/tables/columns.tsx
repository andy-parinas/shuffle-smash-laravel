import { Game } from '@/types';
import { ColumnDef } from '@tanstack/react-table';

export const columns: ColumnDef<Game>[] = [
    {
        accessorKey: 'id',
        header: 'Id',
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
        accessorKey: 'allocated_slots',
        header: 'Allocated Slots',
    },
    {
        accessorKey: 'available_slots',
        header: 'Available Slots',
    },
    {
        accessorKey: 'num_of_courts',
        header: 'Number of Courts',
    },
];
