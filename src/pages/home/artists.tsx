import { SakuraAlbum, SakuraAlbumList } from '@/components/album/album.tsx';
import { ErrorHandler } from '@/errorHandler.tsx';
import { useSession } from '@/session.tsx';
import { useArtistsV2 } from '@/hook/artist';
import { SakuraArtist, SakuraArtistList } from '@/components/artist/artist';
import { LoadingState } from '@/components/loading/loading';

interface ArtistsListProps {
	order: string;
	sort: string;
	limit?: number;
	className?: string;
	showInfo?: boolean;
	center?: boolean;
	minimal?: boolean;
}

export function ArtistsList({
	order,
	sort,
	limit = 20,
	className,
	showInfo = true,
	center,
	minimal,
}: ArtistsListProps) {
	const { session } = useSession();

	const { data, isLoading, error } = useArtistsV2(
		session,
		0,
		limit,
		order,
		sort,
	);

	if (isLoading) return <LoadingState>Loading artists...</LoadingState>;
	if (error || !data) return <ErrorHandler error={error || 'unknown'} />;

	return (
		<SakuraArtistList single>
			{data.map((artist, i) => (
				<SakuraArtist
					artist={artist}
					key={i}
					index={i}
					sort={sort}
					className={className}
					showInfo={showInfo}
					center={center}
					minimal={minimal}
				/>
			))}
		</SakuraArtistList>
	);
}
