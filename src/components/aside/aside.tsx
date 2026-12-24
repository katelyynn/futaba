import { useSettings } from '@/api/settings.ts';
import styles from './aside.module.css';
import { SakuraQueue } from '@/components/player/queue.tsx';
import { SakuraSerif } from '@/components/serif/serif.tsx';
import { IconArticleFilled, IconMicrophone2 } from '@tabler/icons-react';
import { Icon } from '@/components/icon/icon.tsx';
import {
	GalleryVerticalFilled,
	MicrophoneFilled,
} from '@mingcute/react/core-filled';
import { LoadingState } from '../loading/loading';

interface SakuraAsideProps {
	fullscreen?: boolean;
}

export function SakuraAside({ fullscreen }: SakuraAsideProps) {
	const { showAsideView, asideView } = useSettings();

	let view = <></>;

	if (asideView == 'queue') {
		view = (
			<>
				<div className={styles.header}>
					<div className={styles.iconbg}>
						<Icon
							name={GalleryVerticalFilled}
							className={styles.icon}
							size={16}
						/>
					</div>
					<strong className={styles.label}>Queue</strong>
				</div>
				<SakuraQueue />
			</>
		);
	} else if (asideView == 'lyrics') {
		view = (
			<>
				<div className={styles.header}>
					<div className={styles.iconbg}>
						<Icon
							name={MicrophoneFilled}
							className={styles.icon}
							size={16}
						/>
					</div>
					<strong className={styles.label}>Lyrics</strong>
				</div>
				<LoadingState>Lyrics are not implemented</LoadingState>
			</>
		);
	}

	return (
		<div
			className={[
				styles.aside,
				!showAsideView && styles.hide,
				fullscreen && styles.fullscreen,
			].join(' ')}
		>
			{view}
		</div>
	);
}
