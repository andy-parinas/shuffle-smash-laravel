import PageHeader from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import { BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import PlayerForm from './forms/player-form';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Players',
        href: admin.players.index.url(),
    },
    {
        title: 'Create',
        href: '',
    },
];

export default function PlayerCreate() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Player" />
            <div className="mx-auto flex h-full w-3/4 flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <PageHeader title="Create Player" />
                <PlayerForm />
            </div>
        </AppLayout>
    );
}
