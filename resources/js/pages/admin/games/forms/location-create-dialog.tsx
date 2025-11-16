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
import { Location } from '@/types';
import { useForm } from '@inertiajs/react';
import axios from 'axios';
import { useState, type FormEvent } from 'react';

interface Props {
    clubUuid: string;
    open: boolean;
    setOpen: (value: boolean) => void;
    onLocationSubmitted?: (location: Location) => void;
}

export function LocationCreateDialog({
    clubUuid,
    open,
    setOpen,
    onLocationSubmitted,
}: Props) {
    const { data, setData, reset, setError } = useForm({
        name: '',
        street: '',
        suburb: '',
        state: '',
        postcode: '',
        country: '',
    });

    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            const response = await axios.post<Location>(
                api.club.locations.store({ clubUuid }).url,
                data,
            );
            setOpen(false);
            reset();
            if (onLocationSubmitted) {
                onLocationSubmitted(response.data);
            }
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                console.log('Axios Error', error.response?.data);
                const errors = error.response?.data.errors;
                if (errors) {
                    // Loop through and set each error
                    Object.keys(errors).forEach((key) => {
                        setError(key as keyof typeof data, errors[key][0]);
                    });
                }
            } else {
                console.error('Error', error);
            }
        } finally {
            setSubmitting(false);
        }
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
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                id="location-name"
                                name="name"
                                placeholder="Enter location name"
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="username-1">Street</Label>
                            <Input
                                onChange={(e) =>
                                    setData('street', e.target.value)
                                }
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
                                onChange={(e) =>
                                    setData('suburb', e.target.value)
                                }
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
                                onChange={(e) =>
                                    setData('state', e.target.value)
                                }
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
                                onChange={(e) =>
                                    setData('postcode', e.target.value)
                                }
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
                                onChange={(e) =>
                                    setData('country', e.target.value)
                                }
                            />
                        </div>
                    </div>
                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={submitting}>
                            {submitting ? 'Submitting..' : 'Submit'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
