import { useLocation } from 'react-router-dom';
import { SONG_ICON } from '@/types/icon';
import {
	Palette3Regular,
	Settings3Regular,
} from '@mingcute/react/core-regular';
import { TabsV2 } from '@/components/tab/tab';

export function SettingsTabs() {
	const path = useLocation().pathname;

	return (
		<TabsV2
			location={path}
			starting='/settings/'
			tabs={[
				{
					href: '',
					icon: [Settings3Regular],
					children: 'General',
				},
				{
					href: 'appearance',
					icon: [Palette3Regular],
					children: 'Appearance',
				},
				{
					href: 'playback',
					icon: [SONG_ICON],
					children: 'Playback',
				},
			]}
		/>
	);
}
