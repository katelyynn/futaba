import { Link } from 'react-router-dom';
import styles from './artists.module.css';
import { c } from '@/tools/class';

interface SakuraArtistsProps {
	className?: string;
	artists: { id: string; name: string }[];
	artistClass?: string;
	onClick?: () => void;
}

export function SakuraArtists({
	className,
	artists,
	artistClass,
	onClick,
}: SakuraArtistsProps) {
	return (
		<span className={c([styles.artists, className])}>
			{artists.map((artist, i) => (
				<span className={styles.artist} key={i}>
					<Link
						to={`/artist/${artist.id}`}
						className={`${styles.artistName} ${artistClass || ''}`}
						onClick={onClick}
					>
						{artist.name}
					</Link>
					{i != artists.length - 1 && (
						<span className={styles.comma}>,</span>
					)}
				</span>
			))}
		</span>
	);
}
