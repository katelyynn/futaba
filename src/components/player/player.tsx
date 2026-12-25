import { MAX_VOLUME, usePlayer } from '@/api/player.ts';
import styles from './player.module.css';
import type { song } from '@/types/song.ts';
import { SakuraButton } from '@/components/button/button.tsx';
import { Link } from 'react-router-dom';
import { SakuraImage } from '@/components/image/image.tsx';
import React, { useEffect } from 'react';
import { parseDuration } from '@/tools/duration.ts';
import { useSettings } from '@/api/settings.ts';
import { useSession } from '@/session.tsx';
import { SakuraTooltip } from '@/components/tooltip/tooltip.tsx';
import { SakuraSlider } from '@/components/slider/slider.tsx';
import { setLove } from '@/api/love.ts';
import type { session } from '@/api/client.ts';
import { SakuraArtists } from '@/components/artists/artists.tsx';
import {
	FastForwardFilled,
	FastRewindFilled,
	GalleryVerticalFilled,
	HeartFilled,
	MicrophoneFilled,
	PauseFilled,
	PlayFilled,
} from '@mingcute/react/core-filled';
import {
	FullscreenRegular,
	GalleryVerticalRegular,
	HeartRegular,
	MicrophoneRegular,
	RepeatOneRegular,
	RepeatRegular,
	Shuffle2Regular,
	VolumeLowRegular,
	VolumeMuteRegular,
	VolumeRegular,
} from '@mingcute/react/core-regular';
import { Icon } from '@/components/icon/icon.tsx';
import { SakuraMenu } from '../menu/menu';

interface PlayerProps {
	fullscreen?: boolean;
}

export function Player({ fullscreen }: PlayerProps) {
	const currentSong: song = usePlayer((s) => s.currentSong) || {
		art: '',
		id: '',
		name: '...',
		artists: [
			{
				id: '',
				name: '...',
			},
		],
		artistId: '',
		duration: 0,
		created: '',
		bitDepth: 0,
		bitRate: 0,
		channelCount: 0,
		explicit: false,
		genres: [],
		index: -1,
		suffix: '',
		path: '',
		url: new URL('about:blank'),
		albumId: '',
	};
	const nowPlaying = usePlayer((s) => s.nowPlaying);
	const currentTime = usePlayer((s) => s.currentTime);
	const duration = usePlayer((s) => s.duration);

	const pause = usePlayer((s) => s.pause);
	const resume = usePlayer((s) => s.resume);
	const seek = usePlayer((s) => s.seek);

	const playPrev = usePlayer((s) => s.playPrev);
	const playNext = usePlayer((s) => s.playNext);

	const volume = useSettings((s) => s.volume);
	const setVolume = useSettings((s) => s.setVolume);
	const setPlayerVolume = usePlayer((s) => s.setVolume);

	const [volumeBeforeMuting, setVolumeBeforeMuting] = React.useState(0.5);

	const { session } = useSession();
	const scrobble = useSettings((s) => s.scrobble);
	const setToScrobble = usePlayer((s) => s.setToScrobble);

	const hydrate = usePlayer((s) => s.hydrate);

	const waveform = useSettings((s) => s.waveform);

	const loop = useSettings((s) => s.loop);
	const setLoop = useSettings((s) => s.setLoop);
	const setPlayerLoop = usePlayer((s) => s.setLoop);

	const shuffle = useSettings((s) => s.shuffle);
	const setShuffle = useSettings((s) => s.setShuffle);
	const setPlayerShuffle = usePlayer((s) => s.setShuffle);

	const setFullscreen = useSettings((s) => s.setFullscreen);

	useEffect(() => {
		if (!session) return;
		hydrate(session);
	}, [hydrate, session]);

	useEffect(() => {
		setToScrobble(scrobble);
	}, [setToScrobble, scrobble]);

	useEffect(() => {
		setPlayerVolume(volume);
	}, [setPlayerVolume, volume]);

	useEffect(() => {
		setPlayerLoop(loop);
	}, [setPlayerLoop, loop]);

	useEffect(() => {
		setPlayerShuffle(shuffle);
	}, [setPlayerShuffle, shuffle]);

	const playbackControls = (
		<div
			className={[styles.top, fullscreen && styles.fullscreenTop].join(
				' ',
			)}
		>
			<SakuraButton
				elem='button'
				identify={`${styles.action} ${shuffle && styles.actionActive}`}
				tooltip={shuffle ? 'Playing shuffled' : 'Playing in order'}
				onClick={() => {
					setShuffle(!shuffle);
				}}
				disabled={!currentSong?.id}
			>
				<Icon name={Shuffle2Regular} size={16} />
			</SakuraButton>
			<SakuraButton
				elem='button'
				identify={`${styles.action}`}
				tooltip='Previous'
				onClick={() => {
					playPrev(session!, scrobble);
				}}
				disabled={!currentSong?.id}
			>
				<Icon name={FastRewindFilled} size={16} />
			</SakuraButton>
			<SakuraButton
				elem='button'
				identify={`${styles.action} ${styles.play} ${nowPlaying && styles.actionActive}`}
				tooltip={nowPlaying ? 'Pause' : 'Play'}
				onClick={() => {
					if (nowPlaying) {
						pause();
					} else {
						resume();
					}
				}}
				disabled={!currentSong?.id}
			>
				{nowPlaying ? (
					<Icon name={PauseFilled} size={16} />
				) : (
					<Icon name={PlayFilled} size={16} />
				)}
			</SakuraButton>
			<SakuraButton
				elem='button'
				identify={`${styles.action}`}
				tooltip='Next'
				onClick={() => {
					playNext(session!, scrobble);
				}}
				disabled={!currentSong?.id}
			>
				<Icon name={FastForwardFilled} size={16} />
			</SakuraButton>
			<SakuraButton
				elem='button'
				identify={`${styles.action} ${loop && styles.actionActive}`}
				tooltip={
					loop == 'once'
						? 'Loop once'
						: loop == true
							? 'Loop queue'
							: 'Do not loop'
				}
				onClick={() => {
					if (loop == true) {
						setLoop('once');
					} else if (loop == 'once') {
						setLoop(false);
					} else {
						setLoop(true);
					}
				}}
				disabled={!currentSong?.id}
			>
				{loop == 'once' ? (
					<Icon name={RepeatOneRegular} size={16} />
				) : (
					<Icon name={RepeatRegular} size={16} />
				)}
			</SakuraButton>
		</div>
	);

	const volumeControl = (
		<SakuraSlider
			className={styles.volumeRoot}
			value={volume}
			min={0}
			max={MAX_VOLUME}
			step={0.01}
			onChange={(value) => setVolume(value)}
			showTooltipAs='percent'
			vertical={!fullscreen}
		/>
	);

	return (
		<div
			className={[styles.player, fullscreen && styles.fullscreen].join(
				' ',
			)}
		>
			{!fullscreen && playbackControls}
			<div
				className={[
					styles.middle,
					fullscreen && styles.fullscreenMiddle,
				].join(' ')}
			>
				<PlaybackSongPreview
					session={session!}
					currentSong={currentSong}
					key={currentSong.id}
					fullscreen={fullscreen}
				/>
				<div
					className={[
						styles.bottom,
						fullscreen && styles.fullscreenBottom,
					].join(' ')}
				>
					<p className={styles.time}>{parseDuration(currentTime)}</p>
					<div className={styles.playerBar}>
						<SakuraSlider
							className={[
								styles.playerRoot,
								styles.fullscreenPlayerBar,
							].join(' ')}
							value={currentTime}
							min={0}
							max={duration || 0}
							onChange={(value) => seek(value)}
							showTooltip={false}
						/>
					</div>
					<p className={styles.time}>{parseDuration(duration)}</p>
				</div>
			</div>
			{fullscreen && playbackControls}
			<div
				className={[
					styles.right,
					fullscreen && styles.fullscreenRight,
				].join(' ')}
			>
				{!fullscreen && <CombinedAsidePicker />}
				<div
					className={[
						styles.volume,
						fullscreen && styles.fullscreenVolume,
					].join(' ')}
				>
					{!fullscreen ? (
						<SakuraMenu
							content={
								<div className={styles.volumeMenu}>
									{volumeControl}
									<SakuraButton
										elem='button'
										identifyOwn='menu'
										className={styles.volumeMuter}
										onClick={() => {
											if (volume == 0) {
												setVolume(volumeBeforeMuting);
											} else {
												setVolumeBeforeMuting(volume);
												setVolume(0);
											}
										}}
									>
										{volume == 0 ? (
											<Icon
												name={VolumeMuteRegular}
												size={16}
											/>
										) : volume >= 0.22 ? (
											<Icon
												name={VolumeRegular}
												size={16}
											/>
										) : (
											<Icon
												name={VolumeLowRegular}
												size={16}
											/>
										)}
									</SakuraButton>
								</div>
							}
						>
							<SakuraButton
								elem='button'
								identify={`${styles.action} ${styles.volumeButton}`}
							>
								{volume == 0 ? (
									<Icon name={VolumeMuteRegular} size={16} />
								) : volume >= 0.22 ? (
									<Icon name={VolumeRegular} size={16} />
								) : (
									<Icon name={VolumeLowRegular} size={16} />
								)}
							</SakuraButton>
						</SakuraMenu>
					) : (
						<>
							<SakuraButton
								elem='button'
								identify={`${styles.action} ${styles.volumeButton} ${volume > 0 && styles.actionActive}`}
								onClick={() => {
									if (volume == 0) {
										setVolume(volumeBeforeMuting);
									} else {
										setVolumeBeforeMuting(volume);
										setVolume(0);
									}
								}}
							>
								{volume == 0 ? (
									<Icon name={VolumeMuteRegular} size={16} />
								) : volume >= 0.22 ? (
									<Icon name={VolumeRegular} size={16} />
								) : (
									<Icon name={VolumeLowRegular} size={16} />
								)}
							</SakuraButton>
							{volumeControl}
						</>
					)}
				</div>
				{fullscreen && <CombinedAsidePicker fullscreen />}
				{!fullscreen && (
					<SakuraTooltip content='Fullscreen'>
						<SakuraButton
							elem='button'
							identify={`${styles.action}`}
							onClick={() => {
								setFullscreen(true);
							}}
						>
							<Icon name={FullscreenRegular} size={16} />
						</SakuraButton>
					</SakuraTooltip>
				)}
			</div>
		</div>
	);
}

export function CombinedAsidePicker({ fullscreen }: { fullscreen?: boolean }) {
	const { asideView, setAsideView, showAsideView, setShowAsideView } =
		useSettings();

	const lyricsOpen = asideView == 'lyrics' && showAsideView;
	const queueOpen = asideView == 'queue' && showAsideView;

	return (
		<div
			className={[
				styles.combined,
				fullscreen && styles.fullscreenCombined,
			].join(' ')}
		>
			<SakuraButton
				elem='button'
				identify={[
					styles.action,
					lyricsOpen && styles.actionActive,
					styles.combinedButton,
				].join(' ')}
				tooltip='Lyrics'
				onClick={() => {
					if (showAsideView) {
						if (asideView == 'lyrics') {
							setShowAsideView(false);
							return;
						}
					} else {
						setShowAsideView(true);
					}

					setAsideView('lyrics');
				}}
			>
				{lyricsOpen ? (
					<Icon name={MicrophoneFilled} size={16} />
				) : (
					<Icon name={MicrophoneRegular} size={16} />
				)}
			</SakuraButton>
			<SakuraButton
				elem='button'
				identify={[
					styles.action,
					queueOpen && styles.actionActive,
					styles.combinedButton,
				].join(' ')}
				tooltip='Queue'
				onClick={() => {
					if (showAsideView) {
						if (asideView == 'queue') {
							setShowAsideView(false);
							return;
						}
					} else {
						setShowAsideView(true);
					}

					setAsideView('queue');
				}}
			>
				{queueOpen ? (
					<Icon name={GalleryVerticalFilled} size={16} />
				) : (
					<Icon name={GalleryVerticalRegular} size={16} />
				)}
			</SakuraButton>
		</div>
	);
}

export function PlaybackSongPreview({
	session,
	currentSong,
	fullscreen,
}: {
	session: session;
	currentSong: song;
	fullscreen?: boolean;
}) {
	if (!currentSong.id) {
		return (
			<div
				className={[
					styles.song,
					fullscreen && styles.fullscreenSong,
				].join(' ')}
			>
				<SakuraImage
					type='album'
					identify={[
						styles.art,
						fullscreen && styles.fullscreenArt,
					].join(' ')}
				/>
			</div>
		);
	}

	const lovedMap = usePlayer((s) => s.loved);
	const setLoved = usePlayer((s) => s.setLoved);
	const setFullscreen = useSettings((s) => s.setFullscreen);

	const loved = lovedMap[currentSong.id] ?? !!currentSong.starred;

	return (
		<div
			className={[styles.song, fullscreen && styles.fullscreenSong].join(
				' ',
			)}
		>
			<SakuraImage
				url={currentSong.art}
				size={fullscreen ? 1000 : 150}
				identify={[styles.art, fullscreen && styles.fullscreenArt].join(
					' ',
				)}
			/>
			<div
				className={[
					styles.content,
					fullscreen && styles.fullscreenContent,
				].join(' ')}
			>
				<div
					className={[
						styles.songInfo,
						fullscreen && styles.fullscreenInfo,
					].join(' ')}
				>
					<Link
						to={`/album/${currentSong.albumId}`}
						className={[
							styles.name,
							fullscreen && styles.fullscreenName,
						].join(' ')}
						onClick={() => {
							if (!fullscreen) return;

							setFullscreen(false);
						}}
					>
						{currentSong.name}
					</Link>
					<span
						className={[
							styles.artists,
							fullscreen && styles.fullscreenArtists,
						].join(' ')}
					>
						{currentSong.explicit && (
							<span
								className={[
									styles.explicit,
									fullscreen && styles.fullscreenExplicit,
								].join(' ')}
							>
								E
							</span>
						)}
						<SakuraArtists
							className={styles.innerArtists}
							artists={currentSong.artists}
							onClick={() => {
								if (!fullscreen) return;

								setFullscreen(false);
							}}
						/>
						{currentSong.album && (
							<>
								<span className={styles.em}>—</span>
								<Link
									to={`/album/${currentSong.albumId}`}
									className={styles.album}
								>
									{currentSong.album}
								</Link>
							</>
						)}
					</span>
				</div>
				<div className={styles.songActions}>
					<SakuraTooltip content={loved ? 'Loved' : 'Love'}>
						<SakuraButton
							className={[
								styles.action,
								styles.songAction,
								fullscreen && styles.fullscreenAction,
								loved && styles.dontHide,
							].join(' ')}
							onClick={async () => {
								const currentState = loved;
								const newState = !currentState;

								try {
									await setLove(
										session!,
										currentSong.id,
										currentState,
										'song',
									);

									setLoved(currentSong.id, newState);
								} catch {
									setLoved(currentSong.id, currentState);
								}
							}}
						>
							{loved ? (
								<Icon
									name={HeartFilled}
									className={styles.loved}
									size={16}
								/>
							) : (
								<Icon name={HeartRegular} size={16} />
							)}
						</SakuraButton>
					</SakuraTooltip>
				</div>
			</div>
		</div>
	);
}
