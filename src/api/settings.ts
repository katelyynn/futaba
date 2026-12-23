import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_VOLUME } from './player.ts';

interface settingsState {
	volume: number;
	theme: 'light' | 'dark' | 'darker' | 'oled';
	scrobble: boolean;
	waveform: boolean;
	asideView: string;
	showAsideView: boolean;
	loop: true | 'once' | false;
	shuffle: boolean;
	fullscreen: boolean;
	colourFromNowPlaying: boolean;
	hue: number;
	sat: number;
	lit: number;
	browseSort: string;
	browseOrder: string;
	browseArtistsSort: string;
	browseArtistsOrder: string;
	collapseNav: boolean;
	solarium: boolean;
	pins: string[];

	setVolume: (volume: number) => void;
	setTheme: (theme: 'light' | 'dark' | 'darker' | 'oled') => void;
	setScrobble: (scrobble: boolean) => void;
	setWaveform: (waveform: boolean) => void;
	setAsideView: (asideView: string) => void;
	setShowAsideView: (showAsideView: boolean) => void;
	setLoop: (loop: true | 'once' | false) => void;
	setShuffle: (shuffle: boolean) => void;
	setFullscreen: (fullscreen: boolean) => void;
	setColourFromNowPlaying: (colourFromNowPlaying: boolean) => void;
	setHue: (hue: number) => void;
	setSat: (sat: number) => void;
	setLit: (lit: number) => void;
	setBrowseSort: (sort: string) => void;
	setBrowseOrder: (order: string) => void;
	setBrowseArtistsSort: (sort: string) => void;
	setBrowseArtistsOrder: (order: string) => void;
	setCollapseNav: (collapseNav: boolean) => void;
	setSolarium: (s: boolean) => void;
	setPins: (s: string[]) => void;
}

export const useSettings = create<settingsState>()(
	persist(
		(set) => ({
			volume: DEFAULT_VOLUME,
			theme: 'darker',
			scrobble: true,
			waveform: false,
			asideView: 'queue',
			showAsideView: true,
			loop: false,
			shuffle: false,
			fullscreen: false,
			colourFromNowPlaying: false,
			hue: 38,
			sat: 1.87,
			lit: 0.9,
			browseSort: 'recent',
			browseOrder: 'ASC',
			browseArtistsSort: 'playCount',
			browseArtistsOrder: 'DESC',
			collapseNav: false,
			solarium: true,
			pins: [],

			setVolume: (volume: number) => set({ volume }),
			setTheme: (theme: 'light' | 'dark' | 'darker' | 'oled') =>
				set({ theme }),
			setScrobble: (scrobble: boolean) => set({ scrobble }),
			setWaveform: (waveform: boolean) => set({ waveform }),
			setAsideView: (asideView: string) => set({ asideView }),
			setShowAsideView: (showAsideView: boolean) =>
				set({ showAsideView }),
			setLoop: (loop: true | 'once' | false) => set({ loop }),
			setShuffle: (shuffle: boolean) => set({ shuffle }),
			setFullscreen: (fullscreen: boolean) => set({ fullscreen }),
			setColourFromNowPlaying: (colourFromNowPlaying: boolean) =>
				set({ colourFromNowPlaying }),
			setHue: (hue: number) => set({ hue }),
			setSat: (sat: number) => set({ sat }),
			setLit: (lit: number) => set({ lit }),
			setBrowseSort: (browseSort: string) => set({ browseSort }),
			setBrowseOrder: (browseOrder: string) => set({ browseOrder }),
			setBrowseArtistsSort: (browseArtistsSort: string) =>
				set({ browseArtistsSort }),
			setBrowseArtistsOrder: (browseArtistsOrder: string) =>
				set({ browseArtistsOrder }),
			setCollapseNav: (collapseNav: boolean) => set({ collapseNav }),
			setSolarium: (solarium: boolean) => set({ solarium }),
			setPins: (pins: string[]) => set({ pins })
		}),
		{
			name: 'settings',
		},
	),
);
