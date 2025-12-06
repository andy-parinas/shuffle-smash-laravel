import { Button } from '@/components/ui/button';
import { PageMeta } from '@/types';

interface Props {
    meta: PageMeta;
    onPageChange: (page: number) => void;
}

export default function Pagination({ onPageChange, meta }: Props) {
    return (
        <div className="flex items-center justify-end space-x-2 py-4">
            <Button
                onClick={() => onPageChange(meta.current_page - 1)}
                disabled={meta.current_page === 1}
                variant="outline"
                size="sm"
            >
                Previous
            </Button>
            <Button
                onClick={() => onPageChange(meta.current_page + 1)}
                disabled={meta.last_page === meta.current_page}
                variant="outline"
                size="sm"
            >
                Next
            </Button>
        </div>
    );
}
