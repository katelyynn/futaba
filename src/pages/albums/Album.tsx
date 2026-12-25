import { SakuraAlbum, SakuraAlbumList } from '@/components/album/album.tsx';
import { SakuraGroup, SakuraGroupList } from '@/components/group/group.tsx';
import { SakuraActions } from '@/components/header/actions.tsx';
import { SakuraBackground, SakuraHeader } from '@/components/header/header.tsx';
import {
	META_ICON_SIZE_BIG,
	SakuraMeta,
	SakuraMetaLabel,
	SakuraMetaList,
	SakuraMetaV2,
} from '@/components/meta/meta.tsx';
import { SakuraDisc, SakuraSongList } from '@/components/song/song.tsx';
import { SortableSong } from '@/components/song/sortable_song.tsx';
import {
	SakuraPage,
	SakuraSeparator,
	SakuraSplit,
} from '@/components/split/split.tsx';
import { ErrorHandler } from '@/errorHandler.tsx';
import { useAlbum, useAlbumInfo, useAlbumV2 } from '@/hook/album.ts';
import { useArtistAlbumsV2 } from '@/hook/artist.ts';
import { useSession } from '@/session.tsx';
import { bytes } from '@/tools/size.ts';
import type { album_full } from '@/types/album.ts';
import { SortableContext } from '@dnd-kit/sortable';
import {
	IconCalendarWeekFilled,
	IconFolder,
	IconHeadphonesFilled,
	IconMusic,
	IconPlayerPlayFilled,
	IconProgressDown,
} from '@tabler/icons-react';
import { DateTime, Duration } from 'luxon';

import styles from './Album.module.css';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
	CALENDAR_ICON,
	FOLDER_ICON,
	IMPORT_ICON,
	LISTEN_ICON,
	LISTENED_ICON,
	RUNTIME_ICON,
	SONG_ICON,
} from '@/types/icon';
import { Icon } from '@/components/icon/icon.tsx';
import {
	Group3Filled,
	HardDriveDownloadFilled,
	PlayCircleFilled,
} from '@mingcute/react/core-filled';
import {
	CalendarRegular,
	FolderRegular,
	HistoryRegular,
	Sandglass2Regular,
} from '@mingcute/react/core-regular';
import { SideLink, SideLinks } from '@/components/side_link/side_link';
import { SiLastdotfm } from '@icons-pack/react-simple-icons';
import { sanitise } from '@/tools/url';
import { LoadingState } from '@/components/loading/loading';
import DOMPurify from 'dompurify';
import { Markdown } from '@/components/markdown/markdown';
import { AboutPanel } from '@/components/about/about';

export default function Album() {
	const [loved, setLoved] = useState(false);

	const { session } = useSession();
	const params = useParams();

	const id = params.id as string;

	const {
		data: dataV2,
		isLoading: isLoadingV2,
		error: errorV2,
	} = useAlbumV2(session, id);
	const { data, isLoading, error } = useAlbum(session, id);

	useEffect(() => {
		setLoved(dataV2?.starred || false);
	}, [dataV2]);

	if (isLoadingV2 || isLoading)
		return (
			<LoadingState>Figuring out the album of the year...</LoadingState>
		);
	if (errorV2 || !dataV2)
		return <ErrorHandler error={errorV2 || 'unknown'} />;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	console.log('album data V2', dataV2);
	console.log('album data', data);

	const duration = Duration.fromMillis(dataV2.duration * 1000)
		.shiftTo('hours', 'minutes', 'seconds')
		.toObject();

	if (duration.seconds) duration.seconds = Math.round(duration.seconds);

	const artist = dataV2.artistId || '';

	const discCounts = Object.keys((data as album_full).songs);

	return (
		<>
			<SakuraBackground art={dataV2.art} />
			<SakuraHeader
				art={dataV2.art}
				name={dataV2.name}
				artists={dataV2.artists}
				type='album'
				albumType={dataV2.type}
				horizontal
				explicit={dataV2.explicit}
			/>
			<SakuraActions
				id={data.id}
				songs={data.songsList}
				count={data.songCount}
				type='album'
				loved={loved}
				setLoved={setLoved}
			/>
			<SakuraPage split>
				<SakuraSplit side='left'>
					<SakuraGroupList>
						<SakuraGroup>
							{Object.entries((data as album_full).songs).map(
								([disc, songs]) => (
									<SakuraDisc
										min={Number(discCounts[0])}
										number={Number(disc)}
										label={dataV2.discs[Number(disc)]}
										key={disc}
									>
										<SortableContext
											items={songs.map((s) => s.id)}
										>
											<SakuraSongList>
												{songs.map((song) => (
													<SortableSong
														song={song}
														key={song.id}
														container='album'
														songsList={
															(data as album_full)
																.songsList
														}
													/>
												))}
											</SakuraSongList>
										</SortableContext>
									</SakuraDisc>
								),
							)}
							<div className={styles.credits}>
								<label>
									{DateTime.fromISO(
										dataV2.date,
									).toLocaleString(DateTime.DATE_FULL)}
								</label>
								<label>
									{dataV2.songs} song{dataV2.songs > 1 && 's'}
									{', '}
									{duration.hours
										? `${duration.hours} hrs `
										: ''}
									{duration.minutes} min {duration.seconds}{' '}
									sec
								</label>
								{dataV2.label.length > 0 && (
									<label className={styles.license}>
										© {dataV2.label.join(',')}
									</label>
								)}
							</div>
						</SakuraGroup>
						<SakuraGroup
							icon={<Icon name={Group3Filled} />}
							name='Featured on'
							description='Releases that this artist features or contributes on'
						>
							<OtherAlbumsByArtist />
						</SakuraGroup>
					</SakuraGroupList>
				</SakuraSplit>
				<SakuraSeparator orientation='vertical' />
				<SakuraSplit side='right'>
					<SakuraMetaList space grid>
						<SakuraMetaV2
							label='Released'
							icon={<Icon name={CALENDAR_ICON} />}
						>
							{dataV2.date
								? DateTime.fromISO(dataV2.date).toLocaleString(
										DateTime.DATE_MED,
									)
								: 'No date found'}
						</SakuraMetaV2>
						<SakuraMetaV2
							label='Total'
							icon={<Icon name={SONG_ICON} />}
						>
							{dataV2.songs} song{dataV2.songs > 1 && 's'}
						</SakuraMetaV2>
						<SakuraMetaV2
							label='Runtime'
							icon={<Icon name={RUNTIME_ICON} />}
						>
							{duration.hours ? `${duration.hours}h ` : ''}
							{duration.minutes}m {duration.seconds}s
						</SakuraMetaV2>
					</SakuraMetaList>
					<SakuraMetaList space grid>
						<SakuraMetaV2
							label='Imported'
							icon={<Icon name={IMPORT_ICON} />}
						>
							{DateTime.fromISO(dataV2.imported).toRelative({
								style: 'short',
							})}
						</SakuraMetaV2>
						<SakuraMetaV2
							label='File size'
							icon={<Icon name={FOLDER_ICON} />}
						>
							{bytes(dataV2.size)}
						</SakuraMetaV2>
					</SakuraMetaList>
					{dataV2.played && dataV2.plays && (
						<SakuraMetaList space grid>
							<SakuraMetaV2
								label='Listens'
								icon={<Icon name={LISTEN_ICON} />}
							>
								{dataV2.plays} play{dataV2.plays > 1 && 's'}
							</SakuraMetaV2>
							<SakuraMetaV2
								label='Listened'
								icon={<Icon name={LISTENED_ICON} />}
							>
								{DateTime.fromISO(dataV2.played).toRelative({
									style: 'short',
								})}
							</SakuraMetaV2>
						</SakuraMetaList>
					)}
					<SideLinks>
						<SideLink
							type='lastfm'
							href={`https://www.last.fm/music/${sanitise(dataV2.artists[0].name, '+', true)}/${sanitise(dataV2.name, '+', true)}`}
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
		const { data: aboutData, isLoading, error } = useAlbumInfo(session, id);

		if (isLoading)
			return <LoadingState>Figuring out this album...</LoadingState>;
		if (error) return <ErrorHandler error={error} />;

		if (!aboutData.notes) return;

		const clean = DOMPurify.sanitize(aboutData.notes);

		return <AboutPanel name={dataV2!.name} text={clean} />;
	}

	function OtherAlbumsByArtist() {
		const { data, isLoading, error } = useArtistAlbumsV2(
			session,
			artist,
			0,
			20,
			'DESC',
			'date',
		);

		if (isLoading) return <LoadingState>Loading albums...</LoadingState>;
		if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

		return (
			<SakuraAlbumList single>
				{data.map((album, i) => (
					<SakuraAlbum
						album={album}
						key={album.id}
						index={i}
						showArtist
					/>
				))}
			</SakuraAlbumList>
		);
	}
}
