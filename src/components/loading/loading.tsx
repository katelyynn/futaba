import type { ReactNode } from 'react';
import styles from './loading.module.css';
import { Icon } from '@/components/icon/icon.tsx';
import { ALBUM_ICON, ARTIST_ICON, SONG_ICON } from '@/types/icon';
import { c } from '@/tools/class';

interface LoadingStateProps {
	children?: ReactNode;
}

export function LoadingState({
	children = 'Loading something awesome...',
}: LoadingStateProps) {
	return (
		<div className={styles.loading}>
			<div className={styles.top}>
				<span className={c([styles.item, styles.item1])}>
					<Icon name={ARTIST_ICON} />
				</span>
				<span className={c([styles.item, styles.item2])}>
					<Icon name={ALBUM_ICON} />
				</span>
				<span className={c([styles.item, styles.item3])}>
					<Icon name={SONG_ICON} />
				</span>
			</div>
			<div className={styles.bottom}>{children}</div>
		</div>
	);
}
