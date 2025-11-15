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

import { Input } from '@/components/ui/input';

import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import { BreadcrumbItem, Club } from '@/types';
import { Form, Head } from '@inertiajs/react';
import { useCallback, useState } from 'react';
import ClubSelect from './forms/club-select';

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
    const [locations, setLocations] = useState([]);

    const handleClubSelect = useCallback((clubUuid: string) => {
        console.log('Selected club UUID:', clubUuid);
    }, []);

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
                                <ClubSelect
                                    clubs={clubs}
                                    onClubSelect={handleClubSelect}
                                />
                                <Field>
                                    <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                                        Select the game location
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
