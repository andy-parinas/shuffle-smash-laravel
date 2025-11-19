import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { ChevronDownIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Props {
    onDateChanged: (value: Date) => void;
    error: string | undefined;
}

export function DateTimePicker({ onDateChanged, error }: Props) {
    const [open, setOpen] = useState(false);
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [time, setTime] = useState('17:00:00');

    useEffect(() => {
        if (date && time) {
            const [hours = '0', minutes = '0', seconds = '0'] = time.split(':');
            const combined = new Date(date);
            combined.setHours(
                Number(hours),
                Number(minutes),
                Number(seconds) || 0,
                0,
            );
            onDateChanged(combined);
        }
    }, [date, time, onDateChanged]);

    return (
        <div className="flex flex-col gap-3">
            <div className="flex w-full gap-4">
                <div className="flex flex-1 flex-col gap-3">
                    <Label htmlFor="date-picker" className="px-1">
                        Date
                    </Label>
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                id="date-picker"
                                className="w-full justify-between font-normal"
                            >
                                {date
                                    ? date.toLocaleDateString()
                                    : 'Select date'}
                                <ChevronDownIcon />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent
                            className="w-auto overflow-hidden p-0"
                            align="start"
                        >
                            <Calendar
                                mode="single"
                                selected={date}
                                captionLayout="dropdown"
                                onSelect={(date) => {
                                    setDate(date);
                                    setOpen(false);
                                }}
                            />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="flex flex-1 flex-col gap-3">
                    <Label htmlFor="time-picker" className="px-1">
                        Start Time
                    </Label>
                    <Input
                        type="time"
                        id="time-picker"
                        step="60"
                        className="w-full appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                        onChange={(e) => setTime(e.target.value)}
                        value={time}
                    />
                </div>
            </div>
            <InputError message={error} />
        </div>
    );
}
