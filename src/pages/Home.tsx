import { SakuraGroup, SakuraGroupList } from '../components/group/group.tsx';
import { AlbumsList } from './home/albums.tsx';

export default function Home() {
	return (
		<>
			<SakuraGroupList>
				<SakuraGroup
					name='Jump back in'
					description='Your recent listens'
				>
					<AlbumsList order='DESC' sort='play_date' />
				</SakuraGroup>
				<SakuraGroup
					name='Recently released'
					description={"Catch up on what's new"}
				>
					<AlbumsList order='DESC' sort='date' />
				</SakuraGroup>
				<SakuraGroup
					name='Recently added'
					description='Releases most recently imported'
				>
					<AlbumsList order='DESC' sort='recently_added' />
				</SakuraGroup>
				<SakuraGroup
					name='Explore your library'
					description='A purely random selection for you'
				>
					<AlbumsList order='ASC' sort='random' />
				</SakuraGroup>
				<SakuraGroup name='Most played' description='Your favourites'>
					<AlbumsList order='DESC' sort='play_count' />
				</SakuraGroup>
			</SakuraGroupList>
		</>
	);
}
