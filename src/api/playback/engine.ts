import { Transport } from '@/api/playback/transport.ts';
import type {
	EventCallback,
	TransportEventMap,
} from '@/api/playback/transport.ts';
import type { song } from '@/types/song.ts';
import { note } from '@/api/log.ts';

export class Engine {
	readonly transport: Transport;

	preloading: boolean;
	candidate: string;

	private listeners: Map<string, Set<EventCallback>>;
	private playRequest = 0;
	private preloadRequest = 0;
	private pendingPreload: {
		request: number;
		song: song;
		buffer: AudioBuffer;
	} | null = null;

	constructor() {
		this.transport = new Transport();
		this.listeners = new Map();

		this.preloading = false;
		this.candidate = '';

		this.listen();
	}

	async preload(song: song) {
		if (!song) return;

		const request = ++this.preloadRequest;
		note(`Preloading ${song?.id}...`, 'engine');

		this.preloading = true;
		this.candidate = song.id;

		try {
			const buffer = await this.transport.decode(song);

			if (request != this.preloadRequest || song.id != this.candidate) {
				note(
					`Cancelled preload of ${song.id} as no longer matches candidate`,
					'engine',
				);
				return;
			}

			if (this.transport.playing) {
				this.transport.schedule(song, buffer);
			} else {
				this.pendingPreload = { request, song, buffer };
				note(
					`Holding preload of ${song.id} until playback begins`,
					'engine',
				);
			}
		} catch (e) {
			note(`Error preloading ${song.id}`, 'engine');
			console.error(e);
		} finally {
			if (request == this.preloadRequest) {
				this.preloading = false;
				note(`Preloaded ${song.id}`, 'engine');
			}
		}
	}

	private listen() {
		const forward = <K extends keyof TransportEventMap>(event: K) => {
			this.transport.on(event, ((...args: TransportEventMap[K]) => {
				this.emit(event, ...args);
			}) as EventCallback);
		};

		forward('play');
		forward('pause');
		forward('duration');
		forward('time');
		forward('stop');
		forward('next');
		forward('ended');
	}

	on<K extends keyof TransportEventMap>(
		event: K,
		callback: (...args: TransportEventMap[K]) => void,
	): () => void {
		if (!this.listeners.has(event)) {
			this.listeners.set(event, new Set());
		}

		this.listeners.get(event)!.add(callback as EventCallback);

		return () => this.off(event, callback);
	}

	off<K extends keyof TransportEventMap>(
		event: K,
		callback: (...args: TransportEventMap[K]) => void,
	): void {
		this.listeners.get(event)?.delete(callback as EventCallback);
	}

	private emit<K extends keyof TransportEventMap>(
		event: K,
		...args: TransportEventMap[K]
	): void {
		this.listeners.get(event)?.forEach((callback) => callback(...args));
	}

	get volume() {
		return this.transport.volume;
	}

	setVolume(volume: number) {
		this.transport.setVolume(volume);
	}

	get duration() {
		return this.transport.duration;
	}

	get time() {
		return this.transport.time;
	}

	async play(song: song) {
		const request = ++this.playRequest;
		++this.preloadRequest;

		this.preloading = false;
		this.candidate = '';
		this.transport.stop();

		try {
			const buffer = await this.transport.decode(song);

			if (request != this.playRequest) {
				note(
					`Cancelled play of ${song.id} as no longer matches candidate`,
					'engine',
				);
				return;
			}

			await this.transport.play(buffer, song);
			this.flush();
		} catch (e) {
			if (request == this.playRequest) {
				note(`Error preloading ${song.id}`, 'engine');
				console.error(e);
			}
		}
	}

	private flush() {
		const pending = this.pendingPreload;
		if (!pending || !this.transport.playing) return;

		if (
			pending.request !== this.preloadRequest ||
			pending.song.id !== this.candidate
		) {
			this.pendingPreload = null;
			return;
		}

		this.pendingPreload = null;
		this.transport.schedule(pending.song, pending.buffer);
	}

	pause() {
		this.transport.pause();
	}

	resume() {
		this.transport.resume();
	}

	seek(time: number, id?: string) {
		this.transport.seek(time, id);
	}

	stop() {
		++this.playRequest;
		++this.preloadRequest;

		this.pendingPreload = null;
		this.candidate = '';

		this.transport.stop();
		this.preloading = false;
	}

	scrap() {
		this.transport.scrap();
	}

	get playing() {
		return this.transport.playing;
	}
}
