import { SakuraAlbum, SakuraAlbumList } from '@/components/album/album.tsx';
import { BrowseTabs } from '@/pages/browse/tab.tsx';
import { useAlbums, useAlbumsV2 } from '@/hook/album.ts';
import { useSession } from '@/session.tsx';
import { useSettings } from '@/api/settings.ts';
import type { session } from '@/api/client.ts';
import { SakuraSelect } from '@/components/select/select.tsx';
import { SakuraTop, SakuraTopItem } from '@/components/tab/tab.tsx';

export default function Albums() {
	const { session } = useSession();
	if (!session) return;

	const { browseSort, setBrowseSort, browseOrder, setBrowseOrder } =
		useSettings();

	return (
		<>
			<SakuraTop>
				<SakuraTopItem label='Sort by'>
					<SakuraSelect
						value={browseSort}
						onChange={setBrowseSort}
						values={{
							recently_added: 'Newest',
							recent: 'Recently listened',
							frequent: 'Most listened',
							random: 'Random',
							name: 'Name',
							artist: 'Artist',
						}}
					/>
				</SakuraTopItem>
				{['name', 'artist', 'recently_added'].includes(browseSort) && (
					<SakuraTopItem label='Order by'>
						<SakuraSelect
							value={browseOrder}
							onChange={setBrowseOrder}
							values={{
								ASC: 'Ascending',
								DESC: 'Descending',
							}}
						/>
					</SakuraTopItem>
				)}
			</SakuraTop>
			<AlbumsInner
				sort={browseSort}
				order={browseOrder}
				session={session}
			/>
		</>
	);
}

function AlbumsInner({
	sort,
	order,
	session,
}: {
	sort: string;
	order: string;
	session: session;
}) {
	if (!['name', 'artist'].includes(sort)) order = 'DESC';

	const { data, isLoading, error } = useAlbumsV2(
		session,
		0,
		100,
		order,
		sort,
	);
	if (isLoading || error || !data) return;

	return (
		<SakuraAlbumList>
			{data.map((album, i) => (
				<SakuraAlbum
					album={album}
					key={album.id}
					showArtist
					index={i}
				/>
			))}
		</SakuraAlbumList>
	);
}
