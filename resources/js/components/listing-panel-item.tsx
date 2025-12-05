import { ReactElement } from 'react';

interface Props {
    index: number;
    label: string;
    onButtonClicked: () => void;
    icon: ReactElement;
    variant: 'success' | 'danger' | 'warnings' | 'info';
}

export default function ListingPanelItem({
    index,
    label,
    icon,
    onButtonClicked,
    variant = 'success',
}: Props) {
    const variantClasses: Record<Props['variant'], string> = {
        success: 'text-green-600 hover:bg-green-100',
        danger: 'text-red-600 hover:bg-red-100',
        warnings: 'text-amber-600 hover:bg-amber-100',
        info: 'text-blue-600 hover:bg-blue-100',
    };

    return (
        <div className="rounded-lg border bg-slate-50 p-3 transition">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-gray-400">
                        #{index + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-gray-900">
                        {label}
                    </h3>
                </div>

                <button
                    onClick={onButtonClicked}
                    className={`rounded-md px-2 py-1 text-xs transition hover:cursor-pointer ${variantClasses[variant]}`}
                >
                    {icon}
                </button>
            </div>
        </div>
    );
}
