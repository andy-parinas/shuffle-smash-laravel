import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import admin from '@/routes/admin';
import { BreadcrumbItem, Game } from '@/types';
import { Head } from '@inertiajs/react';
import { Calendar, Clock, TrashIcon, Trophy, Users } from 'lucide-react';
import InfoCard from './components/info-card';
import StatCard from './components/stat-card';

interface Props {
    game: Game;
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

export default function GameShow({ game }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Games',
            href: admin.games.index.url(),
        },
    ];

    const registeredPlayers = game.allocated_slots - game.available_slots;
    const registrationProgress =
        (registeredPlayers / game.allocated_slots) * 100;

    const handleStartGame = () => {
        // TODO: Implement Inertia post request
        // router.post(`/games/${game.id}/start`)
        alert('Start game functionality - integrate with Inertia');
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
                                    value={`${registeredPlayers}/${game.allocated_slots}`}
                                    icon={<Users className="h-4 w-4" />}
                                    progress={registrationProgress}
                                />

                                <StatCard
                                    title="Courts"
                                    value={game.num_of_courts}
                                    subtitle="Available courts"
                                    icon={<Trophy className="h-4 w-4" />}
                                />

                                <StatCard
                                    title="Available Slots"
                                    value={game.available_slots}
                                    subtitle=" Spots remaining"
                                    icon={<Clock className="h-4 w-4" />}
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
                        <div className="rounded-lg border bg-white shadow-sm">
                            <div className="border-b p-4">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Registered Players
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    {game.players && game.players.length} player
                                    {game.players && game.players.length !== 1
                                        ? 's'
                                        : ''}{' '}
                                    registered for this game
                                </p>
                            </div>

                            {/* Players List                   */}

                            <div className="p-4">
                                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                                    {game.players &&
                                        game.players.map((player, index) => (
                                            <div
                                                key={player.uuid}
                                                className="rounded-lg border bg-slate-50 p-3 transition"
                                            >
                                                <div className="flex items-center justify-between">
                                                    {/* Left section: # + Name */}
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-xs font-medium text-gray-400">
                                                            #{index + 1}
                                                        </span>
                                                        <h3 className="text-sm font-semibold text-gray-900">
                                                            {player.name}
                                                        </h3>
                                                    </div>

                                                    {/* Action buttons */}
                                                    <div className="flex gap-2">
                                                        <button className="rounded-md px-1 py-1 text-xs text-red-400 hover:cursor-pointer hover:bg-red-100">
                                                            <TrashIcon className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

// Mock data for preview
GameShow.defaultProps = {
    game: {
        id: 1,
        schedule: '05/12/2025 05:00 PM',
        status: 'Scheduled',
        allocated_slots: 12,
        available_slots: 12,
        num_of_courts: 4,
        unique_key: 'abc123def456',
        details: 'Weekly social game - all skill levels welcome',
        club: {
            name: 'Brisbane Tennis Club',
        },
        location: {
            name: 'South Bank Courts',
            address: '123 Grey Street, South Bank QLD 4101',
        },
        players: [
            {
                id: 1,
                name: 'John Smith',
                email: 'john@example.com',
                skill_level: 'Intermediate',
                joined_at: '01/12/2024',
            },
            {
                id: 2,
                name: 'Sarah Johnson',
                email: 'sarah@example.com',
                skill_level: 'Advanced',
                joined_at: '01/12/2024',
            },
            {
                id: 3,
                name: 'Mike Williams',
                email: 'mike@example.com',
                skill_level: 'Beginner',
                joined_at: '02/12/2024',
            },
            {
                id: 4,
                name: 'Emma Brown',
                email: 'emma@example.com',
                skill_level: 'Intermediate',
                joined_at: '02/12/2024',
            },
            {
                id: 5,
                name: 'David Lee',
                email: 'david@example.com',
                skill_level: 'Advanced',
                joined_at: '02/12/2024',
            },
        ],
    },
};
