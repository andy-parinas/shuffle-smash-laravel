import { Button } from '@/components/ui/button';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import { Field, FieldLabel } from '@/components/ui/field';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Club } from '@/types';
import { Check, ChevronsUpDown } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Props {
    clubs: Club[];
    onClubSelect?: (uuid: string) => void;
}

export default function ClubSelect({ clubs, onClubSelect }: Props) {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('');

    useEffect(() => {
        if (value && onClubSelect) {
            onClubSelect(value);
        }
    }, [value, onClubSelect]);

    return (
        <Field>
            <FieldLabel>
                Please select which club you want the game created
            </FieldLabel>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between"
                    >
                        {value
                            ? clubs.find((club) => club.uuid === value)?.name
                            : 'Select club...'}
                        <ChevronsUpDown className="opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                    <Command>
                        <CommandInput
                            placeholder="Search club name..."
                            className="h-9"
                        />
                        <CommandList>
                            <CommandEmpty>No club found.</CommandEmpty>
                            <CommandGroup>
                                {clubs.map((club) => {
                                    const isSelected = value === club.uuid;

                                    return (
                                        <CommandItem
                                            key={club.id}
                                            value={club.name}
                                            onSelect={() => {
                                                setValue(club.uuid);
                                                setOpen(false);
                                            }}
                                        >
                                            {club.name}
                                            <Check
                                                className={cn(
                                                    'ml-auto',
                                                    isSelected
                                                        ? 'opacity-100'
                                                        : 'opacity-0',
                                                )}
                                            />
                                        </CommandItem>
                                    );
                                })}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </Field>
    );
}
