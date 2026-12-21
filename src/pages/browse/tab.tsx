import { useLocation } from 'react-router-dom';
import { TabsV2 } from '@/components/tab/tab.tsx';
import { Icon } from '@/components/icon/icon.tsx';
import { ALBUM_ICON, ARTIST_ICON } from '@/types/icon';

export function BrowseTabs() {
	const path = useLocation().pathname;

	return (
		<TabsV2
			location={path}
			starting='/browse/'
			tabs={[
				{
					href: 'albums',
					icon: [ALBUM_ICON],
					children: 'Albums',
				},
				{
					href: 'artists',
					icon: [ARTIST_ICON],
					children: 'Artists',
				},
			]}
		/>
	);
}
