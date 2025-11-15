import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import api from '@/routes/api';
import { useForm } from '@inertiajs/react';
import axios from 'axios';
import type { FormEvent } from 'react';

interface Props {
    clubUuid: string;
    open: boolean;
    setOpen: (value: boolean) => void;
}

export function LocationCreateDialog({ clubUuid, open, setOpen }: Props) {
    const { data, setData } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        console.log('Submit', e, clubUuid);
        const response = await axios.post(
            api.club.locations.store({ clubUuid }).url,
            data,
        );

        console.log(response);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create Location</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name-1">Name</Label>
                            <Input
                                id="location-name"
                                name="name"
                                placeholder="Enter location name"
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="username-1">Street</Label>
                            <Input
                                id="street"
                                name="street"
                                placeholder="Enter street number and street name"
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="username-1">Suburb</Label>
                            <Input
                                id="suburb"
                                name="suburb"
                                placeholder="Enter suburb"
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="state">
                                State{' '}
                                <span className="text-xs font-light text-gray-600">
                                    (optional)
                                </span>
                            </Label>
                            <Input
                                id="state"
                                name="state"
                                placeholder="Enter state"
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="postcode">
                                Postcode{' '}
                                <span className="text-xs font-light text-gray-600">
                                    (optional)
                                </span>
                            </Label>
                            <Input
                                id="postcode"
                                name="postcode"
                                placeholder="Enter postcode"
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="country">
                                Country{' '}
                                <span className="text-xs font-light text-gray-600">
                                    (optional)
                                </span>
                            </Label>
                            <Input
                                id="country"
                                name="country"
                                placeholder="Enter country"
                            />
                        </div>
                    </div>
                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Submit</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
