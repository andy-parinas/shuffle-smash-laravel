import * as React from 'react';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type Club = {
    id: string;
    name: string;
};

const DEFAULT_CLUBS: Club[] = [
    { id: 'alpha-strikers', name: 'Alpha Strikers' },
    { id: 'baseline-barrage', name: 'Baseline Barrage' },
    { id: 'spin-squad', name: 'Spin Squad' },
];

type ClubSelectProps = {
    clubs?: Club[];
    value?: string;
    onChange?: (clubId: string) => void;
};

export function ClubSelect({
    clubs = DEFAULT_CLUBS,
    value,
    onChange,
}: ClubSelectProps) {
    const [selectedClub, setSelectedClub] = React.useState(
        value ?? clubs[0]?.id ?? '',
    );

    const handleValueChange = (clubId: string) => {
        setSelectedClub(clubId);
        onChange?.(clubId);
    };

    return (
        <Select value={selectedClub} onValueChange={handleValueChange}>
            <SelectTrigger className="w-48">
                <SelectValue placeholder="Select a club" />
            </SelectTrigger>
            <SelectContent>
                {clubs.map((club) => (
                    <SelectItem key={club.id} value={club.id}>
                        {club.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
