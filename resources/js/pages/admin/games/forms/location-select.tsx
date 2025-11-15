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
import { useState } from 'react';

interface Props {
    locations: Location[];
}

export default function LocationSelect({ locations }: Props) {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(0);
    const [selected, setSelected] = useState<Location | null>(null);

    // useEffect(() => {
    //     const location = locations.find(loc => loc.id === value)
    //     setSelected(location || null)
    // }, [value, locations])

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
                        {value
                            ? locations.find(
                                  (location) => location.id === value,
                              )?.name
                            : 'Select location...'}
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
                            <CommandEmpty>No location found.</CommandEmpty>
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
            <FieldDescription></FieldDescription>
        </Field>
    );
}
