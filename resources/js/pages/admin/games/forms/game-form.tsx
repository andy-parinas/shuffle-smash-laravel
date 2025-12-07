import { FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { DateTimePicker } from '@/pages/admin/games/forms/date-time-picker';
import admin from '@/routes/admin';
import { GameFormData } from '@/types';
import { Field, Input } from '@headlessui/react';
import { InertiaFormProps, router } from '@inertiajs/react';
import { FormEvent, useCallback } from 'react';

interface Props {
    form: InertiaFormProps<GameFormData>;
}

export default function GameForm({ form }: Props) {
    const { data, setData, post, errors, clearErrors } = form;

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
                <FieldGroup>
                    <Field className="flex flex-col gap-3">
                        <FieldLabel htmlFor="number-of-slots">
                            Game Details
                        </FieldLabel>
                        <Textarea
                            id="description"
                            placeholder="Enter game details information here"
                            className="w-full rounded-md border border-input bg-background px-2 py-1 shadow-xs hover:bg-accent hover:text-accent-foreground focus:border-gray-300 focus:ring-1 focus:ring-gray-200 focus:outline-none dark:focus:border-gray-600 dark:focus:ring-gray-600"
                            value={data.details}
                            onChange={(e) => {
                                setData('details', e.target.value);
                                clearErrors('details');
                            }}
                        />
                        <InputError message={errors.details} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <DateTimePicker
                        onDateChanged={handleScheduleChange}
                        error={errors.schedule}
                    />
                </FieldGroup>
                <FieldGroup>
                    <Field className="flex flex-col gap-3">
                        <FieldLabel htmlFor="number-of-slots">
                            Number of Player Slots
                        </FieldLabel>
                        <Input
                            type="number"
                            id="slots"
                            placeholder="Number of slots"
                            className="w-full rounded-md border border-input bg-background px-2 py-1 shadow-xs hover:bg-accent hover:text-accent-foreground focus:border-gray-300 focus:ring-1 focus:ring-gray-200 focus:outline-none dark:focus:border-gray-600 dark:focus:ring-gray-600"
                            value={data.allocated_slots}
                            min={4}
                            onChange={(e) => {
                                setData(
                                    'allocated_slots',
                                    Number(e.target.value),
                                );
                                clearErrors('allocated_slots');
                            }}
                        />
                        <InputError message={errors.allocated_slots} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <Field className="flex flex-col gap-3">
                        <FieldLabel htmlFor="number-of-courts">
                            Number of Courts
                        </FieldLabel>
                        <Input
                            type="number"
                            id="courts"
                            placeholder="Number courts"
                            className="w-full rounded-md border border-input bg-background px-2 py-1 shadow-xs hover:bg-accent hover:text-accent-foreground focus:border-gray-300 focus:ring-1 focus:ring-gray-200 focus:outline-none dark:focus:border-gray-600 dark:focus:ring-gray-600"
                            min={1}
                            max={100}
                            value={data.num_of_courts}
                            onChange={(e) => {
                                setData(
                                    'num_of_courts',
                                    Number(e.target.value),
                                );
                                clearErrors('num_of_courts');
                            }}
                        />
                        <InputError message={errors.num_of_courts} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <Field className="flex items-center gap-x-2">
                        <Button type="submit">Submit</Button>
                        <Button
                            variant="outline"
                            type="button"
                            onClick={() => router.get(admin.games.index())}
                        >
                            Cancel
                        </Button>
                    </Field>
                </FieldGroup>
            </FieldSet>
        </form>
    );
}
