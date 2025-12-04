interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    subtitle?: string;
    progress?: number;
}

export default function StatCard({
    title,
    value,
    icon,
    subtitle,
    progress,
}: StatCardProps) {
    return (
        <div className="rounded-lg border bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">
                    {title}
                </span>
                <div className="text-gray-400">{icon}</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            {progress !== undefined && (
                <div className="mt-2 h-2 w-full rounded-full bg-gray-200">
                    <div
                        className="h-2 rounded-full bg-blue-600 transition-all"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            )}
            {subtitle && (
                <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
            )}
        </div>
    );
}
