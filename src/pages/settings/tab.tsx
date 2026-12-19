import { SakuraButton } from '@/components/button/button.tsx';
import { useLocation } from 'react-router-dom';
import { Tabs } from '@/components/tab/tab.tsx';
import { Icon } from '@/components/icon/icon.tsx';
import { SONG_ICON } from '@/types/icon';
import { Palette3Regular } from '@mingcute/react/core-regular';

export function SettingsTabs() {
	const path = useLocation().pathname;

	return (
		<Tabs>
			<SakuraButton
				elem='link'
				href='/settings'
				identifyOwn='tab2'
				primary={path == '/settings'}
			>
				<Icon name={Palette3Regular} size={14} />
				Appearance
			</SakuraButton>
			<SakuraButton
				elem='link'
				href='/settings/playback'
				identifyOwn='tab2'
				primary={path == '/settings/playback'}
			>
				<Icon name={SONG_ICON} size={14} />
				Playback
			</SakuraButton>
		</Tabs>
	);
}
