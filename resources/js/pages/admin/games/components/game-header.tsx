import { useClubs } from '@/context/ClubsContextProvider';


export default function GameData() {

    const {selectedClub} = useClubs();

    return (
        <div>
            <h1>{selectedClub?.name}</h1>
        </div>
    )
}
