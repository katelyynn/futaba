import type { session } from '@/api/client';
import { useQuery } from '@tanstack/react-query';

export function useSongV2(session: session | null, id: string | null) {
	return useQuery({
		queryKey: ['songV2', id, session],
		queryFn: () => getSongV2(session!, id!),
	});
}
