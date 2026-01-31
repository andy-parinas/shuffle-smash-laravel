import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Users, X } from 'lucide-react';
import { useState } from 'react';
import GameCourt from './components/court';

const PlayGame = () => {
    const [courts, setCourts] = useState([
        {
            id: 1,
            name: 'COURT 1',
            status: 'active',
            players: [
                { name: 'Liam Thompson' },
                { name: 'Emma Wilson' },
                { name: 'Olivia Martin' },
                { name: 'Noah Lee' },
            ],
        },
        {
            id: 2,
            name: 'COURT 2',
            status: 'open',
            players: [],
        },
        {
            id: 3,
            name: 'COURT 3',
            status: 'active',
            players: [
                { name: 'David Lee' },
                { name: 'Emma Davis' },
                { name: 'James Wilson' },
                { name: 'Anna Taylor' },
            ],
        },
        {
            id: 4,
            name: 'COURT 4',
            status: 'active',
            players: [
                { name: 'Alex Chen' },
                { name: 'Sarah Kim' },
                { name: 'Mike Johnson' },
                { name: 'Lisa Wong' },
            ],
        },
    ]);

    const [playerQueue, setPlayerQueue] = useState([
        { id: 1, name: 'Sophie Martinez', waitTime: '5 min' },
        { id: 2, name: 'Ryan Brown', waitTime: '8 min' },
        { id: 3, name: 'Maya Patel', waitTime: '12 min' },
        { id: 4, name: 'Tom Anderson', waitTime: '15 min' },
        { id: 5, name: 'Jessica Lee', waitTime: '18 min' },
        { id: 6, name: 'Kevin Zhang', waitTime: '20 min' },
    ]);

    const activeCourts = courts.filter((c) => c.status === 'Active').length;
    const openCourts = courts.filter((c) => c.status === 'Open').length;

    const handleEndGame = (courtId: number) => {
        setCourts(
            courts.map((court) =>
                court.id === courtId
                    ? { ...court, status: 'Open', players: [] }
                    : court,
            ),
        );
    };

    const handleStartGame = (courtId: number) => {
        setCourts(
            courts.map((court) =>
                court.id === courtId ? { ...court, status: 'Active' } : court,
            ),
        );
    };

    const handleRemoveFromQueue = (playerId: number) => {
        setPlayerQueue(playerQueue.filter((player) => player.id !== playerId));
    };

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
                <div className="mb-8 flex gap-4">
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
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="secondary"
                                className="bg-gray-100 px-4 py-2 text-base text-gray-700 hover:bg-gray-200"
                            >
                                <Users className="mr-2 h-5 w-5" />
                                Players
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
                        <GameCourt court={court} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlayGame;
