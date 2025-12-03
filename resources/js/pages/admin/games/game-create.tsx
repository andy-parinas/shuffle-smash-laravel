
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import { BreadcrumbItem, Club, GameFormData } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import {  useState } from 'react';
import { LocationCreateDialog } from './forms/location-create-dialog';
import GameForm from '@/pages/admin/games/forms/game-form';
import GameHeader from '@/pages/admin/games/components/game-header';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Games',
        href: admin.games.index.url(),
    },
    {
        title: 'Create',
        href: '',
    },
];

interface Props {
    clubs: Club[];
}


export default function GameCreate() {

    const [openLocationCreate, setOpenLocationCreate] = useState(false);


    const form = useForm<GameFormData>({
        clubUuid: '',
        location: 0,
        schedule: '',
        slots: '',
    });



    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="mx-auto flex h-full w-3/4 flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <GameHeader title="Create New Game For Club:" />
                <GameForm form={form} />
                <LocationCreateDialog
                    open={openLocationCreate}
                    setOpen={setOpenLocationCreate}
                    clubUuid={form.data.clubUuid}
                    onLocationSubmitted={() =>
                        console.log(form.data.clubUuid)
                    }
                />
            </div>
        </AppLayout>
    );
}
