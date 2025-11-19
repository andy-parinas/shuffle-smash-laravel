import {
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';

import DebugValue from '@/components/debug-value';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import api from '@/routes/api';
import { BreadcrumbItem, Club, Location } from '@/types';
import { Field, Input } from '@headlessui/react';
import { Head, router, useForm } from '@inertiajs/react';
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

    const handleClubSelect = useCallback(
        async (clubUuid: string) => {
            try {
                setFetchingClub(true);
                const { data } = await axios.get<Response>(
                    api.club.locations.index({ clubUuid }).url,
                );

                setLocations(data.results);
                setData('clubUuid', clubUuid);
                setData('location', 0);
            } catch (error: unknown) {
                console.error(error);
            } finally {
                console.log('completed');
                setFetchingClub(false);
            }
        },
        [setData],
    );

    const handleLocationSelect = useCallback(
        (location: Location) => {
            setData('location', location.id);
            clearErrors('location');
        },
        [setData, clearErrors],
    );

    const handleScheduleChange = useCallback(
        (date: Date) => {
            setData('schedule', date.toISOString());
        },
        [setData],
    );

    const handleFormSubmit = (e: FormEvent) => {
        e.preventDefault();
        post(admin.games.store.url());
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
                            Organise a new Game for your club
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
                            <FieldSet>
                                <FieldGroup>
                                    <LocationSelect
                                        locations={locations}
                                        openDialog={() =>
                                            setOpenLocationCreate(true)
                                        }
                                        onLocationSelected={
                                            handleLocationSelect
                                        }
                                        error={errors.location}
                                    />
                                </FieldGroup>
                                <FieldGroup>
                                    <DateTimePicker
                                        onDateChanged={handleScheduleChange}
                                        error={errors.schedule}
                                    />
                                </FieldGroup>
                                <FieldGroup>
                                    <Field className="flex flex-col gap-3">
                                        <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                                            Number of Slots
                                        </FieldLabel>
                                        <Input
                                            type="number"
                                            id="slots"
                                            placeholder="Number of slots"
                                            className="w-full rounded-md border border-input bg-background px-2 py-1 shadow-xs hover:bg-accent hover:text-accent-foreground focus:border-gray-300 focus:ring-1 focus:ring-gray-200 focus:outline-none dark:focus:border-gray-600 dark:focus:ring-gray-600"
                                            onChange={(e) => {
                                                setData(
                                                    'slots',
                                                    e.target.value,
                                                );
                                                clearErrors('slots');
                                            }}
                                        />
                                        <InputError message={errors.slots} />
                                        {!errors.slots && (
                                            <FieldDescription>
                                                Enter the number of player slots
                                                for the game
                                            </FieldDescription>
                                        )}
                                    </Field>
                                </FieldGroup>
                                <FieldGroup>
                                    <Field className="flex items-center gap-x-2">
                                        <Button type="submit">Submit</Button>
                                        <Button
                                            variant="outline"
                                            type="button"
                                            onClick={() =>
                                                router.get(admin.games.index())
                                            }
                                        >
                                            Cancel
                                        </Button>
                                    </Field>
                                </FieldGroup>
                            </FieldSet>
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
