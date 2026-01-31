import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Court } from '@/types';
import { Users, X } from 'lucide-react';
import { useState } from 'react';
import GameCourt from './components/court';

const PlayGame = () => {
    const [courts, setCourts] = useState<Court[]>([
        {
            id: 1,
            name: 'COURT 1',
            status: 'active',
            players: [
                {
                    uuid: '9f1c2d2e-3b9f-4c87-9f0e-8a3a6f9c1a01',
                    name: 'Liam Thompson',
                },
                {
                    uuid: 'c8a4b7e1-7e5c-4d4f-9c2f-1c3c8b6e5a12',
                    name: 'Emma Wilson',
                },
                {
                    uuid: '4b7e6a9f-1d2c-4f8a-8c3b-2f9e1a6d7c34',
                    name: 'Olivia Martin',
                },
                {
                    uuid: 'e3a1c8f9-2b7d-4c5e-8f1a-9d6b7c2e4a56',
                    name: 'Noah Lee',
                },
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
                {
                    uuid: 'a7b2d9c4-8e5f-4a1c-9f6e-3c2b1a7d8e90',
                    name: 'David Lee',
                },
                {
                    uuid: 'f1e9c7b3-6a2d-4e5c-8a9f-0b7c6d2e3a41',
                    name: 'Emma Davis',
                },
                {
                    uuid: '6c8a1b2d-9f4e-4a7c-8e3b-5d1f9c2a6b78',
                    name: 'James Wilson',
                },
                {
                    uuid: '2e9f4a6c-7b8d-4c1a-9e5f-3a2b1c8d6f54',
                    name: 'Anna Taylor',
                },
            ],
        },
        {
            id: 4,
            name: 'COURT 4',
            status: 'active',
            players: [
                {
                    uuid: '5a7c9d2e-4f1b-4a8c-9e3d-6b2c1f7a8d90',
                    name: 'Alex Chen',
                },
                {
                    uuid: '8c1f4a6d-7e2b-4c9a-9d5f-3a2b6e7c1d45',
                    name: 'Sarah Kim',
                },
                {
                    uuid: '3d7a6c9e-5b2f-4a1c-8e9d-7f6b2c1a4e83',
                    name: 'Mike Johnson',
                },
                {
                    uuid: '1f9c6b3a-8d2e-4a7c-9f5e-7b1d2c6a4e90',
                    name: 'Lisa Wong',
                },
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
