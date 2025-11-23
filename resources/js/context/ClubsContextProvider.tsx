import React, { createContext, useMemo, useState, useContext } from 'react';
import { Club, SharedProps } from '@/types';
import { usePage } from '@inertiajs/react';

type ClubsContextValue = {
    clubs: Club[];
    selectedClubId: number | string | null;
    selectedClub: Club | null;
    selectClub: (clubId: number) => void;
};


interface Props {
    children: React.ReactNode
}

const ClubsContext = createContext<ClubsContextValue | undefined>(undefined);

export function ClubsProvider({ children }: Props) {

    const {clubs}  = usePage<SharedProps>().props;

    const [selectedClubId, setSelectedClubId] = useState<number | null>(
        clubs.find(c => c.is_default )?.id ?? null
    );

    const selectClub = (clubId: number) => {
        setSelectedClubId(clubId);
    };

    const selectedClub = useMemo(
        () => clubs.find((c) => c.id === selectedClubId) ?? null,
        [clubs, selectedClubId],
    );

    const value: ClubsContextValue = {
        clubs: clubs,
        selectedClubId,
        selectedClub,
        selectClub,
    };

    return (
        <ClubsContext.Provider value={value}>{children}</ClubsContext.Provider>
    );
}

export function useClubs() {
    const ctx = useContext(ClubsContext);
    if (!ctx) throw new Error("useClubs must be used inside <ClubsProvider />");
    return ctx;
}
