import { SakuraArtist, SakuraArtistList } from '@/components/artist/artist.tsx';
import { useArtistsV2 } from '@/hook/artist.ts';
import { useSession } from '@/session.tsx';
import { SakuraSelect } from '@/components/select/select';
import { SakuraTop, SakuraTopItem } from '@/components/tab/tab';
import { useSettings } from '@/api/settings';
import type { session } from '@/api/client';

export default function Artists() {
	const { session } = useSession();
	if (!session) return;

	const {
		browseArtistsSort,
		setBrowseArtistsSort,
		browseArtistsOrder,
		setBrowseArtistsOrder,
	} = useSettings();

	return (
		<>
			<SakuraTop>
				<SakuraTopItem label='Sort by'>
					<SakuraSelect
						value={browseArtistsSort}
						onChange={setBrowseArtistsSort}
						values={{
							name: 'Name',
							albumCount: 'Albums',
							songCount: 'Songs',
							size: 'Size',
							playCount: 'Most listened',
						}}
					/>
				</SakuraTopItem>
				<SakuraTopItem label='Order by'>
					<SakuraSelect
						value={browseArtistsOrder}
						onChange={setBrowseArtistsOrder}
						values={{
							ASC: 'Ascending',
							DESC: 'Descending',
						}}
					/>
				</SakuraTopItem>
			</SakuraTop>
			<ArtistsInner
				sort={browseArtistsSort}
				order={browseArtistsOrder}
				session={session}
			/>
		</>
	);
}

function ArtistsInner({
	sort,
	order,
	session,
}: {
	sort: string;
	order: string;
	session: session;
}) {
	const { data, isLoading, error } = useArtistsV2(
		session,
		0,
		100,
		order,
		sort,
	);
	if (isLoading || error || !data) return;

	return (
		<SakuraArtistList>
			{data.map((artist, i) => (
				<SakuraArtist
					artist={artist}
					showSize={sort == 'size'}
					showPlays={sort == 'playCount'}
					showSongs={sort == 'songCount'}
					key={i}
					index={i}
				/>
			))}
		</SakuraArtistList>
	);
}
