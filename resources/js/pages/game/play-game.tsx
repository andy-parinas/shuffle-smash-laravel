import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Court, Game, Player } from '@/types';
import { Users, X } from 'lucide-react';
import { useState } from 'react';
import GameCourt from './components/court';

interface Props {
    game: Game;
}

const PlayGame = ({ game }: Props) => {
    const [courts, setCourts] = useState<Court[]>(() => game.courts ?? []);

    const [playerQueue, setPlayerQueue] = useState<Player[]>(
        () => game.players ?? [],
    );

    const activeCourts = courts.filter((c) => c.status === 'active').length;
    const openCourts = courts.filter((c) => c.status === 'open').length;

    const handleEndGame = (courtId: number) => {
        setCourts(
            courts.map((court) =>
                court.id === courtId
                    ? { ...court, status: 'open', players: [] }
                    : court,
            ),
        );
    };

    const handleStartGame = (courtId: number) => {
        setCourts(
            courts.map((court) =>
                court.id === courtId ? { ...court, status: 'active' } : court,
            ),
        );
    };

    const handleRemoveFromQueue = (playerId: number) => {
        // setPlayerQueue(playerQueue.filter((player) => player.id !== playerId));
        console.log(playerId);
    };

    console.log(courts);
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="mb-2 text-4xl font-bold text-gray-900">
                        Shuffle, Play and Smash
                    </h1>
                    <p className="text-lg text-gray-600">
                        Real-Time Court Status & Player Tracking
                    </p>
                </div>

                {/* Stats Bar */}
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Badge
                            variant="secondary"
                            className="bg-blue-100 px-4 py-2 text-base text-blue-700 hover:bg-blue-100"
                        >
                            <span className="mr-2 text-xl font-bold">
                                {activeCourts}
                            </span>
                            Active Courts
                        </Badge>
                        <Badge
                            variant="secondary"
                            className="bg-red-100 px-4 py-2 text-base text-red-700 hover:bg-red-100"
                        >
                            <span className="mr-2 text-xl font-bold">
                                {openCourts}
                            </span>
                            Open Court
                        </Badge>
                    </div>
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="default"
                                className="bg-gray-700 px-4 py-2 text-base text-gray-100 hover:bg-gray-800"
                            >
                                <Users className="mr-2 h-5 w-5" />
                                Players Queue
                            </Button>
                        </SheetTrigger>
                        <SheetContent className="w-[400px] transition-transform duration-300 ease-in-out sm:w-[540px]">
                            <SheetHeader>
                                <SheetTitle className="text-2xl font-bold">
                                    Player Queue
                                </SheetTitle>
                            </SheetHeader>
                            <div className="mt-6">
                                <div className="mb-4 rounded-lg bg-blue-50 p-3">
                                    <p className="text-sm text-blue-800">
                                        <span className="font-bold">
                                            {playerQueue.length}
                                        </span>{' '}
                                        players waiting
                                    </p>
                                </div>
                                <div className="space-y-3">
                                    {playerQueue.length === 0 ? (
                                        <div className="py-12 text-center text-gray-400">
                                            <Users className="mx-auto mb-4 h-16 w-16 opacity-50" />
                                            <p>No players in queue</p>
                                        </div>
                                    ) : (
                                        playerQueue.map((player, index) => (
                                            <div
                                                key={player.id}
                                                className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-gray-300"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                                                        {index + 1}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900">
                                                            {player.name}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            Waiting:{' '}
                                                            {player.waitTime}
                                                        </p>
                                                    </div>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="text-gray-400 hover:bg-red-50 hover:text-red-600"
                                                    onClick={() =>
                                                        handleRemoveFromQueue(
                                                            player.id,
                                                        )
                                                    }
                                                >
                                                    <X className="h-5 w-5" />
                                                </Button>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>

                {/* Courts Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {courts.map((court) => (
                        <GameCourt
                            court={court}
                            onEndGame={handleEndGame}
                            onStartGame={handleStartGame}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlayGame;
