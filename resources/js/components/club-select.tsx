import * as React from 'react';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Club } from '@/types';



type ClubSelectProps = {
    clubs: Club[];
    value?: string;
    onChange?: (clubId: string) => void;
};

export function ClubSelect({
    clubs,
    value,
    onChange,
}: ClubSelectProps) {


    const [selectedClub, setSelectedClub] = React.useState(
        value ??  String(clubs.find(c => c.is_default )?.id ?? ''),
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
                    <SelectItem key={club.id} value={String(club.id)}>
                        {club.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
