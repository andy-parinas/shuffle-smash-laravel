type IncrementButtonProps = {
    variant?: 'increment' | 'decrement';
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
};

export default function IncrementButton({
    variant = 'increment',
    onClick,
    disabled = false,
    className = '',
}: IncrementButtonProps) {
    const isIncrement = variant === 'increment';

    const baseClasses =
        'flex h-6 w-6 items-center justify-center rounded text-sm font-semibold shadow-sm transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClasses = isIncrement
        ? 'bg-blue-500 text-white hover:bg-blue-600 hover:shadow-md active:bg-blue-700'
        : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 hover:shadow active:border-slate-400';

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variantClasses} ${className}`}
            aria-label={isIncrement ? 'Increment' : 'Decrement'}
        >
            {isIncrement ? '+' : '−'}
        </button>
    );
}
