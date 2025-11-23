import {
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import api from '@/routes/api';
import { BreadcrumbItem, Club, Location } from '@/types';
import { Field, Input } from '@headlessui/react';
import { Head, router, useForm } from '@inertiajs/react';
import axios from 'axios';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import ClubSelect from './forms/club-select';
import { DateTimePicker } from './forms/date-time-picker';
import { LocationCreateDialog } from './forms/location-create-dialog';
import LocationSelect from './forms/location-select';
import { useClubs } from '@/context/ClubsContextProvider';
import GameForm from '@/pages/admin/games/forms/game-form';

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

interface Response {
    results: Location[];
}

export default function GameCreate() {

    const [openLocationCreate, setOpenLocationCreate] = useState(false);


    // useEffect(() => {
    //     const locationFetch = async () => {
    //         if (selectedClub) {
    //             console.log("fetching locations for club:", selectedClub);
    //             try {
    //                 setFetchingClub(true);
    //                 const { data } = await axios.get<Response>(
    //                     api.club.locations.index({ clubUuid: selectedClub.uuid })
    //                         .url,
    //                 );
    //
    //                 setLocations(data.results);
    //             } catch (error: unknown) {
    //                 console.error(error);
    //             } finally {
    //                 console.log('completed');
    //                 setFetchingClub(false);
    //             }
    //         }
    //     }
    //     locationFetch();
    // }, [selectedClub]);

    const {
        data: formData,
        setData,
        post,
        errors,
        clearErrors,
    } = useForm({
        clubUuid: '',
        location: 0,
        schedule: '',
        slots: '',
    });



    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="mx-auto flex h-full w-3/4 flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <GameForm  />
                <LocationCreateDialog
                    open={openLocationCreate}
                    setOpen={setOpenLocationCreate}
                    clubUuid={formData.clubUuid}
                    onLocationSubmitted={() =>
                        console.log(formData.clubUuid)
                    }
                />
            </div>
        </AppLayout>
    );
}
