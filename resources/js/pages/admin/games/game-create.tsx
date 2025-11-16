import {
    FieldDescription,
    FieldGroup,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';

import DebugValue from '@/components/debug-value';
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import api from '@/routes/api';
import { BreadcrumbItem, Club, Location } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import axios from 'axios';
import { FormEvent, useCallback, useState } from 'react';
import ClubSelect from './forms/club-select';
import { DateTimePicker } from './forms/date-time-picker';
import { LocationCreateDialog } from './forms/location-create-dialog';
import LocationSelect from './forms/location-select';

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

export default function GameCreate({ clubs }: Props) {
    const [locations, setLocations] = useState<Location[]>([]);
    const [fetchingClub, setFetchingClub] = useState(false);

    const [openLocationCreate, setOpenLocationCreate] = useState(false);

    const { data: formData, setData } = useForm({
        clubUuid: '',
        location: '',
        schedule: '',
        slots: '',
    });

    const handleClubSelect = useCallback(
        async (clubUuid: string) => {
            try {
                setFetchingClub(true);
                const { data } = await axios.get<Response>(
                    api.club.locations.index({ clubUuid }).url,
                );

                setLocations(data.results);
                setData('clubUuid', clubUuid);
            } catch (error: unknown) {
                console.error(error);
            } finally {
                console.log('completed');
                setFetchingClub(false);
            }
        },
        [setData],
    );

    const handleScheduleChange = useCallback(
        (date: Date) => {
            setData('schedule', date.toISOString());
        },
        [setData],
    );

    const handleFormSubmit = (e: FormEvent) => {
        e.preventDefault();
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="mx-auto flex h-full w-3/4 flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <DebugValue>{JSON.stringify(formData)}</DebugValue>

                <form onSubmit={handleFormSubmit}>
                    <FieldSet>
                        <FieldLegend>New Game</FieldLegend>
                        <FieldDescription>
                            Create a new Game for your club
                        </FieldDescription>
                        <FieldGroup>
                            <ClubSelect
                                clubs={clubs}
                                onClubSelect={handleClubSelect}
                            />
                        </FieldGroup>
                        {fetchingClub && (
                            <div>Loading data for selected club</div>
                        )}
                        {locations.length > 0 && !fetchingClub && (
                            <FieldGroup>
                                <LocationSelect
                                    locations={locations}
                                    openDialog={() =>
                                        setOpenLocationCreate(true)
                                    }
                                />
                                <DateTimePicker
                                    onDateChanged={handleScheduleChange}
                                />
                            </FieldGroup>
                        )}
                    </FieldSet>
                </form>
                <LocationCreateDialog
                    open={openLocationCreate}
                    setOpen={setOpenLocationCreate}
                    clubUuid={formData.clubUuid}
                    onLocationSubmitted={() =>
                        handleClubSelect(formData.clubUuid)
                    }
                />
            </div>
        </AppLayout>
    );
}
