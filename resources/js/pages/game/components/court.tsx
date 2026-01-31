import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Court } from '@/types';
import CourtPlayer from './court-player';

interface Props {
    court: Court;
    onEndGame: (id: number) => void;
    onStartGame: (id: number) => void;
}

type StatusStyles = {
    border: string;
    bg: string;
    textColor: string;
    badgeVariant:
        | 'default'
        | 'destructive'
        | 'secondary'
        | 'outline'
        | null
        | undefined;
    badgeClass: string;
    buttonClass: string;
};

export default function GameCourt({ court, onEndGame, onStartGame }: Props) {
    const isActive = court.status === 'active';

    const statusStyles: StatusStyles = {
        border: isActive ? 'border-green-500' : 'border-red-500',
        bg: isActive ? 'bg-green-50' : 'bg-red-50',
        textColor: isActive ? 'text-green-700' : 'text-red-700',
        badgeVariant: isActive ? 'default' : 'destructive',
        badgeClass: isActive
            ? 'bg-green-600 hover:bg-green-600'
            : 'bg-red-600 hover:bg-red-600',
        buttonClass: isActive
            ? 'bg-green-600 text-white hover:bg-green-700'
            : 'bg-red-600 text-white hover:bg-red-700',
    };

    const handleButtonClick = () => {
        if (isActive) {
            onEndGame(court.id);
        } else {
            onStartGame(court.id);
        }
    };

    return (
        <div
            className={`flex flex-col rounded-md border-2 ${statusStyles.border} ${statusStyles.bg}`}
        >
            {/* Court Header */}
            <div className="flex items-center justify-between px-4 py-3">
                <h2 className={`text-xl font-bold ${statusStyles.textColor}`}>
                    {court.name}
                </h2>
                <Badge
                    variant={statusStyles.badgeVariant}
                    className={statusStyles.badgeClass}
                >
                    {court.status}
                </Badge>
            </div>

            {/* Court Content */}
            <div className="flex-1 px-4 pb-4">
                {court.status === 'open' ? (
                    <div className="flex h-48 items-center justify-center">
                        <p className="px-4 text-center text-sm text-gray-500">
                            Click Start Game to randomly assign players and
                            start the game
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4">
                        {court.players.map((player, index) => (
                            <CourtPlayer player={player} key={index} />
                        ))}
                    </div>
                )}
            </div>

            {/* Action Button - Now at the bottom */}
            <div className="px-4 pb-4">
                <Button
                    className={`w-full ${statusStyles.buttonClass}`}
                    onClick={handleButtonClick}
                >
                    {isActive ? 'End Game' : 'Start Game'}
                </Button>
            </div>
        </div>
    );
}
