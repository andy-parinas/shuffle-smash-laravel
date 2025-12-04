import ListingPlanel from '@/components/listing-panel';
import { Player } from '@/types';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';

export default function PlayerManagement() {
    // Sample data - replace with your actual data
    const [allPlayers] = useState([
        { uuid: '1', name: 'John Doe' },
        { uuid: '2', name: 'Jane Smith' },
        { uuid: '3', name: 'Mike Johnson' },
        { uuid: '4', name: 'Sarah Williams' },
        { uuid: '5', name: 'Tom Brown' },
    ]);

    const [playersInGame, setPlayersInGame] = useState([
        { uuid: '2', name: 'Jane Smith' },
        { uuid: '4', name: 'Sarah Williams' },
    ]);

    const addPlayerToGame = (player: Player) => {
        if (!playersInGame.find((p) => p.uuid === player.uuid)) {
            setPlayersInGame([...playersInGame, player]);
        }
    };

    const removePlayerFromGame = (playerUuid: string) => {
        setPlayersInGame(playersInGame.filter((p) => p.uuid !== playerUuid));
    };

    // Filter out players that are already in the game
    const availablePlayers = allPlayers.filter(
        (player) => !playersInGame.some((p) => p.uuid === player.uuid),
    );

    return (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ListingPlanel
                title="All Players"
                subtitle={`${availablePlayers.length} player  ${availablePlayers.length !== 1 ? 's' : ''} available`}
            >
                {availablePlayers.length === 0 ? (
                    <div className="rounded-lg border-2 border-dashed border-gray-200 p-8 text-center">
                        <p className="text-sm text-gray-500">
                            All players have been added to the game.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-2">
                        {availablePlayers.map((player, index) => (
                            <div
                                key={player.uuid}
                                className="rounded-lg border bg-slate-50 p-3 transition"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-medium text-gray-400">
                                            #{index + 1}
                                        </span>
                                        <h3 className="text-sm font-semibold text-gray-900">
                                            {player.name}
                                        </h3>
                                    </div>

                                    <button
                                        onClick={() => addPlayerToGame(player)}
                                        className="rounded-md px-2 py-1 text-xs text-green-600 transition hover:cursor-pointer hover:bg-green-100"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </ListingPlanel>

            <ListingPlanel
                title="Players in Game"
                subtitle={`${playersInGame.length} player ${playersInGame.length !== 1 ? 's' : ''} registered for  this game`}
            >
                {playersInGame.length === 0 ? (
                    <div className="rounded-lg border-2 border-dashed border-gray-200 p-8 text-center">
                        <p className="text-sm text-gray-500">
                            No players added yet. Add players from the left
                            panel.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-2">
                        {playersInGame.map((player, index) => (
                            <div
                                key={player.uuid}
                                className="rounded-lg border bg-blue-50 p-3 transition"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-medium text-gray-400">
                                            #{index + 1}
                                        </span>
                                        <h3 className="text-sm font-semibold text-gray-900">
                                            {player.name}
                                        </h3>
                                    </div>

                                    <button
                                        onClick={() =>
                                            removePlayerFromGame(player.uuid)
                                        }
                                        className="rounded-md px-2 py-1 text-xs text-red-600 transition hover:cursor-pointer hover:bg-red-100"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </ListingPlanel>
        </div>
    );
}
