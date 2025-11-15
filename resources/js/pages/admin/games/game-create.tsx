import {
    FieldDescription,
    FieldGroup,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';

import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import api from '@/routes/api';
import { BreadcrumbItem, Club, Location } from '@/types';
import { Form, Head } from '@inertiajs/react';
import axios from 'axios';
import { useCallback, useState } from 'react';
import ClubSelect from './forms/club-select';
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

    const handleClubSelect = useCallback(async (clubUuid: string) => {
        try {
            setFetchingClub(true);
            const { data } = await axios.get<Response>(
                api.club.locations.index({ clubUuid }).url,
            );

            setLocations(data.results);
        } catch (error: unknown) {
            console.error(error);
        } finally {
            console.log('completed');
            setFetchingClub(false);
        }
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="mx-auto flex h-full w-3/4 flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Form action={admin.games.store()} method="post">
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
                                <LocationSelect locations={locations} />
                            </FieldGroup>
                        )}
                    </FieldSet>
                </Form>
            </div>
        </AppLayout>
    );
}
