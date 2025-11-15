import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from '@/components/ui/field';

import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import { Input } from '@/components/ui/input';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { Check, ChevronsUpDown } from 'lucide-react';

import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import admin from '@/routes/admin';
import { BreadcrumbItem, Club } from '@/types';
import { Form, Head } from '@inertiajs/react';
import { useState } from 'react';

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

export default function GameCreate({ clubs }: Props) {
    console.log(clubs);

    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('');

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="mx-auto flex h-full w-3/4 flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Form action={admin.games.store()} method="post">
                    <FieldGroup>
                        <FieldSet>
                            <FieldLegend>New Game</FieldLegend>
                            <FieldDescription>
                                Create a new Game for your club
                            </FieldDescription>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel>
                                        Select which club you want the game
                                        created
                                    </FieldLabel>
                                    <Popover open={open} onOpenChange={setOpen}>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                role="combobox"
                                                aria-expanded={open}
                                                className="w-full justify-between"
                                            >
                                                {value
                                                    ? clubs.find(
                                                          (club) =>
                                                              club.uuid ===
                                                              value,
                                                      )?.name
                                                    : 'Select club...'}
                                                <ChevronsUpDown className="opacity-50" />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-full p-0">
                                            <Command>
                                                <CommandInput
                                                    placeholder="Search club name..."
                                                    className="h-9"
                                                />
                                                <CommandList>
                                                    <CommandEmpty>
                                                        No club found.
                                                    </CommandEmpty>
                                                    <CommandGroup>
                                                        {clubs.map((club) => (
                                                            <CommandItem
                                                                key={club.id}
                                                                value={
                                                                    club.uuid
                                                                }
                                                                onSelect={(
                                                                    currentValue,
                                                                ) => {
                                                                    setValue(
                                                                        currentValue ===
                                                                            value
                                                                            ? ''
                                                                            : currentValue,
                                                                    );
                                                                    setOpen(
                                                                        false,
                                                                    );
                                                                }}
                                                            >
                                                                {club.name}
                                                                <Check
                                                                    className={cn(
                                                                        'ml-auto',
                                                                        value ===
                                                                            club.uuid
                                                                            ? 'opacity-100'
                                                                            : 'opacity-0',
                                                                    )}
                                                                />
                                                            </CommandItem>
                                                        ))}
                                                    </CommandGroup>
                                                </CommandList>
                                            </Command>
                                        </PopoverContent>
                                    </Popover>
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                                        Card Number
                                    </FieldLabel>
                                    <Input
                                        id="checkout-7j9-card-number-uw1"
                                        placeholder="1234 5678 9012 3456"
                                        required
                                    />
                                    <FieldDescription>
                                        Enter your 16-digit card number
                                    </FieldDescription>
                                </Field>
                                <div className="grid grid-cols-3 gap-4">
                                    <Field>
                                        <FieldLabel htmlFor="checkout-7j9-cvv">
                                            CVV
                                        </FieldLabel>
                                        <Input
                                            id="checkout-7j9-cvv"
                                            placeholder="123"
                                            required
                                        />
                                    </Field>
                                </div>
                            </FieldGroup>
                        </FieldSet>
                        <FieldSeparator />
                        <FieldSet>
                            <FieldLegend>Billing Address</FieldLegend>
                            <FieldDescription>
                                The billing address associated with your payment
                                method
                            </FieldDescription>
                            <FieldGroup>
                                <Field orientation="horizontal">
                                    <Checkbox
                                        id="checkout-7j9-same-as-shipping-wgm"
                                        defaultChecked
                                    />
                                    <FieldLabel
                                        htmlFor="checkout-7j9-same-as-shipping-wgm"
                                        className="font-normal"
                                    >
                                        Same as shipping address
                                    </FieldLabel>
                                </Field>
                            </FieldGroup>
                        </FieldSet>
                        <FieldSet>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="checkout-7j9-optional-comments">
                                        Comments
                                    </FieldLabel>
                                    <Textarea
                                        id="checkout-7j9-optional-comments"
                                        placeholder="Add any additional comments"
                                        className="resize-none"
                                    />
                                </Field>
                            </FieldGroup>
                        </FieldSet>
                        <Field orientation="horizontal">
                            <Button type="submit">Submit</Button>
                            <Button variant="outline" type="button">
                                Cancel
                            </Button>
                        </Field>
                    </FieldGroup>
                </Form>
            </div>
        </AppLayout>
    );
}
