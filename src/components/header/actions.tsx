import styles from './header.module.css';
import { SakuraButton } from '@/components/button/button.tsx';
import { usePlayer } from '@/api/player.ts';
import { useSession } from '@/session.tsx';
import { useSettings } from '@/api/settings.ts';
import { copy } from '@/tools/clipboard.ts';
import type { song } from '@/types/song.ts';
import { setLove } from '@/api/love.ts';
import type { session } from '@/api/client.ts';
import { SakuraTooltip } from '@/components/tooltip/tooltip.tsx';
import { Icon } from '@/components/icon/icon.tsx';
import {
	HeartFilled,
	PauseFilled,
	Pin2Filled,
	PlayFilled,
} from '@mingcute/react/core-filled';
import {
	HeartRegular,
	ListPlusRegular,
	Pin2Regular,
	Share2Regular,
} from '@mingcute/react/core-regular';
import { c } from '@/tools/class';

interface SakuraActionsProps {
	id: string;
	songs: song[];
	count: number;
	type: 'artist' | 'album' | 'playlist';
	loved?: boolean;
	setLoved?: (loved: boolean) => void;
}

const ICON_SIZE = 18;

export function SakuraActions({
	id,
	songs,
	count,
	type,
	loved,
	setLoved,
}: SakuraActionsProps) {
	const { session } = useSession();
	if (!session) return;

	const { pins, setPins } = useSettings();

	const toScrobble = useSettings((s) => s.scrobble);

	const clearQueue = usePlayer((s) => s.clearQueue);
	const addToQueue = usePlayer((s) => s.addToQueue);
	const play = usePlayer((s) => s.play);

	const pinned = pins.includes(id);

	return (
		<>
			<div className={styles.buttons}>
				{type == 'album' && count > 0 ? (
					<>
						<SakuraTooltip content='Play album'>
							<SakuraButton
								elem='button'
								identify={`${styles.button} ${styles.buttonBig} ${styles.play}`}
								primary
								onClick={() => {
									clearQueue();
									addToQueue(songs, null, false);
									play(songs[0], session!);
								}}
							>
								<Icon name={PlayFilled} size={ICON_SIZE} />
								Play
							</SakuraButton>
						</SakuraTooltip>
						<SakuraTooltip content='Add album to queue'>
							<SakuraButton
								elem='button'
								identify={styles.button}
								onClick={() => {
									addToQueue(songs);
								}}
							>
								<Icon name={ListPlusRegular} size={ICON_SIZE} />
								Queue
							</SakuraButton>
						</SakuraTooltip>
					</>
				) : type == 'playlist' && count > 0 ? (
					<>
						<SakuraTooltip content='Play playlist'>
							<SakuraButton
								elem='button'
								identify={`${styles.button} ${styles.buttonBig}`}
								primary
								onClick={() => {
									clearQueue();
									addToQueue(songs, null, false);
									play(songs[0], session!);
								}}
							>
								<Icon name={PlayFilled} size={ICON_SIZE} />
								Play
							</SakuraButton>
						</SakuraTooltip>
						<SakuraTooltip content='Add playlist to queue'>
							<SakuraButton
								elem='button'
								identify={styles.button}
								onClick={() => {
									addToQueue(songs);
								}}
							>
								<Icon name={ListPlusRegular} size={ICON_SIZE} />
								Queue
							</SakuraButton>
						</SakuraTooltip>
					</>
				) : (
					<></>
				)}
				{loved != null && setLoved && (
					<LoveButton
						loved={loved}
						setLoved={setLoved}
						id={id}
						session={session}
						type={type}
					/>
				)}
				{type == 'album' && (
					<SakuraButton
						elem='button'
						className={c([
							styles.button,
							pinned && styles.primary
						])}
						tooltip={pinned ? 'Pin album' : 'Unpin album'}
						onClick={() => {
							if (pinned) {
								setPins(pins.filter(v => v != id));
							} else {
								setPins([
									...pins,
									id
								]);
							}
						}}
					>
						{pinned ? (
							<Icon name={Pin2Filled} size={ICON_SIZE} />
						) : (
							<Icon name={Pin2Regular} size={ICON_SIZE} />
						)}
						Pin
					</SakuraButton>
				)}
				<SakuraTooltip content='Copy link'>
					<SakuraButton
						elem='button'
						identify={styles.button}
						onClick={() => copy(globalThis.location.href)}
					>
						<Icon name={Share2Regular} size={ICON_SIZE} />
						Share
					</SakuraButton>
				</SakuraTooltip>
			</div>
		</>
	);
}

interface LoveButtonProps {
	id: string;
	type: 'artist' | 'album' | 'playlist';
	session: session;
	loved: boolean;
	setLoved: (loved: boolean) => void;
}

function LoveButton({ id, type, session, loved, setLoved }: LoveButtonProps) {
	return (
		<SakuraTooltip
			content={loved ? `You love this ${type}` : `Love this ${type}`}
		>
			<SakuraButton
				elem='button'
				identify={`${styles.button} ${loved ? styles.primary : ''}`}
				onClick={async () => {
					const currentState = loved;
					const newState = !currentState;

					try {
						await setLove(session!, id, currentState, type);

						setLoved(newState);
					} catch {
						setLoved(currentState);
					}
				}}
			>
				{loved ? (
					<Icon name={HeartFilled} size={ICON_SIZE} />
				) : (
					<Icon name={HeartRegular} size={ICON_SIZE} />
				)}
				Love
			</SakuraButton>
		</SakuraTooltip>
	);
}
