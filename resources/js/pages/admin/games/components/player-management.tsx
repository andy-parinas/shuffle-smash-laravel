import ListingPlanel from '@/components/listing-panel';
import ListingPanelInfo from '@/components/listing-panel-info';
import ListingPanelItem from '@/components/listing-panel-item';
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
                    <ListingPanelInfo title="All players have been added to the game." />
                ) : (
                    <div className="grid grid-cols-1 gap-2">
                        {availablePlayers.map((player, index) => (
                            <ListingPanelItem
                                label={player.name}
                                index={index}
                                onButtonClicked={() => addPlayerToGame(player)}
                                icon={<Plus className="h-4 w-4" />}
                                variant="success"
                            />
                        ))}
                    </div>
                )}
            </ListingPlanel>

            <ListingPlanel
                title="Players in Game"
                subtitle={`${playersInGame.length} player ${playersInGame.length !== 1 ? 's' : ''} registered for  this game`}
            >
                {playersInGame.length === 0 ? (
                    <ListingPanelInfo title="No players added yet. Add players from the left panel." />
                ) : (
                    <div className="grid grid-cols-1 gap-2">
                        {playersInGame.map((player, index) => (
                            <ListingPanelItem
                                label={player.name}
                                index={index}
                                icon={<X className="h-4 w-4" />}
                                onButtonClicked={() =>
                                    removePlayerFromGame(player.uuid)
                                }
                                variant="danger"
                            />
                        ))}
                    </div>
                )}
            </ListingPlanel>
        </div>
    );
}
