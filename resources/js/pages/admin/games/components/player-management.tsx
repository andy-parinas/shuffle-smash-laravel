import ListingPlanel from '@/components/listing-panel';
import ListingPanelInfo from '@/components/listing-panel-info';
import ListingPanelItem from '@/components/listing-panel-item';
import { Player } from '@/types';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';

interface Props {
    gamePlayers: Player[];
    unAssignedPlayers: Player[];
    canAdd: boolean;
    onRemovePlayer: (uuid: string, callback: () => void) => void;
    onAddPlayer: (uuid: string, callback: () => void) => void;
}

export default function PlayerManagement({
    unAssignedPlayers,
    gamePlayers,
    canAdd,
    onRemovePlayer,
    onAddPlayer,
}: Props) {
    // Sample data - replace with your actual data
    const [allPlayers, setAllPlayers] = useState<Player[]>(unAssignedPlayers);

    const [playersInGame, setPlayersInGame] = useState<Player[]>(gamePlayers);

    const addPlayerToGame = (player: Player) => {
        if (canAdd) {
            onAddPlayer(player.uuid, () => {
                if (!playersInGame.find((p) => p.uuid === player.uuid)) {
                    setPlayersInGame([...playersInGame, player]);
                }
            });
        }
    };

    const removePlayerFromGame = async (player: Player) => {
        onRemovePlayer(player.uuid, () => {
            setPlayersInGame(
                playersInGame.filter((p) => p.uuid !== player.uuid),
            );
            setAllPlayers([...allPlayers, player]);
        });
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
                                    removePlayerFromGame(player)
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
