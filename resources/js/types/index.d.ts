import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Player {
    id: number;
    uuid: string;
    name: string;
    email?: string;
    phone?: string;
    status?: number;
}

export interface Game {
    id: number;
    schedule: string;
    status: string;
    available_slots: number;
    allocated_slots: number;
    unique_key: string;
    num_of_courts: number;
    details: string;
    players?: Player[];
    courts?: Court[];
}

export interface Club {
    id: number;
    uuid: string;
    name: string;
    location: string;
    description: string;
    slug: string;
    is_default: boolean;
}

export interface Location {
    id: number;
    name: string;
    street: string;
    suburb: string;
    state: string | null;
    postcode: number | null;
    country: string | null;
}

export enum GameStatus {
    Scheduled = 0,
    Ongoing = 1,
    Finished = 2,
    Canceled = 3,
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface Paginated<TItem> {
    data: TItem[];
    meta: PageMeta;
}

export type PaginatedGames = Paginated<Game>;
export type PaginatedPlayers = Paginated<Player>;

export interface PageMetaLink {
    url: string | null;
    label: string;
    page: number | null;
    active: boolean;
}

export interface PageMeta {
    current_page: number;
    from: number | null;
    last_page: number;
    links: PageMetaLink[];
    path: string;
    per_page: number;
    to: number | null;
    total: number;
}

export interface SharedProps {
    [key: string]: any;
    name: string;
    quote: {
        message: string;
        author: string;
    };
    auth: {
        user: User | null;
    };
    sidebarOpen: boolean;
    clubs: Club[];
    selectedClubId: number | null;
}

export interface GameFormData {
    schedule: string;
    allocated_slots: number;
    num_of_courts: number;
    details: string;
}

export interface PlayerData {
    name: string;
    email: string;
    phone: string;
}

export interface Court {
    status: 'active' | 'open';
    name: string;
    players: Player[];
    unique_key: string;
    id: number;
}

