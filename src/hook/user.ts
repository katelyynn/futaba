import type { session } from '@/api/client';
import { getAvatar } from '@/api/user';
import { useQuery } from '@tanstack/react-query';

export function useAvatar(session: session | null, username: string) {
	return useQuery({
		queryKey: ['useAvatar', session, username],
		queryFn: () => getAvatar(session!, username),
	});
}
