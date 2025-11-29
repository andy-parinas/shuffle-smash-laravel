import {
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import admin from '@/routes/admin';
import api from '@/routes/api';
import { BreadcrumbItem, Club, GameFormData, Location } from '@/types';
import { Field, Input } from '@headlessui/react';
import { InertiaFormProps, router, useForm } from '@inertiajs/react';
import axios from 'axios';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import { useClubs } from '@/context/ClubsContextProvider';
import LocationSelect from '@/pages/admin/games/forms/location-select';
import { DateTimePicker } from '@/pages/admin/games/forms/date-time-picker';


interface Props {
    form: InertiaFormProps<GameFormData>
}

interface Response {
    results: Location[];
}

export default function GameForm({ form }: Props) {
    const [locations, setLocations] = useState<Location[]>([]);
    const [fetchingClub, setFetchingClub] = useState(false);

    const [openLocationCreate, setOpenLocationCreate] = useState(false);

    const {selectedClub} = useClubs();

    console.log('>>> Selected Club', selectedClub)


    useEffect(() => {
        const locationFetch = async () => {
            if (selectedClub) {
                try {
                    setFetchingClub(true);
                    const { data } = await axios.get<Response>(
                        api.club.locations.index({ clubUuid: selectedClub.uuid })
                            .url,
                    );

                    setLocations(data.results);
                } catch (error: unknown) {
                    console.error(error);
                } finally {
                    console.log('completed');
                    setFetchingClub(false);
                }
            }
        }
        locationFetch();
    }, [selectedClub]);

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
        <form onSubmit={handleFormSubmit}>
            <FieldSet>
                <FieldLegend>New Game</FieldLegend>
                <FieldDescription>
                    Organise a new Game for your club
                </FieldDescription>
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
    );
}
