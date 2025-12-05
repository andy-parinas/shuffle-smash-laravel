export default function ListingPanelInfo({ title }: { title: string }) {
    return (
        <div className="rounded-lg border-2 border-dashed border-gray-200 p-8 text-center">
            <p className="text-sm text-gray-500">{title}</p>
        </div>
    );
}
