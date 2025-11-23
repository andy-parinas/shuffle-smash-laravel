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
    selectedClub: Club|null;
    onChange?: (clubId: string) => void;
};

export function ClubSelect({
    clubs,
    selectedClub,
    onChange,
}: ClubSelectProps) {


    return (
        <Select value={String(selectedClub? selectedClub.id : '')} onValueChange={onChange}>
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
