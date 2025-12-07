import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import admin from '@/routes/admin';
import { PlayerData } from '@/types';
import { InertiaFormProps, router } from '@inertiajs/react';
import { FormEvent } from 'react';

interface Props {
    form: InertiaFormProps<PlayerData>;
}

export default function PlayerForm({ form }: Props) {
    const { data, setData, post, errors, clearErrors } = form;

    const handleFormSubmit = (e: FormEvent) => {
        e.preventDefault();
        post(admin.players.store.url());
    };

    return (
        <form onSubmit={handleFormSubmit}>
            <FieldSet>
                <FieldGroup>
                    <Field className="flex flex-col gap-3">
                        <FieldLabel htmlFor="number-of-slots">Name</FieldLabel>
                        <Input
                            type="text"
                            id="name"
                            placeholder="Enter Player's Name"
                            className="w-full rounded-md border border-input bg-background px-2 py-1 shadow-xs hover:bg-accent hover:text-accent-foreground focus:border-gray-300 focus:ring-1 focus:ring-gray-200 focus:outline-none dark:focus:border-gray-600 dark:focus:ring-gray-600"
                            value={data.name}
                            onChange={(e) => {
                                setData('name', e.target.value);
                                clearErrors('name');
                            }}
                        />
                        <InputError message={errors.name} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <Field className="flex flex-col gap-3">
                        <FieldLabel htmlFor="number-of-slots">Email</FieldLabel>
                        <Input
                            type="text"
                            id="email"
                            placeholder="Enter Player's Email"
                            className="w-full rounded-md border border-input bg-background px-2 py-1 shadow-xs hover:bg-accent hover:text-accent-foreground focus:border-gray-300 focus:ring-1 focus:ring-gray-200 focus:outline-none dark:focus:border-gray-600 dark:focus:ring-gray-600"
                            value={data.email}
                            onChange={(e) => {
                                setData('email', e.target.value);
                                clearErrors('email');
                            }}
                        />
                        <InputError message={errors.email} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <Field className="flex flex-col gap-3">
                        <FieldLabel htmlFor="number-of-slots">
                            Mobile Number
                        </FieldLabel>
                        <Input
                            type="text"
                            id="text"
                            placeholder="Enter Player's Mobile Number"
                            className="w-full rounded-md border border-input bg-background px-2 py-1 shadow-xs hover:bg-accent hover:text-accent-foreground focus:border-gray-300 focus:ring-1 focus:ring-gray-200 focus:outline-none dark:focus:border-gray-600 dark:focus:ring-gray-600"
                            value={data.phone}
                            onChange={(e) => {
                                setData('phone', e.target.value);
                                clearErrors('phone');
                            }}
                        />
                        <InputError message={errors.phone} />
                    </Field>
                </FieldGroup>
                <FieldGroup>
                    <div className="flex items-center gap-x-2">
                        <Button type="submit">Submit</Button>
                        <Button
                            variant="outline"
                            type="button"
                            onClick={() => router.get(admin.players.index())}
                        >
                            Cancel
                        </Button>
                    </div>
                </FieldGroup>
            </FieldSet>
        </form>
    );
}
