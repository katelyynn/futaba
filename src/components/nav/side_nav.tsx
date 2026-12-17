import styles from './side_nav.module.css';
import { SakuraButton } from '@/components/button/button.tsx';
import {
	IconChevronDown,
	IconChevronUp,
	IconHeart,
	IconListSearch,
	IconSmartHome,
} from '@tabler/icons-react';
import { useSession } from '@/session.tsx';
import { useAlbums } from '@/hook/album.ts';
import { ErrorHandler } from '@/errorHandler.tsx';
import {
	SakuraAlbumListSide,
	SakuraAlbumSide,
} from '@/components/album/album.tsx';
import { usePlayer } from '@/api/player.ts';
import { usePlaylists } from '@/hook/playlist.ts';
import {
	SakuraPlaylistListSide,
	SakuraPlaylistSide,
} from '@/components/playlist/playlist.tsx';
import type { session } from '@/api/client.ts';
import type { playlist } from '@/types/playlist.ts';
import { useLocation } from 'react-router-dom';
import { useState, type PropsWithChildren, type ReactNode } from 'react';
import {
	Album2Regular,
	HeartRegular,
	Home4Regular,
} from '@mingcute/react/core-regular';
import {
	Album2Filled,
	HeartFilled,
	Home4Filled,
} from '@mingcute/react/core-filled';

export function SideNav() {
	const path = useLocation().pathname;
	const { session } = useSession();

	if (!session) return <></>;

	const isBrowse =
		path.startsWith('/albums') ||
		path.startsWith('/artists') ||
		path.startsWith('/songs');

	return (
		<nav className={styles.nav}>
			<div className={styles.navInner}>
				<ul className={styles.list}>
					<SakuraButton
						elem='link'
						href='/'
						identifyOwn='tab'
						primary={path == '/'}
					>
						{path == '/' ? (
							<Home4Filled
								className={[
									styles.icon,
									styles.selectedIcon,
								].join(' ')}
								size={16}
							/>
						) : (
							<Home4Regular
								className={[styles.icon].join(' ')}
								size={16}
							/>
						)}
						Home
					</SakuraButton>
					<SakuraButton
						elem='link'
						href='/albums'
						identifyOwn='tab'
						primary={isBrowse}
					>
						{isBrowse ? (
							<Album2Filled
								className={[
									styles.icon,
									styles.selectedIcon,
								].join(' ')}
								size={16}
							/>
						) : (
							<Album2Regular
								className={[styles.icon].join(' ')}
								size={16}
							/>
						)}
						Browse
					</SakuraButton>
					<SakuraButton
						elem='link'
						href='/loved'
						identifyOwn='tab'
						primary={path.startsWith('/loved')}
					>
						{path.startsWith('/loved') ? (
							<HeartFilled
								className={[
									styles.icon,
									styles.selectedIcon,
								].join(' ')}
								size={16}
							/>
						) : (
							<HeartRegular
								className={[styles.icon].join(' ')}
								size={16}
							/>
						)}
						Loved
					</SakuraButton>
				</ul>
				<CollapsibleSidebarGroup label='Recent'>
					<SideAlbumList session={session} />
				</CollapsibleSidebarGroup>
				<CollapsibleSidebarGroup label='Playlists'>
					<SidePlaylistList session={session} />
				</CollapsibleSidebarGroup>
			</div>
		</nav>
	);
}

interface CollapsibleSidebarGroupProps {
	label: string;
	children: ReactNode;
}

function CollapsibleSidebarGroup({
	label,
	children,
}: CollapsibleSidebarGroupProps) {
	const [open, setOpen] = useState(true);

	return (
		<div className={styles.collapsible}>
			<div
				className={styles.collapsibleTop}
				onClick={() => setOpen(!open)}
			>
				<label>{label}</label>
				<IconChevronUp
					className={[
						styles.collapsibleArrow,
						open && styles.openedArrow,
					].join(' ')}
				/>
			</div>
			<div
				className={[
					styles.collapsibleContent,
					open && styles.opened,
				].join(' ')}
			>
				{children}
			</div>
		</div>
	);
}

export function SideAlbumList({ session }: { session: session }) {
	const currentSong = usePlayer((s) => s.currentSong);

	const { data, isLoading, error } = useAlbums(
		session,
		10,
		'recent',
		currentSong?.id || '',
	);

	if (isLoading) return <div>loading</div>;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	console.log('album data', data);

	return (
		<SakuraAlbumListSide>
			{data.map((album) => (
				<SakuraAlbumSide album={album} key={album.id} />
			))}
		</SakuraAlbumListSide>
	);
}

export function SidePlaylistList({ session }: { session: session }) {
	const { data, isLoading, error } = usePlaylists(session, 10);

	if (isLoading) return <div>loading</div>;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	return (
		<SakuraPlaylistListSide>
			{data.map((playlist: playlist) => (
				<SakuraPlaylistSide playlist={playlist} key={playlist.id} />
			))}
		</SakuraPlaylistListSide>
	);
}
