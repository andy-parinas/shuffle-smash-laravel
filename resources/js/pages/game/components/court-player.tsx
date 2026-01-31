import { Player } from '@/types';
import { Users } from 'lucide-react';

interface Props {
    player: Player;
}

export default function CourtPlayer({ player }: Props) {
    return (
        <div className="flex flex-col items-center rounded-lg bg-white px-1 py-2">
            <div className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                <Users className="h-6 w-6 text-green-600" />
            </div>
            <p className="text-center text-xs font-medium text-gray-900">
                {player.name}
            </p>
        </div>
    );
}
