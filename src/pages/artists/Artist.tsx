import type { AlbumV2 } from '@/api/album';
import { SakuraAlbum, SakuraAlbumList } from '@/components/album/album.tsx';
import { SakuraGroup, SakuraGroupList } from '@/components/group/group.tsx';
import { SakuraBackground, SakuraHeader } from '@/components/header/header.tsx';
import {
	SakuraPage,
	SakuraSeparator,
	SakuraSplit,
} from '@/components/split/split.tsx';
import { ErrorHandler } from '@/errorHandler.tsx';
import { useArtist, useArtistAlbumsV2 } from '@/hook/artist.ts';
import { useSession } from '@/session.tsx';
import { sanitiseReleaseType } from '@/tools/type';
import type { album } from '@/types/album';
import { useParams } from 'react-router-dom';

export default function Artist() {
	const { session } = useSession();
	const params = useParams();

	const id = params.id as string;

	const {
		data: dataV2,
		isLoading: isLoadingV2,
		error: errorV2,
	} = useArtistAlbumsV2(session, id, 0, 0);
	const { data, isLoading, error } = useArtist(session, id);

	if (isLoadingV2 || isLoading) return <div>loading</div>;
	if (errorV2 || !dataV2)
		return <ErrorHandler error={errorV2 || 'unknown'} />;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	console.log('artist data V2', dataV2);
	console.log('artist data', data);

	const ordering = [
		'album',
		'deluxe',
		'ep',
		'single',
		'live',
		'compilation',
		'other',
	];
	const featuredOn: album[] = [];

	let sortedGroups;

	if (dataV2) {
		const initial: Record<string, album[]> = {};

		dataV2.forEach((album) => {
			const type = album.type.toLowerCase() || 'album';
			const sortedType = sanitiseReleaseType(type);

			if (album.artistId != id) {
				featuredOn.push(album);
				return;
			}

			initial[sortedType] ??= [];
			initial[sortedType].push(album);
		});

		sortedGroups = Object.entries(initial).sort(([a], [b]) => {
			const indexA = ordering.indexOf(a);
			const indexB = ordering.indexOf(b);

			return (indexA == -1 ? 20 : indexA) - (indexB == -1 ? 20 : indexB);
		});
	}

	const sortByDate = (objects: album, ascending = false) =>
		objects.toSorted((a, b) =>
			ascending
				? new Date(a.date) - new Date(b.date)
				: new Date(b.date) - new Date(a.date),
		);

	return (
		<>
			<SakuraBackground art={data.art} />
			<SakuraHeader
				art={data.art}
				name={data.name}
				type='artist'
				horizontal
			/>
			<SakuraPage split>
				<SakuraSplit side='left'>
					<SakuraGroupList>
						{sortedGroups &&
							sortedGroups.map(([group, items]) => (
								<SakuraGroup name={group} key={group}>
									<SakuraAlbumList key={group} single>
										{sortByDate(items).map((album, i) => (
											<SakuraAlbum
												album={album}
												key={album.id}
												index={i}
											/>
										))}
									</SakuraAlbumList>
								</SakuraGroup>
							))}
						{featuredOn.length > 0 && (
							<SakuraGroup name='Featured on'>
								<SakuraAlbumList single>
									{sortByDate(featuredOn).map((album, i) => (
										<SakuraAlbum
											album={album}
											key={album.id}
											index={i}
										/>
									))}
								</SakuraAlbumList>
							</SakuraGroup>
						)}
					</SakuraGroupList>
				</SakuraSplit>
				<SakuraSeparator orientation='vertical' />
				<SakuraSplit side='right'></SakuraSplit>
			</SakuraPage>
		</>
	);
}
