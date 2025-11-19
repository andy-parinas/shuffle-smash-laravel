import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Location } from '@/types';
import { Check, ChevronsUpDown } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

interface Props {
    locations: Location[];
    openDialog: () => void;
    onLocationSelected: (location: Location) => void;
    error: string | undefined;
}

export default function LocationSelect({
    locations,
    openDialog,
    onLocationSelected,
    error,
}: Props) {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(0);
    const selectedLocation = useMemo(() => {
        if (!value) {
            return null;
        }

        return locations.find((loc) => loc.id === value) ?? null;
    }, [value, locations]);

    useEffect(() => {
        if (onLocationSelected && selectedLocation) {
            onLocationSelected(selectedLocation);
        }
    }, [onLocationSelected, selectedLocation]);

    return (
        <Field>
            <FieldLabel>Please select which location of the game</FieldLabel>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between"
                    >
                        {selectedLocation?.name ?? 'Select location...'}
                        <ChevronsUpDown className="opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                    <Command>
                        <CommandInput
                            placeholder="Search location name..."
                            className="h-9"
                        />
                        <CommandList>
                            <CommandEmpty>
                                <div className="mb-1">No location found.</div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={openDialog}
                                >
                                    Create Location
                                </Button>
                            </CommandEmpty>
                            <CommandGroup>
                                {locations.map((location) => {
                                    const isSelected = value === location.id;

                                    return (
                                        <CommandItem
                                            key={location.id}
                                            value={location.name}
                                            onSelect={() => {
                                                setValue(location.id);
                                                setOpen(false);
                                            }}
                                        >
                                            {location.name}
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
            <InputError message={error} />
            <FieldDescription>
                {selectedLocation &&
                    `${selectedLocation.street}, ${selectedLocation.suburb}`}
            </FieldDescription>
        </Field>
    );
}
