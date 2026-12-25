import { SakuraAlbum, SakuraAlbumList } from '@/components/album/album.tsx';
import { SakuraGroup, SakuraGroupList } from '@/components/group/group.tsx';
import { SakuraBackground, SakuraHeader } from '@/components/header/header.tsx';
import {
	SakuraPage,
	SakuraSeparator,
	SakuraSplit,
} from '@/components/split/split.tsx';
import { ErrorHandler } from '@/errorHandler.tsx';
import { useArtist, useArtistAlbumsV2, useArtistInfo } from '@/hook/artist.ts';
import { useSession } from '@/session.tsx';
import { sanitiseReleaseType } from '@/tools/type';
import type { album } from '@/types/album';
import { ALBUM_ICON, SONG_ICON } from '@/types/icon';
import { useParams } from 'react-router-dom';
import { Icon } from '@/components/icon/icon.tsx';
import { Group3Filled, LiveFilled } from '@mingcute/react/core-filled';
import { EyeCloseRegular } from '@mingcute/react/core-regular';
import { useEffect, useState, type ReactElement } from 'react';
import { SakuraMetaList, SakuraMetaV2 } from '@/components/meta/meta';
import { SakuraActions } from '@/components/header/actions';
import { LoadingState } from '@/components/loading/loading';
import { SideLink, SideLinks } from '@/components/side_link/side_link';
import { SiLastdotfm } from '@icons-pack/react-simple-icons';
import { sanitise } from '@/tools/url';
import DOMPurify from 'dompurify';
import { Markdown } from '@/components/markdown/markdown';
import styles from './Artist.module.css';
import { AboutPanel } from '@/components/about/about';

export default function Artist() {
	const [loved, setLoved] = useState(false);

	const { session } = useSession();
	const params = useParams();

	const id = params.id as string;

	const {
		data: dataV2,
		isLoading: isLoadingV2,
		error: errorV2,
	} = useArtistAlbumsV2(session, id, 0, 0, 'DESC', 'date');
	const { data, isLoading, error } = useArtist(session, id);

	useEffect(() => {
		setLoved(data?.starred || false);
	}, [data]);

	if (isLoadingV2 || isLoading)
		return <LoadingState>Picking out an artist...</LoadingState>;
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
	const orderingIcons: Record<string, ReactElement> = {
		album: <Icon name={ALBUM_ICON} />,
		single: <Icon name={SONG_ICON} />,
		live: <Icon name={LiveFilled} />,
		other: <Icon name={EyeCloseRegular} />,
	};
	const featuredOn: album[] = [];

	let sortedGroups;

	if (dataV2) {
		const initial: Record<string, album[]> = {};

		dataV2.forEach((album) => {
			const type = album.type.toLowerCase() || 'album';
			const sortedType = sanitiseReleaseType(type);

			if (
				album.artistId != id &&
				!album.artists.some((item) => item.id == id)
			) {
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

	return (
		<>
			<SakuraBackground art={data.art} />
			<SakuraHeader
				art={data.art}
				name={data.name}
				type='artist'
				horizontal
			/>
			<SakuraActions
				id={data.id}
				type='artist'
				loved={loved}
				setLoved={setLoved}
			/>
			<SakuraPage split>
				<SakuraSplit side='left'>
					<SakuraGroupList>
						{sortedGroups &&
							sortedGroups.map(([group, items]) => (
								<SakuraGroup
									icon={orderingIcons[group]}
									name={group}
									key={group}
								>
									<SakuraAlbumList key={group} single>
										{items.map((album, i) => (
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
							<SakuraGroup
								icon={<Icon name={Group3Filled} />}
								name='Featured on'
								description='Releases that this artist features or contributes on'
							>
								<SakuraAlbumList single>
									{featuredOn.map((album, i) => (
										<SakuraAlbum
											album={album}
											showArtist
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
				<SakuraSplit side='right'>
					<SakuraMetaList space grid>
						<SakuraMetaV2
							label='Total'
							icon={<Icon name={ALBUM_ICON} />}
						>
							{data.albumCount} album{data.albumCount > 1 && 's'}
						</SakuraMetaV2>
					</SakuraMetaList>
					<SideLinks>
						<SideLink
							type='lastfm'
							href={`https://www.last.fm/music/${sanitise(data.name)}`}
							icon={<Icon name={SiLastdotfm} />}
						>
							Last.fm
						</SideLink>
					</SideLinks>
					<h3>About</h3>
					<div className={styles.about}>
						<About />
					</div>
				</SakuraSplit>
			</SakuraPage>
		</>
	);

	function About() {
		const {
			data: aboutData,
			isLoading,
			error,
		} = useArtistInfo(session, id);

		if (isLoading)
			return <LoadingState>Figuring out this artist...</LoadingState>;
		if (error) return <ErrorHandler error={error} />;

		if (!aboutData.biography) return;

		const clean = DOMPurify.sanitize(aboutData.biography);

		return <AboutPanel name={data!.name} text={clean} />;
	}
}
