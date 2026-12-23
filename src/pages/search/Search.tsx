import { SakuraAlbum, SakuraAlbumList } from '@/components/album/album.tsx';
import { SakuraArtist, SakuraArtistList } from '@/components/artist/artist.tsx';
import { ErrorHandler } from '@/errorHandler.tsx';
import { useSearch } from '@/hook/search.ts';
import { useSession } from '@/session.tsx';
import { SakuraGroup, SakuraGroupList } from '@/components/group/group.tsx';
import { SakuraSong, SakuraSongList } from '@/components/song/song.tsx';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SakuraInput } from '@/components/input/input';
import styles from './Search.module.css';
import { SakuraButton } from '@/components/button/button';
import { Icon } from '@/components/icon/icon.tsx';
import { SearchRegular } from '@mingcute/react/core-regular';
import { useRef } from 'react';
import { ALBUM_ICON, ARTIST_ICON, SONG_ICON } from '@/types/icon';
import { LoadingState } from '@/components/loading/loading';

export default function Search() {
	const [searchParams] = useSearchParams();

	const query = searchParams.get('query') || '';

	const { session } = useSession();

	const { data, isLoading, error } = useSearch(session, query);

	if (isLoading) return <LoadingState>Discovering new music...</LoadingState>;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	console.log('search data', data);

	return (
		<>
			<SearchHolder query={query} />
			{query != '' && (
				<>
					<SakuraGroupList>
						{data.artists.length > 0 && (
							<SakuraGroup
								icon={<Icon name={ARTIST_ICON} />}
								name='Artists'
							>
								<SakuraArtistList>
									{data.artists.map((artist) => (
										<SakuraArtist
											artist={artist}
											key={artist.id}
										/>
									))}
								</SakuraArtistList>
							</SakuraGroup>
						)}
						{data.albums.length > 0 && (
							<SakuraGroup
								icon={<Icon name={ALBUM_ICON} />}
								name='Albums'
							>
								<SakuraAlbumList>
									{data.albums.map((album) => (
										<SakuraAlbum
											album={album}
											key={album.id}
											showArtist
										/>
									))}
								</SakuraAlbumList>
							</SakuraGroup>
						)}
						{data.songs.length > 0 && (
							<SakuraGroup
								icon={<Icon name={SONG_ICON} />}
								name='Songs'
							>
								<SakuraSongList index={false} art album>
									{data.songs.map((song) => (
										<SakuraSong
											song={song}
											key={song.id}
											showArt
											hideIndex
											showAlbum
										/>
									))}
								</SakuraSongList>
							</SakuraGroup>
						)}
					</SakuraGroupList>
				</>
			)}
		</>
	);
}

export function SearchHolder({ query }: { query?: string }) {
	const navigate = useNavigate();

	const search = useRef<HTMLInputElement>(null);

	return (
		<div className={styles.searchHolder}>
			<SakuraInput
				ref={search}
				defaultValue={query}
				className={styles.search}
				placeholder='Search'
				onEnter={(val: string) => {
					navigate(`/search?query=${encodeURIComponent(val)}`);
				}}
				autoFocus
			/>
			<SakuraButton
				elem='button'
				identify={styles.searchBtn}
				onClick={() => {
					if (!search.current) return;
					navigate(
						`/search?query=${encodeURIComponent(search.current.value)}`,
					);
					search.current.focus();
				}}
			>
				<Icon
					name={SearchRegular}
					size={14}
					className={styles.searchIcon}
				/>
			</SakuraButton>
		</div>
	);
}
