import styles from './song.module.css';
import { Link } from 'react-router-dom';
import type { song } from '@/types/song.ts';
import React, { type ReactNode } from 'react';
import { parseDuration } from '@/tools/duration.ts';
import { usePlayer } from '@/api/player.ts';
import { SakuraButton } from '@/components/button/button.tsx';
import {
	IconCarambola,
	IconDisc,
	IconDots,
	IconHeart,
	IconHeartFilled,
	IconHourglass,
	IconHourglassFilled,
	IconMinus,
	IconPlayerPauseFilled,
	IconPlayerPlayFilled,
	IconPlayerStopFilled,
	IconPlaylistAdd,
	IconPlaylistX,
	IconZzz,
} from '@tabler/icons-react';
import { useSession } from '@/session.tsx';
import { useSettings } from '@/api/settings.ts';
import { SakuraImage } from '@/components/image/image.tsx';
import {
	MENU_ICON_HEAD_SIZE,
	SakuraContextMenu,
	SakuraMenu,
	SakuraMenuDivider,
	SakuraMenuHeader,
} from '@/components/menu/menu.tsx';
import { SakuraTooltip } from '@/components/tooltip/tooltip.tsx';
import { setLove } from '@/api/love.ts';
import { SakuraArtists } from '@/components/artists/artists.tsx';
import {
	HeartFilled,
	PauseFilled,
	Pic2Filled,
	PlayCircleFilled,
	PlayFilled,
} from '@mingcute/react/core-filled';
import { Icon } from '@/components/icon/icon.tsx';
import {
	AlbumRegular,
	Clock2Regular,
	HeartRegular,
	InformationRegular,
	ListMinusRegular,
	ListPlusRegular,
	More1Regular,
	Star2Regular,
} from '@mingcute/react/core-regular';
import { ALBUM_ICON, ARTIST_ICON } from '@/types/icon';
import type { session } from '@/api/client';
import { LoadingState } from '../loading/loading';
import { useInspect } from '@/hook/song';
import { ErrorHandler } from '@/errorHandler';
import { SakuraDialog } from '../dialog/dialog';

interface SakuraSongListProps {
	art?: boolean;
	index?: boolean;
	time?: boolean;
	details?: boolean;
	album?: boolean;
	children?: ReactNode;
}

export function SakuraSongList({
	art,
	index = true,
	time = true,
	details = true,
	album,
	children,
}: SakuraSongListProps) {
	return (
		<div className={styles.outerList}>
			{details && (
				<div className={styles.header}>
					{index && (
						<span
							className={[styles.head, styles.headIndex].join(
								' ',
							)}
						>
							#
						</span>
					)}
					{art && (
						<span
							className={[styles.head, styles.headArt].join(' ')}
						>
							<Icon name={ALBUM_ICON} />
						</span>
					)}
					<span className={[styles.head, styles.headFill].join(' ')}>
						Song
					</span>
					{album && (
						<span
							className={[styles.head, styles.headAlbum].join(
								' ',
							)}
						>
							Album
						</span>
					)}
					{time && (
						<span
							className={[styles.head, styles.headTime].join(' ')}
						>
							<Icon name={Clock2Regular} />
						</span>
					)}
				</div>
			)}
			<div className={styles.list}>{children}</div>
		</div>
	);
}

interface SakuraDiscProps {
	min?: number;
	number: number;
	label?: string;
	children: ReactNode;
}

export function SakuraDisc({ min, number, label, children }: SakuraDiscProps) {
	return (
		<div className={styles.disc}>
			{(number != min || label) && (
				<strong className={styles.discHeader}>
					{!label ? `Disc ${number}` : label}
				</strong>
			)}
			{children}
		</div>
	);
}

interface SakuraSongProps {
	song: song;
	inQueue?: boolean;
	showArt?: boolean;
	hideIndex?: boolean;
	songsList?: song[];
	queueIndex?: number;
	showAlbum?: boolean;
}

export function SakuraSong({
	song,
	inQueue = false,
	showArt = false,
	hideIndex = false,
	songsList,
	queueIndex,
	showAlbum,
}: SakuraSongProps) {
	if (inQueue) hideIndex = true;

	const { session } = useSession();
	const toScrobble = useSettings((s) => s.scrobble);
	const play = usePlayer((s) => s.play);
	const queue = usePlayer((s) => s.queue);
	const addToQueue = usePlayer((s) => s.addToQueue);
	const removeFromQueue = usePlayer((s) => s.removeFromQueue);
	const clearQueue = usePlayer((s) => s.clearQueue);

	const nowPlaying = usePlayer((s) => s.nowPlaying);
	const currentSong = usePlayer((s) => s.currentSong);

	const isPlaying = currentSong?.id == song.id;

	const lovedMap = usePlayer((s) => s.loved);
	const setLoved = usePlayer((s) => s.setLoved);

	const loved = lovedMap[song.id] ?? !!song.starred;

	function playSong() {
		if (songsList) {
			clearQueue();
			addToQueue(songsList, null, false);
		} else {
			const inQueue = queue.findIndex((s) => s.id == song.id) > -1;
			if (!inQueue) clearQueue();
		}

		play(song, session!);
	}

	async function loveSong() {
		const currentState = loved;
		const newState = !currentState;

		try {
			await setLove(session!, song.id, currentState, 'song');

			setLoved(song.id, newState);
		} catch {
			setLoved(song.id, currentState);
		}
	}

	const inspectContents = <div className={styles.inspector} />;

	const menu = (
		<>
			<SakuraMenuHeader>
				<SakuraTooltip content='Play song'>
					<SakuraButton
						elem='button'
						identifyOwn='menuHead'
						onClick={() => {
							const inQueue =
								queue.findIndex((s) => s.id == song.id) > -1;
							if (!inQueue) clearQueue();
							play(song, session!);
						}}
					>
						<Icon name={PlayFilled} size={MENU_ICON_HEAD_SIZE} />
						Play song
					</SakuraButton>
				</SakuraTooltip>
				{!inQueue ? (
					<SakuraTooltip content='Add song to queue'>
						<SakuraButton
							elem='button'
							identifyOwn='menuHead'
							onClick={() => addToQueue([song])}
						>
							<Icon
								name={ListPlusRegular}
								size={MENU_ICON_HEAD_SIZE}
							/>
							Add song to queue
						</SakuraButton>
					</SakuraTooltip>
				) : (
					<SakuraTooltip content='Remove song from queue'>
						<SakuraButton
							elem='button'
							identifyOwn='menuHead'
							onClick={() => removeFromQueue(queueIndex!)}
						>
							<Icon
								name={ListMinusRegular}
								size={MENU_ICON_HEAD_SIZE}
							/>
							Remove song from queue
						</SakuraButton>
					</SakuraTooltip>
				)}
				<SakuraTooltip
					content={loved ? 'You love this song' : 'Love this song'}
				>
					<SakuraButton
						primary={loved}
						elem='button'
						identifyOwn='menuHead'
						onClick={() => loveSong()}
					>
						{loved ? (
							<Icon
								name={HeartFilled}
								size={MENU_ICON_HEAD_SIZE}
							/>
						) : (
							<Icon
								name={HeartRegular}
								size={MENU_ICON_HEAD_SIZE}
							/>
						)}
						{loved ? 'You love this song' : 'Love this song'}
					</SakuraButton>
				</SakuraTooltip>
			</SakuraMenuHeader>
			{inQueue ? (
				<>
					<SakuraButton
						elem='button'
						onClick={() => alert('not implemented')}
						identifyOwn='menu'
					>
						<IconPlayerStopFilled size={14} />
						End queue after
					</SakuraButton>
					<SakuraButton
						elem='button'
						onClick={() => alert('not implemented')}
						identifyOwn='menu'
					>
						<IconZzz size={14} />
						Sleep timer
					</SakuraButton>
					<SakuraMenuDivider />
				</>
			) : (
				''
			)}
			<SakuraButton
				elem='link'
				href={`/album/${song.albumId}`}
				identifyOwn='menu'
			>
				<Icon name={ALBUM_ICON} size={14} />
				Go to album
			</SakuraButton>
			<SakuraButton
				elem='link'
				href={`/artist/${song.artistId}`}
				identifyOwn='menu'
			>
				<Icon name={ARTIST_ICON} size={14} />
				Go to artist
			</SakuraButton>
			<SakuraDialog
				title='About'
				content={<Inspect session={session!} />}
			>
				<SakuraButton identifyOwn='menu'>
					<Icon name={InformationRegular} size={14} />
					About this song
				</SakuraButton>
			</SakuraDialog>
		</>
	);

	return (
		<SakuraContextMenu content={menu}>
			<div
				className={[
					styles.song,
					isPlaying && styles.active,
					!hideIndex && styles.withIndex,
					showArt && styles.withArt,
				].join(' ')}
				onDoubleClick={() => playSong()}
			>
				{!hideIndex && (
					<p
						className={`${styles.index} ${isPlaying && styles.activeIndex}`}
					>
						{!isPlaying ? (
							<>
								<span className={styles.indexInner}>
									{song.index}
								</span>
								<SakuraButton
									className={styles.playSong}
									onClick={playSong}
								>
									<Icon name={PlayFilled} />
								</SakuraButton>
							</>
						) : nowPlaying ? (
							<Icon
								name={PauseFilled}
								size={16}
								className={`${styles.activeIndicator} ${styles.activeIndicatorPlaying}`}
							/>
						) : (
							<Icon
								name={PlayFilled}
								size={16}
								className={styles.activeIndicator}
							/>
						)}
					</p>
				)}
				{showArt && (
					<SakuraImage url={song.art} identify={styles.art} />
				)}
				<div className={styles.info}>
					<strong className={styles.name}>{song.name}</strong>
					<div className={styles.artists}>
						{song.explicit && (
							<span className={styles.explicit}>E</span>
						)}
						<SakuraArtists artists={song.artists} />
					</div>
				</div>
				{song.album && showAlbum ? (
					<div className={styles.info2}>
						<Link
							to={`/album/${song.albumId}`}
							className={styles.album}
						>
							{song.album}
						</Link>
					</div>
				) : (
					''
				)}
				<div className={styles.actions}>
					<SakuraTooltip content={loved ? 'Loved' : 'Love'}>
						<SakuraButton
							elem='button'
							identify={`${styles.action} ${loved && styles.dontHide}`}
							onClick={() => loveSong()}
						>
							{loved ? (
								<Icon
									name={HeartFilled}
									className={styles.loved}
									size={14}
								/>
							) : (
								<Icon name={HeartRegular} size={14} />
							)}
						</SakuraButton>
					</SakuraTooltip>
					<SakuraMenu content={menu}>
						<SakuraButton
							elem='button'
							identify={`${styles.action} ${styles.menuButton}`}
						>
							<Icon name={More1Regular} size={16} />
						</SakuraButton>
					</SakuraMenu>
				</div>
				{!inQueue && (
					<div className={styles.end}>
						<p className={styles.duration}>
							{parseDuration(song.duration)}
						</p>
						{song.plays && (
							<SakuraTooltip content='Play count'>
								<div className={styles.plays}>
									<Icon name={PlayCircleFilled} size={10} />
									<span className={styles.playCount}>
										{song.plays.toLocaleString()}
									</span>
								</div>
							</SakuraTooltip>
						)}
					</div>
				)}
			</div>
		</SakuraContextMenu>
	);

	function Inspect({ session }: { session: session }) {
		const {
			data: inspectData,
			isLoading,
			error,
		} = useInspect(session, song.id);

		if (isLoading)
			return <LoadingState>Figuring out this artist...</LoadingState>;
		if (error || !inspectData) return <ErrorHandler error={error} />;

		const tags = inspectData.rawTags as Record<string, string[]>;

		return (
			<div className={styles.inspector}>
				<div className={styles.inspect}>
					<span className={styles.inspectLabel}>file</span>
					<span className={styles.inspectValue}>
						{inspectData.file}
					</span>
				</div>
				{Object.entries(tags).map(([key, val]) => (
					<div className={styles.inspect}>
						<span className={styles.inspectLabel}>{key}</span>
						<span className={styles.inspectValue}>
							{val.map((v) => v)}
						</span>
					</div>
				))}
			</div>
		);
	}
}

export function SakuraComment({ text }: { text?: string }) {
	if (!text) return <></>;

	return <label className={styles.comment}>{text}</label>;
}
