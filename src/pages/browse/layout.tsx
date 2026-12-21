import { BrowseTabs } from './tab.tsx';
import { Outlet } from 'react-router-dom';

export function BrowseLayout() {
	return (
		<>
			<BrowseTabs />
			<Outlet />
		</>
	);
}
