import {
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from '@/components/ui/field';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { DateTimePicker } from '@/pages/admin/games/forms/date-time-picker';
import LocationSelect from '@/pages/admin/games/forms/location-select';
import admin from '@/routes/admin';
import { GameFormData, Location } from '@/types';
import { Field, Input } from '@headlessui/react';
import { InertiaFormProps, router, useForm } from '@inertiajs/react';
import { FormEvent, useCallback, useState } from 'react';

interface Props {
    form: InertiaFormProps<GameFormData>;
}

interface Response {
    results: Location[];
}

export default function GameForm({ form }: Props) {
    const [locations, setLocations] = useState<Location[]>([]);
    const [fetchingClub, setFetchingClub] = useState(false);

    const [setOpenLocationCreate] = useState(false);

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
                {fetchingClub && <div>Loading data for selected club</div>}
                {locations.length > 0 && !fetchingClub && (
                    <FieldSet>
                        <FieldGroup>
                            <LocationSelect
                                locations={locations}
                                openDialog={() => console.log('Add Location')}
                                onLocationSelected={() =>
                                    console.log('Location Selected')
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
                                        setData('slots', e.target.value);
                                        clearErrors('slots');
                                    }}
                                />
                                <InputError message={errors.slots} />
                                {!errors.slots && (
                                    <FieldDescription>
                                        Enter the number of player slots for the
                                        game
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
