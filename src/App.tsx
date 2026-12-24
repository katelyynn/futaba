import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from '@/pages/home/Home';
import { useEffect } from 'react';
import { AuthStatus, Navigation, TopNav } from '@/components/nav/top_nav.tsx';
import { Draggable } from '@/components/drag/drag.tsx';
import { SideNav } from '@/components/nav/side_nav.tsx';
import { SakuraAside } from '@/components/aside/aside.tsx';
import { Player } from '@/components/player/player.tsx';
import Albums from '@/pages/albums/Albums.tsx';
import Album from '@/pages/albums/Album.tsx';
import Artists from '@/pages/artists/Artists.tsx';
import Artist from '@/pages/artists/Artist.tsx';
import { Appearance } from '@/pages/settings/Appearance.tsx';
import { useSettings } from '@/api/settings.ts';
import { usePlayer } from '@/api/player.ts';
import { FastAverageColor } from 'fast-average-color';
import { convertColour } from '@/tools/colour.ts';
import Playlist from '@/pages/playlists/Playlist.tsx';
import { Playback } from '@/pages/settings/Playback.tsx';
import Search from '@/pages/search/Search.tsx';
import Provider from '@/provide.tsx';
import Login from '@/pages/auth/Login.tsx';
import { SakuraFullscreenView } from './components/fullscreen/fullscreen';
import { useSession } from './session';

import '@fontsource-variable/hanken-grotesk';
import { GeneralSettings } from './pages/settings/General';
import { SettingsLayout } from './pages/settings/layout';
import { BrowseLayout } from './pages/browse/layout';
import Loved from './pages/loved/Loved';

function App() {
	const { theme, solarium, colourFromNowPlaying, fullscreen, hue, sat, lit } =
		useSettings();

	const currentSong = usePlayer((s) => s.currentSong);

	useEffect(() => {
		if (!currentSong || !currentSong?.art) {
			const host = document.body;

			host.style.removeProperty('--hue-album');
			host.style.removeProperty('--sat-album');
			host.style.removeProperty('--lit-album');

			return;
		}

		if (!colourFromNowPlaying && !fullscreen) {
			const host = document.body;

			host.style.removeProperty('--hue-album');
			host.style.removeProperty('--sat-album');
			host.style.removeProperty('--lit-album');

			return;
		}

		const fac = new FastAverageColor();

		const getColour = async (url: string) => {
			const image = new Image();

			image.crossOrigin = 'anonymous';
			image.src = url;

			await image.decode();

			const colour = fac.getColor(image);

			return colour.value;
		};

		let cancelled = false;

		const run = async () => {
			if (!currentSong || !currentSong?.art) return;

			const values = await getColour(currentSong.art);
			if (cancelled) return;

			const { h, s, l } = convertColour(values);

			const host = document.body;
			host.style.setProperty('--hue-album', h.toString());
			host.style.setProperty('--sat-album', s.toString());
			host.style.setProperty('--lit-album', l.toString());
		};

		run();

		return () => {
			cancelled = true;
		};
	}, [currentSong, colourFromNowPlaying, fullscreen]);

	useEffect(() => {
		const host = document.body;
		host.style.setProperty('--hue-user', hue.toString());
		host.style.setProperty('--sat-user', sat.toString());
		host.style.setProperty('--lit-user', lit.toString());
	}, [hue, sat, lit]);

	useEffect(() => {
		const host = document.body;
		host.setAttribute('data-futaba--theme', theme);
	}, [theme]);

	useEffect(() => {
		const host = document.body;
		host.classList.toggle('solarium', solarium);
	}, [solarium]);

	const { session } = useSession();

	return (
		<BrowserRouter>
			<TopNav />
			<Draggable>
				<div className='middle'>
					<SideNav />
					<div className='outer'>
						<div className='floatingNav'>
							<div className='navInner'>
								<Navigation />
							</div>
							<AuthStatus />
						</div>
						<main>
							<Routes>
								{session ? (
									<Route path='/' element={<Home />} />
								) : (
									<Route path='/' element={<Login />} />
								)}
								<Route path='/album/:id' element={<Album />} />x
								<Route
									path='/artist/:id'
									element={<Artist />}
								/>
								<Route path='browse' element={<BrowseLayout />}>
									<Route path='albums' element={<Albums />} />
									<Route
										path='artists'
										element={<Artists />}
									/>
								</Route>
								<Route
									path='settings'
									element={<SettingsLayout />}
								>
									<Route
										index
										element={<GeneralSettings />}
									/>
									<Route
										path='appearance'
										element={<Appearance />}
									/>
									<Route
										path='playback'
										element={<Playback />}
									/>
								</Route>
								<Route
									path='/playlist/:id'
									element={<Playlist />}
								/>
								<Route path='/search' element={<Search />} />
								<Route path='/auth/login' element={<Login />} />
								<Route path='/loved' element={<Loved />} />
							</Routes>
						</main>
						{session && (
							<div className='player'>
								<Player />
							</div>
						)}
					</div>
					{session && <SakuraAside />}
				</div>
			</Draggable>
			{session && <SakuraFullscreenView />}
		</BrowserRouter>
	);
}

export default App;
