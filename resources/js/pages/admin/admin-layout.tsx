import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

interface Props {
    breadcrumbs?: { title: string; href: string }[];
    title?: string;
    children?: React.ReactNode;
}


export default function AdminLayout({breadcrumbs, title, children}: Props) {

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />
            {children}
        </AppLayout>
    );
}
