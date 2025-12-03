export default function GameHeader({ title }: { title?: string }) {
    return (
        <h1 className="flex items-center gap-1 capitalize">
            <span> {title ? title : ''}</span>
        </h1>
    );
}
