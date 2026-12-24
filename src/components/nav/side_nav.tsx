import styles from './side_nav.module.css';
import { SakuraButton } from '@/components/button/button.tsx';
import { useSession } from '@/session.tsx';
import { useAlbums, useAlbumsV2 } from '@/hook/album.ts';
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
import {
	useState,
	type PropsWithChildren,
	type ReactElement,
	type ReactNode,
} from 'react';
import {
	Album2Regular,
	HeartRegular,
	HistoryRegular,
	Home4Regular,
	Pin2Regular,
	SearchRegular,
	UpRegular,
} from '@mingcute/react/core-regular';
import {
	Album2Filled,
	HeartFilled,
	Home4Filled,
	Playlist2Filled,
	SearchFilled,
} from '@mingcute/react/core-filled';
import { useSettings } from '@/api/settings';
import { Icon } from '@/components/icon/icon.tsx';
import { LoadingState } from '../loading/loading';
import { LISTENED_ICON, PLAYLIST_ICON } from '@/types/icon';

export function SideNav() {
	const path = useLocation().pathname;
	const { session } = useSession();

	if (!session) return <></>;

	const isBrowse = path.startsWith('/browse');
	const isSearch = path.startsWith('/search');

	const collapsed = useSettings((s) => s.collapseNav);

	return (
		<nav className={[styles.nav, collapsed && styles.collapsed].join(' ')}>
			<div className={styles.navInner}>
				<ul
					className={[
						styles.list,
						collapsed && styles.collapsedList,
					].join(' ')}
				>
					<SakuraButton
						elem='link'
						href='/'
						className={styles.tab}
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
						href='/search'
						className={styles.tab}
						identifyOwn='tab'
						primary={isSearch}
					>
						{isSearch ? (
							<Icon
								name={SearchFilled}
								className={[
									styles.icon,
									styles.selectedIcon,
								].join(' ')}
								size={16}
							/>
						) : (
							<Icon
								name={SearchRegular}
								className={[styles.icon].join(' ')}
								size={16}
							/>
						)}
						Search
					</SakuraButton>
					<SakuraButton
						elem='link'
						href='/browse/albums'
						className={styles.tab}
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
						className={styles.tab}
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
				<CollapsibleSidebarGroup
					collapsed={collapsed}
					icon={<Icon name={Pin2Regular} />}
					label='Pinned'
				>
					<SidePinsList session={session} collapsed={collapsed} />
				</CollapsibleSidebarGroup>
				<CollapsibleSidebarGroup
					collapsed={collapsed}
					icon={<Icon name={LISTENED_ICON} />}
					label='Recent'
				>
					<SideAlbumList session={session} collapsed={collapsed} />
				</CollapsibleSidebarGroup>
				<CollapsibleSidebarGroup
					collapsed={collapsed}
					icon={<Icon name={PLAYLIST_ICON} />}
					label='Playlists'
				>
					<SidePlaylistList session={session} collapsed={collapsed} />
				</CollapsibleSidebarGroup>
			</div>
		</nav>
	);
}

interface CollapsibleSidebarGroupProps {
	label: string;
	icon?: ReactElement;
	collapsed?: boolean;
	children?: ReactNode;
}

function CollapsibleSidebarGroup({
	label,
	icon,
	collapsed,
	children,
}: CollapsibleSidebarGroupProps) {
	const [open, setOpen] = useState(true);

	return (
		<div className={styles.collapsible}>
			<div
				className={[
					styles.collapsibleTop,
					collapsed && styles.collapsedTop,
				].join(' ')}
				onClick={() => setOpen(!open)}
			>
				{icon}
				<label>{label}</label>
				<UpRegular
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

export function SideAlbumList({
	session,
	collapsed,
}: {
	session: session;
	collapsed?: boolean;
}) {
	const currentSong = usePlayer((s) => s.currentSong);

	const { data, isLoading, error } = useAlbums(
		session,
		10,
		'recent',
		currentSong?.id || '',
	);

	if (isLoading) return <LoadingState>Loading albums...</LoadingState>;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	console.log('album data', data);

	return (
		<SakuraAlbumListSide>
			{data.map((album) => (
				<SakuraAlbumSide
					album={album}
					collapsed={collapsed}
					key={album.id}
				/>
			))}
		</SakuraAlbumListSide>
	);
}

export function SidePlaylistList({
	session,
	collapsed,
}: {
	session: session;
	collapsed?: boolean;
}) {
	const { data, isLoading, error } = usePlaylists(session, 10);

	if (isLoading) return <LoadingState>Loading playlists...</LoadingState>;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	return (
		<SakuraPlaylistListSide>
			{data.map((playlist: playlist) => (
				<SakuraPlaylistSide
					playlist={playlist}
					collapsed={collapsed}
					key={playlist.id}
				/>
			))}
		</SakuraPlaylistListSide>
	);
}

export function SidePinsList({
	session,
	collapsed,
}: {
	session: session;
	collapsed?: boolean;
}) {
	const { pins, setPins } = useSettings();

	const { data, isLoading, error } = useAlbumsV2(
		session,
		0,
		10,
		'DESC',
		'play_date',
		pins,
	);

	if (isLoading) return <LoadingState>Loading pins...</LoadingState>;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	console.log('pin data', data);

	return (
		<SakuraAlbumListSide>
			{data.map((album) => (
				<SakuraAlbumSide
					album={album}
					collapsed={collapsed}
					key={album.id}
				/>
			))}
		</SakuraAlbumListSide>
	);
}
