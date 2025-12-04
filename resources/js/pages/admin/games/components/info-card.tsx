import { ReactNode } from 'react';

interface Props {
    children: ReactNode;
    title: string;
}

export default function InfoCard({ title, children }: Props) {
    return (
        <div className="rounded-lg border bg-white shadow-sm">
            <div className="border-b p-4">
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            </div>
            <div className="p-4">{children}</div>
        </div>
    );
}
