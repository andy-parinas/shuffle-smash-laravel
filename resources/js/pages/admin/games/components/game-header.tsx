import { useClubs } from '@/context/ClubsContextProvider';


export default function GameHeader({title}: {title?: string}) {

    const {selectedClub} = useClubs();

    return (
        <h1 className='flex items-center gap-1 capitalize'>
            <span> {title? title : ''}</span>
            <span className='text-gray-900 font-semibold'>{selectedClub?.name}</span>
        </h1>
    )
}
