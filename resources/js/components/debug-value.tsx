import { Label } from './ui/label';

export default function DebugValue({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="mt-4">
            <Label>Form Data (Debug)</Label>
            <pre className="mt-2 max-h-96 overflow-auto rounded-md bg-slate-950 p-4 text-sm break-words whitespace-pre-wrap text-slate-50">
                {children}
            </pre>
        </div>
    );
}
