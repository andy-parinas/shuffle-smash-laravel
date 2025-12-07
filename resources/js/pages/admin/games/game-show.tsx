import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import { BreadcrumbItem, Game, Player } from '@/types';
import { Head } from '@inertiajs/react';
import axios from 'axios';
import { Calendar, Clock, Trophy, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import IncrementButton from './components/increment-button';
import InfoCard from './components/info-card';
import PlayerManagement from './components/player-management';
import StatCard from './components/stat-card';

interface Props {
    game: Game;
    allPlayers: Player[];
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Scheduled':
            return 'bg-blue-500';
        case 'Ongoing':
            return 'bg-green-500';
        case 'Finished':
            return 'bg-gray-500';
        case 'Cancelled':
            return 'bg-red-500';
        default:
            return 'bg-gray-500';
    }
};

export default function GameShow({ game, allPlayers }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Games',
            href: admin.games.index.url(),
        },
    ];

    const [availableSlots, setAvailableSlots] = useState(game.available_slots);
    const [allocatedSlots, setAllocatedSlots] = useState(game.allocated_slots);
    const [numberOfCourts, setNumberOfCourts] = useState(game.num_of_courts);

    // const registeredPlayers = game.allocated_slots - game.available_slots;

    const registeredPlayers = useMemo(() => {
        return allocatedSlots - availableSlots;
    }, [allocatedSlots, availableSlots]);

    const registrationProgress = (registeredPlayers / allocatedSlots) * 100;

    const handleStartGame = () => {
        // TODO: Implement Inertia post request
        // router.post(`/games/${game.id}/start`)
        alert('Start game functionality - integrate with Inertia');
    };

    const handleRemovePlayer = async (uuid: string, callback: () => void) => {
        try {
            await axios.delete(
                admin.games.players.remove({
                    uniqueKey: game.unique_key,
                    uuid: uuid,
                }).url,
            );

            callback();
            setAvailableSlots((prev) => prev + 1);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddPlayer = async (uuid: string, callback: () => void) => {
        try {
            await axios.post(
                admin.games.players.add({ uniqueKey: game.unique_key }).url,
                {
                    uuid: uuid,
                },
            );

            callback();
            setAvailableSlots((prev) => prev - 1);
        } catch (error) {
            console.error(error);
        }
    };

    const handleCourtAdjust = async (amount: number) => {
        if (numberOfCourts === 0 && amount < 0) {
            return;
        }
        try {
            const response = await axios.post<{ game: Game }>(
                admin.games.courts.url({ uniqueKey: game.unique_key }),
                {
                    amount: amount,
                },
            );
            setNumberOfCourts(response.data.game.num_of_courts);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSlotAdjust = async (amount: number) => {
        if (availableSlots === 0 && amount < 0) {
            return;
        }
        try {
            const response = await axios.post<{ game: Game }>(
                admin.games.slots.url({ uniqueKey: game.unique_key }),
                {
                    amount: amount,
                },
            );
            setAllocatedSlots(response.data.game.allocated_slots);
            setAvailableSlots(response.data.game.available_slots);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidde">
                        <div className="space-y-6 p-6">
                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <h2 className="text-3xl font-semibold text-gray-800">
                                        Game Details
                                    </h2>
                                    <Badge
                                        className={`${getStatusColor(game.status)} px-3 py-1 text-white`}
                                    >
                                        {game.status}
                                    </Badge>
                                </div>
                                <button
                                    className="flex items-center gap-2 rounded-md bg-green-600 px-6 py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-green-700"
                                    onClick={handleStartGame}
                                >
                                    <Trophy className="h-5 w-5" />
                                    Start Game
                                </button>
                            </div>

                            {/* Game Info Cards */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
                                <StatCard
                                    title="Schedule"
                                    value={game.schedule}
                                    icon={<Calendar className="h-4 w-4" />}
                                />

                                <StatCard
                                    title="Players"
                                    value={`${registeredPlayers}/${allocatedSlots}`}
                                    icon={<Users className="h-4 w-4" />}
                                    progress={registrationProgress}
                                />

                                <StatCard
                                    title="Courts"
                                    value={numberOfCourts}
                                    subtitle="Available courts"
                                    icon={<Trophy className="h-4 w-4" />}
                                    actionElement={
                                        <div className="flex items-center gap-2">
                                            <IncrementButton
                                                onClick={() =>
                                                    handleCourtAdjust(-1)
                                                }
                                                variant="decrement"
                                            />
                                            <IncrementButton
                                                onClick={() =>
                                                    handleCourtAdjust(1)
                                                }
                                                variant="increment"
                                            />
                                        </div>
                                    }
                                />

                                <StatCard
                                    title="Available Slots"
                                    value={availableSlots}
                                    subtitle=" Spots remaining"
                                    icon={<Clock className="h-4 w-4" />}
                                    actionElement={
                                        <div className="flex items-center gap-2">
                                            <IncrementButton
                                                onClick={() =>
                                                    handleSlotAdjust(-1)
                                                }
                                                variant="decrement"
                                            />
                                            <IncrementButton
                                                onClick={() =>
                                                    handleSlotAdjust(1)
                                                }
                                                variant="increment"
                                            />
                                        </div>
                                    }
                                />
                            </div>
                            <InfoCard title="Game Details">
                                <p className="text-gray-700">
                                    {game.details ||
                                        'No additional details provided'}
                                </p>
                                <div className="mt-4 border-t pt-4">
                                    <p className="text-sm text-gray-500">
                                        <span className="font-semibold">
                                            Game Key:
                                        </span>{' '}
                                        {game.unique_key}
                                    </p>
                                </div>
                            </InfoCard>
                        </div>

                        {/* Players Table */}
                        <PlayerManagement
                            gamePlayers={game.players ?? []}
                            unAssignedPlayers={allPlayers}
                            onRemovePlayer={handleRemovePlayer}
                            onAddPlayer={handleAddPlayer}
                            canAdd={availableSlots > 0}
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
