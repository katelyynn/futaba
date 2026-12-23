import type { ArtistListV2 } from '@/types/artist.ts';
import styles from './artist.module.css';
import { SakuraImage } from '@/components/image/image.tsx';
import { Link } from 'react-router-dom';
import {
	META_ICON_SIZE,
	SakuraMeta,
	SakuraMetaList,
} from '@/components/meta/meta.tsx';
import { DateTime } from 'luxon';
import { IconDiscFilled, IconHeadphonesFilled } from '@tabler/icons-react';
import { useEffect, useRef, useState } from 'react';
import { convertColour } from '@/tools/colour.ts';
import { FastAverageColor } from 'fast-average-color';
import { ALBUM_ICON, FOLDER_ICON, LISTEN_ICON, SONG_ICON } from '@/types/icon';
import { Icon } from '@/components/icon/icon.tsx';
import { bytes } from '@/tools/size';
import { HeartFilled } from '@mingcute/react/core-filled';
import { SakuraAlbumListScroller } from '../album/album';
import { c } from '@/tools/class';

interface SakuraArtistProps {
	artist: ArtistListV2;
	showSize?: boolean;
	showPlays?: boolean;
	showSongs?: boolean;
	index?: number;
	className?: string;
	showInfo?: boolean;
	center?: boolean;
	minimal?: boolean;
}

export function SakuraArtist({
	artist,
	showSize,
	showPlays,
	showSongs,
	index = 0,
	className,
	showInfo = true,
	center,
	minimal,
}: SakuraArtistProps) {
	const artworkRef = useRef<HTMLDivElement>(null);
	const nameRef = useRef<HTMLDivElement>(null);
	const [colour, setColour] = useState<{
		h: number;
		s: number;
		l: number;
	} | null>(null);

	const ref = useRef<HTMLAnchorElement>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		if (!artist.art || !visible) return;

		let cancelled = false;

		const run = async () => {
			try {
				const fac = new FastAverageColor();

				const image = artworkRef.current?.querySelector('img');
				if (!image) return;

				const values = await fac.getColorAsync(image, {
					crossOrigin: 'anonymous',
				});

				if (cancelled) return;

				const { h, s, l } = convertColour(values.value);

				setColour({ h, s, l });
			} catch (e) {
				console.error(e);
			}
		};

		run();

		return () => {
			cancelled = true;
		};
	}, [artist, visible]);

	useEffect(() => {
		if (!colour || !artworkRef.current || !visible) return;

		apply(artworkRef);
		apply(nameRef);

		function apply(ref: React.RefObject<HTMLDivElement | null>) {
			if (!ref.current) return;

			ref.current.style.setProperty(`--hue-over`, colour!.h.toString());
			ref.current.style.setProperty(`--sat-over`, colour!.s.toString());
			ref.current.style.setProperty(`--lit-over`, colour!.l.toString());
		}
	}, [colour, visible]);

	useEffect(() => {
		const elem = ref.current;
		if (!elem) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					observer.disconnect();
				}
			},
			{ rootMargin: '200px' },
		);

		observer.observe(elem);

		return () => observer.disconnect();
	}, []);

	return (
		<Link
			to={`/artist/${artist.id}`}
			className={c([
				styles.artist,
				className,
				center && styles.center,
				minimal && styles.minimal,
			])}
			ref={ref}
			style={{ '--delay': index * 0.02 + 's' } as React.CSSProperties}
		>
			<SakuraImage
				url={artist.art}
				type='artist'
				identify={`${styles.art} colourful`}
				ref={artworkRef}
			/>
			<div className={styles.info}>
				{(artist.played || artist.starred) && (
					<SakuraMetaList>
						{artist.starred && (
							<SakuraMeta name='Loved'>
								<Icon
									name={HeartFilled}
									className={styles.loved}
									size={META_ICON_SIZE}
								/>
							</SakuraMeta>
						)}
						{artist.played && (
							<SakuraMeta name='Last listened'>
								<IconHeadphonesFilled size={META_ICON_SIZE} />
								{DateTime.fromISO(artist.played).toRelative({
									style: 'short',
								})}
							</SakuraMeta>
						)}
					</SakuraMetaList>
				)}
				<strong className={`${styles.name} colourful`} ref={nameRef}>
					{artist.name}
				</strong>
				{showInfo && (
					<SakuraMetaList>
						{!showSongs ? (
							<SakuraMeta name='Album count'>
								<Icon name={ALBUM_ICON} size={META_ICON_SIZE} />
								{artist.albums.toLocaleString()} album
								{artist.albums > 1 && 's'}
							</SakuraMeta>
						) : (
							<SakuraMeta name='Song count'>
								<Icon name={SONG_ICON} size={META_ICON_SIZE} />
								{artist.songs.toLocaleString()} song
								{artist.songs > 1 && 's'}
							</SakuraMeta>
						)}
						{showSize && (
							<SakuraMeta name='Size'>
								<Icon
									name={FOLDER_ICON}
									size={META_ICON_SIZE}
								/>
								{bytes(artist.size)}
							</SakuraMeta>
						)}
						{showPlays && (
							<SakuraMeta name='Plays'>
								<Icon
									name={LISTEN_ICON}
									size={META_ICON_SIZE}
								/>
								{artist.plays?.toLocaleString()}
							</SakuraMeta>
						)}
					</SakuraMetaList>
				)}
			</div>
		</Link>
	);
}

interface SakuraArtistListProps {
	single?: boolean;
	children: React.ReactNode;
}

export function SakuraArtistList({
	single = false,
	children,
}: SakuraArtistListProps) {
	if (!single) return <div className={styles.list}>{children}</div>;

	return (
		<SakuraAlbumListScroller>
			<div className={c([styles.list, styles.single])}>{children}</div>
		</SakuraAlbumListScroller>
	);
}
