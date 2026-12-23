export interface ArtistListV2 {
	id: string;
	art: string;
	name: string;
	songs: number;
	albums: number;
	starred?: string;
	played?: string;
	plays?: number;
	created: string;
	size: number;
}

export interface artist {
	id: string;
	art: string;
	name: string;
	albums: number;
	songs: number;
	starred?: string;
	created: string;
}

export interface artistFull {
	id: string;
	art: string;
	name: string;
	albumCount: number;
	starred?: string;
}
