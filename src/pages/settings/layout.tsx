import { SakuraPage, SakuraSplit } from '@/components/split/split.tsx';
import { SettingsTabs } from './tab.tsx';
import { Outlet } from 'react-router-dom';

export function SettingsLayout() {
	return (
		<>
			<SettingsTabs />
			<SakuraPage split>
				<SakuraSplit space side='left'>
					<Outlet />
				</SakuraSplit>
				<SakuraSplit side='right' />
			</SakuraPage>
		</>
	);
}
