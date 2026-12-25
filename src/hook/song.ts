import type { session } from '@/api/client';
import { getInspect } from '@/api/song';
import { useQuery } from '@tanstack/react-query';

export function useSongV2(session: session | null, id: string | null) {
	return useQuery({
		queryKey: ['songV2', id, session],
		queryFn: () => getSongV2(session!, id!),
	});
}

export function useInspect(session: session | null, id: string) {
	return useQuery({
		queryKey: ['inspect', id, session],
		queryFn: () => getInspect(session!, id!),
	});
}
