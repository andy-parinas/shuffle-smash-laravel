import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Users} from 'lucide-react';
import { Player } from '@/types';
import React from 'react';

interface Props {
    playerQueue: Player[],
    children?: React.ReactNode;
}

export default function QueuePlayers({playerQueue, children}: Props) {
    return (
        <Sheet>
            <SheetTrigger asChild>
                {children}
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
                                        </div>
                                    </div>
                                    {/*<Button*/}
                                    {/*    variant="ghost"*/}
                                    {/*    size="icon"*/}
                                    {/*    className="text-gray-400 hover:bg-red-50 hover:text-red-600"*/}
                                    {/*    onClick={() =>*/}
                                    {/*        handleRemoveFromQueue(player.id)*/}
                                    {/*    }*/}
                                    {/*>*/}
                                    {/*    <X className="h-5 w-5" />*/}
                                    {/*</Button>*/}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
