import { forwardRef } from 'react';
import styles from './image.module.css';
import { SakuraDialog } from '@/components/dialog/dialog.tsx';
import { Icon } from '@/components/icon/icon.tsx';
import { ALBUM_ICON, ARTIST_ICON, SONG_ICON } from '@/types/icon';
import { Question2Regular } from '@mingcute/react/core-regular';

interface SakuraImageProps {
	url?: string;
	type?: 'artist' | 'album' | 'song' | 'user' | 'other' | 'playlist';
	identify?: string;
	reflect?: boolean;
	expand?: boolean;
	explicit?: boolean;
	small?: boolean;
}

export const SakuraImage = forwardRef<HTMLDivElement, SakuraImageProps>(
	(
		{
			url,
			type = 'other',
			identify,
			reflect,
			expand = false,
			explicit,
			small,
		},
		ref,
	) => {
		let icon = Question2Regular;

		switch (type) {
			case 'artist':
				icon = ARTIST_ICON;
				break;
			case 'album':
				icon = ALBUM_ICON;
				break;
			case 'song':
				icon = SONG_ICON;
				break;
		}

		const elem = (
			<div ref={ref} className={[styles.image, identify].join(' ')}>
				{url ? (
					<img
						src={`${url}&size=500`}
						alt='something'
						loading='lazy'
						crossOrigin='anonymous'
					/>
				) : (
					<span className={styles.placeholder}>
						<Icon name={icon} />
					</span>
				)}
				{explicit && (
					<span
						className={[
							styles.explicit,
							small && styles.explicitSmall,
						].join(' ')}
					>
						E
					</span>
				)}
				{reflect && (
					<div className={styles.reflect}>
						<img
							className={styles.reflection}
							src={`${url}&size=500`}
							alt='something'
							loading='lazy'
							crossOrigin='anonymous'
						/>
					</div>
				)}
			</div>
		);

		if (expand) {
			return (
				<SakuraDialog
					title={'avatar'}
					content={<img src={url} alt='something' />}
				>
					{elem}
				</SakuraDialog>
			);
		}

		return elem;
	},
);

SakuraImage.displayName = 'SakuraImage';
