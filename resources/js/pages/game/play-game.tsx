import { Badge } from '@/components/ui/badge';
import { Court, Game, Player } from '@/types';
import React, { useState } from 'react';
import GameCourt from './components/court';
import QueuePlayers from '@/pages/game/components/queue-players';
import { Button } from '@/components/ui/button';
import { Users } from 'lucide-react';
import axios from 'axios';
import api from '@/routes/api';
import { shuffle } from '@/lib/utils';

interface Props {
    game: Game;
}

export interface CourtResponse {
    court: Court;
}


const PlayGame = ({ game }: Props) => {
    const [courts, setCourts] = useState<Court[]>(() => game.courts ?? []);

    console.log(courts);

    const [playerQueue, setPlayerQueue] = useState<Player[]>(
        () =>  shuffle<Player>(game.players?.filter(gp => gp.status === 0) ?? [])
    );

    console.log(playerQueue);

    const activeCourts = courts.filter((c) => c.status === 'active').length;
    const openCourts = courts.filter((c) => c.status === 'open').length;

    const handleStartGame = async (court: Court) => {
       try {
           // 1. get first 4 players from the queue
           const pickedPlayersId = playerQueue.slice(0, 4).map(p => p.id)

           // 2. set them to the court
           const response = await axios.post<CourtResponse>(api.court.players.store(court.unique_key).url, {
               players: pickedPlayersId,
           })

           // 3. remove them from the queue
           setPlayerQueue(playerQueue.filter(p => !pickedPlayersId.includes(p.id)));

           const courtPlayers = response.data.court.players


           setCourts(
               courts.map((c) =>
                   c.id === court.id ? { ...c, status: 'active', players: courtPlayers } : c,
               ),
           );

       }catch (error) {
              console.error('Error starting game:', error);
       }
    };



    const handleEndGame = (court: Court) => {
        setCourts(
            courts.map((c) =>
                c.id === court.id
                    ? { ...court, status: 'open', players: [] }
                    : court,
            ),
        );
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
                    <QueuePlayers playerQueue={playerQueue} >
                        <Button
                            variant="default"
                            className="bg-gray-700 px-4 py-2 text-base text-gray-100 hover:bg-gray-800"
                        >
                            <Users className="mr-2 h-5 w-5" />
                            Players Queue
                        </Button>
                    </QueuePlayers>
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
