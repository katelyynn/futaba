import { SakuraButton } from '@/components/button/button.tsx';
import { useLocation } from 'react-router-dom';
import { Tabs } from '@/components/tab/tab.tsx';
import { Icon } from '@/components/icon/icon.tsx';
import { ALBUM_ICON, ARTIST_ICON } from '@/types/icon';

export function BrowseTabs() {
	const path = useLocation().pathname;

	return (
		<Tabs>
			<SakuraButton
				elem='link'
				href='/albums'
				identifyOwn='tab2'
				primary={path == '/albums'}
			>
				<Icon name={ALBUM_ICON} size={14} />
				Albums
			</SakuraButton>
			<SakuraButton
				elem='link'
				href='/artists'
				identifyOwn='tab2'
				primary={path == '/artists'}
			>
				<Icon name={ARTIST_ICON} size={14} />
				Artists
			</SakuraButton>
		</Tabs>
	);
}
