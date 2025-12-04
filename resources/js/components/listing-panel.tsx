import { ReactNode } from 'react';

interface Props {
    children: ReactNode;
    title: string;
    subtitle?: string;
}

export default function ListingPlanel({ title, subtitle, children }: Props) {
    return (
        <div className="rounded-lg border bg-white shadow-sm">
            <div className="border-b p-4">
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
            </div>

            <div className="p-4">{children}</div>
        </div>
    );
}
