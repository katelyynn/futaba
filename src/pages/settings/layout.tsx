import { SettingsTabs } from './tab.tsx';
import { Outlet } from 'react-router-dom';

export function SettingsLayout() {
	return (
		<>
			<SettingsTabs />
			<Outlet />
		</>
	);
}
