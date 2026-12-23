import { getAlbum } from '@/api/album';
import type { session } from '@/api/client';

export async function getAlbumSongs(session: session, id: string) {
	const res = await getAlbum(session!, id);

	return res.songsList;
}
