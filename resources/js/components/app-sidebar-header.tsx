import { Breadcrumbs } from '@/components/breadcrumbs';
import { ClubSelect } from '@/components/club-select';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType} from '@/types';
import { useClubs } from '@/context/ClubsContextProvider';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {

    const {clubs, selectedClub, selectClub} = useClubs();

    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex w-full items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
                <div className='flex items-center gap-2'>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full uppercase tracking-wide">
                      My Club
                    </span>
                    <ClubSelect clubs={clubs} selectedClub={selectedClub}
                                onChange={(value: string) => selectClub(Number(value))} />
                </div>
            </div>
        </header>
    );
}
