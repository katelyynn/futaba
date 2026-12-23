import { DateTime } from 'luxon';
import { SakuraGroup, SakuraGroupList } from '../../components/group/group.tsx';
import { AlbumsList } from './albums.tsx';
import styles from './Home.module.css';
import { useSession } from '@/session.tsx';
import { SearchHolder } from '../search/Search.tsx';
import { Icon } from '@/components/icon/icon.tsx';
import {
	CalendarRegular,
	FolderRegular,
	HistoryRegular,
} from '@mingcute/react/core-regular';
import {
	HardDriveDownloadFilled,
	PlayCircleFilled,
} from '@mingcute/react/core-filled';
import { ArtistsList } from './artists.tsx';

export default function Home() {
	const hour = DateTime.local().hour;
	const { session } = useSession();

	let greeting;

	if (hour >= 5 && hour < 12) {
		greeting = 'Good morning';
	} else if (hour >= 12 && hour < 17) {
		greeting = 'Good afternoon';
	} else if (hour >= 17 && hour < 21) {
		greeting = 'Good evening';
	} else {
		greeting = 'Goodnight';
	}

	return (
		<>
			<section className={styles.welcome}>
				<h1 className={styles.good}>
					{greeting},{' '}
					<span className={styles.username}>{session!.username}</span>
				</h1>
				<h2 className={styles.back}>
					Welcome back, any songs stuck in your head?
				</h2>
				<div className={styles.search}>
					<SearchHolder />
				</div>
			</section>
			<section className={styles.rotation}>
				<ArtistsList
					order='DESC'
					sort='play_date'
					limit={5}
					className={styles.rotationArtist}
					showInfo={false}
					center
					minimal
				/>
			</section>
			<SakuraGroupList>
				<SakuraGroup
					icon={<Icon name={HistoryRegular} />}
					name='Jump back in'
					description='Your recent listens'
				>
					<AlbumsList order='DESC' sort='play_date' />
				</SakuraGroup>
				<SakuraGroup
					icon={<Icon name={CalendarRegular} />}
					name='Recently released'
					description={"Catch up on what's new"}
				>
					<AlbumsList order='DESC' sort='date' />
				</SakuraGroup>
				<SakuraGroup
					icon={<Icon name={HardDriveDownloadFilled} />}
					name='Recently added'
					description='Releases most recently imported'
				>
					<AlbumsList order='DESC' sort='recently_added' />
				</SakuraGroup>
				<SakuraGroup
					icon={<Icon name={FolderRegular} />}
					name='Explore your library'
					description='A purely random selection for you'
				>
					<AlbumsList order='ASC' sort='random' />
				</SakuraGroup>
				<SakuraGroup
					icon={<Icon name={PlayCircleFilled} />}
					name='Most played'
					description='Your favourites'
				>
					<AlbumsList order='DESC' sort='play_count' />
				</SakuraGroup>
			</SakuraGroupList>
		</>
	);
}
