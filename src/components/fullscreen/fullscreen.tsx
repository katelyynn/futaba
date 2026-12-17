import { useSettings } from '@/api/settings.ts';
import { SakuraButton } from '@/components/button/button.tsx';
import { SakuraTooltip } from '@/components/tooltip/tooltip.tsx';
import styles from './fullscreen.module.css';
import { IconMinimize } from '@tabler/icons-react';
import { TopNav } from '@/components/nav/top_nav.tsx';
import { usePlayer } from '@/api/player.ts';
import { Player } from '../player/player';
import { SakuraAside } from '../aside/aside';

export function SakuraFullscreenView() {
	const fullscreen = useSettings((s) => s.fullscreen);
	const setFullscreen = useSettings((s) => s.setFullscreen);
	const currentSong = usePlayer((s) => s.currentSong);

	return (
		<div
			className={[styles.fullscreen, fullscreen && styles.open].join(' ')}
		>
			<TopNav minimal />
			<SakuraTooltip content='Fullscreen'>
				<SakuraButton
					elem='button'
					identify={styles.exit}
					onClick={() => {
						setFullscreen(false);
					}}
				>
					<IconMinimize size={16} />
				</SakuraButton>
			</SakuraTooltip>
			<div className={styles.inner}>
				<div className={styles.background}>
					<img className={styles.image} src={currentSong?.art} />
				</div>
				<div className={styles.left} />
				<Player fullscreen />
				<div className={styles.right}>
					<SakuraAside />
				</div>
			</div>
		</div>
	);
}
